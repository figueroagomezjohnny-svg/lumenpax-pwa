/**
 * Acceso seguro a localStorage / sessionStorage.
 * Safari en Modo Privado o con bloqueo estricto de seguimiento puede lanzar excepciones
 * (SecurityError / QuotaExceededError) incluso al referenciar `window.localStorage`.
 */

export function safeGetItem(key: string): string | null {
  try {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSetItem(key: string, value: string): boolean {
  try {
    if (typeof window === 'undefined') return false;
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function safeRemoveItem(key: string): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(key);
  } catch {
    // Almacenamiento bloqueado
  }
}

export function safeRemoveByPrefix(prefix: string): void {
  try {
    if (typeof window === 'undefined') return;
    for (let i = window.localStorage.length - 1; i >= 0; i--) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(prefix)) {
        window.localStorage.removeItem(k);
      }
    }
  } catch {
    // Almacenamiento bloqueado
  }
}
