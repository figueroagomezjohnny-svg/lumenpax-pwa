/**
 * Utilidades de Sanitización Estricta, Validación de Esquemas y Prevención de Inyección / XSS
 * de Grado Producción para LumenPax.
 */

// Regex canónicos
export const KEY_FORMAT_REGEX = /^[A-Z0-9-]{6,25}$/;
export const USER_TOKEN_REGEX = /^[a-zA-Z0-9_-]{8,128}$/;

const MAX_TITLE_LENGTH = 160;
const MAX_DESCRIPTION_LENGTH = 600;
const MAX_PREFERENCES_BYTES = 4096; // 4KB

/**
 * Sanitiza una cadena de texto eliminando etiquetas HTML, scripts, iframes
 * y manejadores inline para evitar ataques XSS almacenados o reflejados.
 */
export function sanitizeText(input: unknown, maxLength?: number): string {
  if (typeof input !== 'string') return '';

  let sanitized = input
    // Eliminar etiquetas script, iframe, object, embed, style y su contenido
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    // Eliminar cualquier otra etiqueta HTML (<tag ...>)
    .replace(/<[^>]*>/g, '')
    // Eliminar javascript: pseudo-protocolos
    .replace(/javascript:/gi, '')
    // Eliminar manejadores de eventos inline (ej. onclick=...)
    .replace(/on\w+\s*=\s*["'][^"']*["']/gi, '')
    // Normalizar espacios en blanco continuos
    .replace(/\r\n/g, '\n')
    .trim();

  if (maxLength && sanitized.length > maxLength) {
    sanitized = sanitized.slice(0, maxLength).trim();
  }

  return sanitized;
}

/**
 * Valida si una llave de custodia cumple con el formato canónico [A-Z0-9-]{6,25}.
 */
export function isValidKeyFormat(key: unknown): boolean {
  if (typeof key !== 'string') return false;
  const clean = key.trim().toUpperCase();
  return KEY_FORMAT_REGEX.test(clean);
}

/**
 * Valida si un user_token cumple con el formato seguro permitido (alfanumérico, guiones).
 */
export function isValidUserToken(token: unknown): boolean {
  if (typeof token !== 'string') return false;
  return USER_TOKEN_REGEX.test(token.trim());
}

/**
 * Sanitiza y valida un user_token; si es inválido, genera uno anónimo nuevo.
 */
export function sanitizeOrCreateUserToken(rawToken: unknown): string {
  if (typeof rawToken === 'string' && isValidUserToken(rawToken)) {
    return rawToken.trim();
  }
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `anon_${crypto.randomUUID()}`;
  }
  return `anon_${Date.now()}_${Math.random().toString(36).substring(2, 10)}`;
}

/**
 * Valida y sanitiza el objeto preferences_json de forma estricta.
 * - Rechaza cualquier intento de sobreescritura de campos privilegiados (role, is_active, max_keys).
 * - Restringe a un máximo de 4KB.
 * - Solo admite las claves canónicas: patronSaintId, marianAdvocationId, morningPrayers, eveningPrayers, synced_at.
 */
export interface SanitizedPreferences {
  patronSaintId?: string;
  marianAdvocationId?: string;
  morningPrayers?: Record<string, boolean>;
  eveningPrayers?: Record<string, boolean>;
  synced_at?: string;
}

