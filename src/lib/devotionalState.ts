import { safeGetItem, safeSetItem, safeRemoveItem } from '@/lib/safeStorage';
import { todayLocalISO, getLastPrayedDate, clearCandleBond } from '@/lib/candleRitual';
import {
  addOrUpdateReminder,
  getReminders,
  getTodayDateString,
  markReminderDayCompleted,
  saveReminders,
} from '@/lib/PrayerReminders';

export const DEVOTIONAL_STATE_EVENT = 'lumenpax:state-updated';

export const CANDLE_V2_KEY = 'lumenpax_active_candle_v2';
export const ROSARY_V2_KEY = 'lumenpax_active_rosary_v2';
export const NOVENA_V2_KEY = 'lumenpax_active_novena_v2';

const LEGACY_PERSONAL_INTENTIONS_KEYS = ['personal_intentions', 'lumenpax_personal_intentions'] as const;
const LEGACY_CIRIO_INTENTION_KEY = 'lumenpax_active_cirio_intention';
const LEGACY_ROSARY_PROGRESS_KEY = 'lumenpax_rosary_progress';
const LEGACY_ROSARY_INTENTION_KEY = 'lumenpax_active_rosary_intention';
const LEGACY_ACTIVE_NOVENA_KEY = 'active_novena';
const LEGACY_NOVENA_INTENTION_KEY = 'lumenpax_active_novena_intention';
const LEGACY_CANDLE_BOND_KEY = 'lumenpax_candle_bond';
const ACTIVE_NOVENA_REMINDER_ID = 'active_novena_reminder';

const NINE_DAYS_MS = 9 * 24 * 60 * 60 * 1000;

export interface ActiveCandleState {
  id: string;
  intentionId: string;
  intentionTitle: string;
  startedAt: string;
  expiresAt: string;
  durationDays: 9;
}

export type RosaryMysterySet = 'joyful' | 'sorrowful' | 'glorious' | 'luminous';

export interface ActiveRosaryState {
  id: string;
  intentionTitle: string;
  mysterySet: RosaryMysterySet;
  currentStepIndex: number;
  totalSteps: number;
  mode: 'guided' | 'traditional';
  updatedAt: string;
}

export interface ActiveNovenaState {
  id: string;
  saintId: string;
  saintName: string;
  intentionTitle: string;
  mode: 'prayer_only' | 'rosary_plus_novena';
  currentDay: number;
  totalDays: 9;
  completedDays: number[];
  lastPrayedDate: string | null;
}

export interface DevotionalStateSnapshot {
  activeCandle: ActiveCandleState | null;
  activeRosary: ActiveRosaryState | null;
  activeNovena: ActiveNovenaState | null;
}

export type CanonicalNovenaSaintId =
  | 'Virgen del Carmen'
  | 'San Judas Tadeo'
  | 'San Benito Abad'
  | 'San Miguel Arcángel'
  | 'Virgen de Guadalupe';

export type SupportedNovenaLocale =
  | 'es'
  | 'en'
  | 'pt'
  | 'it'
  | 'fr'
  | 'pl'
  | 'de'
  | 'tl'
  | 'ko'
  | 'vi'
  | 'ml'
  | 'id'
  | 'sw'
  | 'hr'
  | 'ht'
  | 'la';

export interface CanonicalNovenaSaint {
  id: CanonicalNovenaSaintId;
  names: Record<SupportedNovenaLocale, string>;
}

