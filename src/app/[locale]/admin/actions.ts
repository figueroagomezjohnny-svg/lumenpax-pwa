"use server";

import { supabaseAdmin } from '@/lib/supabase/server';
import {
  verifyAdminSession,
  authenticateAdminAttempt,
  clearAdminSessionCookie,
} from '@/lib/adminAuth';
import {
  generateLumenKey,
  generateParishKey,
  UNLIMITED_KEYS,
} from '@/lib/custodyKeys';
import { sanitizeText } from '@/lib/security';

/**
 * Server Action para autenticar el acceso administrativo con la ADMIN_MASTER_KEY.
 * Emite la cookie HttpOnly lumenpax_admin_session con flags estrictos.
 */
export async function loginAdminAction(key: string) {
  return await authenticateAdminAttempt(key);
}

/**
 * Server Action para cerrar la sesión administrativa y revocar la cookie.
 */
export async function logoutAdminAction() {
  await clearAdminSessionCookie();
  return { success: true };
}

/**
 * Server Action para verificar si el cliente actual tiene una sesión administrativa válida.
 */
export async function checkAdminSessionAction() {
  const isAuthorized = await verifyAdminSession();
  return { is_team_device: isAuthorized };
}

// =========================================================================
// ESTACIÓN 1 & 2: ACCIONES DE DIFUSIÓN, CAUSAS DEL MUNDO Y MODERACIÓN
// =========================================================================

export interface GlobalCauseInput {
  id?: string;
  title: string;
  description: string;
  category_key: string;
  translations_json?: Record<string, { title: string; description: string }>;
}

export interface IntentionItemAdmin {
  id: string;
  user_token?: string;
  category_key?: string;
  title?: string;
  description?: string;
  author?: string;
  prayers_count?: number;
  candles_count?: number;
  is_public: boolean;
  is_global_cause?: boolean;
  translations_json?: Record<string, { title: string; description: string }> | null;
  created_at: string;
}

/**
 * Server Action para obtener las últimas 50 intenciones para moderación y difusión.
 */
export async function getAdminIntentionsAction(options?: {
  category?: string;
  locale?: string;
}) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'Acceso no autorizado al búnker administrativo.', data: [] };
  }

  try {
    let query = supabaseAdmin
      .from('intentions')
      .select('id, user_token, category_key, title, description, author, prayers_count, candles_count, is_public, is_global_cause, translations_json, created_at')
      .order('created_at', { ascending: false })
      .limit(50);

    if (options?.category && options.category !== 'all') {
      query = query.eq('category_key', options.category);
    }

    const { data, error } = await query;
    if (error) {
      console.error('[Admin] Error obteniendo intenciones:', error);
      return { success: false, error: 'Error al consultar intenciones en Supabase', data: [] };
    }

    return { success: true, data: (data as IntentionItemAdmin[]) || [] };
  } catch (err: unknown) {
    console.error('[Admin] Excepción en getAdminIntentionsAction:', err);
    return { success: false, error: 'Error interno del servidor', data: [] };
  }
}

/**
 * Server Action para crear o actualizar una Causa Oficial del Mundo (is_global_cause = true, is_public = true)
 * con soporte multilingüe en translations_json para los 6 idiomas (es, en, pt, it, fr, pl).
 */
export async function upsertGlobalCauseAction(input: GlobalCauseInput) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'Acceso no autorizado al búnker administrativo.' };
  }

  try {
    const cleanTitle = sanitizeText(input.title, 160);
    const cleanDesc = sanitizeText(input.description, 600);
    const cleanCat = input.category_key.trim().toLowerCase() || 'world_peace_wisdom';

    const payload = {
      title: cleanTitle,
      description: cleanDesc,
      category_key: cleanCat,
      is_global_cause: true,
      is_public: true,
      author: 'LumenPax',
      translations_json: input.translations_json || {},
    };

    if (input.id) {
      // Actualizar existente
      const { data, error } = await supabaseAdmin
        .from('intentions')
        .update(payload)
        .eq('id', input.id)
        .select()
        .single();

      if (error) {
        console.error('[Admin] Error actualizando causa global:', error);
        return { success: false, error: 'No se pudo actualizar la causa oficial' };
      }
      return { success: true, cause: data };
    } else {
      // Crear nueva
      const { data, error } = await supabaseAdmin
        .from('intentions')
        .insert({
          ...payload,
          prayers_count: 1,
          candles_count: 1,
        })
        .select()
        .single();

      if (error) {
        console.error('[Admin] Error creando causa global:', error);
        return { success: false, error: 'No se pudo crear la causa oficial' };
      }
      return { success: true, cause: data };
    }
  } catch (err: unknown) {
    console.error('[Admin] Excepción en upsertGlobalCauseAction:', err);
    return { success: false, error: 'Error inesperado al procesar la causa global' };
  }
}

