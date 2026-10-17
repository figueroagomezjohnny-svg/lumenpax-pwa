/**
 * LumenPax · Altar, Devocionario & Custodia Sync
 * Sincronización silenciosa en segundo plano, respaldo anónimo y restauración sin datos personales.
 */

export interface AltarPreferencesPayload {
  patronSaintId?: string | null;
  patronTitle?: string | null;
  patronImageUrl?: string | null;
  marianAdvocationId?: string | null;
  marianTitle?: string | null;
  marianImageUrl?: string | null;
  morningPrayers?: Record<string, boolean> | null;
  eveningPrayers?: Record<string, boolean> | null;
  devocionarioConfig?: Record<string, Record<string, boolean>> | null;
}

export const ALTAR_RESTORED_EVENT = 'lumenpax_altar_restored';

let syncTimeout: NodeJS.Timeout | null = null;

/**
 * Obtiene o inicializa el user_token anónimo del cliente
 */
export function getClientUserToken(): string {
  if (typeof window === 'undefined') return '';
  let token = '';
  try {
    token = localStorage.getItem('lumenpax_user_token') || '';
  } catch {
    token = '';
  }
  if (!token) {
    token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : 'lumenpax_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
    try {
      localStorage.setItem('lumenpax_user_token', token);
    } catch {
      // Storage unavailable
    }
  }
  return token;
}

/**
 * Obtiene la llave de custodia o de restauración anónima si existe
 */
export function getClientRestorationKey(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return (
      localStorage.getItem('lumenpax_custodio_key') ||
      localStorage.getItem('lumenpax_restoration_key') ||
      null
    );
  } catch {
    return null;
  }
}

/**
 * Lee el estado actual del Altar y Devocionario desde localStorage
 */
export function collectLocalPreferences(): AltarPreferencesPayload {
  if (typeof window === 'undefined') return {};

  let patronSaintId: string | null = null;
  let patronTitle: string | null = null;
  let patronImageUrl: string | null = null;
  try {
    const rawPatron = localStorage.getItem('patron_saint');
    if (rawPatron) {
      const p = JSON.parse(rawPatron);
      patronSaintId = p.id || null;
      patronTitle = p.title || null;
      patronImageUrl = p.image_url || null;
    }
  } catch {}

  let marianAdvocationId: string | null = null;
  let marianTitle: string | null = null;
  let marianImageUrl: string | null = null;
  try {
    const rawMarian = localStorage.getItem('marian_devotion');
    if (rawMarian) {
      const m = JSON.parse(rawMarian);
      marianAdvocationId = m.id || null;
      marianTitle = m.title || null;
      marianImageUrl = m.image_url || null;
    }
  } catch {}

  let devocionarioConfig: Record<string, Record<string, boolean>> | null = null;
  let morningPrayers: Record<string, boolean> | null = null;
  let eveningPrayers: Record<string, boolean> | null = null;
  try {
    const rawDev = localStorage.getItem('lumenpax_devocionario_config');
    if (rawDev) {
      devocionarioConfig = JSON.parse(rawDev);
      morningPrayers = devocionarioConfig?.morning || null;
      eveningPrayers = devocionarioConfig?.night || null;
    }
  } catch {}

  return {
    patronSaintId,
    patronTitle,
    patronImageUrl,
    marianAdvocationId,
    marianTitle,
    marianImageUrl,
    morningPrayers,
    eveningPrayers,
    devocionarioConfig,
  };
}

/**
 * Sincroniza silenciosamente en segundo plano el Altar con Supabase (/api/keys/backup).
 * Se ejecuta con debouncing para no saturar peticiones mientras el usuario explora.
 */
export function triggerSilentPreferencesBackup(delayMs: number = 600): void {
  if (typeof window === 'undefined') return;

  if (syncTimeout) {
    clearTimeout(syncTimeout);
  }

  syncTimeout = setTimeout(async () => {
    try {
      const userToken = getClientUserToken();
      const restorationKey = getClientRestorationKey();
      const preferences = collectLocalPreferences();

      const res = await fetch('/api/keys/backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_token: userToken,
          restoration_key: restorationKey,
          preferences,
        }),
      });

      if (!res.ok) return;
      const data = await res.json();

      // Si el servidor asignó una nueva llave anónima para este usuario gratuito, la guardamos
      if (data && data.restoration_key && !restorationKey) {
        try {
          localStorage.setItem('lumenpax_restoration_key', data.restoration_key);
        } catch {
          // Storage unavailable
        }
      }
    } catch (err) {
      // Sincronización silenciosa: no bloquea ni muestra errores intrusivos al usuario
      console.warn('[altarSync] Silent backup notice:', err);
    }
  }, delayMs);
}