export const CANONICAL_NOVENA_SAINTS: readonly CanonicalNovenaSaint[] = [
  {
    id: 'Virgen del Carmen',
    names: {
      es: 'Virgen del Carmen',
      en: 'Our Lady of Mount Carmel',
      pt: 'Nossa Senhora do Carmo',
      it: 'Beata Vergine del Carmelo',
      fr: 'Notre-Dame du Mont-Carmel',
      pl: 'Matka Boża Szkaplerzna (z Góry Karmel)',
      de: 'Unsere Liebe Frau vom Berge Karmel',
      tl: 'Birhen ng Bundok Carmelo',
      ko: '갈멜 산의 성모 마리아',
      vi: 'Đức Mẹ Núi Cát Minh (Carmêlô)',
      ml: 'കർമ്മല മാതാവ്',
      id: 'Bunda Maria dari Gunung Karmel',
      sw: 'Bikira Maria wa Mlima Karmeli',
      hr: 'Gospa Karmelska',
      ht: 'Lavyèj Mòn Kamèl',
      la: 'Beata Maria Virgo de Monte Carmelo',
    },
  },
  {
    id: 'San Judas Tadeo',
    names: {
      es: 'San Judas Tadeo',
      en: 'Saint Jude Thaddeus',
      pt: 'São Judas Tadeu',
      it: 'San Giuda Taddeo',
      fr: 'Saint Jude Thaddée',
      pl: 'Święty Juda Tadeusz',
      de: 'Heiliger Judas Thaddäus',
      tl: 'San Judas Tadeo',
      ko: '성 유다 타대오 사도',
      vi: 'Thánh Giuđa Tađêô Tông Đồ',
      ml: 'വിശുദ്ധ യൂദാസ് തദേവൂസ്',
      id: 'Santo Yudas Tadeus',
      sw: 'Mtakatifu Yuda Thadeo',
      hr: 'Sveti Juda Tadej',
      ht: 'Sen Jid Tade',
      la: 'Sanctus Iudas Thaddaeus',
    },
  },
  {
    id: 'San Benito Abad',
    names: {
      es: 'San Benito Abad',
      en: 'Saint Benedict of Nursia',
      pt: 'São Bento Abade',
      it: 'San Benedetto Abate',
      fr: 'Saint Benoît de Nursie',
      pl: 'Święty Benedykt Opat',
      de: 'Heiliger Benedikt von Nursia',
      tl: 'San Benito Abad',
      ko: '성 베네딕토 아빠스',
      vi: 'Thánh Biển Đức Viện Phụ',
      ml: 'വിശുദ്ധ ബെനഡിക്ട് ആബട്ട്',
      id: 'Santo Benediktus Abas',
      sw: 'Mtakatifu Benedikto Abate',
      hr: 'Sveti Benedikt Opat',
      ht: 'Sen Benwa Abe',
      la: 'Sanctus Benedictus Abbas',
    },
  },
  {
    id: 'San Miguel Arcángel',
    names: {
      es: 'San Miguel Arcángel',
      en: 'Saint Michael the Archangel',
      pt: 'São Miguel Arcanjo',
      it: 'San Michele Arcangelo',
      fr: 'Saint Michel Archange',
      pl: 'Święty Michał Archanioł',
      de: 'Heiliger Erzengel Michael',
      tl: 'San Miguel Arkanghel',
      ko: '성 미카엘 대천사',
      vi: 'Tổng Lãnh Thiên Thần Micae',
      ml: 'വിശുദ്ധ മിഖായേൽ പ്രധാനദൂതൻ',
      id: 'Santo Mikhael Malaikat Agung',
      sw: 'Mtakatifu Mikaeli Malaika Mkuu',
      hr: 'Sveti Mihael Arkanđeo',
      ht: 'Sen Michèl Akanj',
      la: 'Sanctus Michael Archangelus',
    },
  },
  {
    id: 'Virgen de Guadalupe',
    names: {
      es: 'Virgen de Guadalupe',
      en: 'Our Lady of Guadalupe',
      pt: 'Nossa Senhora de Guadalupe',
      it: 'Nostra Signora di Guadalupe',
      fr: 'Notre-Dame de Guadalupe',
      pl: 'Matka Boża z Guadalupe',
      de: 'Unsere Liebe Frau von Guadalupe',
      tl: 'Birhen ng Guadalupe',
      ko: '과달루페의 성모 마리아',
      vi: 'Đức Mẹ Guadalupe',
      ml: 'ഗ്വാഡലൂപ്പെ മാതാവ്',
      id: 'Bunda Maria dari Guadalupe',
      sw: 'Bikira Maria wa Guadalupe',
      hr: 'Gospa Guadalupska',
      ht: 'Lavyèj Gwadaloup',
      la: 'Beata Maria Virgo de Guadalupe',
    },
  },
] as const;

const NOVENA_TO_PREFIX: Record<SupportedNovenaLocale, string> = {
  es: 'Novena a',
  en: 'Novena to',
  pt: 'Novena a',
  it: 'Novena a',
  fr: 'Neuvaine à',
  pl: 'Nowenna do',
  de: 'Novene zu',
  tl: 'Nobena kay',
  ko: '9일 기도 —',
  vi: 'Tuần Cửu Nhật kính',
  ml: 'നൊവേന —',
  id: 'Novena kepada',
  sw: 'Novena kwa',
  hr: 'Devetnica',
  ht: 'Nevenn pou',
  la: 'Novena ad',
};

const OUTER_QUOTE_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['"', '"'],
  ["'", "'"],
  ['«', '»'],
  ['“', '”'],
  ['„', '“'],
  ['‹', '›'],
  ['‘', '’'],
];

