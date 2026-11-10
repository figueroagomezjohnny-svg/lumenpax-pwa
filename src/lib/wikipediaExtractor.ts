import { WIKIMEDIA_USER_AGENT } from './saintImageProcessorCore.mjs';

export interface WikipediaCandidateImage {
  id: string;
  url: string;
  thumbUrl: string;
  title: string;
  articleTitle: string;
  articleUrl?: string;
  source: 'wikipedia_es' | 'wikipedia_en' | 'wikimedia_commons';
  isLead: boolean;
  width?: number;
  height?: number;
}

export interface ExtractOptions {
  title?: string;
  category?: string;
  customQuery?: string;
  maxCandidates?: number;
}

/**
 * Limpia y genera variantes inteligentes de nombres de santos y advocaciones
 * para maximizar la tasa de acierto en los artículos de Wikipedia.
 */
export function buildSearchQueryVariations(canonicalName: string, title?: string, customQuery?: string): string[] {
  const set = new Set<string>();

  const add = (val?: string | null) => {
    if (!val) return;
    const str = val.trim().replace(/\s+/g, ' ');
    if (str.length >= 2 && !set.has(str)) {
      set.add(str);
    }
  };

  // 1. Si el curador escribió una búsqueda personalizada, esa va de primera
  if (customQuery && customQuery.trim().length > 0) {
    add(customQuery.trim());
  }

  // 2. Procesar título localizado (español) y nombre canónico
  const inputs = [title, canonicalName].filter(Boolean) as string[];

  for (const raw of inputs) {
    add(raw);

    // Extraer texto dentro de paréntesis (ej. "Edith Stein", "Hermano Klaus", "La Chinita")
    const matchParen = raw.match(/\(([^)]+)\)/);
    if (matchParen && matchParen[1]) {
      add(matchParen[1].trim());
    }

    // Texto sin paréntesis (ej. "Santa Teresa Benedicta de la Cruz (Edith Stein)" -> "Santa Teresa Benedicta de la Cruz")
    const withoutParen = raw.replace(/\([^)]+\)/g, '').trim();
    if (withoutParen && withoutParen !== raw) {
      add(withoutParen);
    }

    // Separar por comas o guiones (ej. "San Pedro de Verona, Mártir" -> "San Pedro de Verona")
    const parts = withoutParen.split(/,|—|-/);
    if (parts.length > 1 && parts[0].trim()) {
      add(parts[0].trim());
    }

    // Conversiones marianas bidireccionales
    if (/^nuestra\s+se[nñ]ora\s+de\s+/i.test(withoutParen)) {
      add(withoutParen.replace(/^nuestra\s+se[nñ]ora\s+de\s+/i, 'Virgen de '));
    } else if (/^virgen\s+de\s+/i.test(withoutParen)) {
      add(withoutParen.replace(/^virgen\s+de\s+/i, 'Nuestra Señora de '));
    } else if (/^nuestra\s+se[nñ]ora\s+del\s+/i.test(withoutParen)) {
      add(withoutParen.replace(/^nuestra\s+se[nñ]ora\s+del\s+/i, 'Virgen del '));
    } else if (/^virgen\s+del\s+/i.test(withoutParen)) {
      add(withoutParen.replace(/^virgen\s+del\s+/i, 'Nuestra Señora del '));
    }

    // Normalización de prefijos litúrgicos en latín del Martirologio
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

    // Variante sin prefijo honorífico ("San", "Santa", "Santo", "Beato", etc.)
    const strippedHonorific = latinNormalized
      .replace(/^(san|santa|santo|santos|santas|beato|beata|los siete santos)\s+/i, '')
      .trim();
    if (strippedHonorific && strippedHonorific !== latinNormalized) {
      add(strippedHonorific);
      const subParts = strippedHonorific.split(/,|—|-/);
      if (subParts.length > 1 && subParts[0].trim()) {
        add(subParts[0].trim());
      }
    }
  }

  return Array.from(set);
}

/**
 * Extrae candidatos de imágenes de un artículo de Wikipedia en español o inglés.
 */
