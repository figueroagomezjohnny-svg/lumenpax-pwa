import { NextResponse } from 'next/server';
import {
  supabaseAdmin,
  normalizeKey,
  generateInvitationKey,
  generateParishKey,
  isParishRole,
  isValidCustodyKey,
  findCustodianByKey,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidUserToken } from '@/lib/security';

/**
 * POST /api/keys/generate  { owner_key?, user_token?, parish_mode?, parish_name?, priest_name? }
 * Genera un enlace/código de Invitación Fraterna Ilimitada (LP-XXXX-XXXX o PARROQ-XXXX-XXXX).
 * En el modelo de Santuario Abierto de LumenPax, cualquier usuario o párroco puede invitar
 * a familiares, amigos y fieles sin límites de cupos ni fechas de vencimiento.
 * Protegido con Rate Limiting: Máximo 20 peticiones por minuto por IP.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'keys_generate', 20, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
    const rawOwnerKey = normalizeKey(body.owner_key);
    const userToken = typeof body.user_token === 'string' ? body.user_token.trim().slice(0, 100) : '';
    const isParishRequest = Boolean(body.parish_mode);

    // Identificador del emisor para vincular comunión fraterna
    let creatorToken = rawOwnerKey;
    if (!creatorToken && userToken && isValidUserToken(userToken)) {
      creatorToken = userToken;
    }

    // Si se envía una owner_key con formato, validar su validez y prefijo oficial
    if (rawOwnerKey && !isValidCustodyKey(rawOwnerKey)) {
      return NextResponse.json(
        { ok: false, error: 'Formato de llave titular inválido.' },
        { status: 400 }
      );
    }

    // Si es un sacerdote/parroquia que ya tiene restoration_key registrada
    let isParish = isParishRequest;
    if (rawOwnerKey) {
      const owner = await findCustodianByKey(rawOwnerKey);
      if (owner && isParishRole(owner.role)) {
        isParish = true;
      }
    }

    // Reutilizar una invitación fraterna pendiente del mismo emisor para no fragmentar enlaces
    if (creatorToken) {
      const { data: existing } = await supabaseAdmin
        .from('shared_custodian_keys')
        .select('key_code, key_pool')
        .eq('creator_token', creatorToken)
        .eq('is_redeemed', false)
        .eq('is_expired_or_reclaimed', false)
        .limit(1)
        .maybeSingle();

      if (existing?.key_code) {
        return NextResponse.json({
          ok: true,
          key: existing.key_code,
          reused: true,
          is_unlimited: true,
          pool: existing.key_pool || (isParish ? 'pastoral' : 'invitacion'),
          message: 'Invitación fraterna lista para compartir.',
        });
      }
    }

    // Generar nueva llave única: PARROQ- para parroquias, LP- para invitaciones fraternas
    for (let attempt = 0; attempt < 4; attempt++) {
      const key = isParish ? generateParishKey() : generateInvitationKey();
      const targetPool = isParish ? 'pastoral' : 'invitacion';

      const { error } = await supabaseAdmin
        .from('shared_custodian_keys')
        .insert({
          key_code: key,
          creator_token: creatorToken || key,
          role_granted: isParish ? 'parish' : 'custodian',
          is_redeemed: false,
          key_pool: targetPool,
          is_expired_or_reclaimed: false,
        });

      if (!error) {
        return NextResponse.json({
          ok: true,
          key,
          reused: false,
          is_unlimited: true,
          pool: targetPool,
          message: 'Nueva invitación fraterna ilimitada generada con éxito.',
        });
      }

      if (error.code !== '23505') {
        throw new Error(error.message);
      }
    }

    return NextResponse.json(
      { ok: false, error: 'No se pudo generar la invitación fraterna.' },
      { status: 500 }
    );
  } catch (err) {
    console.error('[keys/generate]', err);
    return NextResponse.json(
      { ok: false, error: 'Error del servidor al generar la invitación.' },
      { status: 500 }
    );
  }
}
