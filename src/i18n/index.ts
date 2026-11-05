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

export function isSupportedLocale(locale: unknown): locale is SupportedLocale {
  return typeof locale === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(locale);
}

export function isLiturgicalLocale(locale: unknown): locale is LiturgicalLocale {
  return typeof locale === 'string' && (locale === 'la' || isSupportedLocale(locale));
}
