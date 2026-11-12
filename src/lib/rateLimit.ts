import { NextResponse } from 'next/server';

/**
 * Sistema de Rate Limiting Ligero y Anti-Fuerza Bruta en Memoria para LumenPax.
 * Implementa ventana deslizante (sliding window) con poda automática de expirados
 * y protección de memoria acotada (LRU) sin dependencias externas pesadas.
 */

interface RateLimitRecord {
  timestamps: number[];
  lastAccess: number;
  windowMs: number;
}

// Límite máximo estricto de IPs rastreadas simultáneamente en RAM (protección contra OOM)
const MAX_TRACKED_ENTRIES = 10000;
const CLEANUP_INTERVAL_MS = 60 * 1000; // Barrido cada 1 minuto

const store = new Map<string, RateLimitRecord>();
let lastCleanup = Date.now();

/**
 * Poda periódica amortizada de entradas expiradas para mantener la memoria limpia.
 * Cada entrada usa su propia ventana (windowMs) para no purgar ventanas largas (ej. 24h).
 */
function pruneExpiredEntries(now: number) {
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) {
    return;
  }
  lastCleanup = now;

  for (const [key, record] of store.entries()) {
    const validTimestamps = record.timestamps.filter((ts) => now - ts < record.windowMs);
    if (validTimestamps.length === 0) {
      store.delete(key);
    } else {
      record.timestamps = validTimestamps;
    }
  }
}

/**
 * Expulsa las entradas más antiguas (LRU) en tiempo O(1) aprovechando el orden
 * de inserción del Map nativo de JavaScript sin crear arrays intermedios ni ordenar.
 */
function evictOldestEntriesIfNeeded() {
  while (store.size >= MAX_TRACKED_ENTRIES) {
    const oldestKey = store.keys().next().value;
    if (!oldestKey) break;
    store.delete(oldestKey);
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

  pruneExpiredEntries(now);

  let record = store.get(key);
  if (record) {
    // Mover la clave al final del Map (más recientemente usada) O(1)
    store.delete(key);
    store.set(key, record);
    record.lastAccess = now;
    record.windowMs = windowMs;
  } else {
    // Expulsar la más antigua si se alcanza el límite máximo
    evictOldestEntriesIfNeeded();
    record = { timestamps: [], lastAccess: now, windowMs };
    store.set(key, record);
  }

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

import type { SupportedLocale } from '@/i18n';

/**
 * Mensajes de rate limit sobrios y litúrgicos en los 8 idiomas oficiales.
 */
export const RATE_LIMIT_MESSAGES: Record<SupportedLocale, string> = {
  es: 'Demasiadas solicitudes. Por favor, espera un minuto antes de reintentar.',
  en: 'Too many requests. Please wait a minute before retrying.',
  pt: 'Muitas solicitações. Por favor, aguarde um minuto antes de tentar novamente.',
  it: 'Troppe richieste. Ti preghiamo di attendere un minuto prima di riprovare.',
  fr: 'Trop de requêtes. Veuillez patienter une minute avant de réessayer.',
  pl: 'Zbyt wiele żądań. Odczekaj minutę przed ponowną próbą.',
  de: 'Zu viele Anfragen. Bitte warten Sie eine Minute, bevor Sie es erneut versuchen.',
  tl: 'Masyadong maraming kahilingan. Mangyaring maghintay ng isang minuto bago sumubok muli.',
  ml: 'വളരെ കൂടുതൽ അഭ്യർത്ഥനകൾ. വീണ്ടും ശ്രമിക്കുന്നതിന് മുമ്പ് ദയവായി ഒരു മിനിറ്റ് കാത്തിരിക്കുക.',
  id: 'Terlalu banyak permintaan. Harap tunggu sebentar sebelum mencoba lagi.',
  vi: 'Quá nhiều yêu cầu. Vui lòng đợi một phút trước khi thử lại.',
  ko: '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
  sw: 'Maombi mengi mno. Tafadhali subiri dakika moja kabla ya kujaribu tena.',
  hr: 'Previše zahtjeva. Molimo pričekajte minutu prije ponovnog pokušaja.',
  ht: 'Twòp demann. Tanpri tann yon minit anvan ou reye.',
};

export function getRateLimitMessage(locale = 'es'): string {
  const cleanLang = (locale || 'es').toLowerCase().substring(0, 2) as SupportedLocale;
  return RATE_LIMIT_MESSAGES[cleanLang] || RATE_LIMIT_MESSAGES.es;
}

/**
 * Construye una respuesta estándar HTTP 429 Too Many Requests.
 */
export function rateLimitResponse(locale = 'es', resetSeconds = 60): NextResponse {
  const message = getRateLimitMessage(locale);
  return NextResponse.json(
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

/**
 * Devuelve el número actual de entradas almacenadas en RAM.
 */
export function getRateLimitStoreSize(): number {
  return store.size;
}

/**
 * Limpia el almacén de rate limit en memoria (útil para pruebas y reinicios).
 */
export function clearRateLimitStore(): void {
  store.clear();
}