function stripOuterQuotes(value: string): string {
  let s = value.trim();
  let changed = true;
  while (changed && s.length > 0) {
    changed = false;
    for (const [open, close] of OUTER_QUOTE_PAIRS) {
      if (s.length >= open.length + close.length && s.startsWith(open) && s.endsWith(close)) {
        s = s.slice(open.length, s.length - close.length).trim();
        changed = true;
        break;
      }
    }
    if (!changed && s.length > 0 && /^["'«»“”„‹›‘’]$/.test(s[0])) {
      s = s.slice(1).trim();
      changed = true;
    }
    if (!changed && s.length > 0 && /^["'«»“”„‹›‘’]$/.test(s[s.length - 1])) {
      s = s.slice(0, -1).trim();
      changed = true;
    }
  }
  return s;
}

function normalizeLocaleKey(locale?: string): SupportedNovenaLocale {
  const short = (locale || 'es').toLowerCase().split('-')[0];
  if (short in NOVENA_TO_PREFIX) {
    return short as SupportedNovenaLocale;
  }
  return 'es';
}

function findCanonicalSaint(input?: string | null): CanonicalNovenaSaint | null {
  if (!input) return null;
  const normalized = sanitizeIntentionTitle(input).toLowerCase();
  if (!normalized) return null;

  for (const saint of CANONICAL_NOVENA_SAINTS) {
    if (saint.id.toLowerCase() === normalized) return saint;
    for (const locName of Object.values(saint.names)) {
      if (locName.toLowerCase() === normalized) return saint;
    }
  }
  return null;
}

export function getLocalizedNovenaSaintName(saintId: string, locale: string = 'es'): string {
  const loc = normalizeLocaleKey(locale);
  const match = findCanonicalSaint(saintId);
  if (match) {
    return match.names[loc] || match.names.es;
  }
  const cleaned = sanitizeIntentionTitle(saintId);
  return cleaned || CANONICAL_NOVENA_SAINTS[0].names[loc];
}

export function sanitizeIntentionTitle(raw: string): string {
  if (typeof raw !== 'string') return '';
  let s = stripOuterQuotes(raw.replace(/\s+/g, ' '));
  const prefixRegex =
    /^(?:novena|neuvaine|nowenna|novene|nobena|devetnica|tuần\s+cửu\s+nhật|novèn|nevenn|9일\s*기도|നൊവേന)\s*:\s*/i;
  while (prefixRegex.test(s)) {
    s = stripOuterQuotes(s.replace(prefixRegex, '').replace(/\s+/g, ' '));
  }
  return s.replace(/\s+/g, ' ').trim();
}

export function sanitizeNovenaTitle(raw: string, locale: string = 'es'): string {
  const loc = normalizeLocaleKey(locale);
  const prefix = NOVENA_TO_PREFIX[loc];

  let cleaned = sanitizeIntentionTitle(raw);
  const leadingPhraseRegex =
    /^(?:novena\s+(?:a|to|para|for|kepada|kwa|ad)|neuvaine\s+[àa]|nowenna\s+do|novene\s+zu|nobena\s+(?:kay|sa)|devetnica(?:\s+za)?|tuần\s+cửu\s+nhật(?:\s+kính)?|nevenn\s+pou|9일\s*기도\s*[—:-]?|നൊവേന\s*[—:-]?)\s+/i;

  while (leadingPhraseRegex.test(cleaned)) {
    cleaned = stripOuterQuotes(cleaned.replace(leadingPhraseRegex, '').replace(/\s+/g, ' '));
    cleaned = sanitizeIntentionTitle(cleaned);
  }

  if (!cleaned) {
    return prefix.replace(/\s+[a-zA-Zàáâäèéêëìíîïòóôöùúûüñç]+$/i, '').trim() || 'Novena';
  }

  return `${prefix} ${cleaned}`.replace(/\s+/g, ' ').trim();
}

export function getMysterySetForDate(date: Date = new Date()): RosaryMysterySet {
  const day = date.getDay();
  if (day === 0 || day === 3) return 'glorious';
  if (day === 1 || day === 6) return 'joyful';
  if (day === 2 || day === 5) return 'sorrowful';
  return 'luminous';
}

export function getDailyPrayerTurn(date: Date = new Date()): 'manana' | 'noche' {
  const hour = date.getHours();
  return hour >= 5 && hour < 18 ? 'manana' : 'noche';
}

export function getMysteryNumberFromStep(currentStepIndex: number, totalSteps: number = 82): number {
  const step = Number.isFinite(currentStepIndex) ? Math.max(0, Math.floor(currentStepIndex)) : 0;
  const total = Number.isFinite(totalSteps) && totalSteps > 0 ? Math.floor(totalSteps) : 82;

  if (total === 82) {
    if (step < 2) return 1;
    return Math.min(5, Math.floor((step - 2) / 14) + 1);
  }

  if (total === 79) {
    if (step < 7) return 1;
    return Math.min(5, Math.floor((step - 7) / 14) + 1);
  }

  const ratio = Math.min(0.999999, step / total);
  return Math.min(5, Math.max(1, Math.floor(ratio * 5) + 1));
}

export function getRemainingCandleTime(
  candle: ActiveCandleState | null,
  nowMs: number = Date.now()
): { expired: boolean; days: number; hours: number; minutes: number; totalHours: number } {
  if (!candle || !candle.expiresAt) {
    return { expired: true, days: 0, hours: 0, minutes: 0, totalHours: 0 };
  }
  const expiresMs = Date.parse(candle.expiresAt);
  if (Number.isNaN(expiresMs) || expiresMs <= nowMs) {
    return { expired: true, days: 0, hours: 0, minutes: 0, totalHours: 0 };
  }

  const diffMs = expiresMs - nowMs;
  const totalMinutes = Math.max(0, Math.floor(diffMs / 60000));
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = totalMinutes % 60;
  const totalHours = Math.max(0, Math.floor(diffMs / 3600000));

  return { expired: false, days, hours, minutes, totalHours };
}

function emitDevotionalStateEvent(): void {
  if (typeof window !== 'undefined') {
    try {
      window.dispatchEvent(new CustomEvent(DEVOTIONAL_STATE_EVENT));
    } catch {
      // Ignore event dispatch failures
    }
  }
}

export function getNovenaDailyProgress(
  novena: ActiveNovenaState,
  todayStr: string = todayLocalISO()
): {
  displayDay: number;
  nextDay: number;
  isCompletedToday: boolean;
  totalDays: 9;
} {
  const isCompletedToday = novena.lastPrayedDate === todayStr;
  const lastCompleted =
    novena.completedDays.length > 0
      ? novena.completedDays[novena.completedDays.length - 1]
      : 0;

  if (isCompletedToday) {
    const completedDay =
      lastCompleted > 0
        ? lastCompleted
        : novena.currentDay > 1
        ? novena.currentDay - 1
        : 1;
    const displayDay = clampNovenaDay(completedDay);
    const nextDay = Math.min(9, displayDay + 1);
    return { displayDay, nextDay, isCompletedToday: true, totalDays: 9 };
  }

  const pendingDay = clampNovenaDay(Math.max(novena.currentDay, lastCompleted + 1));
  return { displayDay: pendingDay, nextDay: pendingDay, isCompletedToday: false, totalDays: 9 };
}

function isValidMysterySet(val: unknown): val is RosaryMysterySet {
  return val === 'joyful' || val === 'sorrowful' || val === 'glorious' || val === 'luminous';
}

function clampNovenaDay(raw: unknown): number {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return 1;
  return Math.min(9, Math.max(1, Math.round(raw)));
}

function normalizeCompletedDays(raw: unknown): number[] {
  if (!Array.isArray(raw)) return [];
  const valid = raw
    .map((n) => (typeof n === 'number' ? Math.round(n) : Number.NaN))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 9);
  return Array.from(new Set(valid)).sort((a, b) => a - b);
}

export interface PersonalIntention {
  id: string;
  type: string;
  category: string;
  text: string;
  date: string;
  expiresAt?: string | null;
}

interface LegacyPersonalIntention {
  id?: string;
  type?: string;
  category?: string;
  text?: string;
  date?: string;
  expiresAt?: string | null;
}

function readLegacyPersonalIntentions(): LegacyPersonalIntention[] {
  for (const key of LEGACY_PERSONAL_INTENTIONS_KEYS) {
    const raw = safeGetItem(key);
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((item): item is LegacyPersonalIntention => Boolean(item && typeof item === 'object'));
      }
    } catch {
      // Ignore corrupt key
    }
  }
  return [];
}

