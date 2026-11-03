/**
 * LumenPax · Altar Cache Cookie
 * Sincronización ultrarrápida del estado del Altar (Nombre, Santos y Cirio) entre Cliente y Servidor (SSR)
 * para eliminar completamente el parpadeo ("Flash of Generic Altar") al recargar o actualizar la PWA.
 */

export interface CachedAltar {
  userName?: string;
  patronTitle?: string;
  patronImageUrl?: string | null;
  patronId?: string | null;
  marianTitle?: string;
  marianImageUrl?: string | null;
  marianId?: string | null;
  isCandleLit?: boolean;
}

export const ALTAR_CACHE_COOKIE = 'lumenpax_altar_cache';

/**
 * Guarda en una cookie ligera los datos esenciales del altar personal del usuario.
 * Válida por 1 año, SameSite=Lax para que viaje en navegaciones iniciales y recargas.
 */
export function saveAltarCookie(data: Partial<CachedAltar>): void {
  if (typeof document === 'undefined') return;
  try {
    const existing = getAltarCookieClient() || {};
    const merged: CachedAltar = { ...existing, ...data };
    const serialized = encodeURIComponent(JSON.stringify(merged));
    document.cookie = `${ALTAR_CACHE_COOKIE}=${serialized}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Modo incógnito estricto o cookies bloqueadas
  }
}

/**
 * Lee la cookie en el cliente de forma sincrónica.
 */
export function getAltarCookieClient(): CachedAltar | null {
  if (typeof document === 'undefined') return null;
  try {
    const cookies = document.cookie.split(';');
    for (const c of cookies) {
      const trimmed = c.trim();
      if (trimmed.startsWith(`${ALTAR_CACHE_COOKIE}=`)) {
        const val = trimmed.substring(ALTAR_CACHE_COOKIE.length + 1);
        return JSON.parse(decodeURIComponent(val)) as CachedAltar;
      }
    }
  } catch {
    return null;
  }
  return null;
}
