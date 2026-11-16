/**
 * LumenPax — Motor de Recordatorios de Oración y Notificaciones PWA
 * Gestiona avisos de Novenas (9 días), Cirios (9 días), Santo Rosario y Devocionario
 * con consentimiento explícito del usuario y persistencia local reactiva.
 */

import { supabase } from '@/lib/supabase/client';
import { safeGetItem, safeSetItem } from '@/lib/safeStorage';

export type ReminderType = 
  | 'novena' 
  | 'candle' 
  | 'rosary' 
  | 'devotional_morning' 
  | 'devotional_evening'
  | 'patron_feast_prior'
  | 'patron_feast_day';

export interface PrayerReminder {
  id: string;
  type: ReminderType;
  title: string;
  time: string; // HH:mm, ej: "07:30", "12:00", "20:00"
  startDate: string; // YYYY-MM-DD
  totalDays: number; // 9 para novenas y cirios, 1 para rosario, -1 para devocionario continuo
  completedDays: string[]; // Fechas YYYY-MM-DD ya rezadas
  enabled: boolean;
  intention?: string;
  referenceId?: string;
  lastNotifiedDate?: string; // YYYY-MM-DD para evitar disparos duplicados el mismo día
  createdAt: number;
}

export const REMINDERS_STORAGE_KEY = 'lumenpax_reminders';
export const REMINDERS_CHANGED_EVENT = 'lumenpax_reminders_changed';
const DEVOTIONAL_STATE_CHANGED_EVENT = 'lumenpax:state-updated';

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

function sanitizeReminderTitle(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  let s = stripOuterQuotes(raw.replace(/\s+/g, ' '));
  const prefixRegex = /^(?:novena|neuvaine|nowenna|novene|nobena|devetnica|tuần\s+cửu\s+nhật|novèn|nevenn|9일\s*기도|നൊവേന)\s*:\s*/i;
  while (prefixRegex.test(s)) {
    s = stripOuterQuotes(s.replace(prefixRegex, '').replace(/\s+/g, ' '));
  }
  return s.replace(/\s+/g, ' ').trim();
}

