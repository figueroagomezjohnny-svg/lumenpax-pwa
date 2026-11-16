import { NextResponse } from 'next/server';
import {
  supabaseAdmin,
  findCustodianByKey,
  findCustodianByTokenOrKey,
  findSharedKey,
  getKeyPrefix,
  isParishRole,
  normalizeKey,
  UNLIMITED_KEYS,
  type CustodianRow,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidKeyFormat, isValidUserToken, sanitizeOrCreateUserToken } from '@/lib/security';

/**
 * POST /api/keys/status  { key, user_token? }
 * Valida / consulta el estado de una llave o invitación en Supabase.
 * En LumenPax 2.0 (Santuario Abierto), todas las herramientas son 100% libres y
 * las invitaciones fraternas son ilimitadas sin caducidad.
 * Protegido con Rate Limiting: Máximo 20 peticiones por minuto por IP.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'keys_status', 20, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
    const key = normalizeKey(body.key);
    const userToken = typeof body.user_token === 'string' ? body.user_token.trim() : '';

    // Actualizar silenciosamente last_active_at para telemetría pastoral
    if (userToken && isValidUserToken(userToken)) {
      void supabaseAdmin
        .from('shared_custodian_keys')
        .update({ last_active_at: new Date().toISOString() })
        .eq('redeemed_by_token', userToken)
        .eq('is_redeemed', true)
        .then(() => {}, () => {});
    }

    // Si no se proporcionó llave pero se envía el user_token del dispositivo
    if (!key) {
      if (userToken && isValidUserToken(userToken)) {
        const custodianByToken = await findCustodianByTokenOrKey(userToken);

        if (custodianByToken && custodianByToken.is_active) {
          return NextResponse.json({
            ok: true,
            key: custodianByToken.restoration_key,
            role: (custodianByToken.role === 'parish' || custodianByToken.role === 'pastoral') ? 'parish' : 'custodio',
            max_keys: UNLIMITED_KEYS,
            redeemed_keys: custodianByToken.redeemed_keys || 0,
            reclaimed_keys_notice: 0,
            is_unlimited: true,
            valid_until: null,
          });
        }

        // Consultar si tiene una llave compartida asignada a su token
        const { data: sharedUserKey } = await supabaseAdmin
          .from('shared_custodian_keys')
          .select('*')
          .eq('redeemed_by_token', userToken)
          .eq('is_redeemed', true)
          .order('redeemed_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (sharedUserKey) {
          return NextResponse.json({
            ok: true,
            key: sharedUserKey.key_code,
            role: 'invitado',
            is_unlimited: true,
            pool: 'invitacion',
            expires_at: null,
            max_keys: UNLIMITED_KEYS,
            redeemed_keys: 0,
          });
        }

        return NextResponse.json(
          { ok: false, error: 'No se encontró custodia activa para este dispositivo.' },
          { status: 404 }
        );
      }
      return NextResponse.json({ ok: false, error: 'Formato de llave inválido.' }, { status: 400 });
    }

    const prefix = getKeyPrefix(key);
    if (!isValidKeyFormat(key) || !prefix) {
      return NextResponse.json({ ok: false, error: 'Formato de llave no reconocido.' }, { status: 400 });
    }

    if (prefix === 'PARROQ-' || prefix === 'PASTOR-') {
      const parish = await findCustodianByKey(key);
      if (!parish || !isParishRole(parish.role)) {
        // Si no está en tabla custodians, verificar si está en shared_custodian_keys
        if (prefix === 'PARROQ-') {
          const sharedParish = await findSharedKey(key);
          if (sharedParish) {
            return NextResponse.json({
              ok: true,
              key: sharedParish.key_code,
              role: 'parish',
              max_keys: UNLIMITED_KEYS,
              redeemed_keys: 0,
              is_unlimited: true,
            });
          }
        }

        return NextResponse.json(
          { ok: false, error: 'Esta llave parroquial no ha sido emitida por los custodios de LumenPax.' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        ok: true,
        key: parish.restoration_key,
        role: 'parish',
        max_keys: UNLIMITED_KEYS,
        redeemed_keys: parish.redeemed_keys || 0,
        reclaimed_keys_notice: 0,
        is_unlimited: true,
      });
    }

    if (prefix === 'LUMEN-') {
      let custodio = await findCustodianByKey(key);
      if (!custodio) {
        const effectiveToken = sanitizeOrCreateUserToken(body.user_token);
        const { data, error } = await supabaseAdmin
          .from('custodians')
          .insert({
            restoration_key: key,
            is_active: true,
            role: 'custodio',
            max_keys: UNLIMITED_KEYS,
            redeemed_keys: 0,
            user_token: effectiveToken,
          })
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        custodio = data as CustodianRow;
      }

      return NextResponse.json({
        ok: true,
        key: custodio.restoration_key,
        role: isParishRole(custodio.role) ? 'parish' : 'custodio',
        max_keys: UNLIMITED_KEYS,
        redeemed_keys: custodio.redeemed_keys || 0,
        is_unlimited: true,
        valid_until: null,
      });
    }

    if (prefix === 'VIGIL-') {
      const vigil = await findCustodianByKey(key);
      if (!vigil) {
        return NextResponse.json(
          { ok: false, error: 'Esta llave de vigilia no ha sido emitida por los custodios de LumenPax.' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        ok: true,
        key: vigil.restoration_key,
        role: vigil.role || 'vigil',
        max_keys: vigil.max_keys ?? 0,
        redeemed_keys: vigil.redeemed_keys || 0,
        is_unlimited: true,
        valid_until: vigil.valid_until || null,
      });
    }

    if (prefix === 'LP-') {
      const shared = await findSharedKey(key);
      if (!shared || !shared.is_redeemed) {
        return NextResponse.json(
          { ok: false, error: 'Esta invitación fraterna no existe o aún no ha sido aceptada.' },
          { status: 404 }
        );
      }

      void supabaseAdmin
        .from('shared_custodian_keys')
        .update({ last_active_at: new Date().toISOString() })
        .eq('id', shared.id)
        .then(() => {}, () => {});

      return NextResponse.json({
        ok: true,
        key: shared.key_code,
        role: 'invitado',
        pool: 'invitacion',
        expires_at: null,
        is_unlimited: true,
        max_keys: UNLIMITED_KEYS,
        redeemed_keys: 0,
      });
    }

    return NextResponse.json({ ok: false, error: 'Formato de llave no reconocido.' }, { status: 400 });
  } catch (err) {
    console.error('[keys/status]', err);
    return NextResponse.json({ ok: false, error: 'Error del servidor al validar la llave.' }, { status: 500 });
  }
}
