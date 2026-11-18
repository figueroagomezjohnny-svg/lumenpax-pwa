/**
 * LumenPax · Altar, Devocionario & Custodia Sync
 * Sincronización silenciosa en segundo plano, respaldo anónimo y restauración sin datos personales.
 */

import { safeGetItem, safeSetItem, safeRemoveItem } from '@/lib/safeStorage';
import { saveAltarCookie } from '@/lib/altarCookie';
import { formatSaintPrayer } from '@/lib/saints';
import { normalizeDevotionalText, resolveLocalizedMap } from '@/lib/devotionalTextResolver';
import { universalJsonBackupDownload, type UniversalDownloadResult } from '@/lib/universalImageDownload';

const PATRON_FALLBACK_TITLES: Record<string, string> = {
  es: 'Santo Patrono',
  en: 'Patron Saint',
  pt: 'Santo Padroeiro',
  it: 'Santo Patrono',
  fr: 'Saint Patron',
  pl: 'Święty Patron',
  de: 'Schutzpatron',
  tl: 'Patrong Santo',
  hr: 'Svetac Zaštitnik',
  id: 'Santo Pelindung',
  vi: 'Thánh Bổn Mạng',
  ko: '수호성인',
  ml: 'മധ്യസ്ഥ വിശുദ്ധൻ',
  sw: 'Mtakatifu Msimamizi',
  ht: 'Sen Patwon',
  la: 'Sanctus Patronus',
};

const MARIAN_FALLBACK_TITLES: Record<string, string> = {
  es: 'Nuestra Señora del Socorro',
  en: 'Our Lady of Socorro',
  pt: 'Nossa Senhora do Socorro',
  it: 'Nostra Signora del Soccorso',
  fr: 'Notre-Dame du Secours',
  pl: 'Matka Boża z Socorro',
  de: 'Unsere Liebe Frau vom Socorro',
  tl: 'Mahal na Birhen ng Socorro',
  hr: 'Gospa od Pomoći',
  id: 'Bunda Maria Penolong',
  vi: 'Đức Mẹ Phù Hộ',
  ko: '도움의 성모 마리아',
  ml: 'സഹായ മാതാവ്',
  sw: 'Bikira Maria wa Msaada',
  ht: 'Nòtre-Dam de Sekou',
  la: 'Sancta Maria de Succursu',
};

export interface AltarPreferencesPayload {
  altarName?: string | null;
  patronSaintId?: string | null;
  patronTitle?: string | null;
  patronImageUrl?: string | null;
  marianAdvocationId?: string | null;
  marianTitle?: string | null;
  marianImageUrl?: string | null;
  morningPrayers?: Record<string, boolean> | null;
  eveningPrayers?: Record<string, boolean> | null;
  devocionarioConfig?: Record<string, Record<string, boolean>> | null;
  personalIntentions?: unknown[] | null;
  activeCandle?: Record<string, unknown> | null;
  activeRosary?: Record<string, unknown> | null;
  activeNovena?: Record<string, unknown> | null;
  reminders?: unknown[] | null;
}

export const ALTAR_RESTORED_EVENT = 'lumenpax_altar_restored';
export const ALTAR_DEVOTIONS_CHANGED_EVENT = 'lumenpax_altar_devotions_changed';
export const DEVOTIONAL_STATE_UPDATED_EVENT = 'lumenpax:state-updated';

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
  let token = safeGetItem('lumenpax_user_token') || '';
  if (!token) {
    token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : 'lumenpax_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
    safeSetItem('lumenpax_user_token', token);
  }
  return token;
}

/**
 * Obtiene la llave de custodia o de restauración anónima si existe
 */
