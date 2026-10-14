/**
 * Utilidad de integración nativa con el calendario (.ics RFC 5545)
 * para Novenas y Cirios en LumenPax.
 * Diseñado para iOS (Apple Calendar), Android (Google Calendar) y clientes de escritorio.
 */

export interface CalendarEventOptions {
  title: string;
  description?: string;
  url?: string;
  days?: number;
  startTime?: Date;
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function formatIcsDateTime(d: Date): string {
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

function escapeIcs(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
    .trim();
}

/**
 * Genera una cadena iCalendar estándar y fuerza la apertura o descarga del archivo .ics
 * para que el sistema operativo (iOS/Android/Desktop) lo agregue a la agenda.
 */
export function downloadCalendarEvent({
  title,
  description,
  url,
  days = 9,
  startTime,
}: CalendarEventOptions): void {
  if (typeof window === 'undefined') return;

  const now = new Date();
  let start = startTime ? new Date(startTime) : new Date();

  // Si no se especifica startTime, se programa por defecto para hoy a las 20:00
  // o dentro de 1 hora si ya pasaron las 20:00
  if (!startTime) {
    if (now.getHours() >= 20) {
      start = new Date(now.getTime() + 60 * 60 * 1000);
    } else {
      start.setHours(20, 0, 0, 0);
    }
  }

  // Duración sugerida: 30 minutos de recogimiento
  const end = new Date(start.getTime() + 30 * 60 * 1000);

  const uid = `lumenpax-${Date.now()}-${Math.random().toString(36).substring(2, 9)}@lumenpax.app`;
  const dtstamp = formatUtcDateTime(now);
  const dtstart = formatIcsDateTime(start);
  const dtend = formatIcsDateTime(end);

  const appUrl = url || (typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.app');
  const defaultDesc = `Momento diario de recogimiento y oración. Abre tu altar: ${appUrl}`;
  const finalDesc = description ? `${description}\n\nAbre tu altar: ${appUrl}` : defaultDesc;

  const summary = escapeIcs(title);
  const escapedDesc = escapeIcs(finalDesc);
  const escapedUrl = escapeIcs(appUrl);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LumenPax//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:LumenPax',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtstamp}`,
    `DTSTART:${dtstart}`,
    `DTEND:${dtend}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${escapedDesc}`,
    `URL:${escapedUrl}`,
    `RRULE:FREQ=DAILY;COUNT=${days}`,
    'TRANSP:TRANSPARENT',
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Recordatorio de Oración LumenPax',
    'TRIGGER:-PT15M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const icsString = lines.join('\r\n') + '\r\n';
  const blob = new Blob([icsString], { type: 'text/calendar;charset=utf-8' });
  const objectUrl = window.URL.createObjectURL(blob);

  const slug = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .substring(0, 32) || 'oracion';

  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.setAttribute('download', `lumenpax-${slug}.ics`);
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  setTimeout(() => {
    window.URL.revokeObjectURL(objectUrl);
  }, 1500);
}
