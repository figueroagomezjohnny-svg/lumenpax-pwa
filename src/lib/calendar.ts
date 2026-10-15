/**
 * @deprecated El sistema de exportación de calendarios externos (.ics) ha sido
 * reemplazado por el motor propio de recordatorios y notificaciones de LumenPax (src/lib/PrayerReminders.ts).
 */

export interface CalendarEventOptions {
  title: string;
  description?: string;
  url?: string;
  days?: number;
  startTime?: Date;
}

export function downloadCalendarEvent(_opts: CalendarEventOptions): void {
  console.warn('[LumenPax] downloadCalendarEvent está deprecado. Usa PrayerReminders para gestionar recordatorios de oración.');
}
