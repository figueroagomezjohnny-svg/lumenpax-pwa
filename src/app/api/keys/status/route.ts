import { NextResponse } from 'next/server';
import {
  supabaseAdmin,
  findCustodianByKey,
  findCustodianByTokenOrKey,
  findSharedKey,
  normalizeKey,
  CUSTODIO_MAX_KEYS,
  reclaimStaleKeysForOwner,
  getPoolUsage,
  getStaleReason,
  releaseSharedKeys,
  releaseKeysForConvertedBeneficiary,
  type CustodianRow,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidUserToken, sanitizeOrCreateUserToken } from '@/lib/security';

/**
 * POST /api/keys/status  { key, user_token? }
 * Valida / consulta el estado de una llave en Supabase.
 * Actualiza silenciosamente last_active_at en llaves de acompañamiento
 * y restituye cupos caducados (45 días en amigos) o inactivos (21 días en sacerdotes).
 * Protegido con Rate Limiting: Máximo 15 peticiones por minuto por IP.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'keys_status', 15, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
    const key = normalizeKey(body.key);
    const userToken = typeof body.user_token === 'string' ? body.user_token.trim() : '';

    // Actualizar silenciosamente last_active_at para beneficiarios activos
    if (userToken && isValidUserToken(userToken)) {
      void supabaseAdmin
        .from('shared_custodian_keys')
        .update({ last_active_at: new Date().toISOString() })
        .eq('redeemed_by_token', userToken)
        .eq('is_redeemed', true)
        .eq('is_expired_or_reclaimed', false);
    }

    function computeRenewalStatus(custodian: { valid_until?: string | null; max_keys?: number }) {
      if (!custodian.valid_until || custodian.max_keys !== 15) {
        return { is_renewal_window: false, is_grace_period: false, hours_until_expiration: null };
      }
      const validUntil = new Date(custodian.valid_until).getTime();
      const now = Date.now();
      const diffHours = (validUntil - now) / (1000 * 60 * 60);

      // A menos de 72 horas de expirar (0 a 72h) o dentro de los 3 días posteriores de gracia (-72h a 0h)
      const is_renewal_window = diffHours <= 72 && diffHours >= -72;
      const is_grace_period = diffHours < 0 && diffHours >= -72;

      return {
        is_renewal_window,
        is_grace_period,
        hours_until_expiration: Math.round(diffHours),
      };
    }

    // Si no se proporcionó llave pero se envía el user_token del dispositivo
    if (!key) {
      if (userToken && isValidUserToken(userToken)) {
        let custodianByToken = await findCustodianByTokenOrKey(userToken);

        if (custodianByToken && custodianByToken.is_active) {
          custodianByToken = await reclaimStaleKeysForOwner(custodianByToken);
          const renewal = computeRenewalStatus(custodianByToken);
          const poolUsage = await getPoolUsage(custodianByToken);
          return NextResponse.json({
            ok: true,
            key: custodianByToken.restoration_key,
            role: (custodianByToken.role === 'parish' || custodianByToken.role === 'pastoral') ? 'parish' : 'custodio',
            max_keys: custodianByToken.max_keys,
            redeemed_keys: custodianByToken.redeemed_keys,
            reclaimed_keys_notice: custodianByToken.reclaimed_keys_notice || 0,
            pool_usage: poolUsage,
            valid_until: custodianByToken.valid_until,
            is_renewal_window: renewal.is_renewal_window,
            is_grace_period: renewal.is_grace_period,
            hours_until_expiration: renewal.hours_until_expiration,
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
          const parent = sharedUserKey.creator_token
            ? await findCustodianByTokenOrKey(sharedUserKey.creator_token, sharedUserKey.creator_token)
            : null;
          const staleReason = getStaleReason(sharedUserKey, parent?.role || 'custodian');

          if (sharedUserKey.is_expired_or_reclaimed || staleReason) {
            if (parent && staleReason) {
              await releaseSharedKeys(parent, [sharedUserKey], staleReason, staleReason === 'inactive_21d');
            }
            return NextResponse.json({
              ok: true,
              key: sharedUserKey.key_code,
              role: 'free',
              is_expired: true,
              max_keys: 0,
              redeemed_keys: 0,
            });
          }

          return NextResponse.json({
            ok: true,
            key: sharedUserKey.key_code,
            role: 'invitado',
            pool: sharedUserKey.key_pool || 'family_fixed',
            expires_at: sharedUserKey.expires_at || null,
            max_keys: 0,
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

    if (key.startsWith('PARROQ-') || key.startsWith('PASTOR-')) {
      let parish = await findCustodianByKey(key);
      if (!parish || (parish.role !== 'parish' && parish.role !== 'pastoral')) {
        return NextResponse.json(
          { ok: false, error: 'Esta llave parroquial no ha sido emitida por los custodios de LumenPax.' },
          { status: 404 }
        );
      }

      parish = await reclaimStaleKeysForOwner(parish);

      return NextResponse.json({
        ok: true,
        key: parish.restoration_key,
        role: 'parish',
        max_keys: parish.max_keys,
        redeemed_keys: parish.redeemed_keys,
        reclaimed_keys_notice: parish.reclaimed_keys_notice || 0,
      });
    }

    if (key.startsWith('LUMEN-')) {
      let custodio = await findCustodianByKey(key);
      if (!custodio) {
        // Registrar en Supabase el nuevo custodio activo con sus 15 llaves
        const effectiveToken = sanitizeOrCreateUserToken(body.user_token);
        const { data, error } = await supabaseAdmin
          .from('custodians')
          .insert({
            restoration_key: key,
            is_active: true,
            role: 'custodio',
            max_keys: CUSTODIO_MAX_KEYS,
            redeemed_keys: 0,
            user_token: effectiveToken,
          })
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        custodio = data as CustodianRow;

        // Si este usuario tenía una llave compartida de feligrés, se libera de vuelta a quien se la dio
        if (effectiveToken) {
          void releaseKeysForConvertedBeneficiary(effectiveToken);
        }
      }

      custodio = await reclaimStaleKeysForOwner(custodio);
      const renewal = computeRenewalStatus(custodio);
      const poolUsage = await getPoolUsage(custodio);

      return NextResponse.json({
        ok: true,
        key: custodio.restoration_key,
        role: (custodio.role === 'parish' || custodio.role === 'pastoral') ? 'parish' : 'custodio',
        max_keys: custodio.max_keys,
        redeemed_keys: custodio.redeemed_keys,
        pool_usage: poolUsage,
        valid_until: custodio.valid_until,
        is_renewal_window: renewal.is_renewal_window,
        is_grace_period: renewal.is_grace_period,
        hours_until_expiration: renewal.hours_until_expiration,
      });
    }

    if (key.startsWith('LP-')) {
      const shared = await findSharedKey(key);
      if (!shared || !shared.is_redeemed) {
        return NextResponse.json(
          { ok: false, error: 'Esta llave de acompañamiento no existe o aún no ha sido aceptada.' },
          { status: 404 }
        );
      }

      // Actualizar last_active_at
      void supabaseAdmin
        .from('shared_custodian_keys')
        .update({ last_active_at: new Date().toISOString() })
        .eq('id', shared.id);

      const parent = shared.creator_token
        ? await findCustodianByTokenOrKey(shared.creator_token, shared.creator_token)
        : null;
      const staleReason = getStaleReason(shared, parent?.role || 'custodian');

      if (shared.is_expired_or_reclaimed || staleReason) {
        if (parent && staleReason) {
          await releaseSharedKeys(parent, [shared], staleReason, staleReason === 'inactive_21d');
        }
        return NextResponse.json({
          ok: true,
          key: shared.key_code,
          role: 'free',
          is_expired: true,
          pool: shared.key_pool || 'family_fixed',
          max_keys: 0,
          redeemed_keys: 0,
        });
      }

      return NextResponse.json({
        ok: true,
        key: shared.key_code,
        role: 'invitado',
        pool: shared.key_pool || 'family_fixed',
        expires_at: shared.expires_at || null,
        max_keys: 0,
        redeemed_keys: 0,
      });
    }

    return NextResponse.json({ ok: false, error: 'Formato de llave no reconocido.' }, { status: 400 });
  } catch (err) {
    console.error('[keys/status]', err);
    return NextResponse.json({ ok: false, error: 'Error del servidor al validar la llave.' }, { status: 500 });
  }
}
