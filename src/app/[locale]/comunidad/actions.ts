"use server";

import { supabaseAdmin } from '@/lib/supabase/server';
import { 
  validateIntention, 
  checkServerSemanticModeration,
  LOCALIZED_MODERATION_WARNINGS 
} from '@/lib/moderation';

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
 * Si detecta lenguaje prohibido, evasión o intención maliciosa, devuelve 400 Bad Request y rechaza la inserción permanentemente.
 */
export async function createIntentionAction(
  input: CreateIntentionInput
): Promise<CreateIntentionResponse> {
  const locale = (input.locale || 'es').toLowerCase();
  const warningMessage =
    LOCALIZED_MODERATION_WARNINGS[locale.substring(0, 2)] ||
    LOCALIZED_MODERATION_WARNINGS.es;

  // 1. Ejecución del motor de normalización y validación semántica en Servidor
  const validation = validateIntention(input.title, input.description, locale);
  if (!validation.isValid) {
    console.warn(
      `[LumenPax Moderation] Inserción rechazada por el servidor (400 Bad Request): ${validation.reason} [${validation.matchedTerm || ''}]`
    );
    return {
      success: false,
      status: 400,
      reason: validation.reason,
      error: validation.localizedMessage || warningMessage,
    };
  }

  // 2. Comprobación opcional con API de Moderación Externa (si OPENAI_API_KEY está configurada)
  const combinedText = `${input.title} ${input.description}`.trim();
  const aiCheck = await checkServerSemanticModeration(combinedText);
  if (aiCheck.flagged) {
    console.warn(
      `[LumenPax Moderation] Inserción rechazada por IA Moderation API (400 Bad Request)`
    );
    return {
      success: false,
      status: 400,
      reason: 'ai_moderation_flag',
      error: warningMessage,
    };
  }

  // 3. Inserción en Supabase con bypass de RLS de Service Role
  try {
    const { data, error } = await supabaseAdmin
      .from('intentions')
      .insert([
        {
          user_token: input.user_token,
          category_key: input.category_key,
          title: input.title.trim(),
          description: input.description.trim(),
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
      console.error('[LumenPax Community] Error al eliminar:', deleteError);
      return { success: false, error: deleteError.message };
    }

    return { success: true };
  } catch (err: unknown) {
    console.error('[LumenPax Community] Excepción en deleteIntentionAction:', err);
    const message = err instanceof Error ? err.message : 'Error al retirar la intención';
    return { success: false, error: message };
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
  try {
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
      console.error('[LumenPax Community] Error incrementando prayers_count:', updateError);
      return { success: false, error: updateError.message };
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


