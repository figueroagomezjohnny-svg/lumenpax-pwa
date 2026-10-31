/**
 * LumenPax · Sistema de Enlaces Efímeros y Magic Links
 * Protección Zero-Knowledge: Evita la exposición de llaves crudas (LUMEN- / PARROQ-) en URLs de WhatsApp y códigos QR.
 * Códigos temporales con caducidad estricta de 15 minutos e invalidación atómica de un solo uso.
 */

import crypto from 'crypto';

export interface MagicLinkPayload {
  user_token?: string | null;
  restoration_key: string;
  role?: string;
  preferences?: Record<string, unknown> | null;
  altar_name?: string | null;
  created_at: number;
  expires_at: number;
  used: boolean;
}

// Ventana de expiración estricta: 15 minutos (900.000 ms)
export const MAGIC_LINK_TTL_MS = 15 * 60 * 1000;

// Almacén seguro en memoria con poda automática
const magicStore = new Map<string, MagicLinkPayload>();
let lastPrune = Date.now();

function pruneExpiredCodes() {
  const now = Date.now();
  if (now - lastPrune < 60000) return;
  lastPrune = now;

  for (const [code, item] of magicStore.entries()) {
    if (item.used || now > item.expires_at) {
      magicStore.delete(code);
    }
  }
}

/**
 * Genera un código temporal unívoco de alta entropía (prefijo ML-)
 */
export function generateMagicCode(): string {
  const raw = crypto.randomBytes(16).toString('hex').toUpperCase();
  return `ML-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
}

/**
 * Crea un Magic Link efímero de un solo uso para sincronización o restauración segura.
 */
export function createMagicLink(data: {
  restoration_key: string;
  user_token?: string | null;
  role?: string;
  preferences?: Record<string, unknown> | null;
  altar_name?: string | null;
}): { temp_code: string; expires_at: number; expires_in_seconds: number } {
  pruneExpiredCodes();

  const temp_code = generateMagicCode();
  const now = Date.now();
  const expires_at = now + MAGIC_LINK_TTL_MS;

  magicStore.set(temp_code, {
    restoration_key: data.restoration_key.trim().toUpperCase(),
    user_token: data.user_token?.trim() || null,
    role: data.role || 'custodio',
    preferences: data.preferences || null,
    altar_name: data.altar_name || null,
    created_at: now,
    expires_at,
    used: false,
  });

  return {
    temp_code,
    expires_at,
    expires_in_seconds: Math.floor(MAGIC_LINK_TTL_MS / 1000),
  };
}

/**
 * Valida e invalida inmediatamente un código temporal (Single-Use).
 * Retorna los datos asociados únicamente si es válido y no ha expirado.
 */
export function claimMagicLink(temp_code: string): {
  ok: boolean;
  data?: Omit<MagicLinkPayload, 'used'>;
  error?: string;
} {
  pruneExpiredCodes();

  const cleanCode = (temp_code || '').trim().toUpperCase();
  const item = magicStore.get(cleanCode);

  if (!item) {
    return { ok: false, error: 'El enlace efímero no existe o ya expiró.' };
  }

  if (item.used) {
    return { ok: false, error: 'Este enlace efímero ya fue utilizado previamente.' };
  }

  if (Date.now() > item.expires_at) {
    magicStore.delete(cleanCode);
    return { ok: false, error: 'El enlace efímero ha caducado (límite de 15 minutos superado).' };
  }

  // Invalidación atómica inmediata
  item.used = true;
  magicStore.delete(cleanCode);

  return {
    ok: true,
    data: {
      user_token: item.user_token,
      restoration_key: item.restoration_key,
      role: item.role,
      preferences: item.preferences,
      altar_name: item.altar_name,
      created_at: item.created_at,
      expires_at: item.expires_at,
    },
  };
}

