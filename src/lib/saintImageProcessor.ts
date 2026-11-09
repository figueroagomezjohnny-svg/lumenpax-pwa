import { fetchAndProcessSaintImageCore } from './saintImageProcessorCore.mjs';

export {
  searchSaintImageUrl,
  ensureSacredArtBucket,
  processImageBuffer,
  getSupabaseAdminClient,
  WIKIMEDIA_USER_AGENT,
  STORAGE_BUCKET,
} from './saintImageProcessorCore.mjs';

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
      const { revalidateTag, revalidatePath } = await import('next/cache');
      const locales = ['es', 'en', 'pt', 'it', 'fr', 'pl', 'de', 'tl', 'ko', 'vi', 'ml', 'id', 'sw', 'hr', 'ht'];
      const tags = ['saints', 'saints_catalog', ...locales.map((l) => `saints_${l}`)];
      for (const tag of tags) {
        try {
          (revalidateTag as unknown as (t: string, p?: unknown) => void)(tag, { expire: 0 });
        } catch {
          (revalidateTag as unknown as (t: string) => void)(tag);
        }
      }
      revalidatePath('/[locale]/admin', 'page');
      revalidatePath('/[locale]/santoral', 'page');
      revalidatePath('/[locale]', 'page');
    } catch {
      // Ignorar fuera del runtime de Next.js
    }
  }

  return result;
}