export function validateAndSanitizePreferences(
  rawPreferences: unknown
): { isValid: boolean; sanitized: SanitizedPreferences; error?: string } {
  if (!rawPreferences || typeof rawPreferences !== 'object' || Array.isArray(rawPreferences)) {
    return {
      isValid: true,
      sanitized: { synced_at: new Date().toISOString() },
    };
  }

  // Verificar tamaño en bytes (máximo 4KB)
  let serialized = '';
  try {
    serialized = JSON.stringify(rawPreferences);
  } catch {
    return { isValid: false, sanitized: {}, error: 'Objeto de preferencias no serializable.' };
  }

  if (new TextEncoder().encode(serialized).length > MAX_PREFERENCES_BYTES) {
    return {
      isValid: false,
      sanitized: {},
      error: 'El tamaño de las preferencias excede el límite de 4KB.',
    };
  }

  const rawObj = rawPreferences as Record<string, unknown>;
  const sanitized: SanitizedPreferences = {};

  // 1. patronSaintId (string, máx 64 caracteres)
  if (typeof rawObj.patronSaintId === 'string') {
    const val = sanitizeText(rawObj.patronSaintId, 64);
    if (val) sanitized.patronSaintId = val;
  }

  // 2. marianAdvocationId (string, máx 64 caracteres)
  if (typeof rawObj.marianAdvocationId === 'string') {
    const val = sanitizeText(rawObj.marianAdvocationId, 64);
    if (val) sanitized.marianAdvocationId = val;
  }

  // 3. morningPrayers (Record<string, boolean>)
  if (rawObj.morningPrayers && typeof rawObj.morningPrayers === 'object' && !Array.isArray(rawObj.morningPrayers)) {
    const morningClean: Record<string, boolean> = {};
    const entries = Object.entries(rawObj.morningPrayers as Record<string, unknown>).slice(0, 30);
    for (const [k, v] of entries) {
      const cleanKey = sanitizeText(k, 40);
      if (cleanKey) {
        morningClean[cleanKey] = Boolean(v);
      }
    }
    sanitized.morningPrayers = morningClean;
  }

  // 4. eveningPrayers (Record<string, boolean>)
  if (rawObj.eveningPrayers && typeof rawObj.eveningPrayers === 'object' && !Array.isArray(rawObj.eveningPrayers)) {
    const eveningClean: Record<string, boolean> = {};
    const entries = Object.entries(rawObj.eveningPrayers as Record<string, unknown>).slice(0, 30);
    for (const [k, v] of entries) {
      const cleanKey = sanitizeText(k, 40);
      if (cleanKey) {
        eveningClean[cleanKey] = Boolean(v);
      }
    }
    sanitized.eveningPrayers = eveningClean;
  }

  sanitized.synced_at = new Date().toISOString();

  return {
    isValid: true,
    sanitized,
  };
}

/**
 * Validador para creación de intenciones comunitarias (Server Actions).
 */
export const ALLOWED_INTENTION_CATEGORIES = new Set([
  'health',
  'thanksgiving',
  'peace_family',
  'family_peace',
  'work_needs',
  'departed',
  'vocations',
  'special',
  'church_mission',
  'world_peace_wisdom',
]);

export function validateIntentionInput(input: {
  title?: unknown;
  description?: unknown;
  category_key?: unknown;
  user_token?: unknown;
}): {
  isValid: boolean;
  cleanTitle: string;
  cleanDescription: string;
  cleanCategory: string;
  cleanUserToken: string;
  error?: string;
} {
  const cleanTitle = sanitizeText(input.title, MAX_TITLE_LENGTH);
  const cleanDescription = sanitizeText(input.description, MAX_DESCRIPTION_LENGTH);

  if (!cleanTitle || cleanTitle.length < 3) {
    return {
      isValid: false,
      cleanTitle: '',
      cleanDescription: '',
      cleanCategory: '',
      cleanUserToken: '',
      error: 'El título de la causa debe tener al menos 3 caracteres.',
    };
  }

  if (cleanTitle.length > MAX_TITLE_LENGTH) {
    return {
      isValid: false,
      cleanTitle: '',
      cleanDescription: '',
      cleanCategory: '',
      cleanUserToken: '',
      error: `El título excede el límite de ${MAX_TITLE_LENGTH} caracteres.`,
    };
  }

  if (cleanDescription.length > MAX_DESCRIPTION_LENGTH) {
    return {
      isValid: false,
      cleanTitle: '',
      cleanDescription: '',
      cleanCategory: '',
      cleanUserToken: '',
      error: `La descripción excede el límite de ${MAX_DESCRIPTION_LENGTH} caracteres.`,
    };
  }

  const rawCat = typeof input.category_key === 'string' ? input.category_key.trim().toLowerCase() : 'health';
  const cleanCategory = ALLOWED_INTENTION_CATEGORIES.has(rawCat) ? rawCat : 'health';

  const cleanUserToken = sanitizeOrCreateUserToken(input.user_token);

  return {
    isValid: true,
    cleanTitle,
    cleanDescription,
    cleanCategory,
    cleanUserToken,
  };
}

/**
 * Helper seguro para JSON.parse que nunca lanza excepciones.
 */
export function safeJsonParse<T>(json: string | null | undefined, fallback: T): T {
  if (!json || typeof json !== 'string') return fallback;
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

/**
 * Helpers seguros para localStorage a prueba de Safari Private Browsing y cuotas excedidas.
 */
export function safeLocalStorageGet(key: string, fallback: string | null = null): string | null {
  if (typeof window === 'undefined') return fallback;
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export function safeLocalStorageSet(key: string, value: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function safeLocalStorageRemove(key: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
