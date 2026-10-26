import { supabaseAdmin } from '@/lib/supabase/server';

/**
 * Lista estricta de 12 países en guerra activa o emergencia humanitaria
 * (intercalados sin agrupar por región y con preponderancia en zonas de guerra).
 */
export const CRISIS_COUNTRIES = [
  'PS', 'UA', 'SD', 'CU', 'LB', 'CD', 'SY', 'NI', 'SS', 'HT', 'MZ', 'VE'
] as const;

export type CrisisCountry = (typeof CRISIS_COUNTRIES)[number];
const CRISIS_COUNTRIES_SET = new Set<string>(CRISIS_COUNTRIES);

export interface MissionaryClaimResult {
  granted: boolean;
  key?: string;
  reason?: 'country_not_eligible' | 'already_custodian' | 'no_keys_in_pool' | 'error';
  error?: string;
}

/**
 * Verifica si el país califica para el Mecenazgo Misionero / Fondo Fraterno
 * y, si hay llaves disponibles en el pozo fraterno, asigna una de consumo directo y único (max_keys = 0).
 */
export async function checkAndClaimMissionaryKey(
  countryCode: string | null | undefined,
  userToken: string | null | undefined
): Promise<MissionaryClaimResult> {
  try {
    const normalizedCountry = (countryCode || '').trim().toUpperCase();
    const cleanToken = (userToken || '').trim();

    if (!cleanToken) {
      return { granted: false, reason: 'error', error: 'userToken is required' };
    }

    if (!CRISIS_COUNTRIES_SET.has(normalizedCountry)) {
      return { granted: false, reason: 'country_not_eligible' };
    }

    // 1. Verificar si el usuario ya cuenta con custodia activa en Supabase
    const { data: existingCustodio, error: custError } = await supabaseAdmin
      .from('custodians')
      .select('id, is_active, restoration_key')
      .eq('user_token', cleanToken)
      .eq('is_active', true)
      .maybeSingle();

    if (custError) {
      console.warn('[geo-missionary] Error checking existing custodian:', custError.message);
    }

    if (existingCustodio?.is_active) {
      return { granted: false, reason: 'already_custodian', key: existingCustodio.restoration_key };
    }

    // 2. Consultar 1 llave disponible en el pozo fraterno (shared_custodian_keys)
    // Intentamos con is_missionary_pool = true; si la columna aún no está presente en la BD, usamos key_code LIKE 'LP-MIS-%'
    let availableKey: { id: string; key_code: string; creator_token?: string } | null = null;

    const { data: poolKeys, error: poolError } = await supabaseAdmin
      .from('shared_custodian_keys')
      .select('id, key_code, creator_token')
      .eq('is_missionary_pool', true)
      .eq('is_redeemed', false)
      .limit(1);

    if (!poolError && poolKeys && poolKeys.length > 0) {
      availableKey = poolKeys[0];
    } else {
      // Fallback a clave con prefijo LP-MIS- si la columna no existe aún
      const { data: fallbackKeys, error: fbError } = await supabaseAdmin
        .from('shared_custodian_keys')
        .select('id, key_code, creator_token')
        .like('key_code', 'LP-MIS-%')
        .eq('is_redeemed', false)
        .limit(1);

      if (!fbError && fallbackKeys && fallbackKeys.length > 0) {
        availableKey = fallbackKeys[0];
      }
    }

    if (!availableKey) {
      return { granted: false, reason: 'no_keys_in_pool' };
    }

    // 3. Reclamar y actualizar la llave como canjeada
    const nowIso = new Date().toISOString();
    
    // Intento con claimed_by_country; si la columna no existe se actualiza sin ella
    const { error: claimError } = await supabaseAdmin
      .from('shared_custodian_keys')
      .update({
        is_redeemed: true,
        redeemed_by_token: cleanToken,
        claimed_by_country: normalizedCountry,
        redeemed_at: nowIso,
      })
      .eq('id', availableKey.id)
      .eq('is_redeemed', false);

    if (claimError) {
      // Fallback sin claimed_by_country si la columna estuviese pendiente
      const { error: simpleClaimError } = await supabaseAdmin
        .from('shared_custodian_keys')
        .update({
          is_redeemed: true,
          redeemed_by_token: cleanToken,
          redeemed_at: nowIso,
        })
        .eq('id', availableKey.id)
        .eq('is_redeemed', false);

      if (simpleClaimError) {
        throw new Error(simpleClaimError.message);
      }
    }

    // 4. Insertar / Actualizar registro en custodians con max_keys = 0 (ESTRICTO)
    const { error: upsertCustError } = await supabaseAdmin
      .from('custodians')
      .upsert(
        {
          user_token: cleanToken,
          restoration_key: availableKey.key_code,
          is_active: true,
          role: 'custodian',
          max_keys: 0, // Consumo directo y único, no puede emitir sub-llaves
          redeemed_keys: 0,
        },
        { onConflict: 'user_token' }
      );

    if (upsertCustError) {
      throw new Error(upsertCustError.message);
    }

    return {
      granted: true,
      key: availableKey.key_code,
    };
  } catch (err) {
    console.error('[geo-missionary] Error claiming key:', err);
    return {
      granted: false,
      reason: 'error',
      error: err instanceof Error ? err.message : 'Unknown error',
    };
  }
}
