import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { SUPPORTED_LOCALES, DEFAULT_LOCALE, type SupportedLocale } from '@/i18n'

// Mapeo oficial de códigos de país (ISO 3166-1 alpha-2) a sus idiomas correspondientes en LumenPax
const COUNTRY_TO_LOCALE: Record<string, SupportedLocale> = {
  // Español (es)
  ES: 'es', MX: 'es', CO: 'es', AR: 'es', PE: 'es', VE: 'es', CL: 'es',
  EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es',
  SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es', PR: 'es', GQ: 'es',

  // Português (pt)
  BR: 'pt', PT: 'pt', AO: 'pt', MZ: 'pt', CV: 'pt', GW: 'pt', ST: 'pt', MO: 'pt',

  // Italiano (it)
  IT: 'it', VA: 'it', SM: 'it',

  // Français (fr)
  FR: 'fr', MC: 'fr', BE: 'fr', LU: 'fr', SN: 'fr', CI: 'fr', CD: 'fr',
  CG: 'fr', CM: 'fr', MG: 'fr', ML: 'fr', BF: 'fr', NE: 'fr', GN: 'fr',
  RW: 'fr', TD: 'fr', BI: 'fr', BJ: 'fr', TG: 'fr', CF: 'fr', GA: 'fr',
  DJ: 'fr', KM: 'fr',

  // Polski (pl)
  PL: 'pl',

  // Deutsch (de)
  DE: 'de', AT: 'de', CH: 'de', LI: 'de',

  // Tagalog (tl)
  PH: 'tl',

  // Bahasa Indonesia (id)
  ID: 'id',

  // Tiếng Việt (vi)
  VN: 'vi',

  // 한국어 - Korean (ko)
  KR: 'ko',

  // Kiswahili (sw)
  KE: 'sw', TZ: 'sw', UG: 'sw',

  // Hrvatski (hr)
  HR: 'hr', BA: 'hr',

  // Kreyòl Ayisyen (ht)
  HT: 'ht',

  // Malayalam (ml) - India (especialmente Kerala / Rito Siro-Malabar y Siro-Malankara)
  // Nota: IN por defecto mapea a inglés o malayalam si se especifica en headers

  // English (en)
  US: 'en', GB: 'en', CA: 'en', AU: 'en', NZ: 'en', IE: 'en', ZA: 'en',
  JM: 'en', BS: 'en', BB: 'en', TT: 'en', GY: 'en', BZ: 'en', MT: 'en',
  SG: 'en', IN: 'en', NG: 'en', GH: 'en'
};

function getLocale(request: NextRequest): string {
  // 1. Detectar el país de conexión a través de las cabeceras GeoIP de los proveedores o edge
  const countryHeader = 
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry') ||
    request.headers.get('x-country-code') ||
    (request as unknown as { geo?: { country?: string } }).geo?.country ||
    '';

  const country = countryHeader.toUpperCase().trim();

  if (country) {
    if (COUNTRY_TO_LOCALE[country]) {
      return COUNTRY_TO_LOCALE[country];
    }
    return DEFAULT_LOCALE;
  }

  // 2. Si no hay encabezado de país (ej. desarrollo local), revisar Accept-Language del navegador
  const acceptLang = request.headers.get('accept-language');
  if (acceptLang) {
    const langs = acceptLang
      .split(',')
      .map(lang => lang.split(';')[0].trim().split('-')[0].toLowerCase());
    for (const lang of langs) {
      if ((SUPPORTED_LOCALES as readonly string[]).includes(lang)) {
        return lang;
      }
    }
  }

  // 3. Fallback a idioma por defecto (en)
  return DEFAULT_LOCALE;
}

function applySecurityHeaders(response: NextResponse, pathname: string): NextResponse {
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self), interest-cohort=()');

  const isEmbedRoute = /^\/[a-z]{2}\/embed(\/|$)/.test(pathname);
  if (isEmbedRoute) {
    response.headers.delete('X-Frame-Options');
    response.headers.set('Content-Security-Policy', 'frame-ancestors *');
  } else {
    response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  }

  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Exclusiones directas de recursos críticos, PWA, robots y audios
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/audio/') ||
    pathname === '/favicon.ico' ||
    pathname === '/manifest.json' ||
    pathname === '/robots.txt' ||
    pathname === '/sw.js'
  ) {
    return NextResponse.next();
  }

  // 2. Ignorar endpoints de API y archivos estáticos con extensión
  if (pathname.startsWith('/api') || pathname.includes('.')) {
    return applySecurityHeaders(NextResponse.next(), pathname);
  }

  // 3. Lógica de Enrutamiento e Idiomas (i18n)
  const pathnameHasLocale = SUPPORTED_LOCALES.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    return applySecurityHeaders(NextResponse.next(), pathname);
  }

  const locale = getLocale(request);
  // /la/... (latín) ya no es ruta de interfaz: se redirige al idioma detectado
  const cleanPath = pathname === '/la' || pathname.startsWith('/la/') ? pathname.slice(3) : pathname;
  request.nextUrl.pathname = `/${locale}${cleanPath}`;

  return applySecurityHeaders(NextResponse.redirect(request.nextUrl), request.nextUrl.pathname);
}

// Compatibilidad de exportación para Next.js
export const middleware = proxy
export default proxy

export const config = {
  matcher: [
    /*
     * Coincide con todas las rutas excepto:
     * - _next/static (archivos estáticos compilados)
     * - _next/image (optimización de imágenes)
     * - favicon.ico (icono)
     * - manifest.json (manifiesto PWA)
     * - sw.js (service worker PWA)
     * - audio/ (archivos de audio del rosario)
     */
    '/((?!_next/static|_next/image|favicon.ico|manifest.json|sw.js|audio/).*)',
  ],
}
