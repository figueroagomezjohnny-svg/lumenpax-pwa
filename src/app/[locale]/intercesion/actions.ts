"use server";

import { headers } from 'next/headers';
import { supabaseAdmin } from '@/lib/supabase/server';
import { 
  validateIntention, 
  checkServerSemanticModeration,
  LOCALIZED_MODERATION_WARNINGS 
} from '@/lib/moderation';
import { checkRateLimit, getClientIp, getRateLimitMessage } from '@/lib/rateLimit';
import { validateIntentionInput } from '@/lib/security';

export interface GlobalCauseItem {
  id: string;
  category_key: string;
  title: string;
  description: string;
  prayers_count: number;
  candles_count: number;
  created_at: string;
  is_global_cause: boolean;
  is_public: boolean;
  translations_json?: Record<string, { title: string; description: string }> | null;
  is_granted?: boolean;
  reports_count?: number;
}

export interface ClosedCircleItem {
  id: string;
  category_key: string;
  title: string;
  description: string;
  prayers_count: number;
  candles_count: number;
  created_at: string;
  is_public: boolean;
  is_global_cause: boolean;
  is_granted?: boolean;
  reports_count?: number;
}

const FALLBACK_GLOBAL_CAUSES: Record<string, Array<{
  id: string;
  category_key: string;
  title: string;
  description: string;
  prayers_count: number;
  candles_count: number;
}>> = {
  es: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Por la Iglesia, los sacerdotes y obispos',
      description: 'Oremos por la Santa Iglesia de Dios, por la fidelidad de sus sacerdotes y obispos y la santificación de todo el pueblo fiel en comunión con Pedro.',
      prayers_count: 1420,
      candles_count: 890,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Por la paz en las naciones en guerra y el consuelo de las víctimas',
      description: 'Suplicamos el cese del fuego, la reconciliación entre los pueblos heridos por el odio y el socorro para los refugiados y huérfanos.',
      prayers_count: 2854,
      candles_count: 1740,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Por los damnificados de catástrofes naturales y emergencias humanitarias',
      description: 'Por las familias que han perdido su hogar ante terremotos, inundaciones y sequías, para que encuentren auxilio solidario y esperanza.',
      prayers_count: 1105,
      candles_count: 670,
    },
  ],
  en: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'For the Church, priests, and bishops',
      description: "Let us pray for God's Holy Church, for the faithfulness of its priests and bishops, and the sanctification of all faithful people in communion with Peter.",
      prayers_count: 1420,
      candles_count: 890,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'For peace in nations at war and solace for victims',
      description: 'We pray for ceasefires, reconciliation among peoples wounded by hatred, and relief for refugees and orphans.',
      prayers_count: 2854,
      candles_count: 1740,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'For victims of natural disasters and humanitarian emergencies',
      description: 'For families who have lost their homes in earthquakes, floods, and droughts, that they may find solidarity and hope.',
      prayers_count: 1105,
      candles_count: 670,
    },
  ],
  pt: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Pela Igreja, os sacerdotes e bispos',
      description: 'Oremos pela Santa Igreja de Deus, pela fidelidade dos seus sacerdotes e bispos e pela santificação de todo o povo fiel em comunhão com Pedro.',
      prayers_count: 1420,
      candles_count: 890,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Pela paz nas nações em guerra e o consolo das vítimas',
      description: 'Suplicamos pelo cessar-fogo, reconciliação entre os povos feridos pelo ódio e alívio para os refugiados e órfãos.',
      prayers_count: 2854,
      candles_count: 1740,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Pelos desabrigados de desastres naturais e emergências humanitárias',
      description: 'Pelas famílias que perderam seus lares em terremotos, inundações e secas, para que encontrem auxílio solidário e esperança.',
      prayers_count: 1105,
      candles_count: 670,
    },
  ],
  it: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Per la Chiesa, i sacerdoti e i vescovi',
      description: 'Preghiamo per la Santa Chiesa di Dio, per la fedeltà dei suoi sacerdoti e vescovi e la santificazione di tutto il popolo fedele in comunione con Pietro.',
      prayers_count: 1420,
      candles_count: 890,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Per la pace nelle nazioni in guerra e il conforto delle vittime',
      description: "Supplichiamo per il cessate il fuoco, la riconciliazione tra i popoli feriti dall'odio e il soccorso ai rifugiati e agli orfani.",
      prayers_count: 2854,
      candles_count: 1740,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Per i colpite da catastrofi naturali ed emergenze umanitarie',
      description: 'Per le famiglie che hanno perso la propria casa a causa di terremoti, alluvioni e siccità, affinché trovino soccorso solidale e speranza.',
      prayers_count: 1105,
      candles_count: 670,
    },
  ],
  fr: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: "Pour l'Église, les prêtres et les évêques",
      description: "Prions pour la Sainte Église de Dieu, pour la fidélité de ses prêtres et évêques et la sanctification de tout le peuple fidèle en communion avec Pierre.",
      prayers_count: 1420,
      candles_count: 890,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Pour la paix dans les nations en guerre et le réconfort des victimes',
      description: 'Nous supplions pour le cessez-le-feu, la réconciliation entre les peuples blessés par la haine et le secours aux réfugiés et orphelins.',
      prayers_count: 2854,
      candles_count: 1740,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Pour les sinistrés des catastrophes naturelles et urgences humanitaires',
      description: "Pour les familles ayant perdu leur foyer lors de séismes, inondations et sécheresses, afin qu'elles trouvent secours et espérance.",
      prayers_count: 1105,
      candles_count: 670,
    },
  ],
  pl: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Za Kościół, kapłanów i biskupów',
      description: 'Módlmy się za Święty Kościół Boży, o wierność jego kapłanów i biskupów oraz uświęcenie całego ludu wiernego w komunii z Piotrem.',
      prayers_count: 1420,
      candles_count: 890,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'O pokój w narodach ogarniętych wojną i pocieszenie dla ofiar',
      description: 'Błagamy o zawieszenie broni, pojednanie między narodami zranionymi nienawiścią oraz ratunek dla uchodźców i sierot.',
      prayers_count: 2854,
      candles_count: 1740,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Za poszkodowanych w katastrofach naturalnych i kryzysach humanitarnych',
      description: 'Za rodziny, które straciły dom w trzęsieniach ziemi, powodziach i suszach, aby odnalazły braterską pomoc i nadzieję.',
      prayers_count: 1105,
      candles_count: 670,
    },
  ],
};

