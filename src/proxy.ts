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

/**
 * Comparación segura en tiempo constante que previene ataques de canal lateral (timing attacks).
 */
function timingSafeEqualStr(a: string, b: string): boolean {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const aLen = a.length;
  const bLen = b.length;
  let mismatch = aLen === bLen ? 0 : 1;
  const maxLen = Math.max(aLen, bLen);
  for (let i = 0; i < maxLen; i++) {
    const charA = i < aLen ? a.charCodeAt(i) : 0;
    const charB = i < bLen ? b.charCodeAt(i) : 0;
    mismatch |= charA ^ charB;
  }
  return mismatch === 0;
}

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

  // 2. CERROJO PROVISIONAL CON INTERRUPTOR (HTTP Basic Auth)
  const stagingUser = process.env.STAGING_USER;
  const stagingPassword = process.env.STAGING_PASSWORD;

  // MODO INTERRUPTOR: Solo se activa si ambas variables están definidas y no están vacías
  if (stagingUser && stagingPassword && stagingUser.trim() !== '' && stagingPassword.trim() !== '') {
    const authHeader = request.headers.get('authorization');
    let authenticated = false;

    if (authHeader && authHeader.startsWith('Basic ')) {
      try {
        const base64Credentials = authHeader.split(' ')[1] || '';
        const credentials = Buffer.from(base64Credentials, 'base64').toString('utf-8');
        const colonIndex = credentials.indexOf(':');
        if (colonIndex !== -1) {
          const user = credentials.substring(0, colonIndex);
          const password = credentials.substring(colonIndex + 1);
          
          // Comparación en tiempo constante para mitigar ataques de canal lateral (timing attacks)
          const isUserMatch = timingSafeEqualStr(user, stagingUser);
          const isPasswordMatch = timingSafeEqualStr(password, stagingPassword);
          
          if (isUserMatch && isPasswordMatch) {
            authenticated = true;
          }
        }
      } catch {
        authenticated = false;
      }
    }

    if (!authenticated) {
      return new NextResponse('Acceso restringido - Entorno privado de pruebas LumenPax', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Basic realm="LumenPax Staging Privado"',
        },
      });
    }
  }

  // 3. Ignorar endpoints de API y archivos estáticos con extensión
  if (pathname.startsWith('/api') || pathname.includes('.')) {
    return NextResponse.next();
  }

  // 4. Lógica de Enrutamiento e Idiomas (i18n)
  const pathnameHasLocale = SUPPORTED_LOCALES.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    return NextResponse.next();
  }

  const locale = getLocale(request);
  // /la/... (latín) ya no es ruta de interfaz: se redirige al idioma detectado
  const cleanPath = pathname === '/la' || pathname.startsWith('/la/') ? pathname.slice(3) : pathname;
  request.nextUrl.pathname = `/${locale}${cleanPath}`;

  return NextResponse.redirect(request.nextUrl);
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
