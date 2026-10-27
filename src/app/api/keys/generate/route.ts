import { NextResponse } from 'next/server';
import {
  supabaseAdmin,
  findCustodianByKey,
  normalizeKey,
  generateInvitationKey,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidKeyFormat } from '@/lib/security';

/**
 * POST /api/keys/generate  { owner_key }
 * Genera (o reutiliza una pendiente no canjeada) una llave de acompañamiento LP- para un custodio o sacerdote activo.
 * Protegido con Rate Limiting: Máximo 10 peticiones por minuto por IP.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'keys_generate', 10, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
    const ownerKey = normalizeKey(body.owner_key);

    if (!ownerKey || !isValidKeyFormat(ownerKey)) {
      return NextResponse.json(
        { ok: false, error: 'Formato de llave titular inválido.' },
        { status: 400 }
      );
    }

    const owner = await findCustodianByKey(ownerKey);
    const isAuthorizedRole =
      owner &&
      owner.is_active &&
      (owner.role === 'custodio' ||
        owner.role === 'custodian' ||
        owner.role === 'parish' ||
        owner.role === 'pastoral');

    if (!isAuthorizedRole) {
      return NextResponse.json(
        { ok: false, error: 'Las llaves de acompañamiento son un beneficio exclusivo para custodios activos.' },
        { status: 403 }
      );
    }

    const available = owner.max_keys - owner.redeemed_keys;
    if (available <= 0) {
      return NextResponse.json(
        { ok: false, error: 'Has alcanzado el límite de llaves de acompañamiento disponibles.', available: 0 },
        { status: 409 }
      );
    }

    // Reutilizar una invitación aún no canjeada para no dispersar cupos
    const { data: pending, error: pendingError } = await supabaseAdmin
      .from('shared_custodian_keys')
      .select('key_code')
      .eq('creator_token', owner.restoration_key)
      .eq('is_redeemed', false)
      .limit(1)
      .maybeSingle();
    if (pendingError) throw new Error(pendingError.message);

    if (pending?.key_code) {
      return NextResponse.json({ ok: true, key: pending.key_code, reused: true, available });
    }

    // Crear una nueva llave única LP-
    for (let attempt = 0; attempt < 3; attempt++) {
      const key = generateInvitationKey();
      const { error } = await supabaseAdmin
        .from('shared_custodian_keys')
        .insert({
          key_code: key,
          creator_token: owner.restoration_key,
          role_granted: 'custodian',
          is_redeemed: false,
        });
      if (!error) {
        return NextResponse.json({ ok: true, key, reused: false, available });
      }
      if (error.code !== '23505') throw new Error(error.message);
    }

    return NextResponse.json({ ok: false, error: 'No se pudo generar la llave.' }, { status: 500 });
  } catch (err) {
    console.error('[keys/generate]', err);
    return NextResponse.json({ ok: false, error: 'Error del servidor al generar la llave.' }, { status: 500 });
  }
}