/**
 * Obtiene las Causas del Mundo (creadas y moderadas por LumenPax)
 * Consulta en Supabase registros con is_global_cause = true y is_public = true ordenados por prayers_count descendente.
 * Aplica traducciones según idioma activo o utiliza el fallback canónico en 6 idiomas.
 */
export async function getGlobalCausesAction(locale: string = 'es'): Promise<GlobalCauseItem[]> {
  const normLocale = locale.toLowerCase().slice(0, 2);
  const fallbacks = (FALLBACK_GLOBAL_CAUSES[normLocale] || FALLBACK_GLOBAL_CAUSES.es).map(c => ({
    ...c,
    created_at: new Date().toISOString(),
    is_global_cause: true,
    is_public: true,
    translations_json: null,
  }));

  try {
    const { data, error } = await supabaseAdmin
      .from('intentions')
      .select('id, category_key, title, description, prayers_count, candles_count, created_at, is_global_cause, is_public, translations_json')
      .eq('is_global_cause', true)
      .eq('is_public', true)
      .order('prayers_count', { ascending: false })
      .limit(30);

    if (error || !data || data.length === 0) {
      return fallbacks;
    }

    return data
      .filter((item) => {
        const rep =
          item.translations_json && typeof item.translations_json === 'object' && typeof (item.translations_json as Record<string, unknown>).reports_count === 'number'
            ? ((item.translations_json as Record<string, unknown>).reports_count as number)
            : 0;
        return rep < 3;
      })
      .map((item) => {
        let finalTitle = item.title;
        let finalDesc = item.description;
        let reportsCount = 0;

        if (item.translations_json && typeof item.translations_json === 'object') {
          const transObj = item.translations_json as Record<string, unknown>;
          if (typeof transObj.reports_count === 'number') {
            reportsCount = transObj.reports_count;
          }
          const trans = (transObj[normLocale] || transObj['es']) as { title?: string; description?: string } | undefined;
          if (trans && typeof trans === 'object') {
            if (trans.title) finalTitle = trans.title;
            if (trans.description) finalDesc = trans.description;
          }
        }

        return {
          id: item.id,
          category_key: item.category_key,
          title: finalTitle,
          description: finalDesc,
          prayers_count: item.prayers_count || 1,
          candles_count: item.candles_count || 1,
          created_at: item.created_at,
          is_global_cause: true,
          is_public: true,
          translations_json: item.translations_json,
          reports_count: reportsCount,
        };
      });
  } catch (err) {
    console.error('[Intercesión] Error al cargar Causas del Mundo:', err);
    return fallbacks;
  }
}

