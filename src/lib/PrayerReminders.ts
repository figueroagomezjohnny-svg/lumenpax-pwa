/**
 * LumenPax — Motor de Recordatorios de Oración y Notificaciones PWA
 * Gestiona avisos de Novenas (9 días), Cirios (9 días), Santo Rosario y Devocionario
 * con consentimiento explícito del usuario y persistencia local reactiva.
 */

export type ReminderType = 'novena' | 'candle' | 'rosary' | 'devotional_morning' | 'devotional_evening';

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
  const isCompletedToday = reminder.completedDays.includes(today);

  if (reminder.type === 'novena' || reminder.type === 'candle') {
    const totalDays = reminder.totalDays > 0 ? reminder.totalDays : 9;
    const completedCount = reminder.completedDays.length;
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
    const isExpired = reminder.completedDays.length >= 1;
    return {
      currentDay: 1,
      totalDays: 1,
      isCompletedToday,
      isExpired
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
    const raw = localStorage.getItem(REMINDERS_STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch (err) {
    console.warn('[PrayerReminders] Error leyendo recordatorios:', err);
    return [];
  }
}

export function saveReminders(reminders: PrayerReminder[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(REMINDERS_STORAGE_KEY, JSON.stringify(reminders));
    window.dispatchEvent(new CustomEvent(REMINDERS_CHANGED_EVENT, { detail: reminders }));
  } catch (err) {
    console.warn('[PrayerReminders] Error guardando recordatorios:', err);
  }
}

export function addOrUpdateReminder(data: Omit<PrayerReminder, 'createdAt'> & { createdAt?: number }): PrayerReminder {
  const current = getReminders();
  const index = current.findIndex(r => r.id === data.id);
  const now = Date.now();

  const reminder: PrayerReminder = {
    ...data,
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
      if ((r.type === 'novena' || r.type === 'candle') && newCompleted.length >= (r.totalDays || 9)) {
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

// Mensajes solemnes y litúrgicos en los 6 idiomas oficiales
export const REMINDER_MESSAGES: Record<string, {
  novena: (day: number, total: number, title: string) => { title: string; body: string };
  candle: (day: number, total: number, title: string) => { title: string; body: string };
  rosary: (title: string) => { title: string; body: string };
  devotional_morning: () => { title: string; body: string };
  devotional_evening: () => { title: string; body: string };
}> = {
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
          targetUrl = `/${locale}/novena`;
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
      }

      if (notifPayload) {
        triggerNotification(notifPayload.title, notifPayload.body, targetUrl);
        triggeredCount++;
        hasUpdates = true;
        return {
          ...r,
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
