import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/adminAuth';
import { extractWikipediaImagesForSaint, type WikipediaCandidateImage } from '@/lib/wikipediaExtractor';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

interface SingleExtractBody {
  saintId?: string;
  canonicalName?: string;
  title?: string;
  customQuery?: string;
  category?: string;
}

interface BatchExtractBody {
  items?: Array<{
    saintId: string;
    canonicalName: string;
    title?: string;
    category?: string;
  }>;
}

export async function POST(request: Request) {
  try {
    const isAuthorized = await verifyAdminSession();
    if (!isAuthorized) {
      return NextResponse.json(
        { success: false, error: 'Acceso no autorizado al panel administrativo.' },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => ({}));

    // Modo por lote (Batch)
    if (Array.isArray(body.items) && body.items.length > 0) {
      const items = (body.items as BatchExtractBody['items']) || [];
      const limitedItems = items.slice(0, 25); // Limitar a 25 devociones por llamada para evitar timeout
      const results: Record<string, WikipediaCandidateImage[]> = {};

      for (const item of limitedItems) {
        if (!item.saintId || !item.canonicalName) continue;
        const candidates = await extractWikipediaImagesForSaint(item.canonicalName, {
          title: item.title,
          category: item.category,
        });
        results[item.saintId] = candidates;
        // Breve pausa para cumplir con las políticas de cortesía de Wikimedia
        await new Promise((r) => setTimeout(r, 200));
      }

      return NextResponse.json({
        success: true,
        results,
        processedCount: Object.keys(results).length,
      });
    }

    // Modo individual
    const single = body as SingleExtractBody;
    const saintName = (single.canonicalName || '').trim();

    if (!saintName) {
      return NextResponse.json(
        { success: false, error: 'Se requiere canonicalName o query para la búsqueda en Wikipedia.' },
        { status: 400 }
      );
    }

    const candidates = await extractWikipediaImagesForSaint(saintName, {
      title: single.title,
      category: single.category,
      customQuery: single.customQuery,
    });

    return NextResponse.json({
      success: true,
      saintId: single.saintId,
      candidates,
      count: candidates.length,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('[Wikipedia Extract API] Error:', message);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