function normalizeReminder(raw: unknown): PrayerReminder | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<PrayerReminder>;
  if (!r.id || !r.type) return null;

  const isNineDay = r.type === 'novena' || r.type === 'candle';
  const totalDays = isNineDay
    ? 9
    : (typeof r.totalDays === 'number' ? r.totalDays : 1);

  return {
    id: String(r.id),
    type: r.type,
    title: sanitizeReminderTitle(r.title ?? ''),
    time: typeof r.time === 'string' && r.time ? r.time : '09:00',
    startDate: typeof r.startDate === 'string' && r.startDate ? r.startDate : getTodayDateString(),
    totalDays,
    completedDays: Array.isArray(r.completedDays)
      ? Array.from(new Set(r.completedDays.filter((d): d is string => typeof d === 'string')))
      : [],
    enabled: Boolean(r.enabled),
    ...(r.intention !== undefined ? { intention: sanitizeReminderTitle(r.intention) } : {}),
    ...(r.referenceId !== undefined ? { referenceId: r.referenceId } : {}),
    ...(r.lastNotifiedDate !== undefined ? { lastNotifiedDate: r.lastNotifiedDate } : {}),
    createdAt: typeof r.createdAt === 'number' ? r.createdAt : Date.now(),
  };
}

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getCurrentTimeHHMM(): string {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

export interface DayProgress {
  currentDay: number;
  totalDays: number;
  isCompletedToday: boolean;
  isExpired: boolean;
}

export function calculateReminderProgress(reminder: PrayerReminder, todayStr?: string): DayProgress {
  const today = todayStr || getTodayDateString();
  const uniqueCompletedDays = Array.from(new Set(reminder.completedDays));
  const isCompletedToday = uniqueCompletedDays.includes(today);

  if (reminder.type === 'novena' || reminder.type === 'candle') {
    const totalDays = 9;
    const completedCount = uniqueCompletedDays.length;
    const isExpired = completedCount >= totalDays;
    const currentDay = isExpired 
      ? totalDays 
      : (isCompletedToday ? completedCount : Math.min(completedCount + 1, totalDays));

    return {
      currentDay: Math.max(1, currentDay),
      totalDays,
      isCompletedToday,
      isExpired
    };
  }

  if (reminder.type === 'rosary') {
    const isExpired = uniqueCompletedDays.length >= 1;
    return {
      currentDay: 1,
      totalDays: 1,
      isCompletedToday,
      isExpired
    };
  }

  if (reminder.type === 'patron_feast_prior' || reminder.type === 'patron_feast_day') {
    const isCompleted = uniqueCompletedDays.includes(today) || !reminder.enabled;
    return {
      currentDay: 1,
      totalDays: 1,
      isCompletedToday: isCompleted,
      isExpired: isCompleted
    };
  }

  // Devocionario (Continuo)
  return {
    currentDay: 1,
    totalDays: -1,
    isCompletedToday,
    isExpired: false
  };
}

export function getReminders(): PrayerReminder[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = safeGetItem(REMINDERS_STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list
      .map(normalizeReminder)
      .filter((r): r is PrayerReminder => r !== null);
  } catch (err) {
    console.warn('[PrayerReminders] Error leyendo recordatorios:', err);
    return [];
  }
}

export function saveReminders(reminders: PrayerReminder[]): void {
  if (typeof window === 'undefined') return;
  try {
    const normalized = reminders
      .map(normalizeReminder)
      .filter((r): r is PrayerReminder => r !== null);
    safeSetItem(REMINDERS_STORAGE_KEY, JSON.stringify(normalized));
    window.dispatchEvent(new CustomEvent(REMINDERS_CHANGED_EVENT, { detail: normalized }));
    window.dispatchEvent(new CustomEvent(DEVOTIONAL_STATE_CHANGED_EVENT));
  } catch (err) {
    console.warn('[PrayerReminders] Error guardando recordatorios:', err);
  }
}

export function addOrUpdateReminder(data: Omit<PrayerReminder, 'createdAt'> & { createdAt?: number }): PrayerReminder {
  const current = getReminders();
  const index = current.findIndex(r => r.id === data.id);
  const now = Date.now();
  const normalizedTotalDays =
    data.type === 'novena' || data.type === 'candle'
      ? 9
      : data.totalDays;

  const reminder: PrayerReminder = {
    ...data,
    title: sanitizeReminderTitle(data.title),
    ...(data.intention !== undefined ? { intention: sanitizeReminderTitle(data.intention) } : {}),
    totalDays: normalizedTotalDays,
    createdAt: data.createdAt || (index >= 0 ? current[index].createdAt : now),
    completedDays: data.completedDays || (index >= 0 ? current[index].completedDays : [])
  };

  let updated: PrayerReminder[];
  if (index >= 0) {
    updated = [...current];
    updated[index] = reminder;
  } else {
    updated = [reminder, ...current];
  }

  saveReminders(updated);
  return reminder;
}

export function deleteReminder(id: string): void {
  const current = getReminders();
  const updated = current.filter(r => r.id !== id);
  saveReminders(updated);
}

export function toggleReminder(id: string, enabled?: boolean): void {
  const current = getReminders();
  const updated = current.map(r => {
    if (r.id === id) {
      return {
        ...r,
        enabled: enabled !== undefined ? enabled : !r.enabled
      };
    }
    return r;
  });
  saveReminders(updated);
}

export function updateReminderTime(id: string, newTime: string): void {
  const current = getReminders();
  const updated = current.map(r => {
    if (r.id === id) {
      return { ...r, time: newTime };
    }
    return r;
  });
  saveReminders(updated);
}

export function markReminderDayCompleted(id: string, dateStr?: string): void {
  const today = dateStr || getTodayDateString();
  const current = getReminders();
  const updated = current.map(r => {
    if (r.id === id) {
      const alreadyCompleted = r.completedDays.includes(today);
      const newCompleted = alreadyCompleted ? r.completedDays : [...r.completedDays, today];
      
      // Auto-expiración para novenas y cirios si se alcanzan los 9 días
      let isEnabled = r.enabled;
      const expectedTotalDays = (r.type === 'novena' || r.type === 'candle') ? 9 : (r.totalDays > 1 ? r.totalDays : 1);
      if ((r.type === 'novena' || r.type === 'candle') && newCompleted.length >= expectedTotalDays) {
        isEnabled = false;
      }

      return {
        ...r,
        completedDays: newCompleted,
        enabled: isEnabled
      };
    }
    return r;
  });
  saveReminders(updated);
}

export interface ReminderMessageTemplates {
  novena: (day: number, total: number, title: string) => { title: string; body: string };
  candle: (day: number, total: number, title: string) => { title: string; body: string };
  rosary: (title: string) => { title: string; body: string };
  devotional_morning: () => { title: string; body: string };
  devotional_evening: () => { title: string; body: string };
  patron_feast_prior: (name: string) => { title: string; body: string };
  patron_feast_day: (name: string) => { title: string; body: string };
}

// Mensajes solemnes y litúrgicos en los 15 idiomas oficiales
export const REMINDER_MESSAGES: Record<string, ReminderMessageTemplates> = {
  es: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Novena',
      body: `🕯️ Día ${day} de ${total}: Es tu momento de paz para orar por "${title}".`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Cirio de Oración',
      body: `🕯️ Día ${day} de ${total}: Tu cirio sigue encendido. Es tu momento de recogimiento por "${title}".`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Santo Rosario',
      body: `📿 Es tu hora de recogimiento para rezar el Santo Rosario (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Devocionario',
      body: '☀️ Buenos días en el Señor. Tu Oración de la Mañana te espera en el Altar.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Devocionario',
      body: '🌙 Antes de descansar, entrega tu día en paz con tu Oración de la Noche.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Festividad Patronal',
      body: `🕊️ Faltan 3 días para la festividad de ${name}. Prepara tu corazón en oración.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — ¡Gran Festividad!',
      body: `🎉 ¡Hoy celebramos a ${name}! Únete en oración en tu altar.`
    })
  },
  en: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Novena',
      body: `🕯️ Day ${day} of ${total}: It is your peaceful moment to pray for "${title}".`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Prayer Candle',
      body: `🕯️ Day ${day} of ${total}: Your candle remains lit. A peaceful moment to pray for "${title}".`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Holy Rosary',
      body: `📿 It is your time of prayer to pray the Holy Rosary (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Devotional',
      body: '☀️ Good morning in the Lord. Your Morning Prayer awaits you at the Altar.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Devotional',
      body: '🌙 Before resting, surrender your day in peace with your Night Prayer.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Patron Feast',
      body: `🕊️ 3 days until the feast of ${name}. Prepare your heart in prayer.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Feast Day!',
      body: `🎉 Today we celebrate ${name}! Join in prayer at your altar.`
    })
  },
  pt: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Novena',
      body: `🕯️ Dia ${day} de ${total}: É o seu momento de paz para orar por "${title}".`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Vela de Oração',
      body: `🕯️ Dia ${day} de ${total}: Sua vela continua acesa. É o seu momento de paz por "${title}".`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Santo Terço',
      body: `📿 É a sua hora de recolhimento para rezar o Santo Terço (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Devocionário',
      body: '☀️ Bom dia no Senhor. Sua Oração da Manhã espera por você no Altar.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Devocionário',
      body: '🌙 Antes de descansar, entregue o seu dia em paz com sua Oração da Noite.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Festa do Padroeiro',
      body: `🕊️ Faltam 3 dias para a festa de ${name}. Prepare o seu coração em oração.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Dia de Festa!',
      body: `🎉 Hoje celebramos ${name}! Una-se em oração no seu altar.`
    })
  },
  it: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Novena',
      body: `🕯️ Giorno ${day} di ${total}: È il tuo momento di pace per pregare per "${title}".`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Cero di Preghiera',
      body: `🕯️ Giorno ${day} di ${total}: Il tuo cero rimane acceso. Un momento di pace per "${title}".`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Santo Rosario',
      body: `📿 È la tua ora di raccoglimento per pregare il Santo Rosario (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Devozionale',
      body: '☀️ Buongiorno nel Signore. La tua Preghiera del Mattino ti attende all’Altare.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Devozionale',
      body: '🌙 Prima di riposare, affida la tua giornata in pace con la tua Preghiera della Sera.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Festa Patronale',
      body: `🕊️ Mancano 3 giorni alla festa di ${name}. Prepara il tuo cuore nella preghiera.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Giorno di Festa!',
      body: `🎉 Oggi celebriamo ${name}! Unisciti in preghiera al tuo altare.`
    })
  },
  fr: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Neuvaine',
      body: `🕯️ Jour ${day} sur ${total} : C'est votre moment de paix pour prier pour « ${title} ».`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Cierge de Prière',
      body: `🕯️ Jour ${day} sur ${total} : Votre cierge reste allumé. Un moment de paix pour « ${title} ».`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Saint Rosaire',
      body: `📿 C'est votre heure de recueillement pour prier le Saint Rosaire (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Dévotionnaire',
      body: '☀️ Bonjour dans le Seigneur. Votre Prière du Matin vous attend sur l’Autel.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Dévotionnaire',
      body: '🌙 Avant de vous reposer, confiez votre journée en paix avec votre Prière du Soir.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Fête Patronale',
      body: `🕊️ Plus que 3 jours avant la fête de ${name}. Préparez votre cœur dans la prière.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Jour de Fête !',
      body: `🎉 Aujourd'hui nous fêtons ${name} ! Unissez-vous dans la prière à votre autel.`
    })
  },
  pl: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Nowenna',
      body: `🕯️ Dzień ${day} z ${total}: To Twój czas pokoju na modlitwę w intencji: „${title}”.`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Świeca Modlitewna',
      body: `🕯️ Dzień ${day} z ${total}: Twoja świeca wciąż płonie. Chwila modlitwy za „${title}”.`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Różaniec Święty',
      body: `📿 To Twoja godzina skupienia na modlitwę Różańca Świętego (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Modlitewnik',
      body: '☀️ Dzień dobry w Panu. Twoja Modlitwa Poranna czeka na Ciebie przy Ołtarzu.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Modlitewnik',
      body: '🌙 Przed snem oddaj swój dzień w pokoju podczas Modlitwy Wieczornej.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Święto Patrona',
      body: `🕊️ Za 3 dni przypada święto: ${name}. Przygotuj swoje serce na modlitwie.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Dzień Święta!',
      body: `🎉 Dziś wspominamy ${name}! Połącz się w modlitwie przy swoim ołtarzu.`
    })
  },
  de: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Novene',
      body: `🕯️ Tag ${day} von ${total}: Zeit des Friedens für dein Gebet für „${title}“.`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Gebetskerze',
      body: `🕯️ Tag ${day} von ${total}: Deine Kerze brennt noch immer. Ein Moment des Gebets für „${title}“.`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Heiliger Rosenkranz',
      body: `📿 Es ist Zeit für das Gebet des Heiligen Rosenkranzes (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Andachtsbuch',
      body: '☀️ Guten Morgen im Herrn. Dein Morgengebet erwartet dich am Altar.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Andachtsbuch',
      body: '🌙 Bevor du ruhst, übergib deinen Tag im Frieden mit deinem Abendgebet.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Patronatsfest',
      body: `🕊️ In 3 Tagen feiern wir ${name}. Bereite dein Herz im Gebet vor.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Festtag!',
      body: `🎉 Heute feiern wir das Fest von ${name}! Schließe dich im Gebet an deinem Altar an.`
    })
  },
  tl: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Nobena',
      body: `🕯️ Araw ${day} ng ${total}: Sandali ng kapayapaan upang manalangin para sa "${title}".`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Kandila ng Panalangin',
      body: `🕯️ Araw ${day} ng ${total}: Patuloy na may sindi ang iyong kandila. Sandali ng panalangin para sa "${title}".`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Banal na Rosaryo',
      body: `📿 Oras na ng pagninilay upang magdasal ng Banal na Rosaryo (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Aklat ng Panalangin',
      body: '☀️ Magandang umaga sa Panginoon. Naghihintay ang iyong Panalangin sa Umaga sa Dambana.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Aklat ng Panalangin',
      body: '🌙 Bago magpahinga, ialay ang iyong araw sa kapayapaan sa Panalangin sa Gabi.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Nalalapit na Kapistahan',
      body: `🕊️ May 3 araw na lamang bago ang kapistahan ni ${name}. Ihanda ang iyong puso sa panalangin.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Araw ng Kapistahan!',
      body: `🎉 Ngayon ay ipinagdiriwang natin si ${name}! Makiisa sa panalangin sa iyong dambana.`
    })
  },
  hr: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Devetnica',
      body: `🕯️ Dan ${day} od ${total}: Tvoj je trenutak mira za molitvu za "${title}".`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Svijeća Molitve',
      body: `🕯️ Dan ${day} od ${total}: Tvoja svijeća i dalje gori. Trenutak sabranosti za "${title}".`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Sveta Krunica',
      body: `📿 Vrijeme je za molitvu Svete Krunice (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Molitvenik',
      body: '☀️ Dobro jutro u Gospodinu. Jutarnja molitva čeka te na Oltaru.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Molitvenik',
      body: '🌙 Prije počinka, predaj svoj dan u miru uz Večernju molitvu.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Blagdan Zaštitnika',
      body: `🕊️ Još 3 dana do blagdana: ${name}. Pripremi svoje srce u molitvi.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Veliki Blagdan!',
      body: `🎉 Danas slavimo: ${name}! Pridruži se molitvi na svom oltaru.`
    })
  },
  id: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Novena',
      body: `🕯️ Hari ${day} dari ${total}: Saat damai untuk berdoa bagi "${title}".`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Lilin Doa',
      body: `🕯️ Hari ${day} dari ${total}: Lilin Anda tetap menyala. Saat hening untuk "${title}".`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Rosario Suci',
      body: `📿 Waktunya bersatu dalam doa Rosario Suci (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Buku Doa',
      body: '☀️ Selamat pagi dalam Tuhan. Doa Pagi menanti Anda di Altar.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Buku Doa',
      body: '🌙 Sebelum beristirahat, serahkan hari Anda dengan damai melalui Doa Malam.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Pesta Pelindung',
      body: `🕊️ 3 hari lagi menuju pesta ${name}. Siapkan hati Anda dalam doa.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Hari Raya Pelindung!',
      body: `🎉 Hari ini kita merayakan ${name}! Bersatulah dalam doa di altar Anda.`
    })
  },
  vi: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Tuần Cửu Nhật',
      body: `🕯️ Ngày ${day}/${total}: Giờ phút bình an để cầu nguyện cho "${title}".`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Ngọn Nến Cầu Nguyện',
      body: `🕯️ Ngày ${day}/${total}: Ngọn nến vẫn cháy sáng. Giờ tĩnh tâm cho "${title}".`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Kinh Mân Côi',
      body: `📿 Đã đến giờ tĩnh tâm lần chuỗi Mân Côi (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Sách Nguyện',
      body: '☀️ Chào buổi sáng trong Chúa. Kinh Sáng đang chờ bạn tại Bàn Thờ.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Sách Nguyện',
      body: '🌙 Trước khi nghỉ ngơi, hãy dâng ngày sống trong bình an với Kinh Tối.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Lễ Quan Thầy',
      body: `🕊️ Còn 3 ngày nữa đến lễ ${name}. Hãy chuẩn bị tâm hồn trong lời cầu nguyện.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Ngày Lễ Trọng!',
      body: `🎉 Hôm nay chúng ta mừng kính ${name}! Hãy hiệp lời cầu nguyện tại bàn thờ.`
    })
  },
  ko: {
    novena: (day, total, title) => ({
      title: 'LumenPax — 9일 기도',
      body: `🕯️ ${total}일 중 ${day}일차: "${title}"을(를) 위해 기도하는 평화의 시간입니다.`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — 기도의 촛불',
      body: `🕯️ ${total}일 중 ${day}일차: 촛불이 계속 타오르고 있습니다. "${title}"을(를) 위한 묵상의 시간입니다.`
    }),
    rosary: (title) => ({
      title: 'LumenPax — 거룩한 묵주기도',
      body: `📿 거룩한 묵주기도(${title})를 바칠 고요한 시간입니다.`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — 기도서',
      body: '☀️ 주님 안에서 좋은 아침입니다. 제대에서 아침 기도가 기다리고 있습니다.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — 기도서',
      body: '🌙 잠들기 전, 밤 기도로 하루를 평화롭게 봉헌하세요.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — 주보 성인 축일',
      body: `🕊️ ${name} 축일까지 3일 남았습니다. 기도로 마음을 준비하세요.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — 복된 축일!',
      body: `🎉 오늘은 ${name}을(를) 기념하는 날입니다! 제대에서 함께 기도하세요.`
    })
  },
  ml: {
    novena: (day, total, title) => ({
      title: 'LumenPax — നൊവേന',
      body: `🕯️ ദിവസം ${day}/${total}: "${title}"-നായി പ്രാർത്ഥിക്കാനുള്ള സമാധാനത്തിന്റെ നിമിഷം.`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — പ്രാർത്ഥനാ തിരി',
      body: `🕯️ ദിവസം ${day}/${total}: നിങ്ങളുടെ തിരി തെളിഞ്ഞുനിൽക്കുന്നു. "${title}"-നായുള്ള ധ്യാനനിമിഷം.`
    }),
    rosary: (title) => ({
      title: 'LumenPax — വിശുദ്ധ ജപമാല',
      body: `📿 വിശുദ്ധ ജപമാല (${title}) ചൊല്ലാനുള്ള സമയമായി.`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — പ്രാർത്ഥനാ പുസ്തകം',
      body: '☀️ കർത്താവിൽ സുപ്രഭാതം. ബലിപീഠത്തിൽ പ്രഭാത പ്രാർത്ഥന നിങ്ങളെ കാത്തിരിക്കുന്നു.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — പ്രാർത്ഥനാ പുസ്തകം',
      body: '🌙 ഉറങ്ങുന്നതിന് മുമ്പ് രാത്രി പ്രാർത്ഥനയിലൂടെ നിങ്ങളുടെ ദിവസം സമാധാനത്തോടെ സമർപ്പിക്കുക.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — മധ്യസ്ഥ തിരുനാൾ',
      body: `🕊️ ${name} തിരുനാളിന് ഇനി 3 ദിവസം. പ്രാർത്ഥനയോടെ ഹൃദയം ഒരുക്കുക.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — തിരുനാൾ ആശംസകൾ!',
      body: `🎉 ഇന്ന് നമ്മൾ ${name}-നെ ആഘോഷിക്കുന്നു! ബലിപീഠത്തിൽ പ്രാർത്ഥനയിൽ പങ്കുചേരൂ.`
    })
  },
  sw: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Novena',
      body: `🕯️ Siku ya ${day} kati ya ${total}: Ni wakati wako wa amani kusali kwa ajili ya "${title}".`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Mshumaa wa Sala',
      body: `🕯️ Siku ya ${day} kati ya ${total}: Mshumaa wako bado unawaka kwa ajili ya "${title}".`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Rozari Takatifu',
      body: `📿 Ni wakati wako wa utulivu kusali Rozari Takatifu (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Kitabu cha Sala',
      body: '☀️ Asubuhi njema katika Bwana. Sala ya Asubuhi inakusubiri Madhabahuni.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Kitabu cha Sala',
      body: '🌙 Kabla ya kupumzika, kabidhi siku yako kwa amani na Sala ya Usiku.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Sikukuu ya Mlinzi',
      body: `🕊️ Zimebaki siku 3 hadi sikukuu ya ${name}. Andaa moyo wako katika sala.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Sikukuu Kuu!',
      body: `🎉 Leo tunamwadhimisha ${name}! Ungana katika sala madhabahuni pako.`
    })
  },
  ht: {
    novena: (day, total, title) => ({
      title: 'LumenPax — Novèn',
      body: `🕯️ Jou ${day} sou ${total}: Se moman lapè ou pou priye pou "${title}".`
    }),
    candle: (day, total, title) => ({
      title: 'LumenPax — Balèn Lapriyè',
      body: `🕯️ Jou ${day} sou ${total}: Balèn ou an toujou limen pou "${title}".`
    }),
    rosary: (title) => ({
      title: 'LumenPax — Sen Chaplè',
      body: `📿 Se lè pou rekèy ou pou priye Sen Chaplè a (${title}).`
    }),
    devotional_morning: () => ({
      title: 'LumenPax — Liv Lapriyè',
      body: '☀️ Bonjou nan Granmèt la. Lapriyè Maten ou an ap tann ou devan Lotèl la.'
    }),
    devotional_evening: () => ({
      title: 'LumenPax — Liv Lapriyè',
      body: '🌙 Anvan w al dòmi, remèt jounen w lan nan lapè ak Lapriyè Aswè a.'
    }),
    patron_feast_prior: (name) => ({
      title: 'LumenPax — Fèt Patwon',
      body: `🕊️ Rete 3 jou anvan fèt ${name}. Prepare kè w nan lapriyè.`
    }),
    patron_feast_day: (name) => ({
      title: 'LumenPax — Gwo Fèt!',
      body: `🎉 Jodia n ap selebre ${name}! Vin priye devan lotèl ou a.`
    })
  }
};

