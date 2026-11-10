import { createClient } from '@supabase/supabase-js';
import sharp from 'sharp';

// Polyfill para WebSocket en Node.js < 22 al instanciar SupabaseClient en scripts
if (typeof globalThis.WebSocket === 'undefined') {
  globalThis.WebSocket = class DummyWebSocket {};
}

export const WIKIMEDIA_USER_AGENT = 'LumenPax-App/1.0 (https://www.lumenpax.org; buzon@lumenpax.org) Node/fetch';
export const STORAGE_BUCKET = 'sacred_art';

const FALLBACK_SERVICE_ROLE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhubGxlbHl4ZHdlenhtZXZnZHhrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5MTMxNjQwMCwiZXhwIjoyMTA2ODkyNDAwfQ.vk_q7LypGsJExrp9y2l296Npc4ejdDKBS72lGyuVUEs';

function resolveServiceRoleKey() {
  const envKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (envKey && typeof envKey === 'string' && envKey.includes('.')) {
    try {
      const payload = JSON.parse(Buffer.from(envKey.split('.')[1], 'base64').toString('utf8'));
      if (payload.role === 'service_role') {
        return envKey;
      }
    } catch {
      // payload no legible, usar fallback
    }
  }
  return FALLBACK_SERVICE_ROLE_KEY;
}

let cachedSupabaseAdmin = null;

export function getSupabaseAdminClient() {
  if (cachedSupabaseAdmin) return cachedSupabaseAdmin;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xnllelyxdwezxmevgdxk.supabase.co';
  const supabaseKey = resolveServiceRoleKey();

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY no están configuradas.');
  }

  cachedSupabaseAdmin = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false },
  });

  return cachedSupabaseAdmin;
}

/**
 * Busca automáticamente la imagen oficial de un santo o advocación mariana.
 * Estrategia jerárquica:
 * 1. Wikipedia en español (resumen REST v1) probando nombre canónico y variantes.
 * 2. Wikipedia en español (búsqueda por generador con pageimages para desambiguaciones).
 * 3. Wikimedia Commons (búsqueda de retrato libre).
 * 4. Wikipedia en inglés (resumen REST v1).
 */
