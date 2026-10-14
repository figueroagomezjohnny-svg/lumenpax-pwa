/**
 * Generador de archivos .ics (iCalendar RFC 5545) para LumenPax.
 * Permite agendar compromisos de oración personal y comunitaria
 * en calendarios nativos (Apple Calendar, Google Calendar, Outlook, etc.).
 */

export interface PrayerIcsParams {
  title: string;
  description?: string;
  author?: string;
  startDate?: Date;
  durationMinutes?: number;
  isNovena?: boolean;
  locale?: string;
  url?: string;
}

function escapeIcsText(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
    .trim();
}

function formatIcsDateTime(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    d.getFullYear() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    'T' +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds())
  );
}

function formatUtcDateTime(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

/**
 * Calcula una fecha/hora sugerida para el rezo:
 * Si la hora actual es antes de las 20:00, sugiere hoy a las 20:00.
 * Si ya pasaron las 20:00, sugiere mañana a las 08:00 AM.
 */
export function getDefaultPrayerDate(): Date {
  const d = new Date();
  if (d.getHours() < 20) {
    d.setHours(20, 0, 0, 0);
  } else {
    d.setDate(d.getDate() + 1);
    d.setHours(8, 0, 0, 0);
  }
  return d;
}

/**
 * Genera la cadena en formato iCalendar RFC 5545 con saltos CRLF (\r\n).
 */
export function generatePrayerIcs(params: PrayerIcsParams): string {
  const now = new Date();
  const start = params.startDate ? new Date(params.startDate) : getDefaultPrayerDate();
  const durationMs = (params.durationMinutes || 30) * 60 * 1000;
  const end = new Date(start.getTime() + durationMs);

  const uid = `lumenpax-${Date.now()}-${Math.random().toString(36).substring(2, 9)}@lumenpax.app`;
  const dtstamp = formatUtcDateTime(now);
  const dtstart = formatIcsDateTime(start);
  const dtend = formatIcsDateTime(end);

  const cleanTitle = params.title.replace(/[\r\n]+/g, ' ').trim();
  const summaryPrefix = params.isNovena ? 'Novenario: ' : 'Oración: ';
  const summary = escapeIcsText(`${summaryPrefix}${cleanTitle} • LumenPax`);

  let descText = `Compromiso de Oración en LumenPax\n\n`;
  if (params.description) {
    descText += `Intención:\n"${params.description}"\n\n`;
  }
  if (params.author) {
    descText += `Ofrecido por: ${params.author}\n\n`;
  }
  if (params.isNovena) {
    descText += `Modalidad: Novenario (9 días de oración constante)\n\n`;
  }
  descText += `Unidos en la fe y comunión de los santos a través de LumenPax: Altar Litúrgico Digital.\n`;
  if (params.url) {
    descText += `Enlace: ${params.url}\n`;
  }

  const description = escapeIcsText(descText);
  const location = escapeIcsText('LumenPax • Altar Litúrgico Digital');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LumenPax//Altar Liturgico Digital//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:LumenPax - Oración Comunitaria',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtstamp}`,
    `DTSTART:${dtstart}`,
    `DTEND:${dtend}`,
  ];

  if (params.isNovena) {
    lines.push('RRULE:FREQ=DAILY;COUNT=9');
  }

  lines.push(
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'TRANSP:OPAQUE',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Recordatorio de Oración LumenPax',
    'TRIGGER:-PT15M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  );

  return lines.join('\r\n') + '\r\n';
}

/**
 * Dispara la descarga del archivo .ics en el navegador del cliente.
 */
export function downloadIcsFile(filename: string, content: string): void {
  if (typeof window === 'undefined') return;

  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const safeFilename = filename.endsWith('.ics') ? filename : `${filename}.ics`;
  a.setAttribute('download', safeFilename);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}