function writeLegacyPersonalIntentions(list: LegacyPersonalIntention[]): void {
  try {
    const serialized = JSON.stringify(list);
    for (const key of LEGACY_PERSONAL_INTENTIONS_KEYS) {
      safeSetItem(key, serialized);
    }
  } catch {
    // Ignore storage serialization errors
  }
}

export function getPersonalIntentions(): PersonalIntention[] {
  if (typeof window === 'undefined') return [];
  const rawList = readLegacyPersonalIntentions();
  return rawList
    .map((item, idx): PersonalIntention | null => {
      const cleanText = sanitizeIntentionTitle(typeof item.text === 'string' ? item.text : '');
      if (!cleanText) return null;
      return {
        id: typeof item.id === 'string' && item.id ? item.id : `int_${idx}_${Date.now()}`,
        type: typeof item.type === 'string' && item.type ? item.type : 'cirio',
        category: typeof item.category === 'string' && item.category ? item.category : 'special',
        text: cleanText,
        date: typeof item.date === 'string' && item.date ? item.date : new Date().toISOString(),
        expiresAt: item.expiresAt ?? null,
      };
    })
    .filter((item): item is PersonalIntention => item !== null);
}

export function addPersonalIntention(params: {
  id?: string;
  type: string;
  category: string;
  text: string;
  date?: string;
  expiresAt?: string | null;
}): PersonalIntention[] {
  const cleanText = sanitizeIntentionTitle(params.text);
  const existing = getPersonalIntentions();
  if (!cleanText) return existing;

  const newItem: PersonalIntention = {
    id: params.id || Date.now().toString(),
    type: params.type,
    category: params.category,
    text: cleanText,
    date: params.date || new Date().toISOString(),
    expiresAt: params.expiresAt ?? null,
  };
  const updated = [...existing, newItem];
  writeLegacyPersonalIntentions(updated);
  emitDevotionalStateEvent();
  return updated;
}

function sanitizeCandleObject(raw: unknown, nowMs: number): ActiveCandleState | null {
  if (!raw || typeof raw !== 'object') return null;
  const c = raw as Partial<ActiveCandleState>;
  if (typeof c.expiresAt !== 'string') return null;

  const expiresMs = Date.parse(c.expiresAt);
  if (Number.isNaN(expiresMs) || expiresMs <= nowMs) {
    return null;
  }

  const startedAt =
    typeof c.startedAt === 'string' && !Number.isNaN(Date.parse(c.startedAt))
      ? c.startedAt
      : new Date(expiresMs - NINE_DAYS_MS).toISOString();

  return {
    id: typeof c.id === 'string' && c.id ? c.id : `candle_${startedAt}`,
    intentionId: typeof c.intentionId === 'string' && c.intentionId ? c.intentionId : `int_${startedAt}`,
    intentionTitle: sanitizeIntentionTitle(typeof c.intentionTitle === 'string' ? c.intentionTitle : ''),
    startedAt,
    expiresAt: new Date(expiresMs).toISOString(),
    durationDays: 9,
  };
}

