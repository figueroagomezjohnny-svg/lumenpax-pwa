import { NextResponse } from 'next/server';
import {
  findCustodianByKey,
  findSharedKey,
  findCustodianByCreatorToken,
  findCustodianByTokenOrKey,
  getKeyPrefix,
  isParishRole,
  normalizeKey,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidKeyFormat, isValidUserToken, validateAndSanitizePreferences } from '@/lib/security';
import {
  getAdminMasterKey,
  createAdminSessionToken,
  ADMIN_COOKIE_NAME,
  ADMIN_COOKIE_MAX_AGE,
  timingSafeEqualStr,
} from '@/lib/adminAuth';
import { createMagicLink, claimMagicLink } from '@/lib/magicLinks';

/**
 * POST /api/keys/restore
 * Acepta:
 * 1. Códigos temporales efímeros (temp_code) de un solo uso (Magic Link con caducidad de 15 min).
 * 2. Emisión de Magic Link seguro (action: 'create_magic') para evitar exponer tokens en URLs.
 * 3. Llave Maestra (LUMEN-XXXX / PARROQ-XXXX) o Llave Familiar (LP-XXXX-XXXX).
 * Protegido con Rate Limiting anti-fuerza bruta: Máximo 5 intentos por minuto por IP.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'keys_restore', 10, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));

    // 0.A. CANJE DE MAGIC LINK EFÍMERO (Un solo uso / 15 min)
    if (body.temp_code && typeof body.temp_code === 'string') {
      const claimResult = claimMagicLink(body.temp_code);
      if (!claimResult.ok || !claimResult.data) {
        return NextResponse.json(
          { ok: false, error: claimResult.error || 'Enlace efímero inválido o caducado.' },
          { status: 400 }
        );
      }

      const { restoration_key, user_token, role, preferences, altar_name } = claimResult.data;

      // Buscar detalles actualizados del custodio si existen
      const custodian = await findCustodianByTokenOrKey(user_token || restoration_key, restoration_key);

      return NextResponse.json({
        ok: true,
        type: 'magic_link_redeemed',
        key: restoration_key,
        user_token: custodian?.user_token || user_token,
        role: custodian?.role || role || 'custodio',
        is_active: custodian ? custodian.is_active : true,
        max_keys: custodian ? custodian.max_keys : 0,
        redeemed_keys: custodian ? custodian.redeemed_keys : 0,
        preferences: custodian?.preferences_json || preferences || {},
        altar_name: altar_name || null,
        message: '✦ Altar transferido e inyectado con éxito mediante Magic Link efímero.',
      });
    }

    // 0.B. GENERACIÓN DE MAGIC LINK EFÍMERO (15 minutos / WhatsApp / QR Seguro)
    if (body.action === 'create_magic' || body.create_magic) {
      const targetKey = normalizeKey(body.key || body.restoration_key);
      const targetUserToken = typeof body.user_token === 'string' ? body.user_token.trim() : null;

      if (!targetKey && !targetUserToken) {
        return NextResponse.json(
          { ok: false, error: 'Se requiere una llave o identificador para emitir el enlace efímero.' },
          { status: 400 }
        );
      }

      const custodian = targetKey
        ? await findCustodianByKey(targetKey)
        : (targetUserToken ? await findCustodianByTokenOrKey(targetUserToken) : null);

      const effectiveKey = custodian?.restoration_key || targetKey || `LUMEN-${Date.now().toString(36).toUpperCase()}`;
      const effectiveRole = custodian?.role || 'custodio';
      // Zero-Knowledge: sanitizar preferencias para nunca almacenar ni transmitir nombres privados, intenciones o notas
      const sanitizedBodyPrefs = body.preferences
        ? (validateAndSanitizePreferences(body.preferences).sanitized as Record<string, unknown>)
        : null;
      const effectivePrefs: Record<string, unknown> | null = custodian?.preferences_json || sanitizedBodyPrefs || null;

      const magic = createMagicLink({
        restoration_key: effectiveKey,
        user_token: custodian?.user_token || targetUserToken,
        role: effectiveRole,
        preferences: effectivePrefs,
        altar_name: null,
      });

      return NextResponse.json({
        ok: true,
        temp_code: magic.temp_code,
        expires_at: magic.expires_at,
        expires_in_seconds: magic.expires_in_seconds,
      });
    }

    const rawInputKey = typeof body.key === 'string' ? body.key.trim() : '';
    const key = normalizeKey(body.key);
    const restoreAsParent = Boolean(body.restore_as_parent);
    const userToken = typeof body.user_token === 'string' ? body.user_token.trim() : '';

    // VERIFICACIÓN DEL BÚNKER DE ADMINISTRACIÓN (Acceso Fantasma de Equipo)
    const masterKey = getAdminMasterKey();
    if (masterKey && rawInputKey && (timingSafeEqualStr(rawInputKey, masterKey) || timingSafeEqualStr(key, masterKey))) {
      const token = createAdminSessionToken();
      const res = NextResponse.json({
        ok: true,
        is_team_device: true,
        type: 'team',
        role: 'admin',
        message: '🛡️ Acceso de equipo LumenPax verificado. Centro de Mando activado.',
      });
      res.cookies.set(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/',
        maxAge: ADMIN_COOKIE_MAX_AGE,
      });
      return res;
    }

    const prefix = getKeyPrefix(key);
    if (!key || !isValidKeyFormat(key) || !prefix) {
      return NextResponse.json(
        { ok: false, error: 'Formato de llave inválido. Debe contener entre 6 y 25 caracteres alfanuméricos y un prefijo oficial.' },
        { status: 400 }
      );
    }

    if (userToken && !isValidUserToken(userToken)) {
      return NextResponse.json(
        { ok: false, error: 'Identificador de usuario inválido.' },
        { status: 400 }
      );
    }

    // 1. LLAVE PARROQUIAL / PASTORAL (PARROQ- / PASTOR-)
    if (prefix === 'PARROQ-' || prefix === 'PASTOR-') {
      const parish = await findCustodianByKey(key);
      if (!parish || !isParishRole(parish.role)) {
        return NextResponse.json(
          { ok: false, error: 'Esta llave parroquial no ha sido emitida por los custodios de LumenPax.' },
          { status: 404 }
        );
      }
      return NextResponse.json({
        ok: true,
        type: 'master',
        key: parish.restoration_key,
        role: 'parish',
        is_active: parish.is_active,
        max_keys: parish.max_keys,
        redeemed_keys: parish.redeemed_keys,
        user_token: parish.user_token,
        preferences: parish.preferences_json || {},
      });
    }

    // 2. LLAVE CUSTODIO MAESTRA (LUMEN-)
    if (prefix === 'LUMEN-') {
      const custodio = await findCustodianByKey(key);
      if (!custodio) {
        return NextResponse.json(
          { ok: false, error: 'Esta llave de custodio no existe en el santuario.' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        ok: true,
        type: 'master',
        key: custodio.restoration_key,
        role: isParishRole(custodio.role) ? 'parish' : 'custodio',
        is_active: custodio.is_active,
        max_keys: custodio.max_keys,
        redeemed_keys: custodio.redeemed_keys,
        user_token: custodio.user_token,
        preferences: custodio.preferences_json || {},
      });
    }

    // 3. LLAVE DE KIT DE VIGILIA (VIGIL-)
    if (prefix === 'VIGIL-') {
      const vigil = await findCustodianByKey(key);
      if (!vigil) {
        return NextResponse.json(
          { ok: false, error: 'Esta llave de vigilia no existe en el santuario.' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        ok: true,
        type: 'master',
        key: vigil.restoration_key,
        role: vigil.role || 'vigil',
        is_active: vigil.is_active,
        valid_until: vigil.valid_until || null,
        max_keys: vigil.max_keys,
        redeemed_keys: vigil.redeemed_keys,
        user_token: vigil.user_token,
        preferences: vigil.preferences_json || {},
      });
    }

    // 4. LLAVE FAMILIAR / COMPARTIDA (LP-)
    if (prefix === 'LP-') {
      const shared = await findSharedKey(key);
      if (!shared) {
        return NextResponse.json(
          { ok: false, error: 'Esta llave familiar o de acompañamiento no existe.' },
          { status: 404 }
        );
      }

      // CASO ESPECIAL: RESTAURACIÓN DEL TITULAR A TRAVÉS DE UN FAMILIAR
      if (restoreAsParent) {
        if (!shared.creator_token) {
          return NextResponse.json(
            { ok: false, error: 'Esta llave familiar no tiene un custodio titular asociado.' },
            { status: 404 }
          );
        }

        const titular = await findCustodianByCreatorToken(shared.creator_token);
        if (!titular) {
          return NextResponse.json(
            { ok: false, error: 'No se encontró al custodio titular en el santuario.' },
            { status: 404 }
          );
        }

        return NextResponse.json({
          ok: true,
          type: 'family_rescued_titular',
          restored_as_titular: true,
          key: titular.restoration_key,
          role: titular.role,
          is_active: titular.is_active,
          max_keys: titular.max_keys,
          redeemed_keys: titular.redeemed_keys,
          user_token: titular.user_token,
          preferences: titular.preferences_json || {},
          family_key_used: shared.key_code,
        });
      }

      // CASO ESTÁNDAR: FAMILIAR RESTAURANDO SU PROPIO ACCESO
      if (!shared.is_redeemed) {
        return NextResponse.json(
          { ok: false, error: 'Esta llave familiar aún no ha sido canjeada. Utiliza el enlace de invitación original.' },
          { status: 400 }
        );
      }

      return NextResponse.json({
        ok: true,
        type: 'family_member',
        key: shared.key_code,
        role: 'invitado',
        is_active: true,
        max_keys: 0,
        redeemed_keys: 0,
        preferences: {},
      });
    }

    return NextResponse.json({ ok: false, error: 'Formato de llave no reconocido.' }, { status: 400 });
  } catch (err) {
    console.error('[keys/restore]', err);
    return NextResponse.json({ ok: false, error: 'Error del servidor al restaurar la llave.' }, { status: 500 });
  }
}