export function getClientRestorationKey(): string | null {
  if (typeof window === 'undefined') return null;
  return (
    safeGetItem('lumenpax_custodio_key') ||
    safeGetItem('lumenpax_restoration_key') ||
    null
  );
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
  const patronFallbackTitle = resolveLocalizedMap(PATRON_FALLBACK_TITLES, locale) || PATRON_FALLBACK_TITLES.es;
  const marianFallbackTitle = resolveLocalizedMap(MARIAN_FALLBACK_TITLES, locale) || MARIAN_FALLBACK_TITLES.es;

  if (typeof window === 'undefined') {
    return {
      patronId: null,
      patronTitle: patronFallbackTitle,
      patronImageUrl: null,
      patronPrayer: formatSaintPrayer(patronFallbackTitle, 'patron', locale),
      marianId: null,
      marianTitle: marianFallbackTitle,
      marianImageUrl: null,
      marianPrayer: formatSaintPrayer(marianFallbackTitle, 'mariana', locale),
    };
  }

  const rawPatron = safeGetItem('patron_saint');
  const rawOrphanPatron = !rawPatron ? safeGetItem('lumenpax_patron_devotion') : null;
  if (!rawPatron && rawOrphanPatron) {
    safeSetItem('patron_saint', rawOrphanPatron);
    safeRemoveItem('lumenpax_patron_devotion');
  }

  const rawMarian = safeGetItem('marian_devotion');
  const rawOrphanMarian = !rawMarian ? safeGetItem('lumenpax_marian_devotion') : null;
  if (!rawMarian && rawOrphanMarian) {
    safeSetItem('marian_devotion', rawOrphanMarian);
    safeRemoveItem('lumenpax_marian_devotion');
  }

  const patronItem = parseSaintStorage(rawPatron || rawOrphanPatron);
  const marianItem = parseSaintStorage(rawMarian || rawOrphanMarian);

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
          title: normalizeDevotionalText(trans?.title) || normalizeDevotionalText(match.title) || normalizeDevotionalText(item.title) || fallbackTitle,
          imageUrl: match.image_url || item.image_url || null,
          prayer: normalizeDevotionalText(trans?.prayer) || normalizeDevotionalText(match.prayer) || normalizeDevotionalText(item.prayer) || null,
        };
      }
    }

    return {
      id: item.id || null,
      title: normalizeDevotionalText(item.title) || fallbackTitle,
      imageUrl: item.image_url || null,
      prayer: normalizeDevotionalText(item.prayer) || null,
    };
  };

  const p = findInCatalog(patronItem, patronFallbackTitle);
  const m = findInCatalog(marianItem, marianFallbackTitle);

  const patronPrayer = p.prayer || formatSaintPrayer(p.title, 'patron', locale);
  const marianPrayer = m.prayer || formatSaintPrayer(m.title, 'mariana', locale);

  return {
    patronId: p.id,
    patronTitle: p.title,
    patronImageUrl: p.imageUrl,
    patronPrayer,
    marianId: m.id,
    marianTitle: m.title,
    marianImageUrl: m.imageUrl,
    marianPrayer,
  };
}

/**
 * Guarda una devoción en almacenamiento unificado y notifica a los componentes activos
 */
export function saveActiveAltarDevotions(
  type: 'patron' | 'marian',
  devotion: { id?: string | null; title: string; image_url?: string | null; prayer?: string | null }
): void {
  if (typeof window === 'undefined') return;
  try {
    const key = type === 'patron' ? 'patron_saint' : 'marian_devotion';
    const orphanKey = type === 'patron' ? 'lumenpax_patron_devotion' : 'lumenpax_marian_devotion';
    safeSetItem(key, JSON.stringify(devotion));
    safeRemoveItem(orphanKey);
    if (type === 'patron') {
      saveAltarCookie({ patronTitle: devotion.title, patronImageUrl: devotion.image_url, patronId: devotion.id });
    } else {
      saveAltarCookie({ marianTitle: devotion.title, marianImageUrl: devotion.image_url, marianId: devotion.id });
    }
    window.dispatchEvent(new CustomEvent(ALTAR_DEVOTIONS_CHANGED_EVENT, { detail: { type, devotion } }));
    window.dispatchEvent(new CustomEvent(DEVOTIONAL_STATE_UPDATED_EVENT));
    window.dispatchEvent(new Event('storage'));
  } catch {
    // Storage unavailable
  }
}

/**
 * Lee el estado litúrgico actual del Altar y Devocionario desde almacenamiento seguro.
 * Zero-Knowledge: excluye estrictamente nombre privado (lumenpax_user_name), intenciones y notas personales.
 */