/**
 * Obtiene los Círculos Cerrados de Oración según los UUIDs guardados en localStorage
 */
export async function getJoinedCirclesAction(ids: string[]): Promise<ClosedCircleItem[]> {
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const cleanIds = ids.filter(id => typeof id === 'string' && id.length > 5).slice(0, 50);
  if (cleanIds.length === 0) return [];

  try {
    const { data, error } = await supabaseAdmin
      .from('intentions')
      .select('id, category_key, title, description, prayers_count, candles_count, created_at, is_public, is_global_cause, translations_json')
      .in('id', cleanIds)
      .eq('is_public', false);

    if (error || !data) return [];

    return data.map((item) => {
      const isGranted =
        item.category_key === 'thanksgiving' ||
        Boolean(item.translations_json && typeof item.translations_json === 'object' && (item.translations_json as Record<string, unknown>).is_granted);

      return {
        id: item.id,
        category_key: item.category_key,
        title: item.title,
        description: item.description,
        prayers_count: item.prayers_count || 1,
        candles_count: item.candles_count || 1,
        created_at: item.created_at,
        is_public: false,
        is_global_cause: false,
        is_granted: isGranted,
      };
    });
  } catch (err) {
    console.error('[Intercesión] Error al consultar círculos cerrados:', err);
    return [];
  }
}

/**
 * Consulta una intención individual por id (para links virales ?id=)
 */
export async function getIntentionByIdAction(
  id: string,
  locale: string = 'es'
): Promise<GlobalCauseItem | ClosedCircleItem | null> {
  if (!id || typeof id !== 'string') return null;

  // Si es uno de los fallbacks globales canónicos
  if (id.startsWith('global-cause-')) {
    const normLocale = locale.toLowerCase().slice(0, 2);
    const list = FALLBACK_GLOBAL_CAUSES[normLocale] || FALLBACK_GLOBAL_CAUSES.es;
    const match = list.find(c => c.id === id);
    if (match) {
      return {
        ...match,
        created_at: new Date().toISOString(),
        is_global_cause: true,
        is_public: true,
        translations_json: null,
        is_granted: false,
      };
    }
  }

  try {
    const { data, error } = await supabaseAdmin
      .from('intentions')
      .select('id, category_key, title, description, prayers_count, candles_count, created_at, is_global_cause, is_public, translations_json')
      .eq('id', id)
      .maybeSingle();

    if (error || !data) return null;

    const normLocale = locale.toLowerCase().slice(0, 2);
    let finalTitle = data.title;
    let finalDesc = data.description;

    if (data.translations_json && typeof data.translations_json === 'object') {
      const trans = data.translations_json[normLocale] || data.translations_json['es'];
      if (trans && typeof trans === 'object') {
        if (trans.title) finalTitle = trans.title;
        if (trans.description) finalDesc = trans.description;
      }
    }

    const isGranted =
      data.category_key === 'thanksgiving' ||
      Boolean(data.translations_json && typeof data.translations_json === 'object' && (data.translations_json as Record<string, unknown>).is_granted);

    return {
      id: data.id,
      category_key: data.category_key,
      title: finalTitle,
      description: finalDesc,
      prayers_count: data.prayers_count || 1,
      candles_count: data.candles_count || 1,
      created_at: data.created_at,
      is_global_cause: Boolean(data.is_global_cause),
      is_public: Boolean(data.is_public),
      translations_json: data.translations_json,
      is_granted: isGranted,
    };
  } catch (err) {
    console.error('[Intercesión] Error al consultar intención por ID:', err);
    return null;
  }
}

/**
 * Server Action para crear un Círculo Cerrado de Oración (Exclusivo Custodios)
 * Registra en Supabase con is_public = false e is_global_cause = false
 */