export function hasNotificationSupport(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getNotificationPermission(): NotificationPermission {
  if (!hasNotificationSupport()) return 'default';
  return Notification.permission;
}

export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!hasNotificationSupport()) return 'default';
  try {
    const result = await Notification.requestPermission();
    return result;
  } catch (err) {
    console.warn('[PrayerReminders] Error solicitando permiso:', err);
    return 'default';
  }
}

export function isIOS(): boolean {
  if (typeof window === 'undefined') return false;
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || 
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

export function isIOSStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as unknown as { standalone?: boolean };
  return Boolean(nav.standalone) || 
    window.matchMedia('(display-mode: standalone)').matches;
}

export async function triggerNotification(title: string, body: string, url: string = '/'): Promise<boolean> {
  if (!hasNotificationSupport() || Notification.permission !== 'granted') {
    return false;
  }

  try {
    // 1. Intentar vía Service Worker (compatible con PWA y móviles)
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && reg.showNotification) {
        await reg.showNotification(title, {
          body,
          icon: '/icons/icon-192.png',
          badge: '/icons/icon-192.png',
          data: { url }
        });
        return true;
      }
    }

    // 2. Fallback a Notification API tradicional
    new Notification(title, {
      body,
      icon: '/icons/icon-192.png'
    });
    return true;
  } catch (err) {
    console.warn('[PrayerReminders] Error disparando notificación:', err);
    return false;
  }
}

