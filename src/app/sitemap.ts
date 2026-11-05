import type { MetadataRoute } from 'next';
import { SUPPORTED_LOCALES } from '@/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.lumenpax.org';

  const routes = ['', '/rezo', '/santoral', '/comunidad', '/ajustes', '/intercesion', '/novena'];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of SUPPORTED_LOCALES) {
    for (const route of routes) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' || route === '/santoral' ? 'daily' : 'weekly',
        priority: route === '' ? 1.0 : route === '/santoral' || route === '/rezo' ? 0.9 : 0.7,
      });
    }
  }

  return entries;
}
