/**
 * @deprecated El sistema de archivos .ics ha sido reemplazado por
 * el motor de recordatorios y notificaciones de LumenPax (src/lib/PrayerReminders.ts).
 */

export interface PrayerIcsOptions {
  title: string;
  description?: string;
  url?: string;
  startDate?: Date;
  isNovena?: boolean;
}

export function generatePrayerIcs(_opts: PrayerIcsOptions): string {
  console.warn('[LumenPax] generatePrayerIcs está deprecado. Usa PrayerReminders.');
  return '';
}

export function downloadIcsFile(_filename: string, _content: string): void {
  console.warn('[LumenPax] downloadIcsFile está deprecado. Usa PrayerReminders.');
}

export function getDefaultPrayerDate(_mode: string, _customDate?: string): Date {
  return new Date();
}
