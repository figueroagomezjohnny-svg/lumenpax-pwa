/**
 * Fuente Única de Verdad para Locales e Idiomas en LumenPax (Antigravity 2.0)
 *
 * Idiomas vivos de interfaz: 15 idiomas
 * Latín ('la'): Conmutador litúrgico exclusivo de oraciones (Rosario, Novenas, Devocionario).
 */

export const SUPPORTED_LOCALES = [
  'es', // Español
  'en', // English
  'pt', // Português
  'it', // Italiano
  'fr', // Français
  'pl', // Polski
  'de', // Deutsch
  'tl', // Tagalog (Filipino)
  'ml', // മലയാളം (Malayalam - India / Kerala Syro-Malabar / Malankara)
  'id', // Bahasa Indonesia
  'vi', // Tiếng Việt
  'ko', // 한국어 (Korean)
  'sw', // Kiswahili (África Oriental: Kenya, Tanzania, Uganda, RDC)
  'hr', // Hrvatski (Croata)
  'ht', // Kreyòl Ayisyen (Criollo Haitiano)
] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export type LiturgicalLocale = SupportedLocale | 'la';

export const DEFAULT_LOCALE: SupportedLocale = 'es';

export const LOCALE_NAMES: Record<SupportedLocale, string> = {
  es: 'Español',
  en: 'English',
  pt: 'Português',
  it: 'Italiano',
  fr: 'Français',
  pl: 'Polski',
  de: 'Deutsch',
  tl: 'Tagalog',
  ml: 'മലയാളം',
  id: 'Bahasa Indonesia',
  vi: 'Tiếng Việt',
  ko: '한국어',
  sw: 'Kiswahili',
  hr: 'Hrvatski',
  ht: 'Kreyòl Ayisyen',
};

export const LOCALE_FLAGS: Record<SupportedLocale, string> = {
  es: '🇪🇸',
  en: '🇺🇸',
  pt: '🇧🇷',
  it: '🇮🇹',
  fr: '🇫🇷',
  pl: '🇵🇱',
  de: '🇩🇪',
  tl: '🇵🇭',
  ml: '🇮🇳',
  id: '🇮🇩',
  vi: '🇻🇳',
  ko: '🇰🇷',
  sw: '🇰🇪',
  hr: '🇭🇷',
  ht: '🇭🇹',
};

/**
 * Nombres de referencia en Español para claridad administrativa y ecuménica.
 */
export const LOCALE_SPANISH_NAMES: Record<SupportedLocale, string> = {
  es: 'Español',
  en: 'Inglés',
  pt: 'Portugués',
  it: 'Italiano',
  fr: 'Francés',
  de: 'Alemán',
  pl: 'Polaco',
  hr: 'Croata',
  tl: 'Tagalo (Filipino)',
  id: 'Indonesio',
  vi: 'Vietnamita',
  ko: 'Coreano',
  ml: 'Malayalam (India)',
  sw: 'Suajili (África Oriental)',
  ht: 'Criollo Haitiano',
};

/**
 * Orden litúrgico y armónico para selectores visuales:
 * 3 filas balanceadas de 5 columnas (15 idiomas sin espacios vacíos).
 * - Fila 1: Principales lenguas de tradición católica occidental y americana.
 * - Fila 2: Europa central, eslava y sudeste asiático.
 * - Fila 3: Lejano oriente, rito siro-malabar, África subsahariana y el Caribe.
 */
export const ORDERED_LOCALES: readonly SupportedLocale[] = [
  'es', // Español
  'en', // English
  'pt', // Português
  'it', // Italiano
  'fr', // Français
  'de', // Deutsch
  'pl', // Polski
  'hr', // Hrvatski
  'tl', // Tagalog
  'id', // Bahasa Indonesia
  'vi', // Tiếng Việt
  'ko', // 한국어
  'ml', // മലയാളം
  'sw', // Kiswahili
  'ht', // Kreyòl Ayisyen
] as const;

export function isSupportedLocale(locale: unknown): locale is SupportedLocale {
  return typeof locale === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(locale);
}

export function isLiturgicalLocale(locale: unknown): locale is LiturgicalLocale {
  return typeof locale === 'string' && (locale === 'la' || isSupportedLocale(locale));
}

export const SITE_ORIGIN = 'https://www.lumenpax.org';

/**
 * Construye canonical y enlaces hreflang (15 idiomas + x-default) sobre www.lumenpax.org.
 */
export function buildLocaleAlternates(locale: string, subPath: string = ''): {
  canonical: string;
  languages: Record<string, string>;
} {
  const safeLocale = isSupportedLocale(locale) ? locale : DEFAULT_LOCALE;
  const cleanSubPath = subPath && !subPath.startsWith('/') ? `/${subPath}` : subPath;
  const languages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    languages[loc] = `${SITE_ORIGIN}/${loc}${cleanSubPath}`;
  }
  languages['x-default'] = `${SITE_ORIGIN}/${DEFAULT_LOCALE}${cleanSubPath}`;
  return {
    canonical: `${SITE_ORIGIN}/${safeLocale}${cleanSubPath}`,
    languages,
  };
}
