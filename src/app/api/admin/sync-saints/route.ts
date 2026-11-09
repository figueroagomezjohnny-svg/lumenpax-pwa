import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/adminAuth';
import { getSupabaseAdminClient } from '@/lib/saintImageProcessor';
import { CANONICAL_SAINTS_366 } from '@/lib/canonicalSaints366';
import {
  formatSaintBiography,
  formatSaintPatronage,
  formatSaintPrayer,
} from '@/lib/saints';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const LOCALES = ['es', 'en', 'pt', 'it', 'fr', 'pl', 'de', 'tl', 'ko', 'vi', 'ml', 'id', 'sw', 'hr', 'ht'];

export async function POST(request: Request) {
  try {
    const isAuthorized = await verifyAdminSession();
    if (!isAuthorized) {
      return NextResponse.json(
        { success: false, error: 'Acceso no autorizado al búnker administrativo.' },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const offset = Number(body.offset) || 0;
    const limit = Number(body.limit) || 30; // Lote seguro de 30 devociones por llamada para Vercel
    const batch = CANONICAL_SAINTS_366.slice(offset, offset + limit);

    if (batch.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'Catálogo completamente sincronizado con Supabase.',
        processed: 0,
        total: CANONICAL_SAINTS_366.length,
        nextOffset: null,
      });
    }

    const supabase = getSupabaseAdminClient();

    // 1. Obtener devociones existentes en este lote para preservar retratos ya curados
    const canonicalNames = batch.map((b) => b.canonical_name);
    const { data: existingRows } = await supabase
      .from('saints_catalog')
      .select('id, canonical_name, image_url')
      .in('canonical_name', canonicalNames);

    const existingMap = new Map<string, { id: string; image_url: string | null }>();
    if (existingRows) {
      for (const row of existingRows) {
        existingMap.set(row.canonical_name, { id: row.id, image_url: row.image_url });
      }
    }

    let updatedCount = 0;

    for (const item of batch) {
      const existing = existingMap.get(item.canonical_name);
      // Preservar retrato ya curado si existe; si no, usar el default canónico
      const resolvedImageUrl = (existing?.image_url && existing.image_url.trim().length > 0)
        ? existing.image_url
        : item.image_url;

      let saintId = existing?.id;

      if (!saintId) {
        // Insertar nuevo santo en saints_catalog
        const { data: inserted, error: insertError } = await supabase
          .from('saints_catalog')
          .insert({
            canonical_name: item.canonical_name,
            feast_date: item.feast_date,
            category: item.category,
            image_url: resolvedImageUrl,
          })
          .select('id')
          .single();

        if (insertError) {
          // Intentar resolver conflicto por si ya existía con otro id
          const { data: retryRow } = await supabase
            .from('saints_catalog')
            .select('id')
            .eq('canonical_name', item.canonical_name)
            .maybeSingle();
          saintId = retryRow?.id;
        } else {
          saintId = inserted?.id;
        }
      } else {
        // Actualizar metadatos preservando imagen oficial curada
        await supabase
          .from('saints_catalog')
          .update({
            feast_date: item.feast_date,
            category: item.category,
            image_url: resolvedImageUrl,
          })
          .eq('id', saintId);
      }

      if (!saintId) continue;

      // 2. Upsert de traducciones para los 15 idiomas vivos
      const translationRows = LOCALES.map((locale) => {
        const title = item.titles[locale] || item.titles['es'] || item.canonical_name;
        const biography = formatSaintBiography(item.id, title, item.es_bio, locale);
        const patronage = formatSaintPatronage(item.id, title, item.es_patronage, locale);
        const prayer = formatSaintPrayer(item.id, title, item.es_prayer, locale);

        return {
          saint_id: saintId,
          language_code: locale,
          title,
          biography,
          patronage,
          prayer,
        };
      });

      await supabase
        .from('saints_translations')
        .upsert(translationRows, { onConflict: 'saint_id,language_code' });

      updatedCount++;
    }

    const nextOffset = offset + batch.length < CANONICAL_SAINTS_366.length ? offset + batch.length : null;

    return NextResponse.json({
      success: true,
      processed: updatedCount,
      offset,
      limit,
      total: CANONICAL_SAINTS_366.length,
      nextOffset,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('[LumenPax] Error sincronizando santoral 366 días:', message);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
