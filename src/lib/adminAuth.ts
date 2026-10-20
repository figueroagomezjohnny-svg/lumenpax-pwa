import { cookies, headers } from 'next/headers';
import crypto from 'node:crypto';
import { checkRateLimit, getClientIp } from './rateLimit';

export const ADMIN_COOKIE_NAME = 'lumenpax_admin_session';
export const ADMIN_COOKIE_MAX_AGE = 604800; // 7 días en segundos

/**
 * Comparación segura en tiempo constante que previene ataques de canal lateral (timing attacks).
 */
export function timingSafeEqualStr(a: string, b: string): boolean {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const aBuf = Buffer.from(a, 'utf8');
  const bBuf = Buffer.from(b, 'utf8');
  if (aBuf.length !== bBuf.length) {
    // Para mitigar filtrado por longitud, comparamos un buffer ficticio del mismo tamaño
    crypto.timingSafeEqual(aBuf, aBuf);
    return false;
  }
  return crypto.timingSafeEqual(aBuf, bBuf);
}

/**
 * Obtiene la clave maestra del entorno de forma segura.
 */
export function getAdminMasterKey(): string {
  const masterKey = process.env.ADMIN_MASTER_KEY;
  if (!masterKey || masterKey.trim().length === 0) {
    // Si no está configurada, advertir en consola
    return '';
  }
  return masterKey.trim();
}

/**
 * Crea un token de sesión firmado para el equipo de administración.
 * Formato: <timestamp>.<hmac-sha256>
 */
export function createAdminSessionToken(): string {
  const masterKey = getAdminMasterKey();
  if (!masterKey) {
    throw new Error('ADMIN_MASTER_KEY no está configurada en las variables de entorno.');
  }

  const timestamp = Date.now().toString();
  const payload = `lumenpax_admin:${timestamp}`;
  const hmac = crypto.createHmac('sha256', masterKey).update(payload).digest('hex');

  return `${timestamp}.${hmac}`;
}

/**
 * Verifica la firma y vigencia (7 días) de un token de sesión administrativa.
 */
export function verifyAdminSessionToken(token: string | null | undefined): boolean {
  if (!token || typeof token !== 'string') return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [timestampStr, providedHmac] = parts;
  const timestamp = parseInt(timestampStr, 10);
  if (isNaN(timestamp)) return false;

  const now = Date.now();
  const maxAgeMs = ADMIN_COOKIE_MAX_AGE * 1000;

  // Verificar que no haya expirado ni sea del futuro (más de 1 minuto)
  if (now - timestamp > maxAgeMs || timestamp > now + 60000) {
    return false;
  }

  const masterKey = getAdminMasterKey();
  if (!masterKey) return false;

  const payload = `lumenpax_admin:${timestampStr}`;
  const expectedHmac = crypto.createHmac('sha256', masterKey).update(payload).digest('hex');

  return timingSafeEqualStr(providedHmac, expectedHmac);
}

/**
 * Verifica si la petición actual posee una cookie válida de sesión administrativa.
 * Puede ser llamado dentro de Server Actions, Route Handlers y Server Components.
 */
export async function verifyAdminSession(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    return verifyAdminSessionToken(sessionCookie);
  } catch {
    return false;
  }
}

/**
 * Establece la cookie HttpOnly de sesión administrativa en la respuesta.
 */
export async function setAdminSessionCookie(): Promise<string> {
  const token = createAdminSessionToken();
  const cookieStore = await cookies();

  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: ADMIN_COOKIE_MAX_AGE,
  });

  return token;
}

/**
 * Elimina la cookie de sesión administrativa.
 */
export async function clearAdminSessionCookie(): Promise<void> {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(ADMIN_COOKIE_NAME);
  } catch {
    // Ignorar si no se puede borrar
  }
}

/**
 * Autentica un intento de inicio de sesión de admin aplicando:
 * 1. Rate limiting estricto (máximo 3 intentos por minuto por IP)
 * 2. Comparación en tiempo constante con ADMIN_MASTER_KEY
 * 3. Emisión de cookie HttpOnly firmada si es exitoso
 */
export async function authenticateAdminAttempt(inputKey: string): Promise<{
  success: boolean;
  error?: string;
  is_team_device?: boolean;
}> {
  const headerList = await headers();
  const ip = getClientIp(headerList);

  // Rate Limiting: Máximo 3 intentos por minuto
  const rateLimit = checkRateLimit(ip, 'admin_master_auth', 3, 60);
  if (!rateLimit.allowed) {
    return {
      success: false,
      error: `Demasiados intentos de acceso administrativo. Bloqueo temporal por ${rateLimit.resetSeconds} segundos.`,
    };
  }

  const masterKey = getAdminMasterKey();
  if (!masterKey) {
    return {
      success: false,
      error: 'El búnker administrativo no está configurado en el servidor.',
    };
  }

  const isValid = timingSafeEqualStr(inputKey.trim(), masterKey);
  if (!isValid) {
    return {
      success: false,
      error: 'Llave administrativa no autorizada.',
    };
  }

  // Clave válida: emitir cookie firmada
  await setAdminSessionCookie();

  return {
    success: true,
    is_team_device: true,
  };
}
