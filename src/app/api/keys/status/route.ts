import { NextResponse } from 'next/server';
import {
  supabaseAdmin,
  findCustodianByKey,
  findCustodianByTokenOrKey,
  findSharedKey,
  normalizeKey,
  CUSTODIO_MAX_KEYS,
  type CustodianRow,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidUserToken, sanitizeOrCreateUserToken } from '@/lib/security';

/**
 * POST /api/keys/status  { key, user_token? }
 * Valida / consulta el estado de una llave en Supabase.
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

    // Si no se proporcionó llave pero se envía el user_token del dispositivo
    if (!key) {
      if (userToken && isValidUserToken(userToken)) {
        const custodianByToken = await findCustodianByTokenOrKey(userToken);

        if (custodianByToken && custodianByToken.is_active) {
          return NextResponse.json({
            ok: true,
            key: custodianByToken.restoration_key,
            role: (custodianByToken.role === 'parish' || custodianByToken.role === 'pastoral') ? 'parish' : 'custodio',
            max_keys: custodianByToken.max_keys,
            redeemed_keys: custodianByToken.redeemed_keys,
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
      const parish = await findCustodianByKey(key);
      if (!parish || (parish.role !== 'parish' && parish.role !== 'pastoral')) {
        return NextResponse.json(
          { ok: false, error: 'Esta llave parroquial no ha sido emitida por los custodios de LumenPax.' },
          { status: 404 }
        );
      }
      return NextResponse.json({
        ok: true,
        key: parish.restoration_key,
        role: 'parish',
        max_keys: parish.max_keys,
        redeemed_keys: parish.redeemed_keys,
      });
    }

    if (key.startsWith('LUMEN-')) {
      let custodio = await findCustodianByKey(key);
      if (!custodio) {
        // Registrar en Supabase el nuevo custodio activo con sus 15 llaves
        const { data, error } = await supabaseAdmin
          .from('custodians')
          .insert({
            restoration_key: key,
            is_active: true,
            role: 'custodio',
            max_keys: CUSTODIO_MAX_KEYS,
            redeemed_keys: 0,
            user_token: sanitizeOrCreateUserToken(body.user_token),
          })
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        custodio = data as CustodianRow;
      }
      return NextResponse.json({
        ok: true,
        key: custodio.restoration_key,
        role: (custodio.role === 'parish' || custodio.role === 'pastoral') ? 'parish' : 'custodio',
        max_keys: custodio.max_keys,
        redeemed_keys: custodio.redeemed_keys,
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
      return NextResponse.json({
        ok: true,
        key: shared.key_code,
        role: 'invitado',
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
