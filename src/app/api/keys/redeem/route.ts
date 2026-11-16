import { NextResponse } from 'next/server';
import {
  supabaseAdmin,
  findSharedKey,
  generateInvitationKey,
  getKeyPrefix,
  normalizeKey,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidKeyFormat, isValidUserToken } from '@/lib/security';
import { findParishBatch } from '@/lib/parishBatches';

/**
 * POST /api/keys/redeem  { key, user_token, device_fingerprint? }
 * Canjea Invitaciones Fraternas y Códigos Parroquiales en LumenPax 2.0.
 * Acceso universal 100% gratuito sin cupos limitantes ni caducidad.
 * Protegido con blindaje antifraude contra auto-referencias en el mismo dispositivo.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'keys_redeem', 15, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
    const key = normalizeKey(body.key);
    const userToken = typeof body.user_token === 'string' ? body.user_token.trim().slice(0, 100) : '';
    const deviceFingerprint = typeof body.device_fingerprint === 'string' ? body.device_fingerprint.trim().slice(0, 120) : '';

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
          { ok: false, error: 'Este código parroquial o institucional no existe en el santuario.' },
          { status: 404 }
        );
      }

      if (!batch.is_active) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Este código pastoral ha sido actualizado. Solicita a tu parroquia el enlace vigente.',
          },
          { status: 403 }
        );
      }

      // Idempotencia: Verificar si este feligrés ya canjeó previamente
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
          is_unlimited: true,
          is_batch: true,
          parish: batch.parish_name,
          already: true,
          message: 'Tu altar ya se encuentra en comunión con esta comunidad parroquial.',
        });
      }

      const nowIso = new Date().toISOString();
      const personalGrantKey = generateInvitationKey();

      await supabaseAdmin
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
          device_fingerprint: deviceFingerprint || null,
        });

      return NextResponse.json({
        ok: true,
        key: personalGrantKey,
        role: 'invitado',
        is_unlimited: true,
        is_batch: true,
        parish: batch.parish_name,
        message: `✦ Altar en comunión pastoral con ${batch.parish_name}.`,
      });
    }

    // ══════════════════════════════════════════════════════════════
    // CASO 2: INVITACIÓN FRATERNA INDIVIDUAL / PARROQUIAL (LP- / PARROQ-)
    // ══════════════════════════════════════════════════════════════
    const prefix = getKeyPrefix(key);
    if ((prefix !== 'LP-' && prefix !== 'PARROQ-') || !isValidKeyFormat(key)) {
      return NextResponse.json({ ok: false, error: 'Formato de invitación inválido.' }, { status: 400 });
    }

    const invite = await findSharedKey(key);
    if (!invite) {
      return NextResponse.json({ ok: false, error: 'Esta invitación fraterna no existe o ya no está disponible.' }, { status: 404 });
    }

    // Blindaje Antifraude: No se permite auto-canjear la invitación creada por uno mismo en el mismo dispositivo
    if (invite.creator_token && (invite.creator_token === userToken || invite.creator_token === key)) {
      return NextResponse.json(
        { ok: false, error: 'No puedes aceptar una invitación generada desde tu propio dispositivo.' },
        { status: 400 }
      );
    }
    if (deviceFingerprint && invite.device_fingerprint && invite.device_fingerprint === deviceFingerprint) {
      return NextResponse.json(
        { ok: false, error: 'Esta invitación fue emitida desde este mismo dispositivo.' },
        { status: 400 }
      );
    }

    // Si el usuario ya la había aceptado previamente en este mismo dispositivo
    if (invite.is_redeemed && invite.redeemed_by_token === userToken) {
      return NextResponse.json({
        ok: true,
        key,
        role: 'invitado',
        is_unlimited: true,
        already: true,
        message: 'Tu altar ya está vinculado a esta invitación.',
      });
    }

    const nowIso = new Date().toISOString();

    // Actualizar registro de la invitación
    await supabaseAdmin
      .from('shared_custodian_keys')
      .update({
        is_redeemed: true,
        redeemed_by_token: userToken,
        redeemed_at: nowIso,
        last_active_at: nowIso,
        is_expired_or_reclaimed: false,
        device_fingerprint: deviceFingerprint || null,
      })
      .eq('key_code', key);

    return NextResponse.json({
      ok: true,
      key,
      role: 'invitado',
      is_unlimited: true,
      pool: invite.key_pool || 'invitacion',
      message: 'Invitación fraterna aceptada. Bienvenido a tu santuario.',
    });
  } catch (err) {
    console.error('[keys/redeem]', err);
    return NextResponse.json({ ok: false, error: 'Error del servidor al aceptar la invitación.' }, { status: 500 });
  }
}