async function fetchImagesFromArticle(articleTitle: string, lang: 'es' | 'en' = 'es'): Promise<WikipediaCandidateImage[]> {
  try {
    const url = `https://${lang}.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      articleTitle
    )}&generator=images&gimlimit=12&prop=imageinfo&iiprop=url|mime|size&format=json`;

    const res = await fetch(url, { headers: { 'User-Agent': WIKIMEDIA_USER_AGENT } });
    if (!res.ok) return [];

    const data = await res.json();
    const pages = Object.values(data.query?.pages || {}) as Array<{
      title?: string;
      imageinfo?: Array<{ url?: string; mime?: string; size?: number }>;
    }>;

    const results: WikipediaCandidateImage[] = [];

    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info?.url) continue;

      const title = p.title || '';
      const lower = title.toLowerCase();
      const mime = (info.mime || '').toLowerCase();

      // Filtrar medios irrelevantes (diagramas, audio, banderas, mapas, etc.)
      if (
        lower.endsWith('.svg') ||
        lower.endsWith('.ogg') ||
        lower.endsWith('.pdf') ||
        lower.endsWith('.webm') ||
        lower.endsWith('.mp3')
      ) {
        continue;
      }

      if (
        lower.includes('flag') ||
        lower.includes('bandera') ||
        lower.includes('escudo') ||
        lower.includes('map') ||
        lower.includes('mapa') ||
        lower.includes('icon') ||
        lower.includes('logo') ||
        lower.includes('locator')
      ) {
        continue;
      }

      if (info.size && info.size < 18000) {
        continue; // Descartar mini-íconos de interfaz
      }

      const cleanTitle = title
        .replace(/^(Archivo|File):/i, '')
        .replace(/\.[^/.]+$/, '')
        .replace(/_/g, ' ');

      const thumbUrl = info.url.includes('/commons/')
        ? info.url.replace('/commons/', '/commons/thumb/') + '/400px-' + title.replace(/^(Archivo|File):/i, '')
        : info.url;

      results.push({
        id: `wiki-${lang}-${encodeURIComponent(title)}`,
        url: info.url,
        thumbUrl,
        title: cleanTitle,
        articleTitle,
        articleUrl: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(articleTitle.replace(/\s+/g, '_'))}`,
        source: lang === 'es' ? 'wikipedia_es' : 'wikipedia_en',
        isLead: false,
      });
    }

    return results;
  } catch {
    return [];
  }
}

/**
 * Consulta la API de resumen REST v1 de Wikipedia para una consulta específica.
 */
async function fetchSummaryForSlug(slug: string, lang: 'es' | 'en' = 'es'): Promise<{
  leadImage?: WikipediaCandidateImage;
  articleTitle?: string;
} | null> {
  try {
    const res = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slug)}`, {
      headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
    });
    if (!res.ok) return null;

    const data = await res.json();
    const fullUrl = data.originalimage?.source || data.thumbnail?.source;
    if (!fullUrl || fullUrl.toLowerCase().endsWith('.svg')) {
      return { articleTitle: data.title };
    }

    const leadImage: WikipediaCandidateImage = {
      id: `lead-${lang}-${encodeURIComponent(data.title || slug)}`,
      url: fullUrl,
      thumbUrl: data.thumbnail?.source || fullUrl,
      title: data.description ? `${data.title} — ${data.description}` : (data.title || slug),
      articleTitle: data.title || slug,
      articleUrl: data.content_urls?.desktop?.page || `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(slug)}`,
      source: lang === 'es' ? 'wikipedia_es' : 'wikipedia_en',
      isLead: true,
      width: data.originalimage?.width,
      height: data.originalimage?.height,
    };

    return { leadImage, articleTitle: data.title };
  } catch {
    return null;
  }
}

/**
 * Búsqueda difusa en el generador de búsqueda de Wikipedia para desambiguar
 */
async function searchWikipediaPages(query: string, lang: 'es' | 'en' = 'es'): Promise<Array<{ title: string; image?: string }>> {
  try {
    const url = `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      query
    )}&gsrlimit=5&prop=pageimages|info&inprop=url&piprop=original|thumbnail&pithumbsize=600&format=json`;

    const res = await fetch(url, { headers: { 'User-Agent': WIKIMEDIA_USER_AGENT } });
    if (!res.ok) return [];

    const data = await res.json();
    const pages = Object.values(data.query?.pages || {}) as Array<{
      title?: string;
      original?: { source?: string };
      thumbnail?: { source?: string };
    }>;

    return pages
      .filter((p) => p.title)
      .map((p) => ({
        title: p.title as string,
        image: p.original?.source || p.thumbnail?.source,
      }));
  } catch {
    return [];
  }
}

/**
 * Fallback a Wikimedia Commons para retratos libres
 */
async function searchWikimediaCommons(query: string): Promise<WikipediaCandidateImage[]> {
  try {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      query
    )}&gsrlimit=6&prop=imageinfo&iiprop=url|mime|size&format=json`;

    const res = await fetch(url, { headers: { 'User-Agent': WIKIMEDIA_USER_AGENT } });
    if (!res.ok) return [];

    const data = await res.json();
    const pages = Object.values(data.query?.pages || {}) as Array<{
      title?: string;
      imageinfo?: Array<{ url?: string; mime?: string; size?: number }>;
    }>;

    const list: WikipediaCandidateImage[] = [];

    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info?.url) continue;

      const title = p.title || '';
      const lower = title.toLowerCase();
      if (lower.endsWith('.svg') || lower.endsWith('.ogg') || lower.endsWith('.pdf')) continue;
      if (lower.includes('map') || lower.includes('flag') || lower.includes('escudo')) continue;

      const cleanTitle = title
        .replace(/^(Archivo|File):/i, '')
        .replace(/\.[^/.]+$/, '')
        .replace(/_/g, ' ');

      list.push({
        id: `commons-${encodeURIComponent(title)}`,
        url: info.url,
        thumbUrl: info.url,
        title: cleanTitle,
        articleTitle: 'Wikimedia Commons',
        articleUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(title)}`,
        source: 'wikimedia_commons',
        isLead: false,
      });
    }

    return list;
  } catch {
    return [];
  }
}

