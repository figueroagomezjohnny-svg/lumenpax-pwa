import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { verifyAdminSession } from '@/lib/adminAuth';
import { getSupabaseAdminClient } from '@/lib/saintImageProcessor';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const ALL_LOCALES = ['es', 'en', 'pt', 'it', 'fr', 'pl', 'de', 'tl', 'ko', 'vi', 'ml', 'id', 'sw', 'hr', 'ht'];

interface DbTranslationRow {
  language_code: string;
  title?: string | null;
  biography?: string | null;
  patronage?: string | null;
  prayer?: string | null;
}

interface DbSaintRecord {
  id: string;
  canonical_name: string;
  category: string;
  feast_date: string;
  image_url: string | null;
  is_published?: boolean | null;
  curation_status?: 'published' | 'pending_review' | 'needs_correction' | null;
  saints_translations?: DbTranslationRow[];
}

function isMissingEditorialColumnError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const e = err as { code?: string; message?: string; details?: string };
  const msg = `${e.message || ''} ${e.details || ''}`.toLowerCase();
  return (
    e.code === '42703' ||
    msg.includes('is_published') ||
    msg.includes('curation_status') ||
    msg.includes('does not exist')
  );
}

export async function GET() {
  try {
    const isAuthorized = await verifyAdminSession();
    if (!isAuthorized) {
      return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
    }

    const supabase = getSupabaseAdminClient();
    let migrationRequired = false;

    let res = await supabase
      .from('saints_catalog')
      .select(`
        id,
        canonical_name,
        category,
        feast_date,
        image_url,
        is_published,
        curation_status,
        saints_translations (
          language_code,
          title,
          biography,
          patronage,
          prayer
        )
      `)
      .order('canonical_name', { ascending: true });

    if (res.error && isMissingEditorialColumnError(res.error)) {
      migrationRequired = true;
      res = await supabase
        .from('saints_catalog')
        .select(`
          id,
          canonical_name,
          category,
          feast_date,
          image_url,
          saints_translations (
            language_code,
            title,
            biography,
            patronage,
            prayer
          )
        `)
        .order('canonical_name', { ascending: true }) as unknown as typeof res;
    }

    if (res.error) {
      console.error('[Curation API] Error fetching saints_catalog:', res.error);
      return NextResponse.json({ success: false, error: res.error.message }, { status: 500 });
    }

    const rawList: DbSaintRecord[] = (res.data as unknown as DbSaintRecord[]) || [];

    const enrich = (s: DbSaintRecord) => {
      const esTrans = s.saints_translations?.find((t) => t.language_code === 'es') || s.saints_translations?.[0];
      return {
        id: s.id,
        canonical_name: s.canonical_name,
        category: s.category,
        feast_date: s.feast_date,
        image_url: s.image_url,
        is_published: s.is_published ?? true,
        curation_status: (s.curation_status ?? 'published') as 'published' | 'pending_review' | 'needs_correction',
        title: esTrans?.title || s.canonical_name,
        patronage: esTrans?.patronage || '',
        biography: esTrans?.biography || '',
        prayer: esTrans?.prayer || '',
      };
    };

    const publishedSaints = rawList
      .filter((s) => s.is_published !== false && s.curation_status !== 'pending_review' && s.curation_status !== 'needs_correction')
      .map(enrich);

    const pendingSaints = migrationRequired
      ? []
      : rawList
          .filter((s) => s.is_published === false || s.curation_status === 'pending_review' || s.curation_status === 'needs_correction')
          .map(enrich);

    const integrityAudit = publishedSaints.filter((s) => {
      const img = (s.image_url || '').trim();
      return !img || img.includes('_default.jpg') || img.length === 0;
    });

    return NextResponse.json({
      success: true,
      migrationRequired,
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

function revalidateSaintCaches() {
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
}

export async function POST(request: Request) {
  try {
    const isAuthorized = await verifyAdminSession();
    if (!isAuthorized) {
      return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
    }

    const body: CurationRequestBody = await request.json().catch(() => ({} as CurationRequestBody));
    const supabase = getSupabaseAdminClient();

    if (body.action === 'get_translations') {
      const saintId = body.saintId;
      if (!saintId) {
        return NextResponse.json({ success: false, error: 'saintId requerido' }, { status: 400 });
      }

      const { data: dbTrans, error: transErr } = await supabase
        .from('saints_translations')
        .select('language_code, title, patronage, biography, prayer')
        .eq('saint_id', saintId);

      if (transErr) {
        return NextResponse.json({ success: false, error: transErr.message }, { status: 500 });
      }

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

    if (body.action === 'approve' || body.action === 'batch_approve') {
      const idsToApprove = body.action === 'batch_approve' ? (body.saintIds || []) : [body.saintId!].filter(Boolean);
      if (idsToApprove.length === 0) {
        return NextResponse.json({ success: false, error: 'No se indicaron IDs para aprobar' }, { status: 400 });
      }

      const { data: updated, error: updateErr } = await supabase
        .from('saints_catalog')
        .update({ is_published: true, curation_status: 'published' })
        .in('id', idsToApprove)
        .select('id');

      if (updateErr) {
        return NextResponse.json({ success: false, error: updateErr.message }, { status: 500 });
      }

      revalidateSaintCaches();

      const approvedCount = updated?.length || 0;
      return NextResponse.json({
        success: true,
        approvedCount,
        message: `${approvedCount} devoción(es) aprobada(s) y publicada(s) en la PWA con éxito.`,
      });
    }

    if (body.action === 'unpublish') {
      const saintId = body.saintId;
      if (!saintId) {
        return NextResponse.json({ success: false, error: 'saintId requerido' }, { status: 400 });
      }

      const { error: updateErr } = await supabase
        .from('saints_catalog')
        .update({ is_published: false, curation_status: 'needs_correction' })
        .eq('id', saintId);

      if (updateErr) {
        return NextResponse.json({ success: false, error: updateErr.message }, { status: 500 });
      }

      revalidateSaintCaches();

      return NextResponse.json({
        success: true,
        message: 'Devoción retirada de la PWA y colocada en revisión.',
      });
    }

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

      revalidateSaintCaches();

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