export async function checkAndTriggerDueReminders(locale: string = 'es'): Promise<number> {
  if (typeof window === 'undefined') return 0;
  
  const reminders = getReminders();
  if (reminders.length === 0) return 0;

  const today = getTodayDateString();
  const currentHHMM = getCurrentTimeHHMM();
  const msgs = REMINDER_MESSAGES[locale] || REMINDER_MESSAGES.es;
  let triggeredCount = 0;
  let hasUpdates = false;

  const updatedReminders = reminders.map(r => {
    if (!r.enabled) return r;

    const progress = calculateReminderProgress(r, today);
    // Si ya completó los 9 días, desactivar
    if (progress.isExpired) {
      hasUpdates = true;
      return { ...r, enabled: false };
    }

    // Si ya fue notificado hoy, omitir
    if (r.lastNotifiedDate === today) return r;

    // Verificar si la hora actual es igual o posterior a la hora programada
    if (currentHHMM >= r.time) {
      let notifPayload: { title: string; body: string } | null = null;
      let targetUrl = `/${locale}`;

      switch (r.type) {
        case 'novena':
          notifPayload = msgs.novena(progress.currentDay, progress.totalDays, r.title);
          targetUrl = `/${locale}/novena?step=prayer`;
          break;
        case 'candle':
          notifPayload = msgs.candle(progress.currentDay, progress.totalDays, r.title);
          targetUrl = `/${locale}`;
          break;
        case 'rosary':
          notifPayload = msgs.rosary(r.title);
          targetUrl = `/${locale}/rezo`;
          break;
        case 'devotional_morning':
          notifPayload = msgs.devotional_morning();
          targetUrl = `/${locale}`;
          break;
        case 'devotional_evening':
          notifPayload = msgs.devotional_evening();
          targetUrl = `/${locale}`;
          break;
        case 'patron_feast_prior':
          if (r.startDate && today !== r.startDate) return r;
          notifPayload = msgs.patron_feast_prior(r.title);
          targetUrl = `/${locale}`;
          break;
        case 'patron_feast_day':
          if (r.startDate && today !== r.startDate) return r;
          notifPayload = msgs.patron_feast_day(r.title);
          targetUrl = `/${locale}`;
          break;
      }

      if (notifPayload) {
        triggerNotification(notifPayload.title, notifPayload.body, targetUrl);
        triggeredCount++;
        hasUpdates = true;
        const isOneShot = r.type === 'patron_feast_prior' || r.type === 'patron_feast_day';
        return {
          ...r,
          enabled: isOneShot ? false : r.enabled,
          lastNotifiedDate: today
        };
      }
    }

    return r;
  });

  if (hasUpdates) {
    saveReminders(updatedReminders);
  }

  return triggeredCount;
}