/**
 * Función principal para extraer todas las imágenes candidatas de Wikipedia y Commons
 * listas para revisión en el módulo de curaduría.
 */
export async function extractWikipediaImagesForSaint(
  canonicalName: string,
  options: ExtractOptions = {}
): Promise<WikipediaCandidateImage[]> {
  const { title, customQuery, maxCandidates = 8 } = options;

  const queries = buildSearchQueryVariations(canonicalName, title, customQuery);
  const candidates: WikipediaCandidateImage[] = [];
  const seenUrls = new Set<string>();
  const examinedArticles = new Set<string>();

  const addCandidate = (item: WikipediaCandidateImage) => {
    // Normalizar URL sin parámetros
    const cleanUrl = item.url.split('?')[0];
    if (seenUrls.has(cleanUrl)) return;
    seenUrls.add(cleanUrl);
    candidates.push(item);
  };

  // Fase 1: Probar resumen REST directo en Wikipedia en español para cada variación
  for (const q of queries) {
    const slug = q.replace(/\s+/g, '_');
    const summary = await fetchSummaryForSlug(slug, 'es');

    if (summary?.leadImage) {
      addCandidate(summary.leadImage);
    }

    if (summary?.articleTitle && !examinedArticles.has(summary.articleTitle)) {
      examinedArticles.add(summary.articleTitle);
      const articleImages = await fetchImagesFromArticle(summary.articleTitle, 'es');
      for (const img of articleImages) {
        addCandidate(img);
        if (candidates.length >= maxCandidates) break;
      }
    }

    if (candidates.length >= maxCandidates) break;
  }

  // Fase 2: Si hay pocos candidatos, buscar con el generador de búsqueda de Wikipedia (es)
  if (candidates.length < 3) {
    for (const q of queries.slice(0, 3)) {
      const searchPages = await searchWikipediaPages(q, 'es');

      // Filtrar páginas de estaciones de metro, colegios, etc.
      const filtered = searchPages.filter((p) => {
        const t = p.title.toLowerCase();
        return (
          !t.includes('(subte') &&
          !t.includes('estación') &&
          !t.includes('calle') &&
          !t.includes('colegio') &&
          !t.includes('película')
        );
      });

      for (const p of filtered) {
        if (!examinedArticles.has(p.title)) {
          examinedArticles.add(p.title);

          if (p.image) {
            addCandidate({
              id: `search-es-${encodeURIComponent(p.title)}`,
              url: p.image,
              thumbUrl: p.image,
              title: p.title,
              articleTitle: p.title,
              articleUrl: `https://es.wikipedia.org/wiki/${encodeURIComponent(p.title.replace(/\s+/g, '_'))}`,
              source: 'wikipedia_es',
              isLead: candidates.length === 0,
            });
          }

          const articleImgs = await fetchImagesFromArticle(p.title, 'es');
          for (const img of articleImgs) {
            addCandidate(img);
            if (candidates.length >= maxCandidates) break;
          }
        }
        if (candidates.length >= maxCandidates) break;
      }

      if (candidates.length >= 4) break;
    }
  }

  // Fase 3: Si aún hay menos de 2 candidatos, consultar Wikipedia en inglés
  if (candidates.length < 2) {
    for (const q of queries.slice(0, 2)) {
      const summaryEn = await fetchSummaryForSlug(q.replace(/\s+/g, '_'), 'en');
      if (summaryEn?.leadImage) {
        addCandidate(summaryEn.leadImage);
      }
      if (summaryEn?.articleTitle && !examinedArticles.has(summaryEn.articleTitle)) {
        examinedArticles.add(summaryEn.articleTitle);
        const enImgs = await fetchImagesFromArticle(summaryEn.articleTitle, 'en');
        for (const img of enImgs) {
          addCandidate(img);
        }
      }
      if (candidates.length >= 3) break;
    }
  }

  // Fase 4: Si no hay imágenes, buscar en Wikimedia Commons
  if (candidates.length === 0) {
    for (const q of queries.slice(0, 2)) {
      const commonsImgs = await searchWikimediaCommons(`${q} portrait`);
      for (const img of commonsImgs) {
        addCandidate(img);
        if (candidates.length >= maxCandidates) break;
      }
      if (candidates.length > 0) break;
    }
  }

  // Ordenar: primero la imagen líder (infobox), luego las demás
  return candidates.sort((a, b) => {
    if (a.isLead && !b.isLead) return -1;
    if (!a.isLead && b.isLead) return 1;
    return 0;
  });
}
