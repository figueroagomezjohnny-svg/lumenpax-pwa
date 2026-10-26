import { NextResponse } from 'next/server';
import {
  supabaseAdmin,
  findSharedKey,
  findCustodianByTokenOrKey,
  normalizeKey,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidKeyFormat, isValidUserToken } from '@/lib/security';

/**
 * POST /api/keys/redeem  { key, user_token }
 * Canjea una llave de acompañamiento LP- en el altar del invitado. Es de un solo uso.
 * Protegido con Rate Limiting: Máximo 5 intentos por minuto por IP.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'keys_redeem', 5, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
    const key = normalizeKey(body.key);
    const userToken = typeof body.user_token === 'string' ? body.user_token.trim().slice(0, 100) : '';

    if (!key.startsWith('LP-') || !isValidKeyFormat(key) || !isValidUserToken(userToken)) {
      return NextResponse.json({ ok: false, error: 'Llave o identificador de usuario inválido.' }, { status: 400 });
    }

    const invite = await findSharedKey(key);
    if (!invite) {
      return NextResponse.json({ ok: false, error: 'Esta llave de acompañamiento no existe.' }, { status: 404 });
    }

    if (invite.is_redeemed) {
      // Idempotente para el mismo dispositivo/token
      if (invite.redeemed_by_token === userToken) {
        return NextResponse.json({ ok: true, key, role: 'invitado', max_keys: 0, already: true });
      }
      return NextResponse.json(
        { ok: false, error: 'Esta llave de acompañamiento ya fue aceptada en otro altar.' },
        { status: 409 }
      );
    }

    const parent = invite.creator_token
      ? await findCustodianByTokenOrKey(invite.creator_token, invite.creator_token)
      : null;

    if (!parent || parent.max_keys - parent.redeemed_keys <= 0) {
      return NextResponse.json(
        { ok: false, error: 'El custodio que compartió esta llave ya no tiene cupos disponibles.' },
        { status: 409 }
      );
    }

    // Marcar como canjeada
    const { data: updated, error: updError } = await supabaseAdmin
      .from('shared_custodian_keys')
      .update({
        is_redeemed: true,
        redeemed_by_token: userToken,
        redeemed_at: new Date().toISOString(),
      })
      .eq('key_code', key)
      .eq('is_redeemed', false)
      .select('key_code');

    if (updError) throw new Error(updError.message);
    if (!updated || updated.length === 0) {
      return NextResponse.json({ ok: false, error: 'Esta llave ya fue aceptada.' }, { status: 409 });
    }

    // Incrementar llaves canjeadas en el custodio padre
    const { error: parentError } = await supabaseAdmin
      .from('custodians')
      .update({ redeemed_keys: parent.redeemed_keys + 1 })
      .eq('id', parent.id);

    if (parentError) throw new Error(parentError.message);

    return NextResponse.json({ ok: true, key, role: 'invitado', max_keys: 0 });
  } catch (err) {
    console.error('[keys/redeem]', err);
    return NextResponse.json({ ok: false, error: 'Error del servidor al aceptar la llave.' }, { status: 500 });
  }
}