function readOrMigrateCandle(nowMs: number): ActiveCandleState | null {
  const rawV2 = safeGetItem(CANDLE_V2_KEY);
  if (rawV2) {
    try {
      const parsed = JSON.parse(rawV2);
      const sanitized = sanitizeCandleObject(parsed, nowMs);
      if (sanitized) {
        return sanitized;
      }
      safeRemoveItem(CANDLE_V2_KEY);
      return null;
    } catch {
      safeRemoveItem(CANDLE_V2_KEY);
    }
  }

  // Legacy migration from personal_intentions / lumenpax_active_cirio_intention
  const intentions = readLegacyPersonalIntentions();
  let legacyCandle: LegacyPersonalIntention | undefined;
  for (let i = intentions.length - 1; i >= 0; i--) {
    if (intentions[i].type === 'cirio') {
      legacyCandle = intentions[i];
      break;
    }
  }

  if (legacyCandle) {
    const startMs =
      legacyCandle.date && !Number.isNaN(Date.parse(legacyCandle.date))
        ? Date.parse(legacyCandle.date)
        : nowMs;
    const expMs =
      legacyCandle.expiresAt && !Number.isNaN(Date.parse(legacyCandle.expiresAt))
        ? Date.parse(legacyCandle.expiresAt)
        : startMs + NINE_DAYS_MS;

    if (expMs <= nowMs) {
      return null;
    }

    const rawTitle = legacyCandle.text || safeGetItem(LEGACY_CIRIO_INTENTION_KEY) || '';
    const migrated: ActiveCandleState = {
      id: legacyCandle.id || `candle_${startMs}`,
      intentionId: legacyCandle.id || `int_${startMs}`,
      intentionTitle: sanitizeIntentionTitle(rawTitle),
      startedAt: new Date(startMs).toISOString(),
      expiresAt: new Date(expMs).toISOString(),
      durationDays: 9,
    };
    safeSetItem(CANDLE_V2_KEY, JSON.stringify(migrated));
    return migrated;
  }

  return null;
}

function sanitizeRosaryObject(raw: unknown): ActiveRosaryState | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<ActiveRosaryState>;
  if (typeof r.currentStepIndex !== 'number' || !Number.isFinite(r.currentStepIndex)) {
    return null;
  }
  const totalSteps =
    typeof r.totalSteps === 'number' && Number.isFinite(r.totalSteps) && r.totalSteps > 0
      ? Math.round(r.totalSteps)
      : 82;
  const currentStepIndex = Math.max(0, Math.min(totalSteps, Math.round(r.currentStepIndex)));

  return {
    id: typeof r.id === 'string' && r.id ? r.id : 'rosary_active',
    intentionTitle: sanitizeIntentionTitle(typeof r.intentionTitle === 'string' ? r.intentionTitle : ''),
    mysterySet: isValidMysterySet(r.mysterySet) ? r.mysterySet : getMysterySetForDate(),
    currentStepIndex,
    totalSteps,
    mode: r.mode === 'traditional' ? 'traditional' : 'guided',
    updatedAt:
      typeof r.updatedAt === 'string' && !Number.isNaN(Date.parse(r.updatedAt))
        ? r.updatedAt
        : new Date().toISOString(),
  };
}

function readOrMigrateRosary(): ActiveRosaryState | null {
  const rawV2 = safeGetItem(ROSARY_V2_KEY);
  if (rawV2) {
    try {
      const parsed = JSON.parse(rawV2);
      const sanitized = sanitizeRosaryObject(parsed);
      if (sanitized) return sanitized;
      safeRemoveItem(ROSARY_V2_KEY);
    } catch {
      safeRemoveItem(ROSARY_V2_KEY);
    }
  }

  const rawLegacy = safeGetItem(LEGACY_ROSARY_PROGRESS_KEY);
  if (!rawLegacy) return null;

  try {
    const parsed = JSON.parse(rawLegacy) as {
      beadIndex?: number;
      mode?: string;
      tradition?: string;
      timestamp?: number;
    };
    if (!parsed || typeof parsed.beadIndex !== 'number' || parsed.beadIndex <= 0) {
      return null;
    }

    const totalSteps = parsed.tradition === 'romano' ? 79 : 82;
    const rawIntention =
      safeGetItem(LEGACY_ROSARY_INTENTION_KEY) ||
      safeGetItem(LEGACY_NOVENA_INTENTION_KEY) ||
      '';

    const migrated: ActiveRosaryState = {
      id: 'rosary_active',
      intentionTitle: sanitizeIntentionTitle(rawIntention),
      mysterySet: getMysterySetForDate(),
      currentStepIndex: Math.max(0, Math.min(totalSteps, Math.round(parsed.beadIndex))),
      totalSteps,
      mode: parsed.mode === 'traditional' ? 'traditional' : 'guided',
      updatedAt:
        typeof parsed.timestamp === 'number' && Number.isFinite(parsed.timestamp)
          ? new Date(parsed.timestamp).toISOString()
          : new Date().toISOString(),
    };
    safeSetItem(ROSARY_V2_KEY, JSON.stringify(migrated));
    return migrated;
  } catch {
    return null;
  }
}