export function collectLocalPreferences(): AltarPreferencesPayload {
  if (typeof window === 'undefined') return {};

  const rawPatron = safeGetItem('patron_saint') || safeGetItem('lumenpax_patron_devotion');
  const rawMarian = safeGetItem('marian_devotion') || safeGetItem('lumenpax_marian_devotion');
  const patron = parseSaintStorage(rawPatron);
  const marian = parseSaintStorage(rawMarian);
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

function buildCompactBackupPreferences(prefs: AltarPreferencesPayload): Record<string, unknown> {
  const compact: Record<string, unknown> = {
    patronSaintId: prefs.patronSaintId || null,
    patronTitle: prefs.patronTitle || null,
    patronImageUrl: prefs.patronImageUrl || null,
    marianAdvocationId: prefs.marianAdvocationId || null,
    marianTitle: prefs.marianTitle || null,
    marianImageUrl: prefs.marianImageUrl || null,
    morningPrayers: prefs.morningPrayers || null,
    eveningPrayers: prefs.eveningPrayers || null,
    devocionarioConfig: prefs.devocionarioConfig || null,
  };

  // Mantener siempre por debajo del límite de 4KB de /api/keys/backup (security.ts)
  try {
    if (new TextEncoder().encode(JSON.stringify(compact)).length > 3800) {
      delete compact.devocionarioConfig;
    }
  } catch {
    delete compact.devocionarioConfig;
  }
  return compact;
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
      const preferences = buildCompactBackupPreferences(collectLocalPreferences());
      const prefsSnapshot = JSON.stringify(preferences);

      try {
        const lastSnapshot = window.sessionStorage.getItem('lumenpax_last_backup_prefs_json');
        if (lastSnapshot === prefsSnapshot && restorationKey) {
          return;
        }
        window.sessionStorage.setItem('lumenpax_last_backup_prefs_json', prefsSnapshot);
      } catch {}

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
        safeSetItem('lumenpax_restoration_key', data.restoration_key);
      }
    } catch {
      // Sincronización silenciosa: no bloquea ni muestra errores intrusivos al usuario
    }
  }, delayMs);
}

export interface RestoredPreferences {
  altarName?: string | null;
  altar_name?: string | null;
  userName?: string | null;
  patronSaintId?: string | null;
  patron_saint_id?: string | null;
  patronTitle?: string | null;
  patron_title?: string | null;
  patronImageUrl?: string | null;
  patron_image_url?: string | null;
  patronPrayer?: string | null;
  patron_prayer?: string | null;
  marianAdvocationId?: string | null;
  marian_advocation_id?: string | null;
  marianTitle?: string | null;
  marian_title?: string | null;
  marianImageUrl?: string | null;
  marian_image_url?: string | null;
  marianPrayer?: string | null;
  marian_prayer?: string | null;
  devocionarioConfig?: Record<string, Record<string, boolean>> | null;
  morningPrayers?: Record<string, boolean> | null;
  eveningPrayers?: Record<string, boolean> | null;
  personalIntentions?: unknown[] | null;
  personal_intentions?: unknown[] | null;
  activeCandle?: Record<string, unknown> | null;
  lumenpax_active_candle_v2?: Record<string, unknown> | null;
  activeRosary?: Record<string, unknown> | null;
  lumenpax_active_rosary_v2?: Record<string, unknown> | null;
  activeNovena?: Record<string, unknown> | null;
  lumenpax_active_novena_v2?: Record<string, unknown> | null;
  reminders?: unknown[] | null;
  lumenpax_reminders?: unknown[] | null;
  lumenpax_reminders_v1?: unknown[] | null;
  [key: string]: unknown;
}

/**
 * Aplica en el almacenamiento unificado las preferencias restauradas desde el backend o QR
 * y emite los eventos reactivos necesarios sin dejar llaves huérfanas.
 */