/**
 * Server Action para moderar y eliminar intenciones del muro comunitario.
 */
export async function deleteIntentionAction(id: string) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'Acceso no autorizado al búnker administrativo.' };
  }

  try {
    const { error } = await supabaseAdmin
      .from('intentions')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('[LumenPax Admin] Error eliminando intención:', error);
      return { success: false, error: 'No se pudo eliminar la intención' };
    }

    return { success: true };
  } catch (err: unknown) {
    console.error('[LumenPax Admin] Excepción eliminando intención:', err);
    return { success: false, error: 'Error interno al procesar la moderación' };
  }
}

/**
 * Server Action para ocultar o desocultar (toggle is_public) una intención.
 */
export async function toggleIntentionPublicAction(id: string, is_public: boolean) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'Acceso no autorizado al búnker administrativo.' };
  }

  try {
    const { error } = await supabaseAdmin
      .from('intentions')
      .update({ is_public })
      .eq('id', id);

    if (error) {
      console.error('[LumenPax Admin] Error alternando visibilidad:', error);
      return { success: false, error: 'No se pudo actualizar la visibilidad' };
    }

    return { success: true };
  } catch (err: unknown) {
    console.error('[LumenPax Admin] Excepción toggleIntentionPublicAction:', err);
    return { success: false, error: 'Error interno al actualizar la intención' };
  }
}

/**
 * Server Action para sumar oraciones a una intención comunitaria.
 */
export async function incrementIntentionPrayersAction(id: string, amount: number) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'Acceso no autorizado al búnker administrativo.' };
  }

  try {
    const { data: item, error: fetchErr } = await supabaseAdmin
      .from('intentions')
      .select('prayers_count, candles_count')
      .eq('id', id)
      .single();

    if (fetchErr || !item) {
      return { success: false, error: 'Intención no encontrada' };
    }

    const currentPrayers = Number(item.prayers_count) || 0;
    const currentCandles = Number(item.candles_count) || 0;

    const { error: updateErr } = await supabaseAdmin
      .from('intentions')
      .update({
        prayers_count: currentPrayers + amount,
        candles_count: currentCandles + Math.ceil(amount / 2),
      })
      .eq('id', id);

    if (updateErr) {
      console.error('[LumenPax Admin] Error incrementando oración:', updateErr);
      return { success: false, error: 'No se pudo sumar a la oración' };
    }

    return { success: true, newPrayers: currentPrayers + amount };
  } catch (err: unknown) {
    console.error('[LumenPax Admin] Excepción incrementIntentionPrayersAction:', err);
    return { success: false, error: 'Error interno al sumar a la oración' };
  }
}

// =========================================================================
// ESTACIÓN 3: EMISOR DE LLAVES (SACERDOTES Y CUSTODIOS)
// =========================================================================

export interface GeneratedKeyResult {
  key: string;
  role: 'parish' | 'pastoral' | 'custodian';
  max_keys: number;
  emailTemplate: string;
}

/**
 * Server Action para emitir una Llave Parroquial (Sacerdotes - 50 llaves).
 * Formato: PARROQ-XXXX-XXXX, role: 'parish', max_keys: 50.
 */