export interface RestoredPreferences {
  patronSaintId?: string | null;
  patron_saint_id?: string | null;
  patronTitle?: string | null;
  patron_title?: string | null;
  patronImageUrl?: string | null;
  patron_image_url?: string | null;
  marianAdvocationId?: string | null;
  marian_advocation_id?: string | null;
  marianTitle?: string | null;
  marian_title?: string | null;
  marianImageUrl?: string | null;
  marian_image_url?: string | null;
  devocionarioConfig?: Record<string, Record<string, boolean>> | null;
  morningPrayers?: Record<string, boolean> | null;
  eveningPrayers?: Record<string, boolean> | null;
  [key: string]: unknown;
}

/**
 * Aplica en localStorage las preferencias restauradas desde el backend
 */
export function applyRestoredPreferences(preferences: RestoredPreferences): void {
  if (typeof window === 'undefined' || !preferences) return;

  try {
    // 1. Restaurar Santo Patrono
    if (preferences.patronSaintId || preferences.patronTitle) {
      localStorage.setItem(
        'patron_saint',
        JSON.stringify({
          id: preferences.patronSaintId || preferences.patron_saint_id || 'virgen_carmen',
          title: preferences.patronTitle || preferences.patron_title || 'Nuestra Señora del Carmen',
          image_url: preferences.patronImageUrl || preferences.patron_image_url || null,
        })
      );
    }

    // 2. Restaurar Advocación Mariana
    if (preferences.marianAdvocationId || preferences.marianTitle) {
      localStorage.setItem(
        'marian_devotion',
        JSON.stringify({
          id: preferences.marianAdvocationId || preferences.marian_advocation_id || 'virgen_socorro',
          title: preferences.marianTitle || preferences.marian_title || 'Nuestra Señora del Socorro',
          image_url: preferences.marianImageUrl || preferences.marian_image_url || null,
        })
      );
    }

    // 3. Restaurar Devocionario
    if (preferences.devocionarioConfig) {
      localStorage.setItem(
        'lumenpax_devocionario_config',
        JSON.stringify(preferences.devocionarioConfig)
      );
    } else if (preferences.morningPrayers || preferences.eveningPrayers) {
      const config = {
        morning: preferences.morningPrayers || {},
        night: preferences.eveningPrayers || {},
      };
      localStorage.setItem('lumenpax_devocionario_config', JSON.stringify(config));
    }

    // Notificar a componentes activos (Altar, Devocionario, etc.)
    window.dispatchEvent(new CustomEvent(ALTAR_RESTORED_EVENT, { detail: preferences }));
  } catch (err) {
    console.error('[altarSync] Error aplicando preferencias restauradas:', err);
  }
}

/**
 * Guarda la llave en el llavero nativo del teléfono (iOS iCloud Keychain / Android Google Password Manager)
 * usando la Credential Management API (navigator.credentials.store)
 */
export async function saveKeyToDeviceKeychain(key: string): Promise<boolean> {
  if (typeof window === 'undefined' || !key) return false;

  const cleanKey = key.trim().toUpperCase();

  // Intentar mediante Credential Management API si el navegador la soporta
  if (
    typeof window !== 'undefined' &&
    typeof window.PasswordCredential !== 'undefined' &&
    navigator.credentials &&
    typeof navigator.credentials.store === 'function'
  ) {
    try {
      const cred = new window.PasswordCredential({
        id: cleanKey,
        password: cleanKey,
        name: 'LumenPax Altar Key',
      });
      await navigator.credentials.store(cred);
      return true;
    } catch (e) {
      console.warn('[altarSync] Credential store notice:', e);
    }
  }

  // Fallback: Disparar evento de guardado en el formulario nativo del DOM
  const form = document.getElementById('lumenpax-keychain-form') as HTMLFormElement | null;
  if (form) {
    try {
      form.requestSubmit();
      return true;
    } catch {
      // Ignorar fallo si el navegador no soporta requestSubmit
    }
  }

  return false;
}