function sanitizeNovenaObject(raw: unknown): ActiveNovenaState | null {
  if (!raw || typeof raw !== 'object') return null;
  const n = raw as Partial<ActiveNovenaState>;
  if (!n.saintId && !n.saintName && typeof n.currentDay !== 'number') return null;

  const canonical = findCanonicalSaint(n.saintId || n.saintName);
  const saintId = canonical ? canonical.id : sanitizeIntentionTitle(String(n.saintId || n.saintName || CANONICAL_NOVENA_SAINTS[0].id));
  const saintName = sanitizeIntentionTitle(
    typeof n.saintName === 'string' && n.saintName ? n.saintName : getLocalizedNovenaSaintName(saintId, 'es')
  );
  const currentDay = clampNovenaDay(n.currentDay);
  const completedDays = normalizeCompletedDays(n.completedDays);
  const mode: ActiveNovenaState['mode'] =
    n.mode === 'rosary_plus_novena' || (n.mode as string) === 'rosario'
      ? 'rosary_plus_novena'
      : 'prayer_only';

  return {
    id: typeof n.id === 'string' && n.id ? n.id : `novena_${saintId.toLowerCase().replace(/\s+/g, '_')}`,
    saintId,
    saintName,
    intentionTitle: sanitizeIntentionTitle(typeof n.intentionTitle === 'string' ? n.intentionTitle : ''),
    mode,
    currentDay,
    totalDays: 9,
    completedDays,
    lastPrayedDate: typeof n.lastPrayedDate === 'string' && n.lastPrayedDate ? n.lastPrayedDate : null,
  };
}

function readOrMigrateNovena(): ActiveNovenaState | null {
  const rawV2 = safeGetItem(NOVENA_V2_KEY);
  if (rawV2) {
    try {
      const parsed = JSON.parse(rawV2);
      const sanitized = sanitizeNovenaObject(parsed);
      if (sanitized) return sanitized;
      safeRemoveItem(NOVENA_V2_KEY);
    } catch {
      safeRemoveItem(NOVENA_V2_KEY);
    }
  }

  const rawLegacy = safeGetItem(LEGACY_ACTIVE_NOVENA_KEY);
  if (!rawLegacy) return null;

  try {
    const parsed = JSON.parse(rawLegacy) as { saint?: string; mode?: string; day?: number };
    if (!parsed || typeof parsed !== 'object') return null;

    const canonical = findCanonicalSaint(parsed.saint);
    const saintId = canonical ? canonical.id : sanitizeIntentionTitle(parsed.saint || CANONICAL_NOVENA_SAINTS[0].id);
    const currentDay = clampNovenaDay(parsed.day);
    const completedDays =
      currentDay > 1 ? Array.from({ length: currentDay - 1 }, (_, i) => i + 1) : [];
    const rawIntention = safeGetItem(LEGACY_NOVENA_INTENTION_KEY) || '';

    const migrated: ActiveNovenaState = {
      id: `novena_${saintId.toLowerCase().replace(/\s+/g, '_')}`,
      saintId,
      saintName: getLocalizedNovenaSaintName(saintId, 'es'),
      intentionTitle: sanitizeIntentionTitle(rawIntention),
      mode: parsed.mode === 'rosario' || parsed.mode === 'rosary_plus_novena' ? 'rosary_plus_novena' : 'prayer_only',
      currentDay,
      totalDays: 9,
      completedDays,
      lastPrayedDate: getLastPrayedDate(),
    };
    safeSetItem(NOVENA_V2_KEY, JSON.stringify(migrated));
    return migrated;
  } catch {
    return null;
  }
}

export function readDevotionalState(): DevotionalStateSnapshot {
  if (typeof window === 'undefined') {
    return {
      activeCandle: null,
      activeRosary: null,
      activeNovena: null,
    };
  }

  const nowMs = Date.now();
  return {
    activeCandle: readOrMigrateCandle(nowMs),
    activeRosary: readOrMigrateRosary(),
    activeNovena: readOrMigrateNovena(),
  };
}

export function startActiveCandle(params: {
  intentionId?: string;
  intentionTitle: string;
}): ActiveCandleState {
  const nowMs = Date.now();
  const startedAt = new Date(nowMs).toISOString();
  const expiresAt = new Date(nowMs + NINE_DAYS_MS).toISOString();
  const cleanTitle = sanitizeIntentionTitle(params.intentionTitle);
  const id = `candle_${nowMs}`;
  const intentionId = params.intentionId?.trim() || id;

  const candle: ActiveCandleState = {
    id,
    intentionId,
    intentionTitle: cleanTitle,
    startedAt,
    expiresAt,
    durationDays: 9,
  };

  safeSetItem(CANDLE_V2_KEY, JSON.stringify(candle));

  // Keep legacy keys synchronized
  const existingIntentions = getPersonalIntentions().filter((i) => i.type !== 'cirio');
  existingIntentions.push({
    id: intentionId,
    type: 'cirio',
    category: 'personal',
    text: cleanTitle,
    date: startedAt,
    expiresAt,
  });
  writeLegacyPersonalIntentions(existingIntentions);
  safeSetItem(LEGACY_CIRIO_INTENTION_KEY, cleanTitle);

  const currentNovena = readOrMigrateNovena();
  const novenaBound = Boolean(
    currentNovena && currentNovena.intentionTitle && currentNovena.intentionTitle.trim() === cleanTitle
  );
  safeSetItem(LEGACY_CANDLE_BOND_KEY, JSON.stringify({ text: cleanTitle, novenaBound }));

  emitDevotionalStateEvent();
  return candle;
}

