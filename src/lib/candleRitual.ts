import { safeGetItem, safeSetItem, safeRemoveItem } from '@/lib/safeStorage';

/** Duración de la pulsación del ritual de encendido del Cirio (ms) */
export const LONG_PRESS_DURATION = 3500;

const CANDLE_BOND_KEY = 'lumenpax_candle_bond';
const PERSONAL_INTENTIONS_KEYS = ['personal_intentions', 'lumenpax_personal_intentions'] as const;
const NOVENA_V2_KEY = 'lumenpax_active_novena_v2';
const CANDLE_V2_KEY = 'lumenpax_active_candle_v2';
const STATE_EVENT = 'lumenpax:state-updated';

export interface ActiveNovenaState {
  saint: string;
  mode: string;
  day: number;
}

interface CandleBond {
  text: string;
  novenaBound: boolean;
}

interface V2NovenaShape {
  saintId?: string;
  saintName?: string;
  intentionTitle?: string;
  mode?: string;
  currentDay?: number;
  lastPrayedDate?: string | null;
}

function clampNovenaDay(raw: unknown): number {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return 1;
  return Math.min(9, Math.max(1, Math.round(raw)));
}

function emitStateUpdated(): void {
  if (typeof window !== 'undefined') {
    try {
      window.dispatchEvent(new CustomEvent(STATE_EVENT));
    } catch {
      // Ignore event dispatch failures
    }
  }
}

function readV2Novena(): V2NovenaShape | null {
  const raw = safeGetItem(NOVENA_V2_KEY);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as V2NovenaShape;
    if (!data || typeof data !== 'object') return null;
    if (!data.saintId && !data.saintName && typeof data.currentDay !== 'number') return null;
    return data;
  } catch {
    return null;
  }
}

/** Fecha local del dispositivo en formato YYYY-MM-DD */
export function todayLocalISO(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getLastPrayedDate(): string | null {
  return safeGetItem('lastPrayedDate') || safeGetItem('lumenpax_last_prayed_date');
}

export function markPrayedToday(): void {
  const today = todayLocalISO();
  safeSetItem('lastPrayedDate', today);
  safeSetItem('lumenpax_last_prayed_date', today);
  emitStateUpdated();
}

export function getActiveNovena(): ActiveNovenaState | null {
  const v2 = readV2Novena();
  if (v2) {
    return {
      saint: v2.saintId || v2.saintName || '',
      mode: v2.mode || 'prayer_only',
      day: clampNovenaDay(v2.currentDay),
    };
  }

  const raw = safeGetItem('active_novena');
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<ActiveNovenaState>;
    if (!data || typeof data.day !== 'number' || !Number.isFinite(data.day)) return null;
    return {
      saint: data.saint || '',
      mode: data.mode || '',
      day: clampNovenaDay(data.day),
    };
  } catch {
    return null;
  }
}

/** ¿La intención coincide con la de una Novena activa? */
export function isNovenaBoundIntention(text: string): boolean {
  const novena = getActiveNovena();
  if (!novena) return false;
  const v2 = readV2Novena();
  const novenaIntention = v2?.intentionTitle || safeGetItem('lumenpax_active_novena_intention');
  return Boolean(novenaIntention) && novenaIntention?.trim() === text.trim();
}

export function bindCandleToIntention(text: string): boolean {
  const novenaBound = isNovenaBoundIntention(text);
  safeSetItem(CANDLE_BOND_KEY, JSON.stringify({ text, novenaBound } satisfies CandleBond));
  if (novenaBound && getLastPrayedDate() !== todayLocalISO()) {
    markPrayedToday();
  } else {
    emitStateUpdated();
  }
  return novenaBound;
}

export function clearCandleBond(): void {
  safeRemoveItem(CANDLE_BOND_KEY);
  emitStateUpdated();
}

/**
 * Brasa latente: si hoy es distinto a lastPrayedDate y hay una Novena activa,
 * el Cirio aguarda la oración del día para reavivarse.
 */
export function getEmberState(): { day: number; saint: string } | null {
  const novena = getActiveNovena();
  if (!novena) return null;
  const v2 = readV2Novena();
  const lastPrayed = v2?.lastPrayedDate || getLastPrayedDate();
  if (lastPrayed === todayLocalISO()) return null;
  return { day: clampNovenaDay(novena.day), saint: novena.saint };
}

function candleDurationMs(): number {
  const foundational = new Date().getFullYear() <= 2026 || safeGetItem('lumenpax_is_custodio') === 'true';
  return foundational ? 9 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
}

/** Reaviva el último Cirio guardado tras completar la oración del día */
export function relightBoundCandle(): void {
  const nextExpiresAt = new Date(Date.now() + candleDurationMs()).toISOString();

  const rawV2 = safeGetItem(CANDLE_V2_KEY);
  if (rawV2) {
    try {
      const parsedV2 = JSON.parse(rawV2) as Record<string, unknown>;
      if (parsedV2 && typeof parsedV2 === 'object') {
        parsedV2.expiresAt = nextExpiresAt;
        safeSetItem(CANDLE_V2_KEY, JSON.stringify(parsedV2));
      }
    } catch {
      // Datos corruptos: se ignoran
    }
  }

  const raw = safeGetItem(PERSONAL_INTENTIONS_KEYS[0]);
  if (!raw) {
    emitStateUpdated();
    return;
  }
  try {
    const list = JSON.parse(raw) as Array<{ type: string; expiresAt?: string | null }>;
    if (Array.isArray(list)) {
      for (let i = list.length - 1; i >= 0; i--) {
        if (list[i].type === 'cirio') {
          list[i].expiresAt = nextExpiresAt;
          break;
        }
      }
      const serialized = JSON.stringify(list);
      PERSONAL_INTENTIONS_KEYS.forEach((key) => safeSetItem(key, serialized));
    }
  } catch {
    // Datos corruptos: se ignoran
  }
  emitStateUpdated();
}