let tickerInterval: NodeJS.Timeout | number | null = null;
let tickerSubscribers = 0;

export function startPrayerRemindersTicker(locale: string = 'es'): () => void {
  if (typeof window === 'undefined') return () => {};

  // Programar o actualizar recordatorios de festividades patronales de forma silenciosa
  try {
    schedulePatronFeastReminders(undefined, locale);
  } catch {}

  // Ejecutar verificación inmediata al cargar
  checkAndTriggerDueReminders(locale);

  tickerSubscribers++;

  if (!tickerInterval) {
    // Verificar cada 45 segundos
    tickerInterval = setInterval(() => {
      checkAndTriggerDueReminders(locale);
    }, 45000);
  }

  return () => {
    tickerSubscribers = Math.max(0, tickerSubscribers - 1);
    if (tickerSubscribers === 0 && tickerInterval) {
      clearInterval(tickerInterval);
      tickerInterval = null;
    }
  };
}

/**
 * Lee del localStorage el Santo Patrono y la Advocación Mariana seleccionados para el Altar.
 * Cruza los nombres con el catálogo de santos (o el mapeo litúrgico universal) para obtener sus feast_date ('MM-DD').
 * Agenda automáticamente dos recordatorios (Web Notifications / Service Worker):
 *   1. Aviso Previo: 3 días antes de la festividad litúrgica (09:00 AM)
 *   2. Aviso del Día: El mismo día de la festividad (08:00 AM)
 */
