import {
  supabaseAdmin,
  findCustodianByKey,
  findSharedKey,
  normalizeKey,
  CUSTODIO_MAX_KEYS,
  type CustodianRow,
} from '@/lib/custodyKeys';

/**
 * POST /api/keys/status  { key, user_token? }
 * Valida / restaura una llave en Supabase:
 *  - PASTOR-  : debe haber sido emitida por el admin (existir en `custodians`) -> pastoral, 50 llaves
 *  - LUMEN-   : custodia activa; si no existe se registra con 5 llaves de acompañamiento
 *  - LP-      : invitación canjeada -> custodio invitado, 0 llaves
 */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const key = normalizeKey(body.key);

    if (!key || key.length < 5) {
      return Response.json({ ok: false, error: 'Llave inválida.' }, { status: 400 });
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
        // Registrar en Supabase el nuevo custodio activo con sus 5 llaves
        const { data, error } = await supabaseAdmin
          .from('custodians')
          .insert({
            restoration_key: key,
            is_active: true,
            role: 'custodio',
            max_keys: CUSTODIO_MAX_KEYS,
            redeemed_keys: 0,
            user_token:
              typeof body.user_token === 'string' && body.user_token.trim()
                ? body.user_token.trim()
                : `anon_${key.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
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
