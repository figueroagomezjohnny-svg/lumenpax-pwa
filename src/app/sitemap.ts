import type { MetadataRoute } from 'next';
import { SUPPORTED_LOCALES } from '@/i18n';
import { getSaintsCatalog } from '@/lib/saints';

export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.lumenpax.org';

  const routes = [
    '',
    '/rezo',
    '/santoral',
    '/devocionario',
    '/novena',
    '/intercesion',
    '/comunidad',
    '/ajustes',
    '/legales',
    '/parroquias',
  ];

  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  // 1. Rutas principales e institucionales en los 15 idiomas oficiales
  for (const locale of SUPPORTED_LOCALES) {
    for (const route of routes) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: now,
        changeFrequency: route === '' || route === '/santoral' ? 'daily' : 'weekly',
        priority: route === '' ? 1.0 : route === '/santoral' || route === '/rezo' || route === '/parroquias' ? 0.9 : 0.7,
      });
    }
  }

  // 2. Fichas publicadas del Santoral provenientes exclusivamente de Supabase en los 15 idiomas
  const saints = await getSaintsCatalog('es');
  const seenIds = new Set<string>();
  for (const saint of saints) {
    if (!saint.id || seenIds.has(saint.id)) continue;
    seenIds.add(saint.id);

    for (const locale of SUPPORTED_LOCALES) {
      entries.push({
        url: `${baseUrl}/${locale}/santoral/${saint.id}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }
  }

  return entries;
}