interface CatalogSaintEntry {
  id?: string;
  title?: string;
  canonical_name?: string;
  feast_date?: string | null;
}

export function schedulePatronFeastReminders(
  catalog?: CatalogSaintEntry[],
  locale: string = 'es'
): { scheduled: number; patronsFound: string[] } {
  void locale;
  if (typeof window === 'undefined') {
    return { scheduled: 0, patronsFound: [] };
  }

  try {
    const parseStorageItem = (key: string): { id?: string; title?: string } | null => {
      const raw = safeGetItem(key);
      if (!raw) return null;
      try {
        const parsed = JSON.parse(raw);
        if (typeof parsed === 'object' && parsed !== null) {
          return { id: parsed.id, title: parsed.title || parsed.canonical_name };
        }
        if (typeof parsed === 'string') return { title: parsed };
      } catch {
        return { title: raw };
      }
      return null;
    };

    const patron = parseStorageItem('patron_saint');
    const marian = parseStorageItem('marian_devotion');

    const devotionsToSchedule: Array<{ id?: string; title: string; kind: 'patron' | 'marian' }> = [];
    if (patron?.title || patron?.id) {
      devotionsToSchedule.push({ id: patron.id, title: patron.title || '', kind: 'patron' });
    }
    if (marian?.title || marian?.id) {
      devotionsToSchedule.push({ id: marian.id, title: marian.title || '', kind: 'marian' });
    }

    if (devotionsToSchedule.length === 0) {
      return { scheduled: 0, patronsFound: [] };
    }

    const winWithCatalog = window as Window & { __LUMENPAX_SAINTS_CATALOG?: CatalogSaintEntry[] };
    const activeCatalog: CatalogSaintEntry[] = Array.isArray(catalog) && catalog.length > 0 
      ? catalog 
      : winWithCatalog.__LUMENPAX_SAINTS_CATALOG || [];

    const findFeastDate = (item: { id?: string; title: string }): { saintId: string; title: string; feastDate: string } | null => {
      const cleanTitle = (item.title || '').trim().toLowerCase();
      const cleanId = (item.id || '').trim();

      // Búsqueda en catálogo provisto
      if (activeCatalog.length > 0) {
        const match = activeCatalog.find((s) => {
          if (cleanId && s.id === cleanId) return true;
          const sTitle = (s.title || '').toLowerCase();
          const sCanon = (s.canonical_name || '').toLowerCase();
          if (cleanTitle) {
            return sTitle === cleanTitle || sCanon === cleanTitle || sTitle.includes(cleanTitle) || cleanTitle.includes(sTitle);
          }
          return false;
        });
        if (match?.feast_date) {
          return {
            saintId: match.id || cleanId || 'patron',
            title: match.title || item.title,
            feastDate: match.feast_date
          };
        }
      }

      // Mapeo litúrgico universal de fechas fijas para devociones comunes
      const CANONICAL_FEASTS: Record<string, string> = {
        'guadalupe': '12-12',
        'carmen': '07-16',
        'lourdes': '02-11',
        'fatima': '05-13',
        'aparecida': '10-12',
        'pilar': '10-12',
        'chiquinquira': '07-09',
        'coromoto': '09-11',
        'altagracia': '01-21',
        'lujan': '05-08',
        'copacabana': '08-05',
        'san benito': '07-11',
        'san jose': '03-19',
        'san judas tadeo': '10-28',
        'san pio': '09-23',
        'padre pio': '09-23',
        'san francisco': '10-04',
        'san antonio': '06-13',
        'san juan pablo ii': '10-22',
        'san charbel': '07-24',
        'santa teresa': '10-01',
        'santa rosa de lima': '08-23',
        'san martin de porres': '11-03',
        'san miguel': '09-29',
        'sagrado corazon': '06-19',
        'inmaculada': '12-08',
        'medalla milagrosa': '11-27',
        'desatanudos': '09-28',
        'divina misericordia': '04-19'
      };

      for (const [key, fDate] of Object.entries(CANONICAL_FEASTS)) {
        if (cleanTitle.includes(key)) {
          return {
            saintId: cleanId || `devotion_${key.replace(/\s+/g, '_')}`,
            title: item.title,
            feastDate: fDate
          };
        }
      }

      return null;
    };

    const now = new Date();
    const currentYear = now.getFullYear();
    let scheduledCount = 0;
    const patronsFound: string[] = [];

    const scheduleDevotionPair = (feastInfo: { saintId: string; title: string; feastDate: string }): boolean => {
      const [mmStr, ddStr] = feastInfo.feastDate.split('-');
      const mm = parseInt(mmStr, 10);
      const dd = parseInt(ddStr, 10);
      if (isNaN(mm) || isNaN(dd)) return false;

      // Calcular festividad en este año o próximo si ya pasó
      let feastDateObj = new Date(currentYear, mm - 1, dd, 8, 0, 0, 0);
      if (now.getTime() - feastDateObj.getTime() > 24 * 60 * 60 * 1000) {
        feastDateObj = new Date(currentYear + 1, mm - 1, dd, 8, 0, 0, 0);
      }

      const targetYear = feastDateObj.getFullYear();
      const feastDateStr = `${targetYear}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;

      // Aviso previo: 3 días antes de la festividad (09:00 AM)
      const priorDateObj = new Date(feastDateObj.getTime() - 3 * 24 * 60 * 60 * 1000);
      const priorDateStr = `${priorDateObj.getFullYear()}-${String(priorDateObj.getMonth() + 1).padStart(2, '0')}-${String(priorDateObj.getDate()).padStart(2, '0')}`;

      const safeKey = (feastInfo.saintId || feastInfo.title).replace(/[^a-zA-Z0-9_-]/g, '_');

      // 1. Aviso Previo: 3 días antes
      addOrUpdateReminder({
        id: `patron_prior_${safeKey}`,
        type: 'patron_feast_prior',
        title: feastInfo.title,
        time: '09:00',
        startDate: priorDateStr,
        totalDays: 1,
        completedDays: [],
        enabled: true,
        referenceId: feastInfo.saintId
      });

      // 2. Aviso del Día: El mismo día de la festividad
      addOrUpdateReminder({
        id: `patron_day_${safeKey}`,
        type: 'patron_feast_day',
        title: feastInfo.title,
        time: '08:00',
        startDate: feastDateStr,
        totalDays: 1,
        completedDays: [],
        enabled: true,
        referenceId: feastInfo.saintId
      });

      return true;
    };

    // 1. Agendar devociones encontradas localmente en memoria o mapa canónico
    devotionsToSchedule.forEach(dev => {
      const feastInfo = findFeastDate(dev);
      if (feastInfo) {
        patronsFound.push(feastInfo.title);
        if (scheduleDevotionPair(feastInfo)) {
          scheduledCount += 2;
        }
      }
    });

    // 2. Cruzar con la tabla saints_catalog de Supabase para devociones no resueltas
    if (typeof window !== 'undefined' && supabase) {
      const unresolved = devotionsToSchedule.filter(dev => !findFeastDate(dev));
      if (unresolved.length > 0) {
        (async () => {
          try {
            const { data: dbSaints } = await supabase
              .from('saints_catalog')
              .select('id, canonical_name, feast_date');

            if (dbSaints && dbSaints.length > 0) {
              unresolved.forEach(dev => {
                const cleanTitle = (dev.title || '').trim().toLowerCase();
                const cleanId = (dev.id || '').trim();
                const match = dbSaints.find((s: { id?: string; canonical_name?: string; feast_date?: string | null }) => {
                  if (cleanId && s.id === cleanId) return true;
                  const sCanon = (s.canonical_name || '').toLowerCase();
                  return sCanon === cleanTitle || sCanon.includes(cleanTitle) || cleanTitle.includes(sCanon);
                });
                if (match?.feast_date) {
                  scheduleDevotionPair({
                    saintId: match.id || cleanId || 'patron',
                    title: dev.title,
                    feastDate: match.feast_date
                  });
                }
              });
            }
          } catch (err: unknown) {
            console.warn('[PrayerReminders] Error consultando saints_catalog en Supabase:', err);
          }
        })();
      }
    }

    return { scheduled: scheduledCount, patronsFound };
  } catch (err) {
    console.warn('[PrayerReminders] Error agendando recordatorios de patrono:', err);
    return { scheduled: 0, patronsFound: [] };
  }
}