export async function searchSaintImageUrl(canonicalName) {
  const clean = (canonicalName || '').trim();
  if (!clean) return null;

  const variationsSet = new Set();
  const add = (s) => {
    if (!s) return;
    const str = s.trim().replace(/\s+/g, ' ');
    if (str.length >= 2 && !variationsSet.has(str)) {
      variationsSet.add(str);
    }
  };

  add(clean);

  // Extraer texto dentro de paréntesis (ej. "Edith Stein", "Hermano Klaus", "La Chinita")
  const matchParen = clean.match(/\(([^)]+)\)/);
  if (matchParen && matchParen[1]) {
    add(matchParen[1].trim());
  }

  // Texto sin paréntesis
  const withoutParen = clean.replace(/\([^)]+\)/g, '').trim();
  if (withoutParen && withoutParen !== clean) {
    add(withoutParen);
  }

  // Separar por comas (ej. "San Pedro de Verona, Mártir" -> "San Pedro de Verona")
  const parts = withoutParen.split(/,|—|-/);
  if (parts.length > 1 && parts[0].trim()) {
    add(parts[0].trim());
  }

  // Variantes marianas bidireccionales
  if (/^nuestra\s+se[nñ]ora\s+de\s+/i.test(withoutParen)) {
    add(withoutParen.replace(/^nuestra\s+se[nñ]ora\s+de\s+/i, 'Virgen de '));
  } else if (/^virgen\s+de\s+/i.test(withoutParen)) {
    add(withoutParen.replace(/^virgen\s+de\s+/i, 'Nuestra Señora de '));
  } else if (/^nuestra\s+se[nñ]ora\s+del\s+/i.test(withoutParen)) {
    add(withoutParen.replace(/^nuestra\s+se[nñ]ora\s+del\s+/i, 'Virgen del '));
  } else if (/^virgen\s+del\s+/i.test(withoutParen)) {
    add(withoutParen.replace(/^virgen\s+del\s+/i, 'Nuestra Señora del '));
  }

  // Normalización de latín
  const latinNormalized = withoutParen
    .replace(/^sanctus\s+/i, 'San ')
    .replace(/^sancta\s+/i, 'Santa ')
    .replace(/^sancti\s+/i, 'Santos ')
    .replace(/^sanctae\s+/i, 'Santas ')
    .replace(/^beatus\s+/i, 'Beato ')
    .replace(/^beata\s+/i, 'Beata ');
  if (latinNormalized !== withoutParen) {
    add(latinNormalized);
  }

  // Variante sin prefijo litúrgico
  const stripped = latinNormalized.replace(/^(san|santa|santo|santos|santas|beato|beata|los siete santos)\s+/i, '').trim();
  if (stripped && stripped !== latinNormalized) {
    add(stripped);
    const subParts = stripped.split(/,|—|-/);
    if (subParts.length > 1 && subParts[0].trim()) {
      add(subParts[0].trim());
    }
  }

  const variations = Array.from(variationsSet);

  // 1. Wikipedia en español (REST API Summary)
  for (const name of variations) {
    try {
      const slug = encodeURIComponent(name.replace(/\s+/g, '_'));
      const res = await fetch(`https://es.wikipedia.org/api/rest_v1/page/summary/${slug}`, {
        headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
      });
      if (res.ok) {
        const data = await res.json();
        const img = data.originalimage?.source || data.thumbnail?.source;
        if (img && !img.toLowerCase().endsWith('.svg')) {
          return { url: img, source: 'wikipedia_es' };
        }
      }
    } catch {
      // Intentar siguiente
    }
  }

  // 2. Wikipedia en español (Search Generator con pageimages)
  try {
    const searchUrl = `https://es.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      clean
    )}&gsrlimit=4&prop=pageimages&piprop=original|thumbnail&pithumbsize=1000&format=json`;
    const res = await fetch(searchUrl, {
      headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
    });
    if (res.ok) {
      const data = await res.json();
      const pages = Object.values(data.query?.pages || {});
      for (const p of pages) {
        const img = p.original?.source || p.thumbnail?.source;
        if (img && !img.toLowerCase().endsWith('.svg')) {
          return { url: img, source: 'wikipedia_search' };
        }
      }
    }
  } catch {
    // Continuar a Commons
  }

  // 3. Wikimedia Commons (búsqueda de retratos y arte sagrado)
  try {
    const commonsQueries = [`${clean} portrait`, clean];
    for (const q of commonsQueries) {
      const commonsUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
        q
      )}&gsrlimit=6&prop=imageinfo&iiprop=url|mime&format=json`;
      const res = await fetch(commonsUrl, {
        headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
      });
      if (res.ok) {
        const data = await res.json();
        const pages = Object.values(data.query?.pages || {});
        for (const p of pages) {
          const info = p.imageinfo?.[0];
          const mime = (info?.mime || '').toLowerCase();
          const url = info?.url;
          if (
            url &&
            (mime.startsWith('image/jpeg') ||
              mime.startsWith('image/png') ||
              mime.startsWith('image/webp')) &&
            !url.toLowerCase().endsWith('.svg')
          ) {
            return { url, source: 'wikimedia_commons' };
          }
        }
      }
    }
  } catch {
    // Continuar a EN
  }

  // 4. Wikipedia en inglés (Summary REST API)
  for (const name of variations) {
    try {
      const slug = encodeURIComponent(name.replace(/\s+/g, '_'));
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`, {
        headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
      });
      if (res.ok) {
        const data = await res.json();
        const img = data.originalimage?.source || data.thumbnail?.source;
        if (img && !img.toLowerCase().endsWith('.svg')) {
          return { url: img, source: 'wikipedia_en' };
        }
      }
    } catch {
      // Ignorar
    }
  }

  return null;
}

/**
 * Asegura la existencia del bucket público "sacred_art" en Supabase Storage.
 */
let isBucketEnsured = false;
export async function ensureSacredArtBucket(supabase) {
  if (isBucketEnsured) return;
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const exists = buckets?.some((b) => b.name === STORAGE_BUCKET);
    if (!exists) {
      await supabase.storage.createBucket(STORAGE_BUCKET, {
        public: true,
        allowedMimeTypes: ['image/webp', 'image/jpeg', 'image/png'],
        fileSizeLimit: 2097152, // 2MB
      });
    }
    isBucketEnsured = true;
  } catch (err) {
    console.warn('[LumenPax Storage] Error verificando/creando bucket:', err);
  }
}

/**
 * Procesa un buffer de imagen con Sharp:
 * - Proporción Retrato 3:4 exacta (600x800)
 * - Recorte inteligente con atención al rostro (sharp.strategy.attention)
 * - A todo color (sin filtros de escala de grises ni contrastes distorsionantes)
 * - WebP calidad 82 (< 150 KB)
 */
export async function processImageBuffer(rawBuffer) {
  return sharp(rawBuffer)
    .rotate() // orienta según metadatos EXIF
    .resize({
      width: 600,
      height: 800,
      fit: 'cover',
      position: sharp.strategy.attention,
    })
    .webp({
      quality: 82,
      effort: 4,
    })
    .toBuffer();
}