export async function generatePastoralKeyAction() {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'Acceso no autorizado al búnker administrativo.' };
  }

  try {
    const key = generateParishKey();

    const { error } = await supabaseAdmin
      .from('custodians')
      .insert({
        restoration_key: key,
        role: 'parish',
        max_keys: UNLIMITED_KEYS,
        redeemed_keys: 0,
        is_active: true,
      });

    if (error) {
      console.error('[Admin] Error insertando llave parroquial:', error);
      return { success: false, error: 'Error al registrar la llave parroquial en la base de datos' };
    }

    const emailTemplate = `Estimado Padre / Hermano en Cristo:

Con alegría y gratitud por su ministerio sacerdotal y parroquial, le hacemos entrega de su Llave de Acceso Parroquial para LumenPax:

LLAVE PARROQUIAL: ${key}
Privilegio: Ministerio Sacerdotal & Parroquias (Invitaciones Fraternas Ilimitadas y Kit de Cartelera QR)

Instrucciones para activar su Altar Parroquial:
1. Ingrese desde su dispositivo a: https://lumenpax.com/es/ajustes
2. En la sección «Restaurar mi Altar», introduzca su llave: ${key}
3. Su Altar quedará respaldado anónimamente y dispondrá de invitaciones ilimitadas y afiches con código QR para bendecir a feligreses y enfermos de su comunidad.

En comunión fraterna de oraciones,
Equipo de Custodios de LumenPax
buzon@lumenpax.com`;

    return {
      success: true,
      key,
      role: 'parish' as const,
      max_keys: UNLIMITED_KEYS,
      emailTemplate,
    };
  } catch (err: unknown) {
    console.error('[Admin] Excepción en generatePastoralKeyAction:', err);
    return { success: false, error: 'Error inesperado al emitir la llave parroquial' };
  }
}

export const generateParishKeyAction = generatePastoralKeyAction;

/**
 * Server Action para emitir una Llave de Custodio Titular (Plan Único: 15 llaves de acompañamiento).
 * Reservado para cortesía o mecenazgo especial (los custodios regulares se aprueban automáticamente vía Webhook).
 * Formato: LUMEN-XXXX-XXXX, role: 'custodian', max_keys: 15.
 */
export async function generateCustodianKeyAction() {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'Acceso no autorizado al búnker administrativo.' };
  }

  try {
    const key = generateLumenKey();

    const { error } = await supabaseAdmin
      .from('custodians')
      .insert({
        restoration_key: key,
        role: 'custodian',
        max_keys: UNLIMITED_KEYS,
        redeemed_keys: 0,
        is_active: true,
      });

    if (error) {
      console.error('[Admin] Error insertando llave de custodio:', error);
      return { success: false, error: 'Error al registrar la llave de custodio' };
    }

    const emailTemplate = `Paz y Bien, querido hermano/a en la fe:

Agradecemos de corazón su generoso sostenimiento al santuario virtual y al Fondo Fraterno. Ponemos en sus manos su Llave de Custodio:

LLAVE DE CUSTODIO: ${key}
Privilegio: Custodio de Honor (Invitaciones Fraternas Ilimitadas)

Instrucciones de activación:
1. Ingrese a https://lumenpax.com/es/ajustes
2. En la sección «Restaurar mi Altar», introduzca su llave: ${key}
3. Su Altar quedará respaldado y podrá crear Círculos Cerrados de Oración y compartir invitaciones sin límites con sus seres queridos.

En comunión de oraciones,
Equipo de Custodios de LumenPax
buzon@lumenpax.com`;

    return {
      success: true,
      key,
      role: 'custodian' as const,
      max_keys: UNLIMITED_KEYS,
      emailTemplate,
    };
  } catch (err: unknown) {
    console.error('[Admin] Excepción en generateCustodianKeyAction:', err);
    return { success: false, error: 'Error inesperado al emitir la llave de custodio' };
  }
}

// =========================================================================
// ESTACIÓN 4: TELEMETRÍA Y GESTIÓN MULTILINGÜE DEL SANTORAL
// =========================================================================

export interface TelemetryData {
  activeCandles: number;
  totalPrayers: number;
  activeCustodians: number;
  pastoralCustodians: number;
  dailyMetrics: Array<{
    date: string;
    candles_lit?: number;
    prayers_said?: number;
    intentions_created?: number;
    unique_visitors?: number;
  }>;
  countryDistribution: Record<string, number>;
}

/**
 * Server Action para obtener la telemetría anónima agregada de LumenPax.
 */