export function clearActiveCandle(): void {
  safeRemoveItem(CANDLE_V2_KEY);
  safeRemoveItem(LEGACY_CIRIO_INTENTION_KEY);
  safeRemoveItem(LEGACY_CANDLE_BOND_KEY);

  const existingIntentions = getPersonalIntentions();
  if (existingIntentions.some((i) => i.type === 'cirio')) {
    writeLegacyPersonalIntentions(existingIntentions.filter((i) => i.type !== 'cirio'));
  }

  emitDevotionalStateEvent();
}

function syncLegacyRosaryKeys(rosary: ActiveRosaryState): void {
  if (rosary.intentionTitle) {
    safeSetItem(LEGACY_ROSARY_INTENTION_KEY, rosary.intentionTitle);
  }
  if (rosary.currentStepIndex > 0) {
    const mysteryIndex = Math.max(0, Math.min(4, getMysteryNumberFromStep(rosary.currentStepIndex, rosary.totalSteps) - 1));
    safeSetItem(
      LEGACY_ROSARY_PROGRESS_KEY,
      JSON.stringify({
        mysteryIndex,
        beadIndex: rosary.currentStepIndex,
        mode: rosary.mode,
        prayerType: 'rosary',
        tradition: rosary.totalSteps === 79 ? 'romano' : 'hispano',
        timestamp: Date.parse(rosary.updatedAt) || Date.now(),
      })
    );
  } else {
    safeRemoveItem(LEGACY_ROSARY_PROGRESS_KEY);
  }
}

export function startActiveRosary(params: {
  intentionTitle: string;
  mysterySet?: RosaryMysterySet;
  currentStepIndex?: number;
  totalSteps?: number;
  mode?: 'guided' | 'traditional';
}): ActiveRosaryState {
  const cleanTitle = sanitizeIntentionTitle(params.intentionTitle);
  const totalSteps =
    typeof params.totalSteps === 'number' && Number.isFinite(params.totalSteps) && params.totalSteps > 0
      ? Math.round(params.totalSteps)
      : 82;
  const currentStepIndex =
    typeof params.currentStepIndex === 'number' && Number.isFinite(params.currentStepIndex)
      ? Math.max(0, Math.min(totalSteps, Math.round(params.currentStepIndex)))
      : 0;

  const rosary: ActiveRosaryState = {
    id: `rosary_${Date.now()}`,
    intentionTitle: cleanTitle,
    mysterySet: params.mysterySet && isValidMysterySet(params.mysterySet) ? params.mysterySet : getMysterySetForDate(),
    currentStepIndex,
    totalSteps,
    mode: params.mode === 'traditional' ? 'traditional' : 'guided',
    updatedAt: new Date().toISOString(),
  };

  safeSetItem(ROSARY_V2_KEY, JSON.stringify(rosary));
  syncLegacyRosaryKeys(rosary);
  emitDevotionalStateEvent();
  return rosary;
}

export function updateActiveRosaryStep(
  currentStepIndex: number,
  totalSteps: number,
  mysteryIndexOrSet?: number | RosaryMysterySet,
  mode?: 'guided' | 'traditional'
): ActiveRosaryState | null {
  const safeTotal = Number.isFinite(totalSteps) && totalSteps > 0 ? Math.round(totalSteps) : 82;
  const safeStep = Number.isFinite(currentStepIndex)
    ? Math.max(0, Math.min(safeTotal, Math.round(currentStepIndex)))
    : 0;

  const existing = readOrMigrateRosary();
  const fallbackIntention = sanitizeIntentionTitle(
    existing?.intentionTitle ||
      safeGetItem(LEGACY_ROSARY_INTENTION_KEY) ||
      safeGetItem(LEGACY_NOVENA_INTENTION_KEY) ||
      ''
  );

  const resolvedMysterySet: RosaryMysterySet = isValidMysterySet(mysteryIndexOrSet)
    ? mysteryIndexOrSet
    : existing?.mysterySet || getMysterySetForDate();

  const updated: ActiveRosaryState = {
    id: existing?.id || `rosary_${Date.now()}`,
    intentionTitle: fallbackIntention,
    mysterySet: resolvedMysterySet,
    currentStepIndex: safeStep,
    totalSteps: safeTotal,
    mode: mode ?? existing?.mode ?? 'guided',
    updatedAt: new Date().toISOString(),
  };

  safeSetItem(ROSARY_V2_KEY, JSON.stringify(updated));
  syncLegacyRosaryKeys(updated);
  emitDevotionalStateEvent();
  return updated;
}

export function clearActiveRosary(): void {
  safeRemoveItem(ROSARY_V2_KEY);
  safeRemoveItem(LEGACY_ROSARY_PROGRESS_KEY);
  safeRemoveItem(LEGACY_ROSARY_INTENTION_KEY);
  emitDevotionalStateEvent();
}

