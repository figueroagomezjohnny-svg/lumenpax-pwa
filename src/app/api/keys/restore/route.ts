import { NextResponse } from 'next/server';
import {
  findCustodianByKey,
  findSharedKey,
  findCustodianByCreatorToken,
  normalizeKey,
} from '@/lib/custodyKeys';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { isValidKeyFormat, isValidUserToken } from '@/lib/security';
import {
  getAdminMasterKey,
  createAdminSessionToken,
  ADMIN_COOKIE_NAME,
  ADMIN_COOKIE_MAX_AGE,
  timingSafeEqualStr,
} from '@/lib/adminAuth';

/**
 * POST /api/keys/restore
 * Acepta Llave Maestra (LUMEN-XXXX / PASTOR-XXXX) o Llave Familiar (LP-XXXX-XXXX / LP-FAM-XXXX).
 * Protegido con Rate Limiting anti-fuerza bruta: Máximo 5 intentos por minuto por IP.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'keys_restore', 5, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }

    const body = await request.json().catch(() => ({}));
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

    if (!key || !isValidKeyFormat(key)) {
      return NextResponse.json(
        { ok: false, error: 'Formato de llave inválido. Debe contener entre 6 y 25 caracteres alfanuméricos.' },
        { status: 400 }
      );
    }

    if (userToken && !isValidUserToken(userToken)) {
      return NextResponse.json(
        { ok: false, error: 'Identificador de usuario inválido.' },
        { status: 400 }
      );
    }

    // 1. LLAVE PARROQUIAL (PARROQ- / retrocompatible PASTOR-)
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
    if (key.startsWith('LUMEN-')) {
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
        role: (custodio.role === 'parish' || custodio.role === 'pastoral') ? 'parish' : 'custodio',
        is_active: custodio.is_active,
        max_keys: custodio.max_keys,
        redeemed_keys: custodio.redeemed_keys,
        user_token: custodio.user_token,
        preferences: custodio.preferences_json || {},
      });
    }

    // 3. LLAVE FAMILIAR / COMPARTIDA (LP-)
    if (key.startsWith('LP-')) {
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
