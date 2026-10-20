import {
  supabaseAdmin,
  findCustodianByKey,
  findSharedKey,
  normalizeKey,
  CUSTODIO_MAX_KEYS,
  type CustodianRow,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidKeyFormat, isValidUserToken, sanitizeOrCreateUserToken } from '@/lib/security';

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
        const { data: custodianByToken } = await supabaseAdmin
          .from('custodians')
          .select('*')
          .eq('user_token', userToken)
          .eq('is_active', true)
          .maybeSingle();

        if (custodianByToken) {
          return Response.json({
            ok: true,
            key: custodianByToken.restoration_key,
            role: custodianByToken.role === 'pastoral' ? 'pastoral' : 'custodio',
            max_keys: custodianByToken.max_keys,
            redeemed_keys: custodianByToken.redeemed_keys,
          });
        }
        return Response.json(
          { ok: false, error: 'No se encontró custodia activa para este dispositivo.' },
          { status: 404 }
        );
      }
      return Response.json({ ok: false, error: 'Formato de llave inválido.' }, { status: 400 });
    }

    if (key.startsWith('PASTOR-')) {
      const pastor = await findCustodianByKey(key);
      if (!pastor || pastor.role !== 'pastoral') {
        return Response.json(
          { ok: false, error: 'Esta llave pastoral no ha sido emitida por los custodios de LumenPax.' },
          { status: 404 }
        );
      }
      return Response.json({
        ok: true,
        key: pastor.restoration_key,
        role: 'pastoral',
        max_keys: pastor.max_keys,
        redeemed_keys: pastor.redeemed_keys,
      });
    } else if (key.startsWith('LUMEN-')) {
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
      return Response.json({
        ok: true,
        key: custodio.restoration_key,
        role: custodio.role === 'pastoral' ? 'pastoral' : 'custodio',
        max_keys: custodio.max_keys,
        redeemed_keys: custodio.redeemed_keys,
      });
    } else if (key.startsWith('LP-')) {
      const shared = await findSharedKey(key);
      if (!shared || !shared.is_redeemed) {
        return Response.json(
          { ok: false, error: 'Esta llave de acompañamiento no existe o aún no ha sido aceptada.' },
          { status: 404 }
        );
      }
      return Response.json({
        ok: true,
        key: shared.key_code,
        role: 'invitado',
        max_keys: 0,
        redeemed_keys: 0,
      });
    } else {
      return Response.json({ ok: false, error: 'Formato de llave no reconocido.' }, { status: 400 });
    }
  } catch (err) {
    console.error('[keys/status]', err);
    return Response.json({ ok: false, error: 'Error del servidor al validar la llave.' }, { status: 500 });
  }
}