export function applyRestoredPreferences(preferences: RestoredPreferences): void {
  if (typeof window === 'undefined' || !preferences) return;

  try {
    const cookiePatch: {
      userName?: string;
      patronTitle?: string;
      patronImageUrl?: string | null;
      patronId?: string | null;
      marianTitle?: string;
      marianImageUrl?: string | null;
      marianId?: string | null;
      isCandleLit?: boolean;
    } = {};

    // 0. Restaurar Nombre de Altar si viene incluido
    const rawAltarName = preferences.altarName || preferences.altar_name || preferences.userName;
    if (typeof rawAltarName === 'string' && rawAltarName.trim()) {
      const cleanName = rawAltarName.trim();
      safeSetItem('lumenpax_user_name', cleanName);
      safeSetItem('user_name', cleanName);
      cookiePatch.userName = cleanName;
    }

    // 1. Restaurar Santo Patrono (incluso cuando /api/keys/backup solo preservó patronSaintId)
    const patronTitle = preferences.patronTitle || preferences.patron_title || '';
    const patronId = preferences.patronSaintId || preferences.patron_saint_id || null;
    const patronImg = preferences.patronImageUrl || preferences.patron_image_url || null;
    const patronPrefPrayer = normalizeDevotionalText(preferences.patronPrayer || preferences.patron_prayer);
    let restoredPatron: { id: string | null; title: string; image_url: string | null; prayer?: string | null } | null = null;

    if (patronTitle || patronId) {
      const existingPatron = parseSaintStorage(safeGetItem('patron_saint'));
      const patronMatchesExisting = Boolean(
        existingPatron &&
          ((patronId && existingPatron.id === patronId) ||
            (patronTitle && existingPatron.title?.trim().toLowerCase() === patronTitle.trim().toLowerCase()))
      );
      const resolvedTitle =
        patronTitle ||
        (patronMatchesExisting ? existingPatron?.title || '' : '');
      const resolvedImg =
        patronImg ||
        (patronMatchesExisting ? existingPatron?.image_url || null : null);
      const resolvedPrayer =
        patronPrefPrayer ||
        (patronMatchesExisting ? normalizeDevotionalText(existingPatron?.prayer) : null);
      restoredPatron = {
        id: patronId,
        title: resolvedTitle,
        image_url: resolvedImg,
        ...(resolvedPrayer ? { prayer: resolvedPrayer } : {}),
      };
      safeSetItem('patron_saint', JSON.stringify(restoredPatron));
      safeRemoveItem('lumenpax_patron_devotion');
      if (resolvedTitle) cookiePatch.patronTitle = resolvedTitle;
      if (resolvedImg !== undefined) cookiePatch.patronImageUrl = resolvedImg;
      cookiePatch.patronId = patronId;
    }

    // 2. Restaurar Advocación Mariana
    const marianTitle = preferences.marianTitle || preferences.marian_title || '';
    const marianId = preferences.marianAdvocationId || preferences.marian_advocation_id || null;
    const marianImg = preferences.marianImageUrl || preferences.marian_image_url || null;
    const marianPrefPrayer = normalizeDevotionalText(preferences.marianPrayer || preferences.marian_prayer);
    let restoredMarian: { id: string | null; title: string; image_url: string | null; prayer?: string | null } | null = null;

    if (marianTitle || marianId) {
      const existingMarian = parseSaintStorage(safeGetItem('marian_devotion'));
      const marianMatchesExisting = Boolean(
        existingMarian &&
          ((marianId && existingMarian.id === marianId) ||
            (marianTitle && existingMarian.title?.trim().toLowerCase() === marianTitle.trim().toLowerCase()))
      );
      const resolvedTitle =
        marianTitle ||
        (marianMatchesExisting ? existingMarian?.title || '' : '');
      const resolvedImg =
        marianImg ||
        (marianMatchesExisting ? existingMarian?.image_url || null : null);
      const resolvedPrayer =
        marianPrefPrayer ||
        (marianMatchesExisting ? normalizeDevotionalText(existingMarian?.prayer) : null);
      restoredMarian = {
        id: marianId,
        title: resolvedTitle,
        image_url: resolvedImg,
        ...(resolvedPrayer ? { prayer: resolvedPrayer } : {}),
      };
      safeSetItem('marian_devotion', JSON.stringify(restoredMarian));
      safeRemoveItem('lumenpax_marian_devotion');
      if (resolvedTitle) cookiePatch.marianTitle = resolvedTitle;
      if (resolvedImg !== undefined) cookiePatch.marianImageUrl = resolvedImg;
      cookiePatch.marianId = marianId;
    }

    // 3. Restaurar Devocionario (preservando rutinas existentes como youth)
    const existingDevocionario =
      safeParseJson<Record<string, Record<string, boolean>>>(safeGetItem('lumenpax_devocionario_config')) || {};
    if (preferences.devocionarioConfig && typeof preferences.devocionarioConfig === 'object') {
      safeSetItem(
        'lumenpax_devocionario_config',
        JSON.stringify({
          ...existingDevocionario,
          ...preferences.devocionarioConfig,
        })
      );
    } else if (preferences.morningPrayers || preferences.eveningPrayers) {
      const config = {
        ...existingDevocionario,
        morning: {
          ...(existingDevocionario.morning || {}),
          ...(preferences.morningPrayers || {}),
        },
        night: {
          ...(existingDevocionario.night || {}),
          ...(preferences.eveningPrayers || {}),
        },
      };
      safeSetItem('lumenpax_devocionario_config', JSON.stringify(config));
    }

    // 4. Restaurar Intenciones Personales (personal_intentions + espejo legado)
    const restoredIntentions = preferences.personalIntentions || preferences.personal_intentions;
    if (Array.isArray(restoredIntentions)) {
      const serializedIntentions = JSON.stringify(restoredIntentions);
      safeSetItem('personal_intentions', serializedIntentions);
      safeSetItem('lumenpax_personal_intentions', serializedIntentions);
    }

    // 5. Restaurar Estado Devocional Unificado v2 (Cirio, Rosario, Novena)
    const restoredCandle = preferences.activeCandle || preferences.lumenpax_active_candle_v2;
    if (restoredCandle && typeof restoredCandle === 'object' && !Array.isArray(restoredCandle)) {
      safeSetItem('lumenpax_active_candle_v2', JSON.stringify(restoredCandle));
      cookiePatch.isCandleLit = true;
    }

    const restoredRosary = preferences.activeRosary || preferences.lumenpax_active_rosary_v2;
    if (restoredRosary && typeof restoredRosary === 'object' && !Array.isArray(restoredRosary)) {
      safeSetItem('lumenpax_active_rosary_v2', JSON.stringify(restoredRosary));
    }

    const restoredNovena = preferences.activeNovena || preferences.lumenpax_active_novena_v2;
    if (restoredNovena && typeof restoredNovena === 'object' && !Array.isArray(restoredNovena)) {
      safeSetItem('lumenpax_active_novena_v2', JSON.stringify(restoredNovena));
    }

    // 6. Restaurar Recordatorios y limpiar clave huérfana v1 si existiera
    const restoredReminders =
      preferences.reminders || preferences.lumenpax_reminders || preferences.lumenpax_reminders_v1;
    let remindersRestored = false;
    if (Array.isArray(restoredReminders)) {
      safeSetItem('lumenpax_reminders', JSON.stringify(restoredReminders));
      safeRemoveItem('lumenpax_reminders_v1');
      remindersRestored = true;
    }

    if (Object.keys(cookiePatch).length > 0) {
      saveAltarCookie(cookiePatch);
    }

    // 7. Notificar a todos los componentes activos (Altar, Devocionario, Santoral, Recordatorios, Estado v2)
    window.dispatchEvent(new CustomEvent(ALTAR_RESTORED_EVENT, { detail: preferences }));

    if (restoredPatron && restoredPatron.title) {
      window.dispatchEvent(
        new CustomEvent(ALTAR_DEVOTIONS_CHANGED_EVENT, {
          detail: { type: 'patron', devotion: restoredPatron },
        })
      );
    }
    if (restoredMarian && restoredMarian.title) {
      window.dispatchEvent(
        new CustomEvent(ALTAR_DEVOTIONS_CHANGED_EVENT, {
          detail: { type: 'marian', devotion: restoredMarian },
        })
      );
    }
    if ((!restoredPatron || !restoredPatron.title) && (!restoredMarian || !restoredMarian.title)) {
      window.dispatchEvent(new CustomEvent(ALTAR_DEVOTIONS_CHANGED_EVENT));
    }

    if (remindersRestored) {
      window.dispatchEvent(new CustomEvent('lumenpax_reminders_changed', { detail: restoredReminders }));
    }
    window.dispatchEvent(new CustomEvent(DEVOTIONAL_STATE_UPDATED_EVENT));
    window.dispatchEvent(new Event('storage'));
  } catch (err) {
    console.error('[altarSync] Error aplicando preferencias restauradas:', err);
  }
}

/** Alias canónico para restauración de preferencias del Altar */
export const restoreAltarPreferences = applyRestoredPreferences;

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

/**
 * Exporta un archivo JSON local con el respaldo anónimo del Altar y la llave de restauración,
 * compatible con iOS Safari y PWA Standalone (usa navigator.share({ files }) sin colgar la pestaña).
 */
export async function exportAltarBackupJson(): Promise<UniversalDownloadResult> {
  if (typeof window === 'undefined') {
    return { ok: false, method: 'error' };
  }

  const key = getClientRestorationKey();
  const preferences = collectLocalPreferences();
  const payload = {
    schema: 'lumenpax.altar.backup.v1',
    exportedAt: new Date().toISOString(),
    restorationKey: key,
    preferences,
  };

  const datePart = new Date().toISOString().slice(0, 10);
  return universalJsonBackupDownload({
    data: payload,
    filename: `lumenpax-altar-${datePart}.json`,
    title: 'LumenPax — Respaldo del Altar',
  });
}

