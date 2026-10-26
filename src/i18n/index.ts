/**
 * Fuente Única de Verdad para Locales e Idiomas en LumenPax
 *
 * Idiomas vivos de interfaz: 8 idiomas (es, en, pt, it, fr, pl, de, tl)
 * Latín ('la'): Conmutador litúrgico exclusivo de oraciones (Rosario, Novenas, Devocionario).
 */

export const SUPPORTED_LOCALES = ['es', 'en', 'pt', 'it', 'fr', 'pl', 'de', 'tl'] as const;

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
};

export function isSupportedLocale(locale: unknown): locale is SupportedLocale {
  return typeof locale === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(locale);
}

export function isLiturgicalLocale(locale: unknown): locale is LiturgicalLocale {
  return typeof locale === 'string' && (locale === 'la' || isSupportedLocale(locale));
}
