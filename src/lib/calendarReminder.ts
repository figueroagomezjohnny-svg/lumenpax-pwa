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
  },
  hr: {
    btn: "📅 Dodaj dnevni podsjetnik u moj kalendar",
    toast: ".ics datoteka preuzeta. Otvorite je za dodavanje u kalendar.",
    title: "LumenPax — Trenutak Dnevne Molitve",
    desc: "Sveta stanka tišine, molitve i sabranosti na vašem osobnom katoličkom oltaru (https://www.lumenpax.org)."
  },
  id: {
    btn: "📅 Tambahkan pengingat harian ke kalender saya",
    toast: "File .ics diunduh. Buka untuk menambahkan ke kalender Anda.",
    title: "LumenPax — Saat Doa Harian",
    desc: "Jeda suci keheningan, doa, dan permenungan di Altar Katolik Pribadi Anda (https://www.lumenpax.org)."
  },
  vi: {
    btn: "📅 Thêm lời nhắc hằng ngày vào lịch của tôi",
    toast: "Đã tải tệp .ics. Mở tệp để thêm vào lịch của bạn.",
    title: "LumenPax — Giờ Cầu Nguyện Hằng Ngày",
    desc: "Khoảng lặng thánh thiêng, cầu nguyện và suy niệm tại Bàn Thờ Công Giáo Cá Nhân (https://www.lumenpax.org)."
  },
  ko: {
    btn: "📅 내 캘린더에 매일 기도 알림 추가",
    toast: ".ics 파일이 다운로드되었습니다. 열어서 캘린더에 추가하세요.",
    title: "LumenPax — 매일의 기도 시간",
    desc: "개인 가톨릭 제대에서의 거룩한 침묵과 기도의 시간 (https://www.lumenpax.org)."
  },
  ml: {
    btn: "📅 എന്റെ കലണ്ടറിൽ ദൈനംദിന ഓർമ്മപ്പെടുത്തൽ ചേർക്കുക",
    toast: ".ics ഫയൽ ഡൗൺലോഡ് ചെയ്തു. കലണ്ടറിൽ ചേർക്കാൻ ഇത് തുറക്കുക.",
    title: "LumenPax — പ്രതിദിന പ്രാർത്ഥനാ നിമിഷം",
    desc: "നിങ്ങളുടെ വ്യക്തിഗത കത്തോലിക്കാ ബലിപീഠത്തിൽ നിശബ്ദതയുടെയും പ്രാർത്ഥനയുടെയും നിമിഷം (https://www.lumenpax.org)."
  },
  sw: {
    btn: "📅 Ongeza kikumbusho cha kila siku kwenye kalenda yangu",
    toast: "Faili la .ics limepakuliwa. Lifungue ili kuliongeza kwenye kalenda yako.",
    title: "LumenPax — Wakati wa Sala ya Kila Siku",
    desc: "Kitambo kitakatifu cha ukimya na sala katika Madhabahu yako Binafsi ya Kikatoliki (https://www.lumenpax.org)."
  },
  ht: {
    btn: "📅 Ajoute rapèl chak jou nan kalandriye mwen",
    toast: "Fichye .ics telechaje. Louvri l pou ajoute l nan kalandriye w la.",
    title: "LumenPax — Moman Lapriyè Chak Jou",
    desc: "Yon poz sakre silans ak lapriyè devan Lotèl Katolik Pèsonèl ou a (https://www.lumenpax.org)."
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
    link.rel = "noopener noreferrer";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => {
      try {
        URL.revokeObjectURL(url);
      } catch {}
    }, 40000);
    return true;
  } catch (err) {
    console.error("[LumenPax Calendar] Error al generar archivo .ics:", err);
    return false;
  }
}
