import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/adminAuth';
import { fetchAndProcessSaintImage, getSupabaseAdminClient } from '@/lib/saintImageProcessor';

export const dynamic = 'force-dynamic';
export const maxDuration = 60; // Permite procesamiento por lotes si el hosting lo soporta

interface SaintImageRequestBody {
  saintId?: string;
  canonicalName?: string;
  customImageUrl?: string;
  syncAllMissing?: boolean;
}

export async function POST(request: Request) {
  try {
    // 1. Verificación de seguridad de sesión administrativa
    const isAuthorized = await verifyAdminSession();
    if (!isAuthorized) {
      return NextResponse.json(
        { success: false, error: 'Acceso no autorizado al búnker administrativo.' },
        { status: 401 }
      );
    }

    const body: SaintImageRequestBody = await request.json().catch(() => ({}));

    // Modo 1: Sincronización masiva de santos sin imagen (invocado por el botón maestro del panel)
    if (body.syncAllMissing) {
      const supabase = getSupabaseAdminClient();
      const { data: missingSaints, error } = await supabase
        .from('saints_catalog')
        .select('id, canonical_name')
        .or('image_url.is.null,image_url.eq.')
        .order('canonical_name', { ascending: true })
        .limit(30); // Lote de hasta 30 por llamada para evitar timeouts de HTTP

      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      }

      if (!missingSaints || missingSaints.length === 0) {
        return NextResponse.json({
          success: true,
          message: 'Todos los santos ya cuentan con imagen oficial.',
          processed: 0,
          remaining: 0,
        });
      }

      let updatedCount = 0;
      let missingCount = 0;
      const details: Array<{ name: string; success: boolean; url?: string; error?: string }> = [];

      for (const s of missingSaints) {
        const res = await fetchAndProcessSaintImage(s.id, s.canonical_name);
        if (res.success && res.imageUrl) {
          updatedCount++;
          details.push({ name: s.canonical_name, success: true, url: res.imageUrl });
        } else {
          missingCount++;
          details.push({ name: s.canonical_name, success: false, error: res.error });
        }
        // Breve pausa para cumplir con la política de Wikimedia
        await new Promise((r) => setTimeout(r, 350));
      }

      // Contar restantes
      const { count: remainingCount } = await supabase
        .from('saints_catalog')
        .select('id', { count: 'exact', head: true })
        .or('image_url.is.null,image_url.eq.');

      return NextResponse.json({
        success: true,
        updatedCount,
        missingCount,
        remaining: remainingCount || 0,
        details,
        message: `Sincronizados ${updatedCount} retratos. ${remainingCount || 0} pendientes.`,
      });
    }

    // Modo 2: Procesamiento individual de un santo (búsqueda automática o URL externa provista)
    const { saintId, canonicalName, customImageUrl } = body;

    if (!saintId || typeof saintId !== 'string') {
      return NextResponse.json(
        { success: false, error: 'El parámetro "saintId" es obligatorio.' },
        { status: 400 }
      );
    }

    const name = (canonicalName || '').trim();
    const result = await fetchAndProcessSaintImage(saintId, name, customImageUrl);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'No se pudo procesar la imagen' },
        { status: 422 }
      );
    }

    return NextResponse.json({
      success: true,
      imageUrl: result.imageUrl,
      sizeKb: result.sizeKb,
      source: result.source,
      message: `Imagen recortada y optimizada exitosamente (${result.sizeKb} KB).`,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('[API /api/admin/saint-image] Error:', message);
    return NextResponse.json(
      { success: false, error: `Error interno: ${message}` },
      { status: 500 }
    );
  }
}