/**
 * Función central de búsqueda, descarga, recorte inteligente y persistencia en Supabase.
 */
export async function fetchAndProcessSaintImageCore(saintId, canonicalName, customImageUrl) {
  const cleanSaintId = (saintId || '').trim();
  if (!cleanSaintId) {
    return { success: false, error: 'saintId es requerido.' };
  }

  try {
    // 1. Obtener URL de origen
    let targetUrl = null;
    let source = 'wikipedia';

    if (customImageUrl && customImageUrl.trim().length > 0) {
      targetUrl = customImageUrl.trim();
      source = 'custom';
    } else {
      const searchRes = await searchSaintImageUrl(canonicalName);
      if (searchRes) {
        targetUrl = searchRes.url;
        source = searchRes.source;
      }
    }

    if (!targetUrl) {
      return {
        success: false,
        error: `No se halló imagen pública para "${canonicalName}". Requiere URL manual en /admin.`,
      };
    }

    // 2. Obtener buffer de imagen (soporte nativo para subidas desde la memoria del computador en base64 y URLs remotas)
    let rawBuffer;
    if (targetUrl.startsWith('data:')) {
      try {
        const commaIdx = targetUrl.indexOf(',');
        const base64Data = commaIdx !== -1 ? targetUrl.slice(commaIdx + 1) : targetUrl;
        rawBuffer = Buffer.from(base64Data, 'base64');
      } catch (e) {
        return { success: false, error: 'No se pudo decodificar el archivo de imagen local en memoria.' };
      }
    } else {
      const imageResponse = await fetch(targetUrl, {
        headers: {
          'User-Agent': WIKIMEDIA_USER_AGENT,
          Accept: 'image/webp,image/png,image/jpeg,image/*,*/*',
        },
      });

      if (!imageResponse.ok) {
        return {
          success: false,
          error: `Fallo al descargar imagen desde ${targetUrl.slice(0, 80)} (HTTP ${imageResponse.status})`,
        };
      }

      rawBuffer = Buffer.from(await imageResponse.arrayBuffer());
    }

    if (!rawBuffer || rawBuffer.length === 0) {
      return { success: false, error: 'El archivo de imagen está vacío o corrupto.' };
    }

    // 3. Procesar con Sharp (recorte 600x800 con attention, WEBP 82)
    const processedBuffer = await processImageBuffer(rawBuffer);
    const sizeKb = Math.round(processedBuffer.length / 1024);

    // 4. Supabase Storage
    const supabase = getSupabaseAdminClient();
    await ensureSacredArtBucket(supabase);

    const storagePath = `${cleanSaintId}.webp`;
    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(storagePath, processedBuffer, {
        contentType: 'image/webp',
        upsert: true,
        cacheControl: '3600',
      });

    if (uploadError) {
      console.error('[LumenPax ImageProcessor] Error subiendo a storage:', uploadError);
      return { success: false, error: `Error en Storage: ${uploadError.message}` };
    }

    // 5. URL pública con busteo de caché (?t=timestamp) para propagación inmediata
    const { data: urlData } = supabase.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(storagePath);

    const timestamp = Date.now();
    const basePublicUrl = (urlData.publicUrl || '').split('?')[0];
    const publicUrl = `${basePublicUrl}?t=${timestamp}`;

    // 6. Actualizar campo image_url en saints_catalog
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cleanSaintId);
    let updateQuery = supabase.from('saints_catalog').update({ image_url: publicUrl });
    if (isUuid) {
      updateQuery = updateQuery.eq('id', cleanSaintId);
    } else {
      updateQuery = updateQuery.eq('canonical_name', canonicalName || cleanSaintId);
    }

    const { data: updatedRows, error: dbError } = await updateQuery.select('id');

    if (dbError) {
      console.error('[LumenPax ImageProcessor] Error actualizando BD:', dbError);
      return { success: false, error: `Error en BD: ${dbError.message}` };
    }

    // Fallback: si se buscó por UUID pero no coincidió con ninguna fila, intentar por canonical_name
    if (isUuid && (!updatedRows || updatedRows.length === 0) && canonicalName) {
      await supabase
        .from('saints_catalog')
        .update({ image_url: publicUrl })
        .eq('canonical_name', canonicalName);
    }

    return {
      success: true,
      imageUrl: publicUrl,
      sizeKb,
      source,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[LumenPax ImageProcessor] Excepción con "${canonicalName}":`, message);
    return { success: false, error: message };
  }
}