export function startActiveNovena(params: {
  saintId: string;
  saintName?: string;
  intentionTitle: string;
  mode: 'prayer_only' | 'rosary_plus_novena';
}): ActiveNovenaState {
  const canonical = findCanonicalSaint(params.saintId);
  const saintId = canonical ? canonical.id : sanitizeIntentionTitle(params.saintId) || CANONICAL_NOVENA_SAINTS[0].id;
  const saintName = sanitizeIntentionTitle(
    params.saintName || getLocalizedNovenaSaintName(saintId, 'es')
  );
  const intentionTitle = sanitizeIntentionTitle(params.intentionTitle);
  const mode: ActiveNovenaState['mode'] =
    params.mode === 'rosary_plus_novena' ? 'rosary_plus_novena' : 'prayer_only';

  const novena: ActiveNovenaState = {
    id: `novena_${Date.now()}`,
    saintId,
    saintName,
    intentionTitle,
    mode,
    currentDay: 1,
    totalDays: 9,
    completedDays: [],
    lastPrayedDate: null,
  };

  safeSetItem(NOVENA_V2_KEY, JSON.stringify(novena));
  safeSetItem(
    LEGACY_ACTIVE_NOVENA_KEY,
    JSON.stringify({
      saint: novena.saintId,
      mode: mode === 'rosary_plus_novena' ? 'rosario' : 'solo',
      day: 1,
    })
  );
  if (intentionTitle) {
    safeSetItem(LEGACY_NOVENA_INTENTION_KEY, intentionTitle);
  } else {
    safeRemoveItem(LEGACY_NOVENA_INTENTION_KEY);
  }

  // Sync a clean 9-day novena reminder
  const existingNovenaReminder = getReminders().find(
    (r) => r.id === ACTIVE_NOVENA_REMINDER_ID || r.type === 'novena'
  );
  addOrUpdateReminder({
    id: ACTIVE_NOVENA_REMINDER_ID,
    type: 'novena',
    title: saintName,
    time: existingNovenaReminder?.time || '09:00',
    startDate: getTodayDateString(),
    totalDays: 9,
    completedDays: [],
    enabled: true,
    intention: intentionTitle || saintName,
    referenceId: novena.id,
  });

  emitDevotionalStateEvent();
  return novena;
}

export function completeActiveNovenaDay(dayCompleted: number): ActiveNovenaState | null {
  const current = readOrMigrateNovena();
  if (!current) return null;

  const day = clampNovenaDay(dayCompleted);
  const today = todayLocalISO();

  safeSetItem('lastPrayedDate', today);
  safeSetItem('lumenpax_last_prayed_date', today);

  const reminders = getReminders();
  reminders
    .filter((r) => r.type === 'novena' && (r.enabled || r.id === ACTIVE_NOVENA_REMINDER_ID))
    .forEach((r) => markReminderDayCompleted(r.id, today));

  if (day >= 9) {
    safeRemoveItem(NOVENA_V2_KEY);
    safeRemoveItem(LEGACY_ACTIVE_NOVENA_KEY);
    safeRemoveItem(LEGACY_NOVENA_INTENTION_KEY);
    clearCandleBond();

    const remainingReminders = getReminders().map((r) =>
      r.type === 'novena' ? { ...r, enabled: false } : r
    );
    saveReminders(remainingReminders);
    emitDevotionalStateEvent();
    return null;
  }

  const completedDays = normalizeCompletedDays([...current.completedDays, day]);
  const nextDay = Math.min(9, day + 1);
  const updated: ActiveNovenaState = {
    ...current,
    currentDay: nextDay,
    totalDays: 9,
    completedDays,
    lastPrayedDate: today,
  };

  safeSetItem(NOVENA_V2_KEY, JSON.stringify(updated));
  safeSetItem(
    LEGACY_ACTIVE_NOVENA_KEY,
    JSON.stringify({
      saint: updated.saintId,
      mode: updated.mode === 'rosary_plus_novena' ? 'rosario' : 'solo',
      day: nextDay,
    })
  );

  emitDevotionalStateEvent();
  return updated;
}

export function abandonActiveNovena(): void {
  safeRemoveItem(NOVENA_V2_KEY);
  safeRemoveItem(LEGACY_ACTIVE_NOVENA_KEY);
  safeRemoveItem(LEGACY_NOVENA_INTENTION_KEY);

  // If candle bond was tied to the novena, preserve the candle text but unbind novena
  const rawBond = safeGetItem(LEGACY_CANDLE_BOND_KEY);
  if (rawBond) {
    try {
      const parsed = JSON.parse(rawBond) as { text?: string; novenaBound?: boolean };
      if (parsed && parsed.novenaBound) {
        safeSetItem(
          LEGACY_CANDLE_BOND_KEY,
          JSON.stringify({ text: parsed.text || '', novenaBound: false })
        );
      }
    } catch {
      safeRemoveItem(LEGACY_CANDLE_BOND_KEY);
    }
  }

  // Remove active novena reminders so commitment cards disappear cleanly
  const filteredReminders = getReminders().filter((r) => r.type !== 'novena');
  saveReminders(filteredReminders);

  emitDevotionalStateEvent();
}