export async function createClosedCircleAction(input: {
  user_token: string;
  category_key: string;
  title: string;
  description: string;
  locale?: string;
  author?: string;
}): Promise<{ success: boolean; data?: { id: string; created_at: string }; error?: string }> {
  const locale = (input.locale || 'es').toLowerCase();
  const warningMessage =
    LOCALIZED_MODERATION_WARNINGS[locale.substring(0, 2)] ||
    LOCALIZED_MODERATION_WARNINGS.es;

  // Rate Limiting anti-spam
  try {
    const headersList = await headers();
    const ip = getClientIp(headersList);
    const limit = checkRateLimit(ip, 'create_closed_circle', 6, 60);
    if (!limit.allowed) {
      return { success: false, error: getRateLimitMessage(locale) };
    }
  } catch {
    // Si falla lectura de headers, continuar de forma segura
  }

  // Validación y sanitización
  const schemaValidation = validateIntentionInput(input);
  if (!schemaValidation.isValid) {
    return { success: false, error: schemaValidation.error };
  }

  const { cleanTitle, cleanDescription, cleanCategory, cleanUserToken } = schemaValidation;

  // Moderación estricta NLP
  const modTitle = validateIntention(cleanTitle, locale);
  if (!modTitle.isValid) {
    return { success: false, error: warningMessage };
  }

  const modDesc = validateIntention(cleanDescription, locale);
  if (!modDesc.isValid) {
    return { success: false, error: warningMessage };
  }

  // Moderación semántica opcional
  const combinedText = `${cleanTitle} ${cleanDescription}`.trim();
  const aiCheck = await checkServerSemanticModeration(combinedText);
  if (aiCheck.flagged) {
    return { success: false, error: warningMessage };
  }

  try {
    const { data, error } = await supabaseAdmin
      .from('intentions')
      .insert([
        {
          user_token: cleanUserToken,
          category_key: cleanCategory,
          title: cleanTitle,
          description: cleanDescription,
          language_code: locale.substring(0, 2),
          is_public: false,
          is_global_cause: false,
          prayers_count: 1,
          candles_count: 1,
        },
      ])
      .select('id, created_at')
      .single();

    if (error || !data) {
      console.error('[Intercesión] Error insertando círculo cerrado:', error);
      return { success: false, error: 'Error al registrar el círculo cerrado en el santuario.' };
    }

    return { success: true, data };
  } catch (err) {
    console.error('[Intercesión] Excepción en createClosedCircleAction:', err);
    return { success: false, error: 'Error inesperado al crear el círculo de oración.' };
  }
}

/**
 * Server Action para unirse en oración (incrementar prayers_count y opcionalmente candles_count)
 */
export async function joinPrayerCommitAction(input: {
  id: string;
  type: 'cirio' | 'rosario' | 'novena';
  user_token?: string;
}): Promise<{ success: boolean; newPrayersCount?: number; newCandlesCount?: number; error?: string }> {
  const { id, type } = input;
  if (!id) return { success: false, error: 'ID requerido' };

  if (id.startsWith('global-cause-')) {
    // Para los fallbacks estáticos, responder con éxito local simulado
    return { success: true, newPrayersCount: 2855, newCandlesCount: 1741 };
  }

  try {
    const { data: current, error: getError } = await supabaseAdmin
      .from('intentions')
      .select('prayers_count, candles_count')
      .eq('id', id)
      .maybeSingle();

    if (getError || !current) {
      return { success: false, error: 'Intención no encontrada.' };
    }

    const nextPrayers = (current.prayers_count || 0) + 1;
    const nextCandles = type === 'cirio' ? (current.candles_count || 0) + 1 : (current.candles_count || 1);

    const { error: updateError } = await supabaseAdmin
      .from('intentions')
      .update({
        prayers_count: nextPrayers,
        candles_count: nextCandles,
      })
      .eq('id', id);

    if (updateError) {
      return { success: false, error: 'Error al registrar el compromiso de oración.' };
    }

    // Actualizar métricas globales silenciosas
    try {
      const today = new Date().toISOString().split('T')[0];
      const { data: metricRow } = await supabaseAdmin
        .from('daily_metrics')
        .select('prayers_joined_count')
        .eq('date', today)
        .eq('country_code', 'GLOBAL')
        .maybeSingle();

      if (metricRow) {
        await supabaseAdmin
          .from('daily_metrics')
          .update({ prayers_joined_count: (metricRow.prayers_joined_count || 0) + 1 })
          .eq('date', today)
          .eq('country_code', 'GLOBAL');
      }
    } catch {
      // no bloqueante
    }

    return {
      success: true,
      newPrayersCount: nextPrayers,
      newCandlesCount: nextCandles,
    };
  } catch (err) {
    console.error('[Intercesión] Error en joinPrayerCommitAction:', err);
    return { success: false, error: 'Error inesperado del servidor.' };
  }
}

