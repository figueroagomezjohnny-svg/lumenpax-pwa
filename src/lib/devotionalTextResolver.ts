import { SUPPORTED_LOCALES, type LiturgicalLocale } from '@/i18n';

export const SUPPORTED_LITURGICAL_LOCALES: readonly LiturgicalLocale[] = [
  ...SUPPORTED_LOCALES,
  'la',
] as const;

const RAW_DICTIONARY_KEY_PATTERN = /^[A-Z][A-Za-z0-9]*\.[A-Za-z0-9_]+$/;

function isValidResolvedValue<T>(value: T | undefined | null): value is T {
  if (value === undefined || value === null) return false;
  if (typeof value === 'string') {
    return normalizeDevotionalText(value) !== null;
  }
  return true;
}

/**
 * Normalizes devotional text, returning null for empty strings, literal
 * "undefined"/"null" strings, or unresolved dictionary key patterns (Namespace.key).
 */
export function normalizeDevotionalText(value: string | null | undefined): string | null {
  if (typeof value !== 'string') return null;
  const clean = value.trim();
  if (!clean) return null;
  const lower = clean.toLowerCase();
  if (lower === 'undefined' || lower === 'null') return null;
  if (RAW_DICTIONARY_KEY_PATTERN.test(clean)) return null;
  return clean;
}

/**
 * Returns the first valid normalized candidate text or the provided fallback.
 */
export function resolveDevotionalText(
  candidates: Array<string | null | undefined>,
  fallback: string
): string {
  for (const candidate of candidates) {
    const normalized = normalizeDevotionalText(candidate);
    if (normalized !== null) {
      return normalized;
    }
  }
  return fallback;
}

/**
 * Resolves a localized value from a map by exact locale (including 'la'),
 * base locale (e.g. 'es' from 'es-MX'), 'en', 'es', or the first valid value.
 */
export function resolveLocalizedMap<T = string>(
  map: Record<string, T> | undefined,
  locale: string
): T | undefined {
  if (!map) return undefined;

  const exact = locale ? map[locale] : undefined;
  if (isValidResolvedValue(exact)) return exact;

  const baseLocale = locale ? locale.split('-')[0] : '';
  if (baseLocale && baseLocale !== locale) {
    const baseValue = map[baseLocale];
    if (isValidResolvedValue(baseValue)) return baseValue;
  }

  if (isValidResolvedValue(map.en)) return map.en;
  if (isValidResolvedValue(map.es)) return map.es;

  for (const value of Object.values(map)) {
    if (isValidResolvedValue(value)) return value;
  }

  return undefined;
}

/**
 * Collapses line breaks and repeated spaces into a single-line excerpt.
 * Appends '...' only when the cleaned content exceeds maxLength.
 */
export function formatDevotionalExcerpt(
  content: string | null | undefined,
  maxLength = 140
): string | null {
  const normalized = normalizeDevotionalText(content);
  if (normalized === null) return null;

  const clean = normalized.replace(/[\r\n]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
  if (!clean) return null;

  if (clean.length <= maxLength) {
    return clean;
  }

  return `${clean.slice(0, maxLength).trimEnd()}...`;
}

/**
 * Wraps valid normalized devotional text in opening and closing quotes, or returns null.
 */
export function formatQuotedDevotionalText(
  content: string | null | undefined,
  openQuote = '«',
  closeQuote = '»'
): string | null {
  const clean = normalizeDevotionalText(content);
  if (clean === null) return null;
  return `${openQuote}${clean}${closeQuote}`;
}

/**
 * Reads section?.[key] ensuring it is non-empty and not an unresolved key,
 * falling back to a localized fallback map or string when absent.
 */
export function resolveDictionaryText(
  section: Record<string, string> | undefined,
  key: string,
  fallback: Record<string, string> | string,
  locale = 'es'
): string {
  const direct = normalizeDevotionalText(section?.[key]);
  if (direct !== null) {
    return direct;
  }

  if (typeof fallback === 'string') {
    return fallback;
  }

  return resolveLocalizedMap(fallback, locale) ?? '';
}
