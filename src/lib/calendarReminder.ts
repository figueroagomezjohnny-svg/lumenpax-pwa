/**
 * Generador de archivos de calendario (.ics) estándar RFC 5545
 * Permite a los fieles añadir un recordatorio diario a su calendario nativo
 * (Google Calendar, Apple Calendar, Outlook) sin notificaciones push invasivas.
 */

export const CALENDAR_REMINDER_LABELS: Record<string, { btn: string; toast: string; title: string; desc: string }> = {
  es: {
    btn: "📅 Añadir recordatorio diario a mi calendario",
    toast: "Archivo .ics descargado. Ábrelo para agregarlo a tu calendario nativo.",
    title: "LumenPax — Momento de Oración Diaria",
    desc: "Pausa sagrada de silencio, oración y recogimiento en tu Altar Personal Católico (https://www.lumenpax.org)."
  },
  en: {
    btn: "📅 Add daily reminder to my calendar",
    toast: ".ics file downloaded. Open it to add to your calendar.",
    title: "LumenPax — Daily Prayer Moment",
    desc: "Sacred pause of silence, prayer, and contemplation at your Personal Catholic Altar (https://www.lumenpax.org)."
  },
  pt: {
    btn: "📅 Adicionar lembrete diário ao meu calendário",
    toast: "Arquivo .ics descarregado. Abra-o para adicionar ao seu calendário.",
    title: "LumenPax — Momento de Oração Diária",
    desc: "Pausa sagrada de silêncio e recolhimento no seu Altar Católico Pessoal (https://www.lumenpax.org)."
  },
  it: {
    btn: "📅 Aggiungi promemoria giornaliero al calendario",
    toast: "File .ics scaricato. Aprilo per aggiungerlo al tuo calendario.",
    title: "LumenPax — Momento di Preghiera Quotidiana",
    desc: "Pausa sacra di silenzio e preghiera nel tuo Altare Cattolico Personale (https://www.lumenpax.org)."
  },
  fr: {
    btn: "📅 Ajouter un rappel quotidien à mon calendrier",
    toast: "Fichier .ics téléchargé. Ouvrez-le pour l'ajouter à votre calendrier.",
    title: "LumenPax — Moment de Prière Quotidienne",
    desc: "Pause sacrée de silence et de prière sur votre Autel Catholique Personnel (https://www.lumenpax.org)."
  },
  pl: {
    btn: "📅 Dodaj codzienne przypomnienie do kalendarza",
    toast: "Plik .ics pobrany. Otwórz go, aby dodać do kalendarza.",
    title: "LumenPax — Codzienna Chwila Modlitwy",
    desc: "Święta chwila ciszy i modlitwy przy Twoim Osobistym Ołtarzu Katolickim (https://www.lumenpax.org)."
  },
  de: {
    btn: "📅 Tägliche Erinnerung zum Kalender hinzufügen",
    toast: ".ics-Datei heruntergeladen. Öffnen Sie sie, um sie zum Kalender hinzuzufügen.",
    title: "LumenPax — Tägliche Gebetszeit",
    desc: "Heilige Pause der Stille und des Gebets an Ihrem persönlichen katholischen Altar (https://www.lumenpax.org)."
  },
  tl: {
    btn: "📅 Idagdag ang araw-araw na paalala sa kalendaryo",
    toast: "Na-download ang .ics file. Buksan ito upang idagdag sa kalendaryo.",
    title: "LumenPax — Araw-araw na Sandali ng Panalangin",
    desc: "Banal na katahimikan at pananalangin sa iyong Personal na Katolikong Altar (https://www.lumenpax.org)."
  }
};

/**
 * Descarga directamente un archivo .ics configurado a las 20:00 (o la hora actual) con repetición diaria
 */
export function downloadPrayerCalendarIcs(locale: string = "es"): boolean {
  if (typeof window === "undefined") return false;

  const texts = CALENDAR_REMINDER_LABELS[locale] || CALENDAR_REMINDER_LABELS.es;
  const now = new Date();
  
  // Fijar la primera cita para hoy a las 20:00 (8:00 PM) o mañana si ya pasó
  const eventDate = new Date(now);
  if (eventDate.getHours() >= 20) {
    eventDate.setDate(eventDate.getDate() + 1);
  }
  eventDate.setHours(20, 0, 0, 0);

  const formatIcsTime = (d: Date) => {
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  };

  const endDate = new Date(eventDate.getTime() + 15 * 60 * 1000); // 15 minutos de oración

  const uid = `lumenpax-prayer-${Date.now()}@lumenpax.org`;
  const dtStamp = formatIcsTime(now);
  const dtStart = formatIcsTime(eventDate);
  const dtEnd = formatIcsTime(endDate);

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//LumenPax//Altar Liturgico Digital//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    "RRULE:FREQ=DAILY;INTERVAL=1",
    `SUMMARY:${texts.title}`,
    `DESCRIPTION:${texts.desc}`,
    "URL:https://www.lumenpax.org",
    "STATUS:CONFIRMED",
    "TRANSP:OPAQUE",
    "BEGIN:VALARM",
    "TRIGGER:-PT10M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${texts.title}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  try {
    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "lumenpax-oracion.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  } catch (err) {
    console.error("[LumenPax Calendar] Error al generar archivo .ics:", err);
    return false;
  }
}
