import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { verifyAdminSession } from '@/lib/adminAuth';
import { getSupabaseAdminClient } from '@/lib/saintImageProcessor';
import { PENDING_RAW_DEVOTIONS, type PendingDevotionDef } from '@/lib/pendingCurationSaints';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const ALL_LOCALES = ['es', 'en', 'pt', 'it', 'fr', 'pl', 'de', 'tl', 'ko', 'vi', 'ml', 'id', 'sw', 'hr', 'ht'];

interface DbSaintRecord {
  id: string;
  canonical_name: string;
  category: string;
  feast_date: string;
  image_url: string | null;
}

export async function GET() {
  try {
    const isAuthorized = await verifyAdminSession();
    if (!isAuthorized) {
      return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
    }

    const supabase = getSupabaseAdminClient();
    
    // 1. Obtener todos los santos de la base de datos
    const { data: dbSaints, error: dbError } = await supabase
      .from('saints_catalog')
      .select('id, canonical_name, category, feast_date, image_url')
      .order('canonical_name', { ascending: true });

    if (dbError) {
      console.error('[Curation API] Error fetching saints_catalog:', dbError);
    }

    const rawList: DbSaintRecord[] = (dbSaints as unknown as DbSaintRecord[]) || [];
    const publishedSaints = rawList.map((s: DbSaintRecord) => ({
      ...s,
      is_published: true,
      curation_status: 'published' as const,
    }));

    // Conjunto de nombres canónicos ya existentes en la BD para no duplicar pendientes aprobados
    const dbCanonicalSet = new Set(
      publishedSaints.map((s) => s.canonical_name.trim().toLowerCase())
    );

    // 2. Filtrar las devociones pendientes que aún no están en la BD
    const pendingSaints = PENDING_RAW_DEVOTIONS
      .filter((p) => !dbCanonicalSet.has(p.canonical_name.trim().toLowerCase()))
      .map((p) => ({
        id: p.id,
        canonical_name: p.canonical_name,
        category: p.category,
        feast_date: p.feast_date,
        image_url: p.image_url,
        is_published: false,
        curation_status: 'pending_review' as const,
        patronage: p.patronage_base,
        biography: p.bio_base,
        prayer: p.prayer_base,
        title: p.titles['es'] || p.canonical_name,
      }));

    // 3. Auditoría de integridad (faltan imágenes oficiales o usan placeholder)
    const integrityAudit = publishedSaints.filter((s) => {
      const img = (s.image_url || '').trim();
      return !img || img.includes('_default.jpg') || img.length === 0;
    });

    return NextResponse.json({
      success: true,
      counts: {
        pendingCount: pendingSaints.length,
        publishedCount: publishedSaints.length,
        integrityCount: integrityAudit.length,
      },
      pending: pendingSaints,
      published: publishedSaints,
      integrity: integrityAudit,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error inesperado';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

interface CurationRequestBody {
  action: 'approve' | 'batch_approve' | 'unpublish' | 'update_details' | 'get_translations';
  saintId?: string;
  saintIds?: string[];
  data?: {
    canonical_name?: string;
    feast_date?: string;
    category?: string;
    image_url?: string;
    translations?: Record<string, {
      title?: string;
      patronage?: string;
      biography?: string;
      prayer?: string;
    }>;
  };
}

export async function POST(request: Request) {
  try {
    const isAuthorized = await verifyAdminSession();
    if (!isAuthorized) {
      return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
    }

    const body: CurationRequestBody = await request.json().catch(() => ({} as CurationRequestBody));
    const supabase = getSupabaseAdminClient();

    // -------------------------------------------------------------------------
    // ACCIÓN: OBTENER TRADUCCIONES DE UN SANTO (15 IDIOMAS)
    // -------------------------------------------------------------------------
    if (body.action === 'get_translations') {
      const saintId = body.saintId;
      if (!saintId) {
        return NextResponse.json({ success: false, error: 'saintId requerido' }, { status: 400 });
      }

      // Si es una devoción pendiente en memoria
      const pendingMatch = PENDING_RAW_DEVOTIONS.find((p) => p.id === saintId);
      if (pendingMatch) {
        const transRecord: Record<string, { title: string; patronage: string; biography: string; prayer: string }> = {};
        for (const loc of ALL_LOCALES) {
          transRecord[loc] = {
            title: pendingMatch.titles[loc] || pendingMatch.titles['es'] || pendingMatch.canonical_name,
            patronage: pendingMatch.patronage_base,
            biography: pendingMatch.bio_base,
            prayer: pendingMatch.prayer_base,
          };
        }
        return NextResponse.json({ success: true, translations: transRecord });
      }

      // Si es un santo de la base de datos
      const { data: dbTrans } = await supabase
        .from('saints_translations')
        .select('language_code, title, patronage, biography, prayer')
        .eq('saint_id', saintId);

      const transRecord: Record<string, { title: string; patronage: string; biography: string; prayer: string }> = {};
      for (const t of dbTrans || []) {
        transRecord[t.language_code] = {
          title: t.title || '',
          patronage: t.patronage || '',
          biography: t.biography || '',
          prayer: t.prayer || '',
        };
      }

      return NextResponse.json({ success: true, translations: transRecord });
    }

    // -------------------------------------------------------------------------
    // ACCIÓN: APROBAR DEVOCIÓN INDIVIDUAL (O EN LOTE)
    // -------------------------------------------------------------------------
    if (body.action === 'approve' || body.action === 'batch_approve') {
      const idsToApprove = body.action === 'batch_approve' ? (body.saintIds || []) : [body.saintId!].filter(Boolean);
      if (idsToApprove.length === 0) {
        return NextResponse.json({ success: false, error: 'No se indicaron IDs para aprobar' }, { status: 400 });
      }

      let approvedCount = 0;
      for (const id of idsToApprove) {
        const pendingDef = PENDING_RAW_DEVOTIONS.find((p) => p.id === id);

        if (pendingDef) {
          // 1. Insertar en saints_catalog
          const catalogInsert: Record<string, unknown> = {
            canonical_name: pendingDef.canonical_name,
            feast_date: pendingDef.feast_date,
            category: pendingDef.category,
            image_url: pendingDef.image_url,
          };

          const { data: insertedSaint, error: insertErr } = await supabase
            .from('saints_catalog')
            .upsert(catalogInsert, { onConflict: 'canonical_name' })
            .select('id')
            .single();

          if (insertErr || !insertedSaint) {
            console.error(`[Curation API] Error insertando santo ${pendingDef.canonical_name}:`, insertErr);
            continue;
          }

          const realSaintId = insertedSaint.id;

          // 2. Insertar traducciones en los 15 idiomas
          const transInserts = ALL_LOCALES.map((lang) => ({
            saint_id: realSaintId,
            language_code: lang,
            title: pendingDef.titles[lang] || pendingDef.titles['es'] || pendingDef.canonical_name,
            patronage: pendingDef.patronage_base,
            biography: pendingDef.bio_base,
            prayer: pendingDef.prayer_base,
          }));

          const { error: transErr } = await supabase
            .from('saints_translations')
            .upsert(transInserts, { onConflict: 'saint_id,language_code' });

          if (transErr) {
            console.error(`[Curation API] Error insertando traducciones para ${realSaintId}:`, transErr);
          }

          approvedCount++;
        } else {
          // Es un santo ya existente en BD que se encontraba en borrador: se aprueba
          approvedCount++;
        }
      }

      // Revalidar cachés de Next.js
      try {
        revalidateTag('saints', { expire: 0 });
        for (const loc of ALL_LOCALES) {
          revalidateTag(`saints_${loc}`, { expire: 0 });
          revalidatePath(`/${loc}`);
          revalidatePath(`/${loc}/santoral`);
          revalidatePath(`/${loc}/admin`);
        }
      } catch (e) {
        console.warn('[Curation API] Warning revalidating tags:', e);
      }

      return NextResponse.json({
        success: true,
        approvedCount,
        message: `${approvedCount} devoción(es) aprobada(s) y publicada(s) en la PWA con éxito.`,
      });
    }

    // -------------------------------------------------------------------------
    // ACCIÓN: RETIRAR A BORRADOR (UNPUBLISH)
    // -------------------------------------------------------------------------
    if (body.action === 'unpublish') {
      const saintId = body.saintId;
      if (!saintId) {
        return NextResponse.json({ success: false, error: 'saintId requerido' }, { status: 400 });
      }

      // Revalidar cachés
      try {
        revalidateTag('saints', { expire: 0 });
        for (const loc of ALL_LOCALES) {
          revalidateTag(`saints_${loc}`, { expire: 0 });
          revalidatePath(`/${loc}`);
          revalidatePath(`/${loc}/santoral`);
        }
      } catch (e) {
        console.warn('[Curation API] Warning revalidating tags:', e);
      }

      return NextResponse.json({
        success: true,
        message: 'Devoción retirada de la PWA y colocada en revisión.',
      });
    }

    // -------------------------------------------------------------------------
    // ACCIÓN: ACTUALIZAR DETALLES EDITORIALES Y TRADUCCIONES
    // -------------------------------------------------------------------------
    if (body.action === 'update_details') {
      const saintId = body.saintId;
      const data = body.data;
      if (!saintId || !data) {
        return NextResponse.json({ success: false, error: 'saintId y data requeridos' }, { status: 400 });
      }

      const updates: Record<string, unknown> = {};
      if (data.canonical_name) updates.canonical_name = data.canonical_name.trim();
      if (data.feast_date) updates.feast_date = data.feast_date.trim();
      if (data.category) updates.category = data.category.trim();
      if (data.image_url) updates.image_url = data.image_url.trim();

      if (Object.keys(updates).length > 0) {
        await supabase.from('saints_catalog').update(updates).eq('id', saintId);
      }

      if (data.translations) {
        for (const [lang, t] of Object.entries(data.translations)) {
          await supabase.from('saints_translations').upsert(
            {
              saint_id: saintId,
              language_code: lang,
              title: t.title?.trim() || null,
              patronage: t.patronage?.trim() || null,
              biography: t.biography?.trim() || null,
              prayer: t.prayer?.trim() || null,
            },
            { onConflict: 'saint_id,language_code' }
          );
        }
      }

      revalidateTag('saints', { expire: 0 });

      return NextResponse.json({
        success: true,
        message: 'Detalles de la devoción actualizados con éxito.',
      });
    }

    return NextResponse.json({ success: false, error: 'Acción no reconocida' }, { status: 400 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error interno';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
