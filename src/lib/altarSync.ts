/**
 * LumenPax · Altar, Devocionario & Custodia Sync
 * Sincronización silenciosa en segundo plano, respaldo anónimo y restauración sin datos personales.
 */

import { safeGetItem } from '@/lib/safeStorage';
import { saveAltarCookie } from '@/lib/altarCookie';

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
export const ALTAR_DEVOTIONS_CHANGED_EVENT = 'lumenpax_altar_devotions_changed';

export interface ActiveAltarDevotions {
  patronId: string | null;
  patronTitle: string;
  patronImageUrl: string | null;
  patronPrayer: string | null;
  marianId: string | null;
  marianTitle: string;
  marianImageUrl: string | null;
  marianPrayer: string | null;
}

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

function safeParseJson<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

interface SaintStorageItem {
  id?: string | null;
  title?: string;
  image_url?: string | null;
  prayer?: string | null;
}

interface CatalogAltarEntry {
  id?: string;
  title?: string;
  canonical_name?: string;
  image_url?: string | null;
  prayer?: string | null;
  saints_translations?: Array<{ title?: string; prayer?: string | null }>;
}

export function parseSaintStorage(raw: string | null): SaintStorageItem | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return {
        id: parsed.id || null,
        title: parsed.title || '',
        image_url: parsed.image_url || null,
        prayer: parsed.prayer || null,
      };
    }
    if (typeof parsed === 'string' && parsed.trim()) {
      return { id: null, title: parsed.trim(), image_url: null, prayer: null };
    }
  } catch {
    if (typeof raw === 'string' && raw.trim()) {
      return { id: null, title: raw.trim(), image_url: null, prayer: null };
    }
  }
  return null;
}

/**
 * Consulta de forma reactiva el Santo Patrono y la Advocación Mariana
 * configurados por el usuario en su Altar, cruzándolos con el catálogo cargado.
 */
export function getActiveAltarDevotions(catalog?: CatalogAltarEntry[], locale: string = 'es'): ActiveAltarDevotions {
  void locale;
  if (typeof window === 'undefined') {
    return {
      patronId: null,
      patronTitle: 'Santo Patrono',
      patronImageUrl: null,
      patronPrayer: null,
      marianId: null,
      marianTitle: 'Nuestra Señora del Socorro',
      marianImageUrl: null,
      marianPrayer: null,
    };
  }

  const patronItem = parseSaintStorage(safeGetItem('patron_saint'));
  const marianItem = parseSaintStorage(safeGetItem('marian_devotion'));

  const findInCatalog = (item: SaintStorageItem | null, fallbackTitle: string) => {
    if (!item) return { id: null, title: fallbackTitle, imageUrl: null, prayer: null };
    const cleanId = (item.id || '').trim();
    const cleanTitle = (item.title || '').trim().toLowerCase();

    if (Array.isArray(catalog) && catalog.length > 0) {
      const match = catalog.find((s) => {
        if (cleanId && s.id === cleanId) return true;
        const sTitle = (s.title || '').toLowerCase();
        const sCanon = (s.canonical_name || '').toLowerCase();
        return cleanTitle && (sTitle === cleanTitle || sCanon === cleanTitle || sTitle.includes(cleanTitle) || cleanTitle.includes(sTitle));
      });
      if (match) {
        const trans = match.saints_translations?.[0];
        return {
          id: match.id || cleanId || null,
          title: trans?.title || match.title || item.title || fallbackTitle,
          imageUrl: match.image_url || item.image_url || null,
          prayer: trans?.prayer || match.prayer || item.prayer || null,
        };
      }
    }

    return {
      id: item.id || null,
      title: item.title || fallbackTitle,
      imageUrl: item.image_url || null,
      prayer: item.prayer || null,
    };
  };

  const p = findInCatalog(patronItem, 'Santo Patrono');
  const m = findInCatalog(marianItem, 'Nuestra Señora del Socorro');

  return {
    patronId: p.id,
    patronTitle: p.title,
    patronImageUrl: p.imageUrl,
    patronPrayer: p.prayer,
    marianId: m.id,
    marianTitle: m.title,
    marianImageUrl: m.imageUrl,
    marianPrayer: m.prayer,
  };
}

/**
 * Guarda una devoción en localStorage y notifica a los componentes activos
 */
export function saveActiveAltarDevotions(
  type: 'patron' | 'marian',
  devotion: { id?: string | null; title: string; image_url?: string | null; prayer?: string | null }
): void {
  if (typeof window === 'undefined') return;
  try {
    const key = type === 'patron' ? 'patron_saint' : 'marian_devotion';
    localStorage.setItem(key, JSON.stringify(devotion));
    if (type === 'patron') {
      saveAltarCookie({ patronTitle: devotion.title, patronImageUrl: devotion.image_url, patronId: devotion.id });
    } else {
      saveAltarCookie({ marianTitle: devotion.title, marianImageUrl: devotion.image_url, marianId: devotion.id });
    }
    window.dispatchEvent(new CustomEvent(ALTAR_DEVOTIONS_CHANGED_EVENT, { detail: { type, devotion } }));
    window.dispatchEvent(new Event('storage'));
  } catch {
    // Storage unavailable
  }
}

/**
 * Lee el estado actual del Altar y Devocionario desde localStorage
 */
export function collectLocalPreferences(): AltarPreferencesPayload {
  if (typeof window === 'undefined') return {};

  const patron = parseSaintStorage(safeGetItem('patron_saint'));
  const marian = parseSaintStorage(safeGetItem('marian_devotion'));
  const devocionarioConfig = safeParseJson<Record<string, Record<string, boolean>>>(
    safeGetItem('lumenpax_devocionario_config')
  );

  return {
    patronSaintId: patron?.id || null,
    patronTitle: patron?.title || null,
    patronImageUrl: patron?.image_url || null,
    marianAdvocationId: marian?.id || null,
    marianTitle: marian?.title || null,
    marianImageUrl: marian?.image_url || null,
    morningPrayers: devocionarioConfig?.morning || null,
    eveningPrayers: devocionarioConfig?.night || null,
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
    } catch {
      // Sincronización silenciosa: no bloquea ni muestra errores intrusivos al usuario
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
    const patronTitle = preferences.patronTitle || preferences.patron_title;
    const patronId = preferences.patronSaintId || preferences.patron_saint_id || null;
    const patronImg = preferences.patronImageUrl || preferences.patron_image_url || null;
    if (patronTitle) {
      localStorage.setItem(
        'patron_saint',
        JSON.stringify({
          id: patronId,
          title: patronTitle,
          image_url: patronImg,
        })
      );
    }

    // 2. Restaurar Advocación Mariana
    const marianTitle = preferences.marianTitle || preferences.marian_title;
    const marianId = preferences.marianAdvocationId || preferences.marian_advocation_id || null;
    const marianImg = preferences.marianImageUrl || preferences.marian_image_url || null;
    if (marianTitle) {
      localStorage.setItem(
        'marian_devotion',
        JSON.stringify({
          id: marianId,
          title: marianTitle,
          image_url: marianImg,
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
    } catch {
      // Credential store not supported or cancelled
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
