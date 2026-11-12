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

export interface CreateIntentionInput {
  user_token: string;
  category_key: string;
  title: string;
  description: string;
  locale?: string;
  author?: string;
}

export interface CreateIntentionResponse {
  success: boolean;
  status: number;
  error?: string;
  reason?: string;
  data?: { id: string; created_at: string };
}

/**
 * Server Action obligatorio para registrar peticiones con moderación estricta NLP y semántica.
 * Protegido con Rate Limiting: Máximo 5 peticiones por minuto por IP.
 * Sanitiza entradas contra XSS e inyecciones y ejecuta validación semántica en Servidor.
 */
export async function createIntentionAction(
  input: CreateIntentionInput
): Promise<CreateIntentionResponse> {
  const locale = (input.locale || 'es').toLowerCase();
  const warningMessage =
    LOCALIZED_MODERATION_WARNINGS[locale.substring(0, 2)] ||
    LOCALIZED_MODERATION_WARNINGS.es;

  // 1. Rate Limiting anti-spam (5 peticiones por minuto por IP)
  try {
    const headersList = await headers();
    const ip = getClientIp(headersList);
    const limit = checkRateLimit(ip, 'create_intention', 5, 60);
    if (!limit.allowed) {
      return {
        success: false,
        status: 429,
        error: getRateLimitMessage(locale),
      };
    }
  } catch {
    // Si falla la lectura de cabeceras en edge, continuar de forma segura
  }

  // 2. Validación de esquema y sanitización XSS estricta
  const schemaValidation = validateIntentionInput(input);
  if (!schemaValidation.isValid) {
    return {
      success: false,
      status: 400,
      error: schemaValidation.error || 'Datos de la causa no válidos.',
    };
  }

  const { cleanTitle, cleanDescription, cleanCategory, cleanUserToken } = schemaValidation;

  // 3. Ejecución del motor de normalización y validación semántica en Servidor
  const validation = validateIntention(cleanTitle, cleanDescription, locale);
  if (!validation.isValid) {
    return {
      success: false,
      status: 400,
      reason: validation.reason,
      error: validation.localizedMessage || warningMessage,
    };
  }

  // 4. Comprobación opcional con API de Moderación Externa (si OPENAI_API_KEY está configurada)
  const combinedText = `${cleanTitle} ${cleanDescription}`.trim();
  const aiCheck = await checkServerSemanticModeration(combinedText);
  if (aiCheck.flagged) {
    return {
      success: false,
      status: 400,
      reason: 'ai_moderation_flag',
      error: warningMessage,
    };
  }

  // 5. Inserción en Supabase con bypass de RLS de Service Role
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
          is_public: true,
          prayers_count: 1,
          candles_count: 1,
        },
      ])
      .select('id, created_at')
      .single();

    if (error) {
      console.error('[LumenPax Community] Error en Supabase insert:', error);
      return {
        success: false,
        status: 500,
        error: 'Error al registrar la intención en la base de datos.',
      };
    }

    return {
      success: true,
      status: 201,
      data,
    };
  } catch (err: unknown) {
    console.error('[LumenPax Community] Excepción inesperada en createIntentionAction:', err);
    return {
      success: false,
      status: 500,
      error: 'Error de servidor inesperado al procesar la intención.',
    };
  }
}

/**
 * Server Action para retirar una intención del muro comunitario.
 * Valida de forma estricta que el user_token coincida con el autor original.
 */
export async function deleteIntentionAction({
  id,
  user_token,
}: {
  id: string;
  user_token: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const headersList = await headers();
    const ip = getClientIp(headersList);
    const limit = checkRateLimit(ip, 'delete_intention', 10, 60);
    if (!limit.allowed) {
      return { success: false, error: getRateLimitMessage('es') };
    }

    if (!id || !user_token) {
      return { success: false, error: 'Parámetros insuficientes para retirar la petición.' };
    }

    // 1. Verificar titularidad en el servidor
    const { data: existing, error: checkError } = await supabaseAdmin
      .from('intentions')
      .select('id, user_token')
      .eq('id', id)
      .maybeSingle();

    if (checkError || !existing) {
      return { success: false, error: 'La petición no existe o ya fue retirada.' };
    }

    if (existing.user_token !== user_token) {
      return { success: false, error: 'No tienes autorización para retirar esta petición.' };
    }

    // 2. Eliminar de forma segura
    const { error: deleteError } = await supabaseAdmin
      .from('intentions')
      .delete()
      .eq('id', id);

    if (deleteError) {
      return { success: false, error: 'Error al retirar la petición de la base de datos.' };
    }

    return { success: true };
  } catch {
    return { success: false, error: 'Error inesperado al retirar la intención.' };
  }
}

/**
 * Server Action para unirse en oración e incrementar el contador de fieles en Supabase.
 */
export async function incrementPrayerCountAction({
  id,
  user_token,
}: {
  id: string;
  user_token?: string;
}): Promise<{ success: boolean; newCount?: number; error?: string }> {
  void user_token;
  try {
    const headersList = await headers();
    const ip = getClientIp(headersList);
    const limit = checkRateLimit(ip, 'increment_prayer', 30, 60);
    if (!limit.allowed) {
      return { success: false, error: getRateLimitMessage('es') };
    }

    if (!id) {
      return { success: false, error: 'Identificador de intención requerido.' };
    }

    // 1. Obtener conteo actual
    const { data: current, error: getError } = await supabaseAdmin
      .from('intentions')
      .select('prayers_count')
      .eq('id', id)
      .maybeSingle();

    if (getError || !current) {
      return { success: false, error: 'Intención no encontrada.' };
    }

    const nextCount = (current.prayers_count || 0) + 1;

    // 2. Incrementar contador en Supabase
    const { error: updateError } = await supabaseAdmin
      .from('intentions')
      .update({ prayers_count: nextCount })
      .eq('id', id);

    if (updateError) {
      return { success: false, error: 'Error al actualizar el contador de oración.' };
    }

    // 3. Registrar analítica silenciosa en daily_metrics si es posible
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
      } else {
        await supabaseAdmin
          .from('daily_metrics')
          .insert({
            date: today,
            country_code: 'GLOBAL',
            prayers_joined_count: 1,
            active_candles_count: 0,
          });
      }
    } catch {
      // Métrica silenciosa no bloqueante
    }

    return { success: true, newCount: nextCount };
  } catch (err: unknown) {
    console.error('[LumenPax Community] Excepción en incrementPrayerCountAction:', err);
    return { success: false, error: 'Error del servidor al unirse en oración.' };
  }
}

/**
 * Server Action para reporte comunitario discreto ([ ⚑ Reportar ]).
 * Incrementa el contador reports_count; si acumula 3 o más reportes,
 * oculta preventivamente la petición del muro público (is_public = false)
 * hasta que sea revisada por los administradores en /admin.
 */
export async function reportIntentionAction({
  id,
  user_token,
}: {
  id: string;
  user_token?: string;
}): Promise<{ success: boolean; reportsCount: number; hidden: boolean; rateLimited?: boolean; error?: string }> {
  try {
    if (!id) {
      return { success: false, reportsCount: 0, hidden: false, error: 'ID requerido.' };
    }

    // 1. Escudo Anti-Brigading: Rate limit de 2 reportes por día
    const headerList = await headers();
    const clientIp = getClientIp(headerList);
    const identifier = user_token && user_token.trim() ? `${user_token.trim()}:${clientIp}` : clientIp;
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
    console.error('[LumenPax Community] Error en reportIntentionAction:', err);
    return { success: true, reportsCount: 1, hidden: false };
  }
}