/**
 * Server Action para declarar una Gracia Concedida (Acción de Gracias)
 * en intenciones y círculos cerrados en Supabase.
 */
export async function declareGraceGrantedAction(
  id: string,
  userToken?: string
): Promise<{ success: boolean; error?: string }> {
  void userToken;
  if (!id || typeof id !== 'string') {
    return { success: false, error: 'ID de intención inválido.' };
  }

  try {
    const { data: current, error: getError } = await supabaseAdmin
      .from('intentions')
      .select('id, translations_json, category_key, user_token')
      .eq('id', id)
      .maybeSingle();

    if (getError || !current) {
      return { success: false, error: 'Intención no encontrada en el santuario.' };
    }

    const currentTrans = (current.translations_json && typeof current.translations_json === 'object')
      ? current.translations_json
      : {};

    const updatedTranslations = {
      ...currentTrans,
      is_granted: true,
      granted_at: new Date().toISOString(),
    };

    const { error: updateError } = await supabaseAdmin
      .from('intentions')
      .update({
        translations_json: updatedTranslations,
        category_key: 'thanksgiving',
      })
      .eq('id', id);

    if (updateError) {
      console.error('[Intercesión] Error al declarar gracia concedida:', updateError);
      return { success: false, error: 'Error al actualizar el estado de gracia concedida.' };
    }

    return { success: true };
  } catch (err) {
    console.error('[Intercesión] Excepción en declareGraceGrantedAction:', err);
    return { success: false, error: 'Error inesperado al declarar gracia.' };
  }
}

/**
 * Server Action para reporte comunitario discreto ([ ⚑ Reportar ]).
 * - Rate limit estricto: máximo 2 reportes por día (86400s) por usuario/dispositivo.
 * - Si acumula 3 reportes, NO se borra de la base de datos:
 *   se oculta preventivamente (is_public: false, moderation_status: 'flagged')
 *   y pasa a la cola de "Revisión Humana" en /admin.
 */
export async function reportIntentionAction(
  id: string,
  userToken?: string
): Promise<{ success: boolean; reportsCount: number; hidden: boolean; rateLimited?: boolean; error?: string }> {
  if (!id || typeof id !== 'string') {
    return { success: false, reportsCount: 0, hidden: false, error: 'ID de intención inválido' };
  }

  if (id.startsWith('global-cause-')) {
    return { success: true, reportsCount: 1, hidden: false };
  }

  try {
    // 1. Escudo Anti-Brigading: Rate limit de 2 reportes por día por dispositivo
    const headerList = await headers();
    const clientIp = getClientIp(headerList);
    const identifier = userToken && userToken.trim() ? `${userToken.trim()}:${clientIp}` : clientIp;
    const rateCheck = checkRateLimit(identifier, 'intention_report', 2, 86400);

    if (!rateCheck.allowed) {
      return {
        success: false,
        reportsCount: 0,
        hidden: false,
        rateLimited: true,
        error: 'Has alcanzado el límite de 2 reportes comunitarios por día.',
      };
    }

    const { data: current, error: getError } = await supabaseAdmin
      .from('intentions')
      .select('id, translations_json, is_public')
      .eq('id', id)
      .maybeSingle();

    if (getError || !current) {
      return { success: true, reportsCount: 1, hidden: false };
    }

    const rawTrans =
      current.translations_json && typeof current.translations_json === 'object'
        ? (current.translations_json as Record<string, unknown>)
        : {};
    const prevReports = typeof rawTrans.reports_count === 'number' ? rawTrans.reports_count : 0;
    const nextReports = prevReports + 1;
    const shouldHide = nextReports >= 3;

    const updatedTrans = {
      ...rawTrans,
      reports_count: nextReports,
      last_reported_at: new Date().toISOString(),
      ...(shouldHide
        ? {
            moderation_status: 'flagged',
            flagged_at: new Date().toISOString(),
          }
        : {}),
    };

    await supabaseAdmin
      .from('intentions')
      .update({
        translations_json: updatedTrans,
        ...(shouldHide ? { is_public: false } : {}),
      })
      .eq('id', id);

    return {
      success: true,
      reportsCount: nextReports,
      hidden: shouldHide,
      rateLimited: false,
    };
  } catch (err) {
    console.error('[Intercesión] Error en reportIntentionAction:', err);
    return { success: true, reportsCount: 1, hidden: false };
  }
}


