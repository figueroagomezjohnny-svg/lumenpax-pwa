/**
 * Sistema de Rate Limiting Ligero y Anti-Fuerza Bruta en Memoria para LumenPax.
 * Implementa ventana deslizante (sliding window) con poda automática de expirados
 * y protección de memoria acotada (LRU) sin dependencias externas pesadas.
 */

interface RateLimitRecord {
  timestamps: number[];
  lastAccess: number;
}

// Límite máximo de IPs rastreadas simultáneamente en memoria
const MAX_TRACKED_ENTRIES = 10000;
const CLEANUP_INTERVAL_MS = 60 * 1000; // 1 minuto

const store = new Map<string, RateLimitRecord>();
let lastCleanup = Date.now();

/**
 * Poda periódica de entradas expiradas para prevenir fugas de memoria.
 */
function pruneExpiredEntries(now: number, windowMs: number) {
  if (now - lastCleanup < CLEANUP_INTERVAL_MS && store.size < MAX_TRACKED_ENTRIES) {
    return;
  }
  lastCleanup = now;

  for (const [key, record] of store.entries()) {
    // Filtrar marcas de tiempo que cayeron fuera de la ventana
    const validTimestamps = record.timestamps.filter((ts) => now - ts < windowMs);
    if (validTimestamps.length === 0) {
      store.delete(key);
    } else {
      record.timestamps = validTimestamps;
    }
  }

  // Si aún excede el límite máximo (ataque distribuido de IPs), podar las más antiguas (LRU)
  if (store.size > MAX_TRACKED_ENTRIES) {
    const entries = Array.from(store.entries()).sort(
      (a, b) => a[1].lastAccess - b[1].lastAccess
    );
    const toDeleteCount = store.size - MAX_TRACKED_ENTRIES;
    for (let i = 0; i < toDeleteCount; i++) {
      store.delete(entries[i][0]);
    }
  }
}

/**
 * Extrae la dirección IP del cliente de forma sanitizada y segura desde cabeceras estándar.
 */
export function getClientIp(requestOrHeaders: Request | Headers): string {
  const headers = requestOrHeaders instanceof Request ? requestOrHeaders.headers : requestOrHeaders;

  const forwardedFor = headers.get('x-forwarded-for');
  if (forwardedFor) {
    // Tomar la primera IP de la cadena (la del cliente original)
    const firstIp = forwardedFor.split(',')[0].trim();
    // Eliminar puerto si viene en formato IPv4:puerto
    const cleanIp = firstIp.replace(/:[0-9]+$/, '').replace(/[\[\]]/g, '');
    if (cleanIp) return cleanIp;
  }

  const realIp = headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim().replace(/:[0-9]+$/, '').replace(/[\[\]]/g, '');
  }

  const cfIp = headers.get('cf-connecting-ip');
  if (cfIp) {
    return cfIp.trim();
  }

  return '127.0.0.1';
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetSeconds: number;
  ip: string;
}

/**
 * Comprueba el rate limit para un identificador (IP + Acción).
 * 
 * @param identifier IP o clave identificadora
 * @param action Nombre de la acción o endpoint protegido
 * @param maxRequests Límite de peticiones permitidas en la ventana
 * @param windowSeconds Duración de la ventana en segundos (por defecto 60s)
 */
export function checkRateLimit(
  identifier: string,
  action: string,
  maxRequests: number,
  windowSeconds = 60
): RateLimitResult {
  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  const key = `${action}:${identifier}`;

  pruneExpiredEntries(now, windowMs);

  let record = store.get(key);
  if (!record) {
    record = { timestamps: [], lastAccess: now };
    store.set(key, record);
  }

  record.lastAccess = now;

  // Filtrar timestamps que siguen dentro de la ventana deslizante
  const recentTimestamps = record.timestamps.filter((ts) => now - ts < windowMs);
  record.timestamps = recentTimestamps;

  if (recentTimestamps.length >= maxRequests) {
    const oldest = recentTimestamps[0];
    const resetSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    return {
      allowed: false,
      remaining: 0,
      resetSeconds,
      ip: identifier,
    };
  }

  recentTimestamps.push(now);
  const remaining = Math.max(0, maxRequests - recentTimestamps.length);
  const resetSeconds = windowSeconds;

  return {
    allowed: true,
    remaining,
    resetSeconds,
    ip: identifier,
  };
}

/**
 * Mensajes de rate limit sobrios y litúrgicos en los 6 idiomas oficiales.
 */
export const RATE_LIMIT_MESSAGES: Record<string, string> = {
  es: 'Demasiadas solicitudes. Por favor, espera un minuto antes de reintentar.',
  en: 'Too many requests. Please wait a minute before retrying.',
  pt: 'Muitas solicitações. Por favor, aguarde um minuto antes de tentar novamente.',
  it: 'Troppe richieste. Ti preghiamo di attendere un minuto prima di riprovare.',
  fr: 'Trop de requêtes. Veuillez patienter une minute avant de réessayer.',
  pl: 'Zbyt wiele żądań. Odczekaj minutę przed ponowną próbą.',
};

export function getRateLimitMessage(locale = 'es'): string {
  const cleanLang = (locale || 'es').toLowerCase().substring(0, 2);
  return RATE_LIMIT_MESSAGES[cleanLang] || RATE_LIMIT_MESSAGES.es;
}

/**
 * Construye una respuesta estándar HTTP 429 Too Many Requests.
 */
export function rateLimitResponse(locale = 'es', resetSeconds = 60): Response {
  const message = getRateLimitMessage(locale);
  return Response.json(
    {
      ok: false,
      success: false,
      status: 429,
      error: message,
    },
    {
      status: 429,
      headers: {
        'Retry-After': String(resetSeconds),
        'X-RateLimit-Reset': String(resetSeconds),
      },
    }
  );
}
