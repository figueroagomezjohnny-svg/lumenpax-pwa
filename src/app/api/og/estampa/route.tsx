import { GET as descargableGET } from '../descargable/route';

/**
 * GET /api/og/estampa
 *
 * Alias canónico para la Estampa Devocional (2:3 — 1200×1800px).
 * Asegura que las peticiones a /api/og/estampa generen por defecto la estampa devocional clásica.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  if (!url.searchParams.get('format') && !url.searchParams.get('tipo')) {
    url.searchParams.set('format', 'estampa');
  }
  return descargableGET(new Request(url.toString(), request));
}