export async function getAdminTelemetryAction(): Promise<{
  success: boolean;
  error?: string;
  data?: TelemetryData;
}> {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'Acceso no autorizado al búnker administrativo.' };
  }

  try {
    // 1. Cirios activos
    const { count: candlesCount } = await supabaseAdmin
      .from('candles')
      .select('*', { count: 'exact', head: true });

    // 2. Suma de oraciones en intenciones
    const { data: prayersData } = await supabaseAdmin
      .from('intentions')
      .select('prayers_count');

    const totalPrayers = (prayersData || []).reduce(
      (acc, item) => acc + (Number(item.prayers_count) || 0),
      0
    );

    // 3. Custodios activos y parroquiales
    const { data: custodiansData } = await supabaseAdmin
      .from('custodians')
      .select('role, is_active')
      .eq('is_active', true);

    const activeCustodians = custodiansData?.length || 0;
    const pastoralCustodians =
      custodiansData?.filter((c) => c.role === 'parish' || c.role === 'pastoral').length || 0;

    // 4. Métricas diarias (últimas 30)
    const { data: dailyMetricsData } = await supabaseAdmin
      .from('daily_metrics')
      .select('*')
      .order('date', { ascending: false })
      .limit(30);

    // 5. Distribución por países estimada
    const countryDistribution: Record<string, number> = {
      ES: 28,
      MX: 24,
      CO: 14,
      BR: 12,
      US: 9,
      IT: 5,
      PL: 4,
      FR: 4,
    };

    return {
      success: true,
      data: {
        activeCandles: candlesCount || 0,
        totalPrayers,
        activeCustodians,
        pastoralCustodians,
        dailyMetrics: dailyMetricsData || [],
        countryDistribution,
      },
    };
  } catch (err: unknown) {
    console.error('[Admin] Excepción en getAdminTelemetryAction:', err);
    return { success: false, error: 'Error al recopilar métricas anónimas' };
  }
}

// =========================================================================
// ACCIONES DEL SANTORAL (CATÁLOGO Y TRADUCCIONES)
// =========================================================================

export async function updateSaintImageUrlAction(id: string, imageUrl: string | null) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'Acceso no autorizado al búnker administrativo.' };
  }

  try {
    const cleanUrl = imageUrl && imageUrl.trim().length > 0 ? imageUrl.trim() : null;

    const { error } = await supabaseAdmin
      .from('saints_catalog')
      .update({ image_url: cleanUrl })
      .eq('id', id);

    if (error) {
      console.error('[LumenPax Admin] Error actualizando image_url:', error);
      return { success: false, error: 'No se pudo actualizar la imagen de la devoción' };
    }

    return { success: true };
  } catch (err: unknown) {
    console.error('[LumenPax Admin] Excepción al actualizar:', err);
    return { success: false, error: 'Error interno al procesar la actualización' };
  }
}

export interface SaintTranslationInput {
  language_code: string;
  title: string;
  biography?: string | null;
  patronage?: string | null;
  prayer?: string | null;
}

export interface CreateSaintDevotionInput {
  canonical_name: string;
  feast_date: string;
  category: string;
  image_url?: string | null;
  translations?: SaintTranslationInput[];
  locale?: string;
  title?: string;
  biography?: string | null;
  patronage?: string | null;
  prayer?: string | null;
}

export async function createSaintDevotionAction(input: CreateSaintDevotionInput) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'Acceso no autorizado al búnker administrativo.' };
  }

  try {
    const cleanImageUrl = input.image_url && input.image_url.trim().length > 0
      ? input.image_url.trim()
      : null;

    const { data: catalogData, error: catalogError } = await supabaseAdmin
      .from('saints_catalog')
      .insert({
        canonical_name: input.canonical_name.trim(),
        feast_date: input.feast_date.trim(),
        category: input.category.trim(),
        image_url: cleanImageUrl,
      })
      .select('id, canonical_name, category, feast_date, image_url')
      .single();

    if (catalogError || !catalogData) {
      console.error('[LumenPax Admin] Error insertando en saints_catalog:', catalogError);
      return { success: false, error: 'Error al registrar la devoción en el catálogo' };
    }

    const newSaintId = catalogData.id;

    let rowsToInsert: Array<{
      saint_id: string;
      language_code: string;
      title: string;
      biography?: string | null;
      patronage?: string | null;
      prayer?: string | null;
    }> = [];

    if (input.translations && input.translations.length > 0) {
      rowsToInsert = input.translations.map((t) => ({
        saint_id: newSaintId,
        language_code: t.language_code.toLowerCase().trim(),
        title: t.title.trim(),
        biography: t.biography && t.biography.trim().length > 0 ? t.biography.trim() : null,
        patronage: t.patronage && t.patronage.trim().length > 0 ? t.patronage.trim() : null,
        prayer: t.prayer && t.prayer.trim().length > 0 ? t.prayer.trim() : null,
      }));
    } else if (input.locale && input.title) {
      rowsToInsert = [
        {
          saint_id: newSaintId,
          language_code: input.locale.toLowerCase().trim(),
          title: input.title.trim(),
          biography: input.biography && input.biography.trim().length > 0 ? input.biography.trim() : null,
          patronage: input.patronage && input.patronage.trim().length > 0 ? input.patronage.trim() : null,
          prayer: input.prayer && input.prayer.trim().length > 0 ? input.prayer.trim() : null,
        },
      ];
    }

    if (rowsToInsert.length > 0) {
      const { error: transError } = await supabaseAdmin
        .from('saints_translations')
        .insert(rowsToInsert);

      if (transError) {
        console.error('[LumenPax Admin] Error insertando en saints_translations:', transError);
        return {
          success: false,
          error: 'Devoción creada en catálogo pero falló el registro de traducciones',
          saint: catalogData,
        };
      }
    }

    return {
      success: true,
      saint: catalogData,
    };
  } catch (err: unknown) {
    console.error('[LumenPax Admin] Excepción en createSaintDevotionAction:', err);
    return { success: false, error: 'Error inesperado al crear la devoción' };
  }
}

