import { safeGetItem, safeSetItem, safeRemoveItem } from '@/lib/safeStorage';

/** Duración de la pulsación del ritual de encendido del Cirio (ms) */
export const LONG_PRESS_DURATION = 3500;

const LAST_PRAYED_KEY = 'lumenpax_last_prayed_date';
const CANDLE_BOND_KEY = 'lumenpax_candle_bond';
const PERSONAL_INTENTIONS_KEYS = ['personal_intentions', 'lumenpax_personal_intentions'] as const;

export interface ActiveNovenaState {
  saint: string;
  mode: string;
  day: number;
}

interface CandleBond {
  text: string;
  novenaBound: boolean;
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
}

export function getActiveNovena(): ActiveNovenaState | null {
  const raw = safeGetItem('active_novena');
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<ActiveNovenaState>;
    if (!data || typeof data.day !== 'number') return null;
    return { saint: data.saint || '', mode: data.mode || '', day: data.day };
  } catch {
    return null;
  }
}

/** ¿La intención coincide con la de una Novena activa? */
export function isNovenaBoundIntention(text: string): boolean {
  if (!getActiveNovena()) return false;
  const novenaIntention = safeGetItem('lumenpax_active_novena_intention');
  return Boolean(novenaIntention) && novenaIntention?.trim() === text.trim();
}

export function bindCandleToIntention(text: string): boolean {
  const novenaBound = isNovenaBoundIntention(text);
  safeSetItem(CANDLE_BOND_KEY, JSON.stringify({ text, novenaBound } satisfies CandleBond));
  if (novenaBound && getLastPrayedDate() !== todayLocalISO()) {
    markPrayedToday();
  }
  return novenaBound;
}

export function clearCandleBond(): void {
  safeRemoveItem(CANDLE_BOND_KEY);
}

function readBond(): CandleBond | null {
  const raw = safeGetItem(CANDLE_BOND_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as CandleBond;
    return parsed && typeof parsed.text === 'string' ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Brasa latente: si hoy es distinto a lastPrayedDate y hay una Novena activa,
 * el Cirio aguarda la oración del día para reavivarse.
 */
export function getEmberState(): { day: number; saint: string } | null {
  const novena = getActiveNovena();
  if (!novena) return null;
  if (getLastPrayedDate() === todayLocalISO()) return null;
  return { day: novena.day, saint: novena.saint };
}

function candleDurationMs(): number {
  const foundational = new Date().getFullYear() <= 2026 || safeGetItem('lumenpax_is_custodio') === 'true';
  return foundational ? 9 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
}

/** Reaviva el último Cirio guardado tras completar la oración del día */
export function relightBoundCandle(): void {
  const raw = safeGetItem(PERSONAL_INTENTIONS_KEYS[0]);
  if (!raw) return;
  try {
    const list = JSON.parse(raw) as Array<{ type: string; expiresAt?: string | null }>;
    if (!Array.isArray(list)) return;
    for (let i = list.length - 1; i >= 0; i--) {
      if (list[i].type === 'cirio') {
        list[i].expiresAt = new Date(Date.now() + candleDurationMs()).toISOString();
        break;
      }
    }
    const serialized = JSON.stringify(list);
    PERSONAL_INTENTIONS_KEYS.forEach((key) => safeSetItem(key, serialized));
  } catch {
    // Datos corruptos: se ignoran
  }
}

