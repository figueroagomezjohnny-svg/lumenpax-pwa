import {
  fetchAndProcessSaintImageCore,
  searchSaintImageUrl,
  ensureSacredArtBucket,
  processImageBuffer,
  getSupabaseAdminClient,
  WIKIMEDIA_USER_AGENT,
  STORAGE_BUCKET,
} from './saintImageProcessorCore.mjs';

export {
  searchSaintImageUrl,
  ensureSacredArtBucket,
  processImageBuffer,
  getSupabaseAdminClient,
  WIKIMEDIA_USER_AGENT,
  STORAGE_BUCKET,
};

export interface FetchAndProcessResult {
  success: boolean;
  imageUrl?: string;
  sizeKb?: number;
  source?: string;
  error?: string;
}

/**
 * Función central de búsqueda, descarga, recorte inteligente (3:4 atención al rostro),
 * optimización WEBP (< 150 KB a todo color) y persistencia en Supabase Storage.
 *
 * @param saintId UUID del santo en saints_catalog
 * @param canonicalName Nombre oficial (ej. "San José Gregorio Hernández")
 * @param customImageUrl URL manual externa opcional (ej. pegada por el administrador)
 */
export async function fetchAndProcessSaintImage(
  saintId: string,
  canonicalName: string,
  customImageUrl?: string
): Promise<FetchAndProcessResult> {
  const result = await fetchAndProcessSaintImageCore(saintId, canonicalName, customImageUrl);

  if (result.success) {
    try {
      const { revalidateTag } = await import('next/cache');
      // En Next.js 16 se especifica { expire: 0 } para purga inmediata
      (revalidateTag as unknown as (tag: string, profile?: unknown) => void)('saints', { expire: 0 });
      (revalidateTag as unknown as (tag: string, profile?: unknown) => void)('saints_catalog', { expire: 0 });
    } catch {
      // Ignorar fuera del runtime de Next.js
    }
  }

  return result;
}
