import {
  supabaseAdmin,
  findCustodianByKey,
  findSharedKey,
  findCustodianByCreatorToken,
  normalizeKey,
  CUSTODIO_MAX_KEYS,
  type CustodianRow,
} from '@/lib/custodyKeys';

/**
 * POST /api/keys/restore
 * Acepta Llave Maestra (LUMEN-XXXX / PASTOR-XXXX) o Llave Familiar (LP-XXXX-XXXX / LP-FAM-XXXX).
 * 
 * Si restore_as_parent === true con una llave familiar:
 * Localiza al Custodio titular (padre/creador) y devuelve su user_token, restoration_key,
 * privilegios activos y su preferences_json completo para restaurar su Altar y Devocionario.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const key = normalizeKey(body.key);
    const restoreAsParent = Boolean(body.restore_as_parent);
    const userToken = typeof body.user_token === 'string' ? body.user_token.trim() : '';

    if (!key || key.length < 5) {
      return Response.json({ ok: false, error: 'Llave inválida o incompleta.' }, { status: 400 });
    }

    // 1. LLAVE PASTORAL (PASTOR-)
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
        type: 'master',
        key: pastor.restoration_key,
        role: 'pastoral',
        is_active: pastor.is_active,
        max_keys: pastor.max_keys,
        redeemed_keys: pastor.redeemed_keys,
        user_token: pastor.user_token,
        preferences: pastor.preferences_json || {},
      });
    }

    // 2. LLAVE CUSTODIO MAESTRA (LUMEN-)
    if (key.startsWith('LUMEN-')) {
      let custodio = await findCustodianByKey(key);
      if (!custodio) {
        // Registrar en Supabase el nuevo custodio activo con sus 5 llaves
        const { data, error } = await supabaseAdmin
          .from('custodians')
          .insert({
            restoration_key: key,
            is_active: true,
            role: 'custodio',
            max_keys: CUSTODIO_MAX_KEYS,
            redeemed_keys: 0,
            user_token: userToken || `anon_${key.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
            preferences_json: {},
          })
          .select('*')
          .single();

        if (error) throw new Error(error.message);
        custodio = data as CustodianRow;
      }

      return Response.json({
        ok: true,
        type: 'master',
        key: custodio.restoration_key,
        role: custodio.role === 'pastoral' ? 'pastoral' : 'custodio',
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
        return Response.json(
          { ok: false, error: 'Esta llave familiar o de acompañamiento no existe.' },
          { status: 404 }
        );
      }

      // CASO ESPECIAL: RESTAURACIÓN DEL TITULAR A TRAVÉS DE UN FAMILIAR
      if (restoreAsParent) {
        if (!shared.creator_token) {
          return Response.json(
            { ok: false, error: 'Esta llave familiar no tiene un custodio titular asociado.' },
            { status: 404 }
          );
        }

        const titular = await findCustodianByCreatorToken(shared.creator_token);
        if (!titular) {
          return Response.json(
            { ok: false, error: 'No se encontró al custodio titular en el santuario.' },
            { status: 404 }
          );
        }

        return Response.json({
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
        return Response.json(
          { ok: false, error: 'Esta llave familiar aún no ha sido canjeada. Utiliza el enlace de invitación original.' },
          { status: 400 }
        );
      }

      return Response.json({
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

    return Response.json({ ok: false, error: 'Formato de llave no reconocido.' }, { status: 400 });
  } catch (err) {
    console.error('[keys/restore]', err);
    return Response.json({ ok: false, error: 'Error del servidor al restaurar la llave.' }, { status: 500 });
  }
}
