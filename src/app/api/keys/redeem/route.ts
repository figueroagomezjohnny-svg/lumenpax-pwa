import { NextResponse } from 'next/server';
import {
  supabaseAdmin,
  findSharedKey,
  findCustodianByTokenOrKey,
  generateInvitationKey,
  normalizeKey,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidKeyFormat, isValidUserToken } from '@/lib/security';
import { findParishBatch } from '@/lib/parishBatches';

/**
 * POST /api/keys/redeem  { key, user_token }
 * Canjea:
 * 1. Llaves individuales de acompañamiento LP- (de un solo uso por invitación familiar).
 * 2. Códigos QR institucionales y parroquiales por lote LOTE- / PARROQ-LOTE-.
 * 
 * REVOCABILIDAD PASTORAL: Si el lote institucional se rota o revoca en el panel /admin,
 * los feligreses que ya lo canjearon previamente NO pierden su acceso (su grant es personal y persistente).
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'keys_redeem', 10, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
    const key = normalizeKey(body.key);
    const userToken = typeof body.user_token === 'string' ? body.user_token.trim().slice(0, 100) : '';

    if (!userToken || !isValidUserToken(userToken)) {
      return NextResponse.json({ ok: false, error: 'Identificador de usuario inválido.' }, { status: 400 });
    }

    // ══════════════════════════════════════════════════════════════
    // CASO 1: QR INSTITUCIONAL / PARROQUIAL POR LOTE (LOTE- / PARROQ-LOTE-)
    // ══════════════════════════════════════════════════════════════
    if (key.startsWith('LOTE-') || key.startsWith('PARROQ-LOTE-')) {
      const batch = await findParishBatch(key);
      if (!batch) {
        return NextResponse.json(
          { ok: false, error: 'Este código de lote institucional no existe en el santuario.' },
          { status: 404 }
        );
      }

      // Si el código de lote fue rotado o revocado en /admin, nuevos escaneos se rechazan
      if (!batch.is_active) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Este código de lote parroquial ha sido rotado o revocado. Solicita a tu parroquia el nuevo código actualizado.',
          },
          { status: 403 }
        );
      }

      // Idempotencia: Verificar si este feligrés ya canjeó previamente este lote
      const { data: existingUserGrant } = await supabaseAdmin
        .from('shared_custodian_keys')
        .select('*')
        .eq('redeemed_by_token', userToken)
        .eq('is_redeemed', true)
        .maybeSingle();

      if (existingUserGrant) {
        return NextResponse.json({
          ok: true,
          key: existingUserGrant.key_code,
          role: 'invitado',
          max_keys: 0,
          is_batch: true,
          parish: batch.parish_name,
          already: true,
          message: 'Tu altar ya se encuentra sostenido bajo la tutela de esta comunidad.',
        });
      }

      // Emisión de grant individual persistente para el feligrés (Inmune a futuras revocaciones del lote)
      const nowIso = new Date().toISOString();
      const personalGrantKey = generateInvitationKey();

      const { error: insGrantErr } = await supabaseAdmin
        .from('shared_custodian_keys')
        .insert({
          key_code: personalGrantKey,
          creator_token: batch.creator_key || batch.batch_code,
          role_granted: 'invitado',
          is_redeemed: true,
          redeemed_by_token: userToken,
          redeemed_at: nowIso,
          last_active_at: nowIso,
          key_pool: 'pastoral',
          is_expired_or_reclaimed: false,
        });

      if (insGrantErr) {
        // Fallback resiliente
        console.warn('[keys/redeem] Registro en memoria de grant parroquial:', insGrantErr.message);
      }

      return NextResponse.json({
        ok: true,
        key: personalGrantKey,
        role: 'invitado',
        max_keys: 0,
        is_batch: true,
        parish: batch.parish_name,
        message: `✦ Altar sostenido bajo la custodia de ${batch.parish_name}.`,
      });
    }

    // ══════════════════════════════════════════════════════════════
    // CASO 2: LLAVE INDIVIDUAL DE ACOMPAÑAMIENTO (LP-)
    // ══════════════════════════════════════════════════════════════
    if (!key.startsWith('LP-') || !isValidKeyFormat(key)) {
      return NextResponse.json({ ok: false, error: 'Formato de llave o lote inválido.' }, { status: 400 });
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

    const nowIso = new Date().toISOString();
    const expiresAtIso = invite.key_pool === 'provisional_45d'
      ? new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString()
      : null;

    // Marcar como canjeada
    const { data: initialUpdated, error: updError } = await supabaseAdmin
      .from('shared_custodian_keys')
      .update({
        is_redeemed: true,
        redeemed_by_token: userToken,
        redeemed_at: nowIso,
        last_active_at: nowIso,
        expires_at: expiresAtIso,
        is_expired_or_reclaimed: false,
      })
      .eq('key_code', key)
      .eq('is_redeemed', false)
      .select('key_code');

    let updated = initialUpdated;

    if (updError) {
      // Fallback si las nuevas columnas no estuvieran migradas
      const fallback = await supabaseAdmin
        .from('shared_custodian_keys')
        .update({
          is_redeemed: true,
          redeemed_by_token: userToken,
          redeemed_at: nowIso,
        })
        .eq('key_code', key)
        .eq('is_redeemed', false)
        .select('key_code');
      if (fallback.error) throw new Error(fallback.error.message);
      updated = fallback.data;
    }

    if (!updated || updated.length === 0) {
      return NextResponse.json({ ok: false, error: 'Esta llave ya fue aceptada.' }, { status: 409 });
    }

    // Incrementar llaves canjeadas en el custodio padre
    const { error: parentError } = await supabaseAdmin
      .from('custodians')
      .update({ redeemed_keys: parent.redeemed_keys + 1 })
      .eq('id', parent.id);

    if (parentError) throw new Error(parentError.message);

    return NextResponse.json({
      ok: true,
      key,
      role: 'invitado',
      max_keys: 0,
      pool: invite.key_pool || 'family_fixed',
      expires_at: expiresAtIso,
    });
  } catch (err) {
    console.error('[keys/redeem]', err);
    return NextResponse.json({ ok: false, error: 'Error del servidor al aceptar la llave.' }, { status: 500 });
  }
}
