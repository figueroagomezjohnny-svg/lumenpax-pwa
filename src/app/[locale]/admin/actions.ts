"use server";

import { supabaseAdmin } from '@/lib/supabase/server';

/**
 * Server Action para actualizar la URL de imagen de un santo en Supabase
 * utilizando la clave de servicio con bypass de RLS si está configurada.
 */
export async function updateSaintImageUrlAction(id: string, imageUrl: string | null) {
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
  // Soporte masivo para los 6 idiomas
  translations?: SaintTranslationInput[];
  // Soporte hacia atrás
  locale?: string;
  title?: string;
  biography?: string | null;
  patronage?: string | null;
  prayer?: string | null;
}

/**
 * Server Action para insertar una nueva devoción en Supabase:
 * 1. Inserta en saints_catalog y recupera el id
 * 2. Construye el array de traducciones para los idiomas y realiza INSERT masivo en saints_translations
 */
export async function createSaintDevotionAction(input: CreateSaintDevotionInput) {
  try {
    const cleanImageUrl = input.image_url && input.image_url.trim().length > 0 
      ? input.image_url.trim() 
      : null;

    // 1. Insertar en saints_catalog
    const { data: catalogData, error: catalogError } = await supabaseAdmin
      .from('saints_catalog')
      .insert({
        canonical_name: input.canonical_name.trim(),
        feast_date: input.feast_date.trim(),
        category: input.category.trim(),
        image_url: cleanImageUrl
      })
      .select('id, canonical_name, category, feast_date, image_url')
      .single();

    if (catalogError || !catalogData) {
      console.error('[LumenPax Admin] Error insertando en saints_catalog:', catalogError);
      return { success: false, error: 'Error al registrar la devoción en el catálogo' };
    }

    const newSaintId = catalogData.id;

    // 2. Construir array de traducciones masivas
    let rowsToInsert: Array<{
      saint_id: string;
      language_code: string;
      title: string;
      biography?: string | null;
      patronage?: string | null;
      prayer?: string | null;
    }> = [];

    if (input.translations && input.translations.length > 0) {
      rowsToInsert = input.translations.map(t => ({
        saint_id: newSaintId,
        language_code: t.language_code.toLowerCase().trim(),
        title: t.title.trim(),
        biography: t.biography && t.biography.trim().length > 0 ? t.biography.trim() : null,
        patronage: t.patronage && t.patronage.trim().length > 0 ? t.patronage.trim() : null,
        prayer: t.prayer && t.prayer.trim().length > 0 ? t.prayer.trim() : null
      }));
    } else if (input.locale && input.title) {
      rowsToInsert = [{
        saint_id: newSaintId,
        language_code: input.locale.toLowerCase().trim(),
        title: input.title.trim(),
        biography: input.biography && input.biography.trim().length > 0 ? input.biography.trim() : null,
        patronage: input.patronage && input.patronage.trim().length > 0 ? input.patronage.trim() : null,
        prayer: input.prayer && input.prayer.trim().length > 0 ? input.prayer.trim() : null
      }];
    }

    // 3. Realizar un solo INSERT masivo en saints_translations
    if (rowsToInsert.length > 0) {
      const { error: transError } = await supabaseAdmin
        .from('saints_translations')
        .insert(rowsToInsert);

      if (transError) {
        console.error('[LumenPax Admin] Error insertando en saints_translations:', transError);
        return { 
          success: false, 
          error: 'Devoción creada en catálogo pero falló el registro de traducciones', 
          saint: catalogData 
        };
      }
    }

    return { 
      success: true, 
      saint: catalogData 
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

/**
 * Server Action para guardar o actualizar la traducción de un santo
 * en cualquiera de los idiomas soportados (es, en, pt, it, fr, pl, la).
 */
export async function upsertSaintTranslationAction(input: UpsertSaintTranslationInput) {
  try {
    const cleanLang = input.language_code.toLowerCase().trim();
    const cleanTitle = input.title.trim();
    const cleanBio = input.biography && input.biography.trim().length > 0 ? input.biography.trim() : null;
    const cleanPatronage = input.patronage && input.patronage.trim().length > 0 ? input.patronage.trim() : null;
    const cleanPrayer = input.prayer && input.prayer.trim().length > 0 ? input.prayer.trim() : null;

    // Verificar si ya existe traducción para este santo y este idioma
    const { data: existing } = await supabaseAdmin
      .from('saints_translations')
      .select('id')
      .eq('saint_id', input.saint_id)
      .eq('language_code', cleanLang)
      .maybeSingle();

    if (existing?.id) {
      const { error: updateError } = await supabaseAdmin
        .from('saints_translations')
        .update({
          title: cleanTitle,
          biography: cleanBio,
          patronage: cleanPatronage,
          prayer: cleanPrayer,
        })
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
          title: cleanTitle,
          biography: cleanBio,
          patronage: cleanPatronage,
          prayer: cleanPrayer,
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
 * Server Action para moderar y eliminar intenciones públicas del muro comunitario
 * utilizando la clave de servicio con bypass de RLS.
 */
export async function deleteIntentionAction(id: string) {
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


