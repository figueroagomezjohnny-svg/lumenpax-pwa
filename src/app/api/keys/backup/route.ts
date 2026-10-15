import {
  supabaseAdmin,
  findCustodianByTokenOrKey,
  generateLumenKey,
  normalizeKey,
  type CustodianRow,
} from '@/lib/custodyKeys';

/**
 * POST /api/keys/backup
 * Sincronización silenciosa en segundo plano de las preferencias del Altar y Devocionario
 * {
 *   user_token: string,
 *   restoration_key?: string,
 *   preferences: {
 *     patronSaintId?: string,
 *     marianAdvocationId?: string,
 *     morningPrayers?: any,
 *     eveningPrayers?: any,
 *     ...
 *   }
 * }
 */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const rawToken = typeof body.user_token === 'string' ? body.user_token.trim() : '';
    const key = normalizeKey(body.restoration_key || body.key);
    const preferences = body.preferences && typeof body.preferences === 'object' ? body.preferences : {};

    // Si el usuario no tiene token todavía, crear uno seguro y anónimo
    const userToken = rawToken || (typeof crypto !== 'undefined' && crypto.randomUUID
      ? `anon_${crypto.randomUUID()}`
      : `anon_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`);

    let custodian = await findCustodianByTokenOrKey(userToken, key);

    if (custodian) {
      // Actualizar registro existente preservando y combinando preferencias
      const updatedPrefs = {
        ...(custodian.preferences_json || {}),
        ...preferences,
        synced_at: new Date().toISOString(),
      };

      const { error: updErr } = await supabaseAdmin
        .from('custodians')
        .update({
          preferences_json: updatedPrefs,
          ...(custodian.user_token ? {} : { user_token: userToken })
        })
        .eq('id', custodian.id);

      if (updErr) throw new Error(updErr.message);

      return Response.json({
        ok: true,
        restoration_key: custodian.restoration_key,
        role: custodian.role,
        is_active: custodian.is_active,
        preferences: updatedPrefs,
      });
    }

    // Si aún es usuario gratuito y no existe en custodians, creamos el respaldo silencioso
    let generatedKey = key && key.startsWith('LUMEN-') ? key : generateLumenKey();
    
    // Garantizar unicidad de la llave LUMEN-
    for (let attempt = 0; attempt < 3; attempt++) {
      const newPrefs = {
        ...preferences,
        synced_at: new Date().toISOString(),
      };

      const { data: created, error: insErr } = await supabaseAdmin
        .from('custodians')
        .insert({
          user_token: userToken,
          restoration_key: generatedKey,
          is_active: false,
          role: 'free',
          max_keys: 0,
          redeemed_keys: 0,
          preferences_json: newPrefs,
        })
        .select('*')
        .single();

      if (!insErr && created) {
        return Response.json({
          ok: true,
          created: true,
          restoration_key: generatedKey,
          role: 'free',
          is_active: false,
          preferences: newPrefs,
        });
      }

      if (insErr && insErr.code === '23505') {
        // Conflicto de unicidad en restoration_key, regenerar y reintentar
        generatedKey = generateLumenKey();
        continue;
      }

      if (insErr) throw new Error(insErr.message);
    }

    return Response.json({ ok: false, error: 'No se pudo crear el respaldo anónimo.' }, { status: 500 });
  } catch (err) {
    console.error('[keys/backup]', err);
    return Response.json({ ok: false, error: 'Error del servidor al respaldar preferencias.' }, { status: 500 });
  }
}