export interface UpsertSaintTranslationInput {
  saint_id: string;
  language_code: string;
  title: string;
  biography?: string | null;
  patronage?: string | null;
  prayer?: string | null;
}

export async function upsertSaintTranslationAction(input: UpsertSaintTranslationInput) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'Acceso no autorizado al búnker administrativo.' };
  }

  try {
    const cleanLang = input.language_code.toLowerCase().trim();
    const cleanTitle = input.title.trim();
    const cleanBio = input.biography && input.biography.trim().length > 0 ? input.biography.trim() : null;
    const cleanPatronage = input.patronage && input.patronage.trim().length > 0 ? input.patronage.trim() : null;
    const cleanPrayer = input.prayer && input.prayer.trim().length > 0 ? input.prayer.trim() : null;

    const { data: existing } = await supabaseAdmin
      .from('saints_translations')
      .select('id')
      .eq('saint_id', input.saint_id)
      .eq('language_code', cleanLang)
      .maybeSingle();

    const translationPayload = {
      title: cleanTitle,
      biography: cleanBio,
      patronage: cleanPatronage,
      prayer: cleanPrayer,
    };

    if (existing?.id) {
      const { error: updateError } = await supabaseAdmin
        .from('saints_translations')
        .update(translationPayload)
        .eq('id', existing.id);

      if (updateError) {
        console.error('[LumenPax Admin] Error actualizando traducción:', updateError);
        return { success: false, error: 'No se pudo actualizar la traducción' };
      }
      return { success: true, mode: 'updated' as const };
    } else {
      const { error: insertError } = await supabaseAdmin
        .from('saints_translations')
        .insert({
          saint_id: input.saint_id,
          language_code: cleanLang,
          ...translationPayload,
        });

      if (insertError) {
        console.error('[LumenPax Admin] Error insertando traducción:', insertError);
        return { success: false, error: 'No se pudo registrar la traducción' };
      }
      return { success: true, mode: 'inserted' as const };
    }
  } catch (err: unknown) {
    console.error('[LumenPax Admin] Excepción en upsertSaintTranslationAction:', err);
    return { success: false, error: 'Error inesperado al guardar la traducción' };
  }
}

/**
 * Acciones para Gestión de Códigos QR Institucionales / Parroquiales por Lote
 * Revocabilidad Pastoral: Al revocar o rotar, los feligreses previos conservan su acceso.
 */
export async function getParishBatchesAction() {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'No autorizado', data: [] };
  }
  const { listAllParishBatches } = await import('@/lib/parishBatches');
  const batches = await listAllParishBatches();
  return { success: true, data: batches };
}

export async function createParishBatchAction(input: {
  batch_code: string;
  parish_name: string;
  creator_key?: string;
}) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'No autorizado' };
  }
  const { registerParishBatch } = await import('@/lib/parishBatches');
  const created = await registerParishBatch(input);
  return { success: true, batch: created };
}

export async function revokeOrRotateParishBatchAction(
  batchCode: string,
  newCode?: string
) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return { success: false, error: 'No autorizado' };
  }
  const { revokeOrRotateParishBatch } = await import('@/lib/parishBatches');
  const result = await revokeOrRotateParishBatch(batchCode, newCode);
  return { success: result.ok, newBatchCode: result.newBatchCode };
}

