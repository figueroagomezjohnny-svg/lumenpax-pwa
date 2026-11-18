"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Sun,
  Moon,
  Settings2,
  Check,
  BookOpen,
  Headphones,
  Pause,
  Flame,
  X,
  ArrowRight,
  Shield,
  Heart,
  Feather,
} from "lucide-react";
import { 
  DevocionarioConfig, 
  getDevocionarioConfig, 
  saveDevocionarioConfig, 
  DEVOCIONARIO_TEXTS,
  DEFAULT_DEVOCIONARIO_CONFIG,
  EXTRA_YOUTH_PRAYERS,
  CHILDREN_FAMILY_PRAYERS,
  CHILDREN_FAMILY_MODULE_LABELS,
  getExtraPastoralPrayerData
} from "@/lib/devocionario";
import { 
  CATECHISM_PRAYERS, 
  YOUTH_PASTORAL_PRAYERS,
  getCatechismPrayerData
} from "@/lib/catechismPrayers";
import { nextAvailableAudio, markAudioMissing, type PrayerAudioKey } from "@/lib/audioMap";
import { markReminderDayCompleted, getReminders } from "@/lib/PrayerReminders";
import { DEVOTIONAL_STATE_EVENT } from "@/lib/devotionalState";
import { safeGetItem, safeSetItem } from "@/lib/safeStorage";
import { useWakeLock } from "@/hooks/useWakeLock";
import { formatSaintTitle } from "@/lib/saints";
import { REFUGE_PSALMS, type RefugePsalm } from "@/lib/prayers";
import { ui } from "@/lib/ui";
import ConfessionModal, { type ConfessionTab } from "@/components/ConfessionModal";
import { CatholicScriptureBanner } from "@/components/CatholicScriptureBanner";
import { downloadPrayerCalendarIcs, CALENDAR_REMINDER_LABELS } from "@/lib/calendarReminder";
import { useModalBackNavigation, setNavigatingState } from "@/hooks/useModalBackNavigation";
import { formatQuotedDevotionalText } from "@/lib/devotionalTextResolver";
import { todayLocalISO } from "@/lib/candleRitual";
import { 
  getActiveAltarDevotions, 
  ALTAR_DEVOTIONS_CHANGED_EVENT, 
  ALTAR_RESTORED_EVENT, 
  type ActiveAltarDevotions 
} from "@/lib/altarSync";
import { useScrollLock } from "@/lib/scrollLock";
import { useScrollPreservation } from "@/hooks/useScrollPreservation";

function resolveRoutinePrayerData(
  id: string,
  locale: string,
  forceLatin: boolean = false
) {
  return (
    getCatechismPrayerData(id, locale, forceLatin) ||
    getExtraPastoralPrayerData(id, locale, forceLatin)
  );
}

export type DevocionarioRoutine = "morning" | "night" | "youth" | "psalms" | "children";

function resolveRoutineFromSearchParams(
  params: URLSearchParams,
  fallback: DevocionarioRoutine
): DevocionarioRoutine {
  const raw = (params.get("turno") || params.get("devocionario") || "").toLowerCase();
  if (raw === "ninos" || raw === "niños" || raw === "children" || raw === "familia") return "children";
  if (raw === "salmos" || raw === "psalms") return "psalms";
  if (raw === "jovenes" || raw === "youth") return "youth";
  if (raw === "noche" || raw === "night" || raw === "evening") return "night";
  if (raw === "manana" || raw === "mañana" || raw === "morning") return "morning";
  return fallback;
}

function routineToTurnoParam(routine: DevocionarioRoutine): string {
  switch (routine) {
    case "morning":
      return "manana";
    case "night":
      return "noche";
    case "youth":
      return "jovenes";
    case "psalms":
      return "salmos";
    case "children":
      return "ninos";
  }
}

function getRoutineCompletedStorageKey(routine: DevocionarioRoutine): string {
  return `lumenpax_devocionario_completed_${todayLocalISO()}_${routine}`;
}

function buildDevocionarioUrl(patch: Record<string, string | null>): string {
  if (typeof window === "undefined") return "";
  const params = new URLSearchParams(window.location.search);
  for (const [k, v] of Object.entries(patch)) {
    if (v === null || v === "") {
      params.delete(k);
    } else {
      params.set(k, v);
    }
  }
  const qs = params.toString();
  return `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
}

const CONFESSION_BANNER_LABELS: Record<string, { title: string; subtitle: string; open: string }> = {
  es: {
    title: "Preparación para la Confesión",
    subtitle: "Examen de Conciencia Breve según los 10 Mandamientos y el Catecismo",
    open: "Comenzar →"
  },
  en: {
    title: "Preparation for Confession",
    subtitle: "Brief Examination of Conscience according to the 10 Commandments",
    open: "Begin →"
  },
  pt: {
    title: "Preparação para a Confissão",
    subtitle: "Exame de Consciência Breve segundo os 10 Mandamentos e o Catecismo",
    open: "Iniciar →"
  },
  it: {
    title: "Preparazione alla Confessione",
    subtitle: "Breve Esame di Coscienza secondo i 10 Comandamenti e il Catechismo",
    open: "Inizia →"
  },
  fr: {
    title: "Préparation à la Confession",
    subtitle: "Examen de Conscience Bref selon les 10 Commandements et le Catéchisme",
    open: "Commencer →"
  },
  pl: {
    title: "Przygotowanie do Spowiedzi",
    subtitle: "Krótki Rachunek Sumienia według 10 Przykazań i Katechizmu",
    open: "Rozpocznij →"
  },
  de: {
    title: "Beichtvorbereitung",
    subtitle: "Kurze Gewissenserforschung nach den 10 Geboten und dem Katechismus",
    open: "Beginnen →"
  },
  tl: {
    title: "Paghahanda para sa Kumpisal",
    subtitle: "Maikling Pagsusuri ng Budhi ayon sa 10 Utos ng Diyos at Katesismo",
    open: "Simulan →"
  },
  ko: {
    title: "고해성사 준비",
    subtitle: "십계명과 가톨릭 교회 교리서에 따른 간략한 양심 성찰",
    open: "시작하기 →"
  },
  vi: {
    title: "Chuẩn Bị Xưng Tội",
    subtitle: "Xét Mình Vắn Tắt theo Mười Điều Răn và Giáo Lý",
    open: "Bắt đầu →"
  },
  ml: {
    title: "കുമ്പസാരത്തിനുള്ള ഒരുക്കം",
    subtitle: "പത്തു കല്പനകളും മതബോധനഗ്രന്ഥവും അനുസരിച്ചുള്ള ലഘു ആത്മശോധന",
    open: "ആരംഭിക്കുക →"
  },
  id: {
    title: "Persiapan Pengakuan Dosa",
    subtitle: "Pemeriksaan Batin Singkat menurut 10 Perintah Allah dan Katekismus",
    open: "Mulai →"
  },
  sw: {
    title: "Maandalizi ya Kitubio",
    subtitle: "Uchunguzi Mfupi wa Dhamiri kulingana na Amri 10 za Mungu na Katekisimu",
    open: "Anza →"
  },
  hr: {
    title: "Priprava za Ispovijed",
    subtitle: "Kratki ispit savjesti prema 10 Božjih zapovijedi i Katekizmu",
    open: "Započni →"
  },
  ht: {
    title: "Preparasyon pou Konfesyon",
    subtitle: "Ti Egzamen Konsyans dapre 10 Kòmandman yo ak Katechis la",
    open: "Kòmanse →"
  },
  la: {
    title: "Praeparatio ad Confessionem",
    subtitle: "Breve Examen Conscientiae secundum Decalogum et Catechismum",
    open: "Incipe →"
  }
};

const YOUTH_ROUTINE_LABELS: Record<string, { tab: string; title: string; subtitle: string }> = {
  es: {
    tab: "Jóvenes y Colegios",
    title: "Jóvenes y Vida Estudiantil (Pastoral Educativa)",
    subtitle: "Sabiduría antes de estudiar o rendir exámenes, paz en la ansiedad, vocación, pureza y Guía Breve de Preparación para la Confesión"
  },
  en: {
    tab: "Youth & Schools",
    title: "Youth & Student Life (Educational Pastoral)",
    subtitle: "Wisdom for study and exams, peace in anxiety, vocation, purity, and Brief Guide for Confession"
  },
  pt: {
    tab: "Jovens e Colégios",
    title: "Jovens e Vida Estudantil (Pastoral Educativa)",
    subtitle: "Sabedoria para os estudos, paz na ansiedade, vocação, pureza e Guia Breve para a Confissão"
  },
  it: {
    tab: "Giovani e Scuole",
    title: "Giovani e Vita Studentesca (Pastorale Educativa)",
    subtitle: "Sapienza nello studio, pace nell'ansia, vocazione, purezza e Guida Breve alla Confessione"
  },
  fr: {
    tab: "Jeunes et Écoles",
    title: "Jeunes et Vie Étudiante (Pastorale Éducative)",
    subtitle: "Sagesse pour l'étude, paix dans l'anxiété, vocation, pureté et Guide Bref de Confession"
  },
  pl: {
    tab: "Młodzież i Szkoły",
    title: "Młodzież i Życie Studenckie (Duszpasterstwo Edukacyjne)",
    subtitle: "Mądrość w nauce, pokój w niepokoju, powołanie, czystość i Krótki Przewodnik do Spowiedzi"
  },
  de: {
    tab: "Jugend & Schulen",
    title: "Jugend und Studentenleben (Bildungspastoral)",
    subtitle: "Weisheit für Studium und Prüfungen, innerer Friede, Berufung, Reinheit und Beichtvorbereitung"
  },
  tl: {
    tab: "Kabataan at Paaralan",
    title: "Kabataan at Buhay-Estudyante (Pastoral sa Edukasyon)",
    subtitle: "Karunungan sa pag-aaral, kapayapaan, bokasyon, kalinisan ng puso, at Gabay sa Kumpisal"
  },
  ko: {
    tab: "청년 및 학교",
    title: "청년 및 학생 생활 (교육 사목)",
    subtitle: "학업과 시험 전의 지혜, 불안 속의 평화, 성소, 순결 및 간략한 고해성사 준비 안내"
  },
  vi: {
    tab: "Giới Trẻ & Học Đường",
    title: "Giới Trẻ & Đời Sống Sinh Viên Học Sinh (Mục Vụ Giáo Dục)",
    subtitle: "Ơn khôn ngoan trước khi học tập và thi cử, bình an trong lo âu, ơn gọi, sự trong sạch và Hướng Dẫn Xưng Tội Vắn Tắt"
  },
  ml: {
    tab: "യുവജനങ്ങളും വിദ്യാലയങ്ങളും",
    title: "യുവജനങ്ങളും വിദ്യാർത്ഥി ജീവിതവും (വിദ്യാഭ്യാസ അജപാലനം)",
    subtitle: "പഠനത്തിനും പരീക്ഷകൾക്കും മുമ്പുള്ള ജ്ഞാനം, ഉത്കണ്ഠയിൽ സമാധാനം, ദൈവവിളി, വിശുദ്ധി, ലഘു കുമ്പസാര സഹായി"
  },
  id: {
    tab: "Kaum Muda & Sekolah",
    title: "Kaum Muda & Kehidupan Pelajar (Pastoral Pendidikan)",
    subtitle: "Kebijaksanaan sebelum belajar dan ujian, damai dalam kecemasan, panggilan, kemurnian, dan Panduan Singkat Pengakuan Dosa"
  },
  sw: {
    tab: "Vijana na Shule",
    title: "Vijana na Maisha ya Wanafunzi (Uchungaji wa Elimu)",
    subtitle: "Hekima kabla ya kusoma na mitihani, amani katika wasiwasi, wito, usafi wa moyo na Mwongozo Mfupi wa Kitubio"
  },
  hr: {
    tab: "Mladi i Škole",
    title: "Mladi i Studentski Život (Obrazovni Pastoral)",
    subtitle: "Mudrost prije učenja i ispita, mir u tjeskobi, poziv, čistoća i Kratki vodič za ispovijed"
  },
  ht: {
    tab: "Jèn yo ak Lekòl",
    title: "Jèn yo ak Lavi Etidyan (Pastoral Edikatif)",
    subtitle: "Sajès anvan etid ak egzamen, lapè nan kè sote, vokasyon, pite ak Ti Gid pou Konfesyon"
  },
  la: {
    tab: "Iuventus et Scholae",
    title: "Iuventus et Vita Scholastica (Pastoralis Educativa)",
    subtitle: "Sapientia ante studium, pax in anxietate, vocatio, puritas et Brevis Dux ad Confessionem"
  }
};

const DEVOCIONARIO_SPEECH_MAP: Record<string, string[]> = {
  es: ["es-MX", "es-419", "es-US", "es", "es-ES"],
  en: ["en-US", "en-GB", "en-CA", "en"],
  pt: ["pt-BR", "pt-PT", "pt"],
  it: ["it-IT", "it"],
  fr: ["fr-FR", "fr-CA", "fr"],
  pl: ["pl-PL", "pl"],
  de: ["de-DE", "de-AT", "de-CH", "de"],
  tl: ["fil-PH", "tl-PH", "en-US", "es-ES"],
  ko: ["ko-KR", "ko"],
  vi: ["vi-VN", "vi"],
  ml: ["ml-IN", "ml"],
  id: ["id-ID", "id"],
  sw: ["sw-KE", "sw-TZ", "sw"],
  hr: ["hr-HR", "hr"],
  ht: ["ht-HT", "fr-CA", "fr-FR", "ht"],
  la: ["it-IT", "la", "es-ES"],
};

const ROUTINE_SHORT_LABELS: Record<string, { morning: string; night: string; youth: string; psalms: string }> = {
  es: { morning: "Mañana", night: "Noche", youth: "Jóvenes", psalms: "Salmos" },
  en: { morning: "Morning", night: "Night", youth: "Youth", psalms: "Psalms" },
  pt: { morning: "Manhã", night: "Noite", youth: "Jovens", psalms: "Salmos" },
  it: { morning: "Mattino", night: "Notte", youth: "Giovani", psalms: "Salmi" },
  fr: { morning: "Matin", night: "Soir", youth: "Jeunes", psalms: "Psaumes" },
  pl: { morning: "Poranek", night: "Wieczór", youth: "Młodzież", psalms: "Psalmy" },
  de: { morning: "Morgen", night: "Abend", youth: "Jugend", psalms: "Psalmen" },
  tl: { morning: "Umaga", night: "Gabi", youth: "Kabataan", psalms: "Mga Salmo" },
  ml: { morning: "പ്രഭാതം", night: "രാത്രി", youth: "യുവജനങ്ങൾ", psalms: "സങ്കീർത്തനങ്ങൾ" },
  id: { morning: "Pagi", night: "Malam", youth: "Orang Muda", psalms: "Mazmur" },
  vi: { morning: "Buổi Sáng", night: "Buổi Tối", youth: "Giới Trẻ", psalms: "Thánh Vịnh" },
  ko: { morning: "아침", night: "밤", youth: "청년", psalms: "시편" },
  sw: { morning: "Asubuhi", night: "Usiku", youth: "Vijana", psalms: "Zaburi" },
  hr: { morning: "Jutro", night: "Večer", youth: "Mladi", psalms: "Psalmi" },
  ht: { morning: "Maten", night: "Aswe", youth: "Jèn", psalms: "Sòm" },
  la: { morning: "Mane", night: "Nox", youth: "Iuventus", psalms: "Psalmi" }
};

type DevocionarioExtraLocale = {
  pauseChoralAudio: string;
  prayChoralMode: string;
  readingSettings: string;
  reduceFont: string;
  increaseFont: string;
  pauseAudio: string;
  playAudio: string;
  toggleLatinPrayer: string;
  toggleLatinPsalm: string;
  psalmsToast: string;
  prayerToast: string;
  psalmsCompletedTitle: string;
  prayerCompletedTitle: string;
  psalmsCompletedDesc: string;
  prayerCompletedDesc: string;
  customizeMorningTitle: string;
  customizeNightTitle: string;
  customizeMorningDesc: string;
  customizeNightDesc: string;
  choralModalDesc: string;
};

const DEVOCIONARIO_UI_EXTRA: Record<string, DevocionarioExtraLocale> = {
  es: {
    pauseChoralAudio: "Pausar audio coral",
    prayChoralMode: "Orar en modo coral acompañado",
    readingSettings: "Ajustes de lectura y oraciones",
    reduceFont: "Reducir letra",
    increaseFont: "Aumentar letra",
    pauseAudio: "Pausar audio",
    playAudio: "Reproducir audio litúrgico",
    toggleLatinPrayer: "Alternar latín para esta oración",
    toggleLatinPsalm: "Alternar latín para este salmo",
    psalmsToast: "Salmos de Refugio completados. Bajo el amparo del Altísimo estás seguro.",
    prayerToast: "Oración consagrada en el Altar. La paz del Señor quede contigo.",
    psalmsCompletedTitle: "Salmos de Refugio Completados",
    prayerCompletedTitle: "Oración Consagrada en el Altar",
    psalmsCompletedDesc: "Bajo sus alas encuentras tu refugio. El Señor es tu amparo y tu fortaleza hoy y siempre.",
    prayerCompletedDesc: "La paz del Señor quede contigo. Tu día ha sido iluminado con la gracia de la oración.",
    customizeMorningTitle: "Personalizar Rutina del Alba",
    customizeNightTitle: "Personalizar Rutina del Ocaso",
    customizeMorningDesc: "Activa o desactiva las oraciones que deseas incluir en tu devocionario de la mañana:",
    customizeNightDesc: "Activa o desactiva las oraciones que deseas incluir en tu devocionario de la noche:",
    choralModalDesc: "La oración coral en latín y lenguas vernáculas acompaña tu oración diaria como en un monasterio. Esta función está reservada para los Custodios de LumenPax.",
  },
  en: {
    pauseChoralAudio: "Pause choral audio",
    prayChoralMode: "Pray in choral accompanied mode",
    readingSettings: "Reading and prayer settings",
    reduceFont: "Decrease text size",
    increaseFont: "Increase text size",
    pauseAudio: "Pause audio",
    playAudio: "Play liturgical audio",
    toggleLatinPrayer: "Toggle Latin for this prayer",
    toggleLatinPsalm: "Toggle Latin for this psalm",
    psalmsToast: "Psalms of Refuge completed. Under the shelter of the Most High you are safe.",
    prayerToast: "Prayer consecrated at the Altar. May the peace of the Lord remain with you.",
    psalmsCompletedTitle: "Psalms of Refuge Completed",
    prayerCompletedTitle: "Prayer Consecrated at the Altar",
    psalmsCompletedDesc: "Under His wings you find your refuge. The Lord is your shelter and your strength today and always.",
    prayerCompletedDesc: "May the peace of the Lord remain with you. Your day has been illuminated with the grace of prayer.",
    customizeMorningTitle: "Customize Dawn Routine",
    customizeNightTitle: "Customize Dusk Routine",
    customizeMorningDesc: "Enable or disable the prayers you wish to include in your morning devotional:",
    customizeNightDesc: "Enable or disable the prayers you wish to include in your night devotional:",
    choralModalDesc: "Choral prayer in Latin and vernacular languages accompanies your daily prayer as in a monastery. This feature is reserved for LumenPax Custodians.",
  },
  pt: {
    pauseChoralAudio: "Pausar áudio coral",
    prayChoralMode: "Orar em modo coral acompanhado",
    readingSettings: "Ajustes de leitura e orações",
    reduceFont: "Diminuir letra",
    increaseFont: "Aumentar letra",
    pauseAudio: "Pausar áudio",
    playAudio: "Reproduzir áudio litúrgico",
    toggleLatinPrayer: "Alternar latim para esta oração",
    toggleLatinPsalm: "Alternar latim para este salmo",
    psalmsToast: "Salmos de Refúgio concluídos. Sob o amparo do Altíssimo estás seguro.",
    prayerToast: "Oração consagrada no Altar. A paz do Senhor permaneça contigo.",
    psalmsCompletedTitle: "Salmos de Refúgio Concluídos",
    prayerCompletedTitle: "Oração Consagrada no Altar",
    psalmsCompletedDesc: "Sob as Suas asas encontras refúgio. O Senhor é o teu amparo e a tua fortaleza hoje e sempre.",
    prayerCompletedDesc: "A paz do Senhor permaneça contigo. O teu dia foi iluminado com a graça da oração.",
    customizeMorningTitle: "Personalizar Rotina da Alvorada",
    customizeNightTitle: "Personalizar Rotina do Ocaso",
    customizeMorningDesc: "Ativa ou desativa as orações que desejas incluir no teu devocionário da manhã:",
    customizeNightDesc: "Ativa ou desativa as orações que desejas incluir no teu devocionário da noite:",
    choralModalDesc: "A oração coral em latim e línguas vernáculas acompanha a tua oração diária como num mosteiro. Esta função está reservada aos Custódios da LumenPax.",
  },
  it: {
    pauseChoralAudio: "Metti in pausa audio corale",
    prayChoralMode: "Prega in modalità corale accompagnata",
    readingSettings: "Impostazioni di lettura e preghiera",
    reduceFont: "Riduci carattere",
    increaseFont: "Aumenta carattere",
    pauseAudio: "Metti in pausa audio",
    playAudio: "Riproduci audio liturgico",
    toggleLatinPrayer: "Attiva/disattiva il latino per questa preghiera",
    toggleLatinPsalm: "Attiva/disattiva il latino per questo salmo",
    psalmsToast: "Salmi di Rifugio completati. Sotto il riparo dell'Altissimo sei al sicuro.",
    prayerToast: "Preghiera consacrata all'Altare. La pace del Signore rimanga con te.",
    psalmsCompletedTitle: "Salmi di Rifugio Completati",
    prayerCompletedTitle: "Preghiera Consacrata all'Altare",
    psalmsCompletedDesc: "Sotto le Sue ali trovi il tuo rifugio. Il Signore è il tuo riparo e la tua forza oggi e sempre.",
    prayerCompletedDesc: "La pace del Signore rimanga con te. La tua giornata è stata illuminata dalla grazia della preghiera.",
    customizeMorningTitle: "Personalizza Routine dell'Alba",
    customizeNightTitle: "Personalizza Routine del Tramonto",
    customizeMorningDesc: "Attiva o disattiva le preghiere che desideri includere nel tuo devocionario del mattino:",
    customizeNightDesc: "Attiva o disattiva le preghiere che desideri includere nel tuo devocionario della sera:",
    choralModalDesc: "La preghiera corale in latino e nelle lingue vernacolari accompagna la tua preghiera quotidiana come in un monastero. Questa funzione è riservata ai Custodi di LumenPax.",
  },
  fr: {
    pauseChoralAudio: "Mettre en pause l'audio choral",
    prayChoralMode: "Prier en mode choral accompagné",
    readingSettings: "Paramètres de lecture et de prière",
    reduceFont: "Réduire la taille",
    increaseFont: "Augmenter la taille",
    pauseAudio: "Mettre en pause l'audio",
    playAudio: "Lire l'audio liturgique",
    toggleLatinPrayer: "Basculer le latin pour cette prière",
    toggleLatinPsalm: "Basculer le latin pour ce psaume",
    psalmsToast: "Psaumes de Refuge achevés. Sous la protection du Très-Haut tu es en sécurité.",
    prayerToast: "Prière consacrée à l'Autel. Que la paix du Seigneur demeure avec toi.",
    psalmsCompletedTitle: "Psaumes de Refuge Achevés",
    prayerCompletedTitle: "Prière Consacrée à l'Autel",
    psalmsCompletedDesc: "Sous Ses ailes tu trouves ton refuge. Le Seigneur est ton abri et ta force aujourd'hui et toujours.",
    prayerCompletedDesc: "Que la paix du Seigneur demeure avec toi. Ta journée a été illuminée par la grâce de la prière.",
    customizeMorningTitle: "Personnaliser la Routine de l'Aube",
    customizeNightTitle: "Personnaliser la Routine du Soir",
    customizeMorningDesc: "Active ou désactive les prières que tu souhaites inclure dans ton recueil du matin :",
    customizeNightDesc: "Active ou désactive les prières que tu souhaites inclure dans ton recueil du soir :",
    choralModalDesc: "La prière chorale en latin et en langues vernaculaires accompagne votre prière quotidienne comme dans un monastère. Cette fonction est réservée aux Gardiens de LumenPax.",
  },
  de: {
    pauseChoralAudio: "Choraudio pausieren",
    prayChoralMode: "Im begleiteten Chormodus beten",
    readingSettings: "Lese- und Gebetseinstellungen",
    reduceFont: "Schrift verkleinern",
    increaseFont: "Schrift vergrößern",
    pauseAudio: "Audio pausieren",
    playAudio: "Liturgisches Audio abspielen",
    toggleLatinPrayer: "Latein für dieses Gebet umschalten",
    toggleLatinPsalm: "Latein für diesen Psalm umschalten",
    psalmsToast: "Schutzpsalmen vollendet. Unter dem Schirm des Höchsten bist du geborgen.",
    prayerToast: "Gebet am Altar geweiht. Der Friede des Herrn bleibe mit dir.",
    psalmsCompletedTitle: "Schutzpsalmen Vollendet",
    prayerCompletedTitle: "Gebet am Altar Geweiht",
    psalmsCompletedDesc: "Unter Seinen Flügeln findest du Zuflucht. Der Herr ist dein Schutz und deine Stärke heute und allezeit.",
    prayerCompletedDesc: "Der Friede des Herrn bleibe mit dir. Dein Tag wurde durch die Gnade des Gebets erleuchtet.",
    customizeMorningTitle: "Morgenroutine Anpassen",
    customizeNightTitle: "Abendroutine Anpassen",
    customizeMorningDesc: "Aktiviere oder deaktiviere die Gebete für dein Morgengebetsbuch:",
    customizeNightDesc: "Aktiviere oder deaktiviere die Gebete für dein Abendgebetsbuch:",
    choralModalDesc: "Das Chorgebet auf Latein und in der Landessprache begleitet dein tägliches Gebet wie in einem Kloster. Diese Funktion ist den Hütern von LumenPax vorbehalten.",
  },
  pl: {
    pauseChoralAudio: "Wstrzymaj dźwięk chóralny",
    prayChoralMode: "Módl się w trybie chóralnym",
    readingSettings: "Ustawienia czytania i modlitw",
    reduceFont: "Zmniejsz czcionkę",
    increaseFont: "Zwiększ czcionkę",
    pauseAudio: "Wstrzymaj audio",
    playAudio: "Odtwórz audio liturgiczne",
    toggleLatinPrayer: "Przełącz łacinę dla tej modlitwy",
    toggleLatinPsalm: "Przełącz łacinę dla tego psalmu",
    psalmsToast: "Psalmy Opieki ukończone. Pod opieką Najwyższego jesteś bezpieczny.",
    prayerToast: "Modlitwa złożona na Ołtarzu. Pokój Pański niech pozostanie z Tobą.",
    psalmsCompletedTitle: "Psalmy Opieki Ukończone",
    prayerCompletedTitle: "Modlitwa Złożona na Ołtarzu",
    psalmsCompletedDesc: "Pod Jego skrzydłami znajdujesz schronienie. Pan jest Twoją ucieczką i mocą dziś i na wieki.",
    prayerCompletedDesc: "Pokój Pański niech pozostanie z Tobą. Twój dzień został rozjaśniony łaską modlitwy.",
    customizeMorningTitle: "Dostosuj Modlitwę Poranną",
    customizeNightTitle: "Dostosuj Modlitwę Wieczorną",
    customizeMorningDesc: "Włącz lub wyłącz modlitwy w Twoim modlitewniku porannym:",
    customizeNightDesc: "Włącz lub wyłącz modlitwy w Twoim modlitewniku wieczornym:",
    choralModalDesc: "Modlitwa chóralna po łacinie i w językach narodowych towarzyszy Twojej codziennej modlitwie jak w klasztorze. Ta funkcja jest zarezerwowana dla Kustoszy LumenPax.",
  },
  hr: {
    pauseChoralAudio: "Pauziraj koralni zvuk",
    prayChoralMode: "Moli u koralnom praćenom načinu",
    readingSettings: "Postavke čitanja i molitava",
    reduceFont: "Smanji slova",
    increaseFont: "Povećaj slova",
    pauseAudio: "Pauziraj zvuk",
    playAudio: "Reproduciraj liturgijski zvuk",
    toggleLatinPrayer: "Prebaci latinski za ovu molitvu",
    toggleLatinPsalm: "Prebaci latinski za ovaj psalam",
    psalmsToast: "Psalmi utočišta završeni. Pod okriljem Svevišnjega siguran si.",
    prayerToast: "Molitva posvećena na Oltaru. Mir Gospodnji neka ostane s tobom.",
    psalmsCompletedTitle: "Psalmi Utočišta Završeni",
    prayerCompletedTitle: "Molitva Posvećena na Oltaru",
    psalmsCompletedDesc: "Pod Njegovim krilima nalaziš utočište. Gospodin je tvoja zaštita i snaga danas i zauvijek.",
    prayerCompletedDesc: "Mir Gospodnji neka ostane s tobom. Tvoj je dan obasjan milošću molitve.",
    customizeMorningTitle: "Prilagodi Jutarnju Rutinu",
    customizeNightTitle: "Prilagodi Večernju Rutinu",
    customizeMorningDesc: "Uključi ili isključi molitve u svom jutarnjem molitveniku:",
    customizeNightDesc: "Uključi ili isključi molitve u svom večernjem molitveniku:",
    choralModalDesc: "Koralna molitva na latinskom i narodnim jezicima prati tvoju svakodnevnu molitvu kao u samostanu. Ova je značajka rezervirana za Čuvare LumenPaxa.",
  },
  tl: {
    pauseChoralAudio: "I-pause ang koral na audio",
    prayChoralMode: "Magdasal sa koral na mode",
    readingSettings: "Mga setting ng pagbasa at panalangin",
    reduceFont: "Paliitin ang titik",
    increaseFont: "Palakihin ang titik",
    pauseAudio: "I-pause ang audio",
    playAudio: "I-play ang liturhikal na audio",
    toggleLatinPrayer: "Ilipat sa Latin para sa panalanging ito",
    toggleLatinPsalm: "Ilipat sa Latin para sa salmong ito",
    psalmsToast: "Natapos ang mga Salmo ng Kanlungan. Sa lilim ng Kataas-taasan ikaw ay ligtas.",
    prayerToast: "Panalanging inialay sa Altar. Sumaiyo nawa ang kapayapaan ng Panginoon.",
    psalmsCompletedTitle: "Natapos ang mga Salmo ng Kanlungan",
    prayerCompletedTitle: "Panalanging Inialay sa Altar",
    psalmsCompletedDesc: "Sa ilalim ng Kanyang mga pakpak matatagpuan mo ang iyong kanlungan. Ang Panginoon ang iyong lakas ngayon at kailanman.",
    prayerCompletedDesc: "Sumaiyo nawa ang kapayapaan ng Panginoon. Naliwanagan ang iyong araw sa biyaya ng panalangin.",
    customizeMorningTitle: "I-customize ang Panalangin sa Bukang-Liwayway",
    customizeNightTitle: "I-customize ang Panalangin sa Takipsilim",
    customizeMorningDesc: "Piliin ang mga panalanging nais mong isama sa iyong debosyonal sa umaga:",
    customizeNightDesc: "Piliin ang mga panalanging nais mong isama sa iyong debosyonal sa gabi:",
    choralModalDesc: "Ang koral na panalangin sa Latin at mga katutubong wika ay kasama mo sa araw-araw tulad ng sa monasteryo. Nakalaan ang tampok na ito para sa mga Tagapag-alaga ng LumenPax.",
  },
  id: {
    pauseChoralAudio: "Jeda audio paduan suara",
    prayChoralMode: "Berdoa dalam mode koral",
    readingSettings: "Pengaturan bacaan dan doa",
    reduceFont: "Perkecil huruf",
    increaseFont: "Perbesar huruf",
    pauseAudio: "Jeda audio",
    playAudio: "Putar audio liturgis",
    toggleLatinPrayer: "Alihkan bahasa Latin untuk doa ini",
    toggleLatinPsalm: "Alihkan bahasa Latin untuk mazmur ini",
    psalmsToast: "Mazmur Perlindungan selesai. Dalam lindungan Yang Mahatinggi engkau aman.",
    prayerToast: "Doa dikuduskan di Altar. Damai Tuhan menyertaimu.",
    psalmsCompletedTitle: "Mazmur Perlindungan Selesai",
    prayerCompletedTitle: "Doa Dikuduskan di Altar",
    psalmsCompletedDesc: "Di bawah naungan sayap-Nya engkau mendapat perlindungan. Tuhan adalah benteng dan kekuatanmu hari ini dan selamanya.",
    prayerCompletedDesc: "Damai Tuhan menyertaimu. Harimu telah diterangi oleh rahmat doa.",
    customizeMorningTitle: "Sesuaikan Rutinitas Fajar",
    customizeNightTitle: "Sesuaikan Rutinitas Senja",
    customizeMorningDesc: "Aktifkan atau nonaktifkan doa untuk buku devosi pagimu:",
    customizeNightDesc: "Aktifkan atau nonaktifkan doa untuk buku devosi malammu:",
    choralModalDesc: "Doa koral dalam bahasa Latin dan bahasa daerah menemani doa harianmu seperti di biara. Fitur ini khusus bagi Para Penjaga LumenPax.",
  },
  vi: {
    pauseChoralAudio: "Tạm dừng âm thanh đồng ca",
    prayChoralMode: "Cầu nguyện theo chế độ đồng ca",
    readingSettings: "Cài đặt đọc và kinh nguyện",
    reduceFont: "Thu nhỏ chữ",
    increaseFont: "Phóng to chữ",
    pauseAudio: "Tạm dừng âm thanh",
    playAudio: "Phát âm thanh phụng vụ",
    toggleLatinPrayer: "Chuyển tiếng Latinh cho kinh này",
    toggleLatinPsalm: "Chuyển tiếng Latinh cho thánh vịnh này",
    psalmsToast: "Hoàn thành Thánh Vịnh Ẩn Náu. Dưới bóng Đấng Tối Cao bạn được bình an.",
    prayerToast: "Lời nguyện đã được dâng lên Bàn Thờ. Bình an của Chúa ở cùng bạn.",
    psalmsCompletedTitle: "Hoàn Thành Thánh Vịnh Ẩn Náu",
    prayerCompletedTitle: "Lời Nguyện Đã Dâng Lên Bàn Thờ",
    psalmsCompletedDesc: "Dưới cánh Người bạn tìm thấy nơi ẩn náu. Chúa là nơi nương tựa và sức mạnh của bạn hôm nay và mãi mãi.",
    prayerCompletedDesc: "Bình an của Chúa ở cùng bạn. Ngày của bạn đã được soi sáng bởi ơn cầu nguyện.",
    customizeMorningTitle: "Tùy Chỉnh Kinh Sáng",
    customizeNightTitle: "Tùy Chỉnh Kinh Tối",
    customizeMorningDesc: "Bật hoặc tắt các kinh bạn muốn đưa vào giờ kinh buổi sáng:",
    customizeNightDesc: "Bật hoặc tắt các kinh bạn muốn đưa vào giờ kinh buổi tối:",
    choralModalDesc: "Kinh đồng ca bằng tiếng Latinh và tiếng bản ngữ đồng hành cùng giờ cầu nguyện mỗi ngày như tại đan viện. Tính năng này dành riêng cho các Vị Bảo Quản LumenPax.",
  },
  ko: {
    pauseChoralAudio: "합창 오디오 일시정지",
    prayChoralMode: "합창 동반 모드로 기도하기",
    readingSettings: "읽기 및 기도 설정",
    reduceFont: "글자 작게",
    increaseFont: "글자 크게",
    pauseAudio: "오디오 일시정지",
    playAudio: "전례 오디오 재생",
    toggleLatinPrayer: "이 기도의 라틴어 전환",
    toggleLatinPsalm: "이 시편의 라틴어 전환",
    psalmsToast: "피난처의 시편을 마쳤습니다. 지극히 높으신 분의 보호 아래 안전합니다.",
    prayerToast: "제대에 기도를 봉헌했습니다. 주님의 평화가 함께하시기를 바랍니다.",
    psalmsCompletedTitle: "피난처의 시편 완료",
    prayerCompletedTitle: "제대에 봉헌된 기도",
    psalmsCompletedDesc: "주님의 날개 아래에서 피난처를 찾습니다. 주님은 오늘도 영원히 당신의 보호자요 힘이십니다.",
    prayerCompletedDesc: "주님의 평화가 함께하시기를. 기도의 은총이 당신의 하루를 비추었습니다.",
    customizeMorningTitle: "새벽 기도 루틴 설정",
    customizeNightTitle: "저녁 기도 루틴 설정",
    customizeMorningDesc: "아침 기도서에 포함할 기도를 선택하세요:",
    customizeNightDesc: "저녁 기도서에 포함할 기도를 선택하세요:",
    choralModalDesc: "라틴어와 자국어 합창 기도가 수도원처럼 매일의 기도에 함께합니다. 이 기능은 LumenPax 수호자 전용입니다.",
  },
  ml: {
    pauseChoralAudio: "കോറൽ ഓഡിയോ താൽക്കാലികമായി നിർത്തുക",
    prayChoralMode: "കോറൽ മോഡിൽ പ്രാർത്ഥിക്കുക",
    readingSettings: "വായനയും പ്രാർത്ഥനാ ക്രമീകരണങ്ങളും",
    reduceFont: "അക്ഷരം ചെറുതാക്കുക",
    increaseFont: "അക്ഷരം വലുതാക്കുക",
    pauseAudio: "ഓഡിയോ താൽക്കാലികമായി നിർത്തുക",
    playAudio: "ആരാധനാക്രമ ഓഡിയോ കേൾക്കുക",
    toggleLatinPrayer: "ഈ പ്രാർത്ഥനയ്ക്ക് ലത്തീൻ മാറ്റുക",
    toggleLatinPsalm: "ഈ സങ്കീർത്തനത്തിന് ലത്തീൻ മാറ്റുക",
    psalmsToast: "അഭയ സങ്കീർത്തനങ്ങൾ പൂർത്തിയായി. അത്യുന്നതന്റെ തണലിൽ നിങ്ങൾ സുരക്ഷിതനാണ്.",
    prayerToast: "ബലിപീഠത്തിൽ പ്രാർത്ഥന സമർപ്പിച്ചു. കർത്താവിന്റെ സമാധാനം നിങ്ങളോടുകൂടെയുണ്ടാകട്ടെ.",
    psalmsCompletedTitle: "അഭയ സങ്കീർത്തനങ്ങൾ പൂർത്തിയായി",
    prayerCompletedTitle: "ബലിപീഠത്തിൽ സമർപ്പിച്ച പ്രാർത്ഥന",
    psalmsCompletedDesc: "അവിടുത്തെ ചിറകുകൾക്കു കീഴിൽ നിങ്ങൾ അഭയം കണ്ടെത്തുന്നു. ഇന്നും എന്നും കർത്താവ് നിങ്ങളുടെ ശരണവും ബലവുമാണ്.",
    prayerCompletedDesc: "കർത്താവിന്റെ സമാധാനം നിങ്ങളോടുകൂടെയുണ്ടാകട്ടെ. പ്രാർത്ഥനയുടെ കൃപയാൽ നിങ്ങളുടെ ദിനം പ്രകാശിതമായിരിക്കുന്നു.",
    customizeMorningTitle: "പ്രഭാത പ്രാർത്ഥന ക്രമീകരിക്കുക",
    customizeNightTitle: "രാത്രി പ്രാർത്ഥന ക്രമീകരിക്കുക",
    customizeMorningDesc: "നിങ്ങളുടെ പ്രഭാത പ്രാർത്ഥനയിൽ ഉൾപ്പെടുത്തേണ്ട പ്രാർത്ഥനകൾ തിരഞ്ഞെടുക്കുക:",
    customizeNightDesc: "നിങ്ങളുടെ രാത്രി പ്രാർത്ഥനയിൽ ഉൾപ്പെടുത്തേണ്ട പ്രാർത്ഥനകൾ തിരഞ്ഞെടുക്കുക:",
    choralModalDesc: "ഒരു ആശ്രമത്തിലെന്നപോലെ ലത്തീനിലും പ്രാദേശിക ഭാഷകളിലുമുള്ള കോറൽ പ്രാർത്ഥന നിങ്ങളുടെ ദൈനംദിന പ്രാർത്ഥനയ്ക്ക് കൂട്ടാകുന്നു. ഈ സൗകര്യം LumenPax സംരക്ഷകർക്കായി നീക്കിവച്ചിരിക്കുന്നു.",
  },
  sw: {
    pauseChoralAudio: "Simamisha sauti ya kwaya",
    prayChoralMode: "Sali katika hali ya kwaya",
    readingSettings: "Mipangilio ya kusoma na sala",
    reduceFont: "Punguza maandishi",
    increaseFont: "Kuza maandishi",
    pauseAudio: "Simamisha sauti",
    playAudio: "Cheza sauti ya liturujia",
    toggleLatinPrayer: "Badilisha Kilatini kwa sala hii",
    toggleLatinPsalm: "Badilisha Kilatini kwa zaburi hii",
    psalmsToast: "Zaburi za Kimbilio zimekamilika. Chini ya ulinzi wa Aliye Juu uko salama.",
    prayerToast: "Sala imewekwa wakfu kwenye Altare. Amani ya Bwana ibaki nawe.",
    psalmsCompletedTitle: "Zaburi za Kimbilio Zimekamilika",
    prayerCompletedTitle: "Sala Imewekwa Wakfu Altareni",
    psalmsCompletedDesc: "Chini ya mbawa Zake unapata kimbilio lako. Bwana ni msaada wako na nguvu yako leo na daima.",
    prayerCompletedDesc: "Amani ya Bwana ibaki nawe. Siku yako imeangazwa kwa neema ya sala.",
    customizeMorningTitle: "Badilisha Ratiba ya Alfajiri",
    customizeNightTitle: "Badilisha Ratiba ya Jioni",
    customizeMorningDesc: "Washa au zima sala unazotaka kujumuisha katika kitabu chako cha asubuhi:",
    customizeNightDesc: "Washa au zima sala unazotaka kujumuisha katika kitabu chako cha usiku:",
    choralModalDesc: "Sala ya kwaya kwa Kilatini na lugha za kawaida huambatana na sala yako ya kila siku kama katika monasteri. Kipengele hiki kimetengwa kwa Walinzi wa LumenPax.",
  },
  ht: {
    pauseChoralAudio: "Mete odyo koral la sou poz",
    prayChoralMode: "Priye nan mòd koral akonpaye",
    readingSettings: "Paramèt lekti ak lapriyè",
    reduceFont: "Redwi gwosè lèt",
    increaseFont: "Ogmante gwosè lèt",
    pauseAudio: "Mete odyo sou poz",
    playAudio: "Jwe odyo litijik",
    toggleLatinPrayer: "Chanje laten pou lapriyè sa a",
    toggleLatinPsalm: "Chanje laten pou sòm sa a",
    psalmsToast: "Sòm Refij yo fini. Anba pwoteksyon Sila a ki Anwo nèt la ou an sekirite.",
    prayerToast: "Lapriyè konsakre sou Lotèl la. Lapè Granmèt la rete avèk ou.",
    psalmsCompletedTitle: "Sòm Refij yo Fini",
    prayerCompletedTitle: "Lapriyè Konsakre sou Lotèl la",
    psalmsCompletedDesc: "Anba zèl Li ou jwenn refij ou. Granmèt la se pwoteksyon ou ak fòs ou jodi a ak tout tan.",
    prayerCompletedDesc: "Lapè Granmèt la rete avèk ou. Jounen ou klere ak gras lapriyè a.",
    customizeMorningTitle: "Pèsonalize Woutin Maten",
    customizeNightTitle: "Pèsonalize Woutin Aswè",
    customizeMorningDesc: "Aktive oswa dezaktive lapriyè ou vle mete nan devosyonèl maten ou:",
    customizeNightDesc: "Aktive oswa dezaktive lapriyè ou vle mete nan devosyonèl aswè ou:",
    choralModalDesc: "Lapriyè koral an laten ak nan lang kouran akonpaye lapriyè chak jou ou tankou nan yon monastè. Fonksyon sa a rezève pou Gadyen LumenPax yo.",
  },
  la: {
    pauseChoralAudio: "Intermitte cantum choralem",
    prayChoralMode: "Ora cum cantu chorali",
    readingSettings: "Optiones lectionis et orationum",
    reduceFont: "Minue litteras",
    increaseFont: "Auge litteras",
    pauseAudio: "Intermitte sonum",
    playAudio: "Audi cantum liturgicum",
    toggleLatinPrayer: "Commuta linguam Latinam huic orationi",
    toggleLatinPsalm: "Commuta linguam Latinam huic psalmo",
    psalmsToast: "Psalmi refugii completi sunt. In protectione Altissimi tutus es.",
    prayerToast: "Oratio in Altari consecrata est. Pax Domini maneat tecum.",
    psalmsCompletedTitle: "Psalmi Refugii Completi",
    prayerCompletedTitle: "Oratio in Altari Consecrata",
    psalmsCompletedDesc: "Sub alis Eius refugium invenis. Dominus est protector et fortitudo tua hodie et semper.",
    prayerCompletedDesc: "Pax Domini maneat tecum. Dies tuus gratia orationis illuminatus est.",
    customizeMorningTitle: "Ordina Orationes Matutinas",
    customizeNightTitle: "Ordina Orationes Vespertinas",
    customizeMorningDesc: "Elige orationes quas in devocionario matutino includere vis:",
    customizeNightDesc: "Elige orationes quas in devocionario vespertino includere vis:",
    choralModalDesc: "Oratio choralis Latine et vernacule orationem tuam cotidianam sicut in monasterio comitatur. Hoc munus Custodibus LumenPax reservatur.",
  }
};

interface DevocionarioClientProps {
  locale: string;
  initialMode: DevocionarioRoutine;
  dict?: Record<string, Record<string, string>>;
}

export default function DevocionarioClient({
  locale = "es",
  initialMode = "morning",
  dict: _dict
}: DevocionarioClientProps) {
  const dDict = _dict?.Devocionario || {};
  const aDict = _dict?.Accessibility || {};
  const extra = DEVOCIONARIO_UI_EXTRA[locale] || DEVOCIONARIO_UI_EXTRA.es;
  const router = useRouter();

  const [activeRoutine, setActiveRoutine] = useState<DevocionarioRoutine>(initialMode);

  const [config, setConfig] = useState<DevocionarioConfig>(DEFAULT_DEVOCIONARIO_CONFIG);
  const [globalLatin, setGlobalLatin] = useState(false);
  const [latinOverrides, setLatinOverrides] = useState<Record<string, boolean>>({});
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1); // 0: 16px, 1: 18px, 2: 21px, 3: 24px
  const [isCompleted, setIsCompleted] = useState(false);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [showAccompaniedModal, setShowAccompaniedModal] = useState(false);
  const [showConfessionModal, setShowConfessionModal] = useState(false);
  const [confessionTab, setConfessionTab] = useState<ConfessionTab>("examination");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const pushedKeysRef = useRef<Set<string>>(new Set());

  // Blindaje de Historial PWA solo para el modal informativo que no está en URL
  useModalBackNavigation(showAccompaniedModal, () => setShowAccompaniedModal(false), 'devocionario-accompanied');
  useScrollLock(showConfigModal || showAccompaniedModal || showConfessionModal);
  const {
    captureScroll,
    restoreScroll,
    preserveScrollAcrossTransition,
  } = useScrollPreservation({
    isOverlayOpen: showConfigModal || showAccompaniedModal || showConfessionModal,
  });

  // Menú desplegable superior de controles (A-/A+, LAT, Configurar)
  const [showControlsDropdown, setShowControlsDropdown] = useState(false);
  const optionsDropdownRef = useRef<HTMLDivElement | null>(null);

  // Audio choral acompañado (secuencial global vs. individual por tarjeta)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioMode, setAudioMode] = useState<"sequence" | "single">("sequence");
  const [currentAudioIndex, setCurrentAudioIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  // Pre-cargar voces del sistema y escuchar onvoiceschanged (Safari WebKit devuelve [] en la primera invocación)
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      try {
        const list = synth.getVoices();
        if (list && list.length > 0) {
          voicesRef.current = list;
        }
      } catch {}
    };
    loadVoices();
    try {
      synth.addEventListener("voiceschanged", loadVoices);
      return () => synth.removeEventListener("voiceschanged", loadVoices);
    } catch {
      synth.onvoiceschanged = loadVoices;
      return () => {
        if (synth.onvoiceschanged === loadVoices) synth.onvoiceschanged = null;
      };
    }
  }, []);

  const cancelSpeech = useCallback(() => {
    if (utteranceRef.current) {
      utteranceRef.current.onstart = null;
      utteranceRef.current.onend = null;
      utteranceRef.current.onerror = null;
      utteranceRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.cancel();
      } catch {}
    }
  }, []);

  // Soporte oficial de primer plano con Screen Wake Lock API (v1.0)
  useWakeLock(isPlayingAudio);

  // Sincronización reactiva del Santo Patrono y Advocación Mariana del Altar
  const [altarDevotions, setAltarDevotions] = useState<ActiveAltarDevotions>(() =>
    getActiveAltarDevotions(undefined, locale)
  );

  const texts = DEVOCIONARIO_TEXTS[locale] || DEVOCIONARIO_TEXTS.es;
  const isMorning = activeRoutine === "morning";

  // Cargar configuración de localStorage y escuchar cambios en el Altar
  useEffect(() => {
    queueMicrotask(() => {
      setConfig(getDevocionarioConfig());
      setAltarDevotions(getActiveAltarDevotions(undefined, locale));

      const savedFont = safeGetItem("lumenpax_prayer_font_size");
      if (savedFont !== null) {
        const parsed = parseInt(savedFont, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 3) {
          setFontSizeLevel(parsed);
        }
      }
    });

    const handleUpdate = () => {
      setAltarDevotions(getActiveAltarDevotions(undefined, locale));
      setConfig(getDevocionarioConfig());
    };

    window.addEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, handleUpdate);
    window.addEventListener(ALTAR_RESTORED_EVENT, handleUpdate);
    window.addEventListener(DEVOTIONAL_STATE_EVENT, handleUpdate);
    window.addEventListener("storage", handleUpdate);

    return () => {
      window.removeEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, handleUpdate);
      window.removeEventListener(ALTAR_RESTORED_EVENT, handleUpdate);
      window.removeEventListener(DEVOTIONAL_STATE_EVENT, handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, [locale]);

  // Cierre del dropdown de opciones al hacer clic afuera
  useEffect(() => {
    if (!showControlsDropdown) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (optionsDropdownRef.current && !optionsDropdownRef.current.contains(e.target as Node)) {
        setShowControlsDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showControlsDropdown]);

  const pushUrlSync = useCallback((key: string, patch: Record<string, string | null>) => {
    if (typeof window === "undefined") return;
    const nextUrl = buildDevocionarioUrl(patch);
    pushedKeysRef.current.add(key);
    window.history.pushState({ lumenpaxUrlSync: key }, "", nextUrl);
  }, []);

  const replaceUrlSync = useCallback((patch: Record<string, string | null>, preserveState: boolean = true) => {
    if (typeof window === "undefined") return;
    const nextUrl = buildDevocionarioUrl(patch);
    const nextState = preserveState ? window.history.state : null;
    window.history.replaceState(nextState, "", nextUrl);
  }, []);

  const closeUrlSync = useCallback((key: string, cleanPatch: Record<string, string | null>, applyLocalClose: () => void) => {
    if (
      typeof window !== "undefined" &&
      pushedKeysRef.current.has(key) &&
      window.history.state?.lumenpaxUrlSync === key
    ) {
      pushedKeysRef.current.delete(key);
      applyLocalClose();
      window.history.back();
      return;
    }
    pushedKeysRef.current.delete(key);
    if (typeof window !== "undefined") {
      const nextUrl = buildDevocionarioUrl(cleanPatch);
      const nextState = window.history.state?.lumenpaxUrlSync ? window.history.state : null;
      window.history.replaceState(nextState, "", nextUrl);
    }
    applyLocalClose();
  }, []);

  const syncFromWindowLocation = useCallback(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const nextRoutine = resolveRoutineFromSearchParams(params, initialMode);
    const latParam = params.get("lat") === "1";
    const modalParam = params.get("modal");
    const cTabParam = params.get("confessionTab");

    setActiveRoutine(nextRoutine);
    setGlobalLatin(latParam);
    setShowConfigModal(modalParam === "config");
    setShowConfessionModal(modalParam === "confession");
    if (cTabParam === "examination" || cTabParam === "steps" || cTabParam === "contrition") {
      setConfessionTab(cTabParam);
    } else if (modalParam !== "confession") {
      setConfessionTab("examination");
    }
    setIsCompleted(safeGetItem(getRoutineCompletedStorageKey(nextRoutine)) === "1");
  }, [initialMode]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    queueMicrotask(syncFromWindowLocation);
    window.addEventListener("popstate", syncFromWindowLocation);
    return () => {
      window.removeEventListener("popstate", syncFromWindowLocation);
    };
  }, [syncFromWindowLocation]);

  const stopActiveAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
    }
    cancelSpeech();
  }, [cancelSpeech]);

  // Cambiar rutina y sincronizar URL con router.replace(..., { scroll: false })
  const switchRoutine = (newRoutine: DevocionarioRoutine) => {
    if (newRoutine === activeRoutine) return;
    stopActiveAudio();
    setIsPlayingAudio(false);
    setAudioMode("sequence");
    setCurrentAudioIndex(0);
    preserveScrollAcrossTransition(() => {
      setActiveRoutine(newRoutine);
      setIsCompleted(safeGetItem(getRoutineCompletedStorageKey(newRoutine)) === "1");
      const paramVal = routineToTurnoParam(newRoutine);
      const nextUrl = buildDevocionarioUrl({
        turno: paramVal,
        devocionario: null,
        modal: null,
        confessionTab: null,
      });
      if (nextUrl) {
        router.replace(nextUrl, { scroll: false });
      }
    });
  };

  const handleToggleGlobalLatin = () => {
    const next = !globalLatin;
    setGlobalLatin(next);
    setLatinOverrides({});
    replaceUrlSync({ lat: next ? "1" : null });
  };

  const handleOpenConfigModal = () => {
    captureScroll();
    setShowConfigModal(true);
    setShowControlsDropdown(false);
    pushUrlSync("modal-config", { modal: "config", confessionTab: null });
  };

  const handleCloseConfigModal = () => {
    closeUrlSync("modal-config", { modal: null }, () => {
      setShowConfigModal(false);
      restoreScroll();
    });
  };

  const handleOpenConfessionModal = () => {
    captureScroll();
    setShowConfessionModal(true);
    const nextUrl = buildDevocionarioUrl({
      modal: "confession",
      confessionTab: confessionTab,
    });
    if (nextUrl) {
      router.replace(nextUrl, { scroll: false });
    }
  };

  const handleCloseConfessionModal = () => {
    setShowConfessionModal(false);
    const nextUrl = buildDevocionarioUrl({
      modal: null,
      confessionTab: null,
    });
    if (nextUrl) {
      router.replace(nextUrl, { scroll: false });
    }
    restoreScroll();
  };

  const handleConfessionTabChange = (tab: ConfessionTab) => {
    setConfessionTab(tab);
    const nextUrl = buildDevocionarioUrl({ modal: "confession", confessionTab: tab });
    if (nextUrl) {
      router.replace(nextUrl, { scroll: false });
    }
  };

  const handleFontSizeChange = (delta: number) => {
    setFontSizeLevel((prev) => {
      const next = Math.max(0, Math.min(3, prev + delta));
      safeSetItem("lumenpax_prayer_font_size", String(next));
      return next;
    });
  };

  const fontClasses = [
    "text-base leading-relaxed",
    "text-lg leading-relaxed",
    "text-xl leading-relaxed",
    "text-2xl leading-relaxed"
  ][fontSizeLevel];

  const isPrayerInLatin = useCallback(
    (id: string) => {
      if (typeof latinOverrides[id] === "boolean") return latinOverrides[id];
      return globalLatin;
    },
    [latinOverrides, globalLatin]
  );

  const togglePrayerLatin = (id: string) => {
    setLatinOverrides((prev) => ({
      ...prev,
      [id]: !isPrayerInLatin(id)
    }));
  };

  // Construir lista secuencial de oraciones según rutina activa
  const activePrayers = useMemo(() => {
    if (activeRoutine === "psalms") {
      const psalmsList = REFUGE_PSALMS[locale] || REFUGE_PSALMS.es;
      return psalmsList.map((p) => ({
        id: p.id,
        type: "psalm" as const,
        audioKey: p.audioKey as PrayerAudioKey,
        psalm: p,
      }));
    }

    if (activeRoutine === "youth") {
      return [
        { id: "signum_crucis", type: "catechism" as const, audioKey: "signum_crucis" as PrayerAudioKey },
        { id: "oratio_ante_studium", type: "catechism" as const },
        { id: "nada_te_turbe", type: "catechism" as const },
        { id: "oratio_puritatis_acutis", type: "catechism" as const },
        { id: "guia_confesion_juvenil", type: "catechism" as const },
        { id: "gloria_patri", type: "catechism" as const, audioKey: "gloria_patri" as PrayerAudioKey },
      ];
    }

    if (activeRoutine === "children") {
      return CHILDREN_FAMILY_PRAYERS.map((p) => ({
        id: p.id,
        type: "catechism" as const,
      }));
    }

    const routine = config[activeRoutine] || DEFAULT_DEVOCIONARIO_CONFIG[activeRoutine];
    const list: Array<{ id: string; type: "catechism" | "builtin" | "psalm"; audioKey?: PrayerAudioKey; psalm?: RefugePsalm }> = [];

    // 1. Señal de la Cruz
    if (routine.signum_crucis) {
      list.push({ id: "signum_crucis", type: "catechism", audioKey: "signum_crucis" });
    }

    // 2. Oración inicial según momento
    if (isMorning) {
      if (routine.morning_offering) {
        list.push({ id: "morning_offering", type: "builtin" });
      }
    } else {
      if (routine.act_of_contrition) {
        list.push({ id: "act_of_contrition", type: "catechism", audioKey: "act_of_contrition" });
      }
      if (routine.examination_conscience) {
        list.push({ id: "examination_conscience", type: "builtin" });
      }
    }

    // 3. Oraciones tradicionales fundamentales
    const coreIds: Array<{ id: string; audioKey?: PrayerAudioKey }> = [
      { id: "pater_noster", audioKey: "pater_noster" },
      { id: "ave_maria", audioKey: "ave_maria" },
      { id: "gloria_patri", audioKey: "gloria_patri" },
      { id: "guardian_angel", audioKey: "guardian_angel" },
      { id: "sub_tuum_praesidium", audioKey: "sub_tuum_praesidium" },
      { id: "salve_regina", audioKey: "salve_regina" },
      { id: "credo", audioKey: "credo" },
      { id: "angelus", audioKey: "angelus" },
      { id: "anima_christi", audioKey: "anima_christi" },
      { id: "veni_sancte_spiritus", audioKey: "veni_sancte_spiritus" },
      { id: "oratio_ante_studium" },
      { id: "nada_te_turbe" },
      { id: "oratio_puritatis_acutis" },
      { id: "guia_confesion_juvenil" },
      ...EXTRA_YOUTH_PRAYERS.map((p) => ({ id: p.id })),
      ...CHILDREN_FAMILY_PRAYERS.map((p) => ({ id: p.id }))
    ];

    // 4. Mis Devociones del Altar (marcadas por defecto para ambas rutinas salvo !== false)
    if (routine.patron_saint !== false) {
      list.push({ id: "patron_saint", type: "builtin" });
    }
    if (routine.marian_devotion !== false) {
      list.push({ id: "marian_devotion", type: "builtin" });
    }

    coreIds.forEach(({ id, audioKey }) => {
      if (routine[id]) {
        list.push({ id, type: "catechism", audioKey });
      }
    });

    // 5. Oraciones de cierre nocturno
    if (!isMorning) {
      if (routine.psalm_91) {
        list.push({ id: "psalm_91", type: "builtin" });
      }
      if (routine.night_rest) {
        list.push({ id: "night_rest", type: "builtin" });
      }
    }

    return list;
  }, [config, activeRoutine, isMorning, locale]);

  // Manejo de Audio Choral (secuencia completa vs. tarjeta individual)
  useEffect(() => {
    let cancelled = false;
    const audio = audioRef.current;
    if (!audio) return;

    // Detener siempre cualquier reproducción previa antes de iniciar o pausar
    audio.onended = null;
    audio.onerror = null;
    audio.pause();
    cancelSpeech();

    if (!isPlayingAudio) {
      if (typeof navigator !== "undefined" && "mediaSession" in navigator) {
        try {
          navigator.mediaSession.playbackState = "paused";
        } catch {}
      }
      return;
    }

    const advanceOrStop = () => {
      if (cancelled) return;
      if (audioMode === "single") {
        setIsPlayingAudio(false);
      } else if (currentAudioIndex < activePrayers.length - 1) {
        setCurrentAudioIndex((prev) => prev + 1);
      } else {
        setIsPlayingAudio(false);
      }
    };

    const currentItem = activePrayers[currentAudioIndex];
    if (!currentItem) {
      queueMicrotask(advanceOrStop);
      return;
    }

    const isLatin = isPrayerInLatin(currentItem.id);
    const audioLocale = isLatin ? "la" : locale;
    const audioKey = currentItem.audioKey;

    const resolveBuiltinSpeech = (id: string): string => {
      if (id === "morning_offering") return texts.morningPrayers.morning_offering.content;
      if (id === "examination_conscience") return texts.nightPrayers.examination_conscience.content;
      if (id === "patron_saint") return altarDevotions.patronPrayer || texts.morningPrayers.patron_saint.defaultContent;
      if (id === "marian_devotion") return altarDevotions.marianPrayer || texts.nightPrayers.marian_devotion.defaultContent;
      if (id === "psalm_91") return texts.nightPrayers.psalm_91.content;
      if (id === "night_rest") return texts.nightPrayers.night_rest.content;
      return "";
    };

    const playTtsFallback = () => {
      if (cancelled) return;
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        advanceOrStop();
        return;
      }
      try {
        cancelSpeech();
        let text = "";
        if (currentItem.type === "catechism") {
          const pData = resolveRoutinePrayerData(currentItem.id, locale, isLatin);
          if (pData) text = pData.content;
        } else if (currentItem.type === "psalm" && currentItem.psalm) {
          const pData = (isLatin ? REFUGE_PSALMS.la : (REFUGE_PSALMS[locale] || REFUGE_PSALMS.es))?.find(p => p.id === currentItem.id) || currentItem.psalm;
          text = pData?.verses?.map(v => v.text).join(". ") || "";
        } else if (currentItem.type === "builtin") {
          text = resolveBuiltinSpeech(currentItem.id);
        }
        const clean = text.replace(/["«»]/g, "").replace(/\n+/g, ". ").trim();
        if (!clean) {
          advanceOrStop();
          return;
        }
        const utterance = new SpeechSynthesisUtterance(clean);
        utteranceRef.current = utterance;
        utterance.rate = 0.92;
        utterance.pitch = 1.0;
        const targetLangTags = DEVOCIONARIO_SPEECH_MAP[audioLocale] || [audioLocale];
        const liveVoices = window.speechSynthesis.getVoices();
        const availableVoices = liveVoices.length > 0 ? liveVoices : voicesRef.current;
        if (liveVoices.length > 0) voicesRef.current = liveVoices;

        let matchedVoice: SpeechSynthesisVoice | null = null;
        for (const tag of targetLangTags) {
          matchedVoice = availableVoices.find(
            (v) => v.lang.toLowerCase() === tag.toLowerCase() || v.lang.toLowerCase().startsWith(tag.toLowerCase())
          ) || null;
          if (matchedVoice) break;
        }
        if (matchedVoice) {
          utterance.voice = matchedVoice;
          utterance.lang = matchedVoice.lang;
        } else {
          utterance.lang = targetLangTags[0] || "es-MX";
        }
        utterance.onstart = () => {
          if (cancelled) return;
          if ("mediaSession" in navigator) {
            try {
              navigator.mediaSession.playbackState = "playing";
            } catch {}
          }
        };
        utterance.onend = advanceOrStop;
        utterance.onerror = (e) => {
          const errCode = (e as SpeechSynthesisErrorEvent).error;
          if (errCode !== "canceled" && errCode !== "interrupted") {
            advanceOrStop();
          }
        };
        window.speechSynthesis.speak(utterance);
      } catch {
        advanceOrStop();
      }
    };

    const attempt = () => {
      if (cancelled || !audio) return;
      if (!audioKey) return playTtsFallback();
      const src = nextAvailableAudio(audioLocale, audioKey);
      if (!src) return playTtsFallback();

      audio.onerror = () => {
        if (cancelled) return;
        markAudioMissing(src);
        attempt();
      };

      audio.onended = advanceOrStop;

      audio.src = src;
      audio.play().then(() => {
        if (cancelled) {
          audio.pause();
          return;
        }
        if ("mediaSession" in navigator) {
          try {
            navigator.mediaSession.playbackState = "playing";
          } catch {}
        }
      }).catch(() => {
        if (cancelled) return;
        playTtsFallback();
      });
    };

    attempt();

    // Metadatos de pantalla de bloqueo
    if ("mediaSession" in navigator && typeof MediaMetadata !== "undefined") {
      try {
        let prayerTitle = currentItem.id;
        if (currentItem.type === "catechism") {
          const pData = resolveRoutinePrayerData(currentItem.id, locale, isLatin);
          if (pData) prayerTitle = pData.title;
        } else if (currentItem.type === "psalm" && currentItem.psalm) {
          const pData = (isLatin ? REFUGE_PSALMS.la : (REFUGE_PSALMS[locale] || REFUGE_PSALMS.es))?.find(p => p.id === currentItem.id) || currentItem.psalm;
          prayerTitle = pData.latinTitle ? `${pData.title} · «${pData.latinTitle}»` : pData.title;
        }

        const albumTitle = activeRoutine === "psalms"
          ? `${ui(locale, 'refuge_psalms')} · ${currentAudioIndex + 1}/${activePrayers.length}`
          : activeRoutine === "children"
          ? `${dDict.children_title || CHILDREN_FAMILY_MODULE_LABELS[locale]?.title || CHILDREN_FAMILY_MODULE_LABELS.es.title}`
          : `${isMorning ? texts.morningTitle : texts.nightTitle} · ${currentAudioIndex + 1}/${activePrayers.length}`;

        navigator.mediaSession.metadata = new MediaMetadata({
          title: prayerTitle,
          artist: "LumenPax",
          album: albumTitle,
          artwork: [
            { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
            { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }
          ]
        });

        const safeSet = (action: MediaSessionAction, handler: MediaSessionActionHandler | null) => {
          try {
            navigator.mediaSession.setActionHandler(action, handler);
          } catch {}
        };
        safeSet("play", () => setIsPlayingAudio(true));
        safeSet("pause", () => {
          cancelSpeech();
          setIsPlayingAudio(false);
        });
        safeSet("stop", () => {
          cancelSpeech();
          setIsPlayingAudio(false);
        });
        safeSet("nexttrack", () => {
          setAudioMode("sequence");
          setCurrentAudioIndex((prev) => (prev < activePrayers.length - 1 ? prev + 1 : prev));
        });
        safeSet("previoustrack", () => {
          setAudioMode("sequence");
          setCurrentAudioIndex((prev) => (prev > 0 ? prev - 1 : 0));
        });
      } catch {}
    }

    return () => {
      cancelled = true;
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      cancelSpeech();
    };
  }, [isPlayingAudio, audioMode, currentAudioIndex, activePrayers, locale, globalLatin, latinOverrides, isMorning, texts, activeRoutine, isPrayerInLatin, altarDevotions, dDict.children_title, cancelSpeech]);

  // Limpieza total de audio y MediaSession al desmontar el Devocionario
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      cancelSpeech();
      if (audio) {
        audio.onended = null;
        audio.onerror = null;
        audio.pause();
        audio.src = "";
        audio.removeAttribute("src");
        audio.load();
      }
      if (typeof navigator !== "undefined" && "mediaSession" in navigator) {
        try {
          navigator.mediaSession.metadata = null;
          navigator.mediaSession.playbackState = "none";
          (["play", "pause", "stop", "nexttrack", "previoustrack"] as MediaSessionAction[]).forEach((action) => {
            try {
              navigator.mediaSession.setActionHandler(action, null);
            } catch {}
          });
        } catch {}
      }
    };
  }, [cancelSpeech]);

  const primeAudioForIOS = () => {
    if (audioRef.current && !audioRef.current.src) {
      try {
        audioRef.current.load();
      } catch {}
    }
  };

  const handleToggleAccompanied = () => {
    if (isPlayingAudio && audioMode === "sequence") {
      setIsPlayingAudio(false);
      return;
    }
    stopActiveAudio();
    primeAudioForIOS();
    if (audioMode !== "sequence") {
      setCurrentAudioIndex(0);
    }
    setAudioMode("sequence");
    setIsPlayingAudio(true);
  };

  const handlePlaySinglePrayer = (idx: number) => {
    if (isPlayingAudio && audioMode === "single" && currentAudioIndex === idx) {
      setIsPlayingAudio(false);
      return;
    }
    stopActiveAudio();
    primeAudioForIOS();
    setAudioMode("single");
    setCurrentAudioIndex(idx);
    setIsPlayingAudio(true);
  };

  // Concluir oración
  const handleCompleteDevocionario = () => {
    setIsCompleted(true);
    safeSetItem(getRoutineCompletedStorageKey(activeRoutine), "1");
    const reminderId =
      activeRoutine === "psalms"
        ? "devotional_psalms"
        : activeRoutine === "youth"
        ? "devotional_youth"
        : activeRoutine === "children"
        ? "devotional_family"
        : activeRoutine === "morning"
        ? "devotional_morning"
        : "devotional_evening";
    markReminderDayCompleted(reminderId);
    if (reminderId === "devotional_morning" || reminderId === "devotional_evening") {
      getReminders()
        .filter((r) => r.type === reminderId && r.id !== reminderId)
        .forEach((r) => markReminderDayCompleted(r.id));
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(DEVOTIONAL_STATE_EVENT));
    }
    setToastMessage(
      activeRoutine === "psalms"
        ? extra.psalmsToast
        : extra.prayerToast
    );
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Guardar configuración modificada (respetando valores por defecto para patron_saint y marian_devotion)
  const togglePrayerInConfig = (prayerId: string) => {
    if (activeRoutine === "psalms" || activeRoutine === "youth" || activeRoutine === "children") return;
    const routineKey: "morning" | "night" = activeRoutine;
    const current = config[routineKey] || {};
    const isCurrentlyActive = (prayerId === 'patron_saint' || prayerId === 'marian_devotion')
      ? current[prayerId] !== false
      : Boolean(current[prayerId]);

    const updatedRoutine = {
      ...current,
      [prayerId]: !isCurrentlyActive
    };
    const newConfig: DevocionarioConfig = {
      ...config,
      [routineKey]: updatedRoutine
    };
    saveDevocionarioConfig(newConfig);
    setConfig(newConfig);
  };

  const activePatronTitle = formatSaintTitle(altarDevotions.patronTitle || texts.patronFallbackTitle, locale);
  const activePatronPrayer = altarDevotions.patronPrayer;
  const activeMarianTitle = formatSaintTitle(altarDevotions.marianTitle || texts.marianFallbackTitle, locale);
  const activeMarianPrayer = altarDevotions.marianPrayer;

  return (
    <main className="min-h-[100dvh] supports-[-webkit-touch-callout:none]:min-h-[-webkit-fill-available] flex flex-col w-full bg-[#FDFBF7] dark:bg-[#121214] text-text-main font-sans transition-colors duration-300 pb-36 [-webkit-overflow-scrolling:touch]">
      <audio ref={audioRef} preload="none" playsInline className="hidden" />

      {/* ══════════════════════════════════════════════════════════════════
          1. HEADER DESCONGESTIONADO (Solo regreso a Altar y controles a la derecha)
         ══════════════════════════════════════════════════════════════════ */}
      <header className="sticky top-0 z-30 bg-[#FDFBF7]/90 dark:bg-[#121214]/90 backdrop-blur-md border-b border-black/5 dark:border-white/5 px-4 py-2.5 transition-colors">
        <div className="max-w-3xl lg:max-w-4xl mx-auto flex items-center justify-between gap-2">
          {/* Izquierda: Únicamente botón limpio de regreso */}
          <Link
            href={`/${locale}`}
            className="inline-flex items-center justify-center text-center gap-1.5 text-sm font-serif font-semibold text-[#78530D] dark:text-[#E5C158] hover:opacity-80 transition-opacity px-3 py-1.5 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/10 border border-[#78530D]/30 dark:border-[#D4AF37]/30 shrink-0"
          >
            <ChevronLeft size={16} />
            <span>{dDict.altar_btn || "Altar"}</span>
          </Link>

          {/* Derecha: Máximo 2 elementos: [ 🎧 Audio Secuencial ] y [ ⚙️ Opciones ] */}
          <div className="flex items-center gap-1.5 shrink-0 relative" ref={optionsDropdownRef}>
            {/* 1. Botón Modo Acompañado Choral (Secuencia Completa) */}
            <button
              type="button"
              onClick={handleToggleAccompanied}
              className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                isPlayingAudio && audioMode === "sequence"
                  ? "bg-[#D4AF37] text-[#111113] border-[#D4AF37] animate-pulse shadow-sm"
                  : "bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] border-black/15 dark:border-white/15 hover:text-[#78530D] dark:hover:text-[#E5C158]"
              }`}
              title={isPlayingAudio && audioMode === "sequence" ? extra.pauseChoralAudio : extra.prayChoralMode}
              aria-label={isPlayingAudio && audioMode === "sequence" ? extra.pauseChoralAudio : extra.prayChoralMode}
            >
              {isPlayingAudio && audioMode === "sequence" ? <Pause size={14} /> : <Headphones size={14} />}
            </button>

            {/* 2. Botón desplegable [ ⚙️ Opciones ] */}
            <button
              type="button"
              onClick={() => setShowControlsDropdown(prev => !prev)}
              className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                showControlsDropdown
                  ? "bg-[#D4AF37] text-[#111113] border-[#D4AF37]"
                  : "bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] border-black/15 dark:border-white/15 hover:text-[#78530D] dark:hover:text-[#E5C158]"
              }`}
              title={extra.readingSettings}
              aria-label={extra.readingSettings}
              aria-expanded={showControlsDropdown}
            >
              <Settings2 size={14} />
            </button>

            {/* Dropdown flotante */}
            {showControlsDropdown && (
              <div className="absolute right-0 top-full mt-2 w-60 bg-[#FAF8F5] dark:bg-[#18181B] border border-[#78530D]/35 dark:border-[#D4AF37]/40 rounded-2xl p-3 shadow-2xl z-50 space-y-3 animate-in fade-in zoom-in-95">
                {/* Tamaño de fuente */}
                <div className="flex items-center justify-between pb-2 border-b border-black/10 dark:border-white/10 text-sm font-serif">
                  <span className="text-[#111113] dark:text-[#F4F4F5]">{dDict.font_size_label || "Tamaño de letra:"}</span>
                  <div className="flex items-center gap-1 bg-black/5 dark:bg-black/40 rounded-lg p-0.5 border border-black/10 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => handleFontSizeChange(-1)}
                      disabled={fontSizeLevel === 0}
                      className="px-2 py-0.5 rounded text-sm font-bold text-[#111113] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] disabled:opacity-30 cursor-pointer"
                      title={extra.reduceFont}
                    >
                      A-
                    </button>
                    <span className="w-[1px] h-3 bg-black/10 dark:bg-white/10" />
                    <button
                      type="button"
                      onClick={() => handleFontSizeChange(1)}
                      disabled={fontSizeLevel === 3}
                      className="px-2 py-0.5 rounded text-sm font-bold text-[#111113] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] disabled:opacity-30 cursor-pointer"
                      title={extra.increaseFont}
                    >
                      A+
                    </button>
                  </div>
                </div>

                {/* Alternador de Latín */}
                <div className="flex items-center justify-between pb-2 border-b border-black/10 dark:border-white/10 text-sm font-serif">
                  <span className="text-[#111113] dark:text-[#F4F4F5]">{dDict.prayer_lang_label || "Idioma Oraciones:"}</span>
                  <button
                    type="button"
                    onClick={handleToggleGlobalLatin}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold tracking-wider transition-all cursor-pointer border ${
                      globalLatin
                        ? "bg-[#D4AF37] text-[#111113] border-[#D4AF37]"
                        : "bg-black/5 dark:bg-black/40 border-black/15 dark:border-white/15 text-[#111113] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#F4F4F5]"
                    }`}
                  >
                    {globalLatin ? (dDict.latin_badge || "LATÍN") : locale.toUpperCase()}
                  </button>
                </div>

                {/* Configurar oraciones de la rutina (solo Alba/Ocaso) */}
                {activeRoutine !== "psalms" && activeRoutine !== "youth" && activeRoutine !== "children" && (
                  <button
                    type="button"
                    onClick={handleOpenConfigModal}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 hover:bg-[#78530D]/20 dark:hover:bg-[#D4AF37]/25 text-[#78530D] dark:text-[#E5C158] text-sm font-serif font-bold transition-all cursor-pointer"
                  >
                    <span>{texts.configureBtn}</span>
                    <Settings2 size={14} />
                  </button>
                )}

                {/* Recordatorio en calendario .ics */}
                <button
                  type="button"
                  onClick={() => {
                    setShowControlsDropdown(false);
                    downloadPrayerCalendarIcs(locale);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#78530D]/10 dark:hover:bg-[#D4AF37]/15 text-[#111113] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] text-sm font-serif transition-all cursor-pointer"
                >
                  <span>{CALENDAR_REMINDER_LABELS[locale]?.btn || CALENDAR_REMINDER_LABELS.es.btn}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Título amplio de la rutina en el cuerpo (sin truncate) */}
      <div className="max-w-3xl lg:max-w-4xl mx-auto w-full px-4 pt-4 pb-1">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#111113] dark:text-[#F4F4F5] tracking-tight leading-tight break-words">
          {activeRoutine === "psalms"
            ? ui(locale, 'refuge_psalms')
            : activeRoutine === "youth"
            ? (YOUTH_ROUTINE_LABELS[locale]?.title || YOUTH_ROUTINE_LABELS.es.title)
            : activeRoutine === "children"
            ? (locale === "la"
                ? CHILDREN_FAMILY_MODULE_LABELS.la.title
                : (dDict.children_title || CHILDREN_FAMILY_MODULE_LABELS[locale]?.title || CHILDREN_FAMILY_MODULE_LABELS.es.title))
            : isMorning ? texts.morningTitle : texts.nightTitle}
        </h1>
        <p className="text-sm sm:text-base font-serif text-[#3F3F46] dark:text-[#E4E4E7] mt-1 leading-relaxed">
          {activeRoutine === "psalms"
            ? (locale === 'la' ? "Psalmi ad tutelam et fiduciam in Deo" : (dDict.psalms_refuge_title || "5 Salmos de Consuelo, Amparo y Protección"))
            : activeRoutine === "youth"
            ? (YOUTH_ROUTINE_LABELS[locale]?.subtitle || YOUTH_ROUTINE_LABELS.es.subtitle)
            : activeRoutine === "children"
            ? (locale === "la"
                ? CHILDREN_FAMILY_MODULE_LABELS.la.subtitle
                : (dDict.children_subtitle || CHILDREN_FAMILY_MODULE_LABELS[locale]?.subtitle || CHILDREN_FAMILY_MODULE_LABELS.es.subtitle))
            : isMorning ? texts.morningSubtitle : texts.nightSubtitle}
        </p>
        <CatholicScriptureBanner verseId="1ts5_17_18" locale={locale} className="mt-3" />
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          2. SELECTOR DE TURNO (MAÑANA / NOCHE / JÓVENES / SALMOS / NIÑOS Y FAMILIA)
         ══════════════════════════════════════════════════════════════════ */}
      <div className="max-w-3xl lg:max-w-4xl mx-auto w-full px-4 pt-4">
        <div className="flex flex-wrap items-stretch justify-center gap-1.5 p-1 rounded-2xl bg-[#EAE4D7]/70 dark:bg-[#1c1c1f] border border-black/5 dark:border-white/5 shadow-inner">
          <button
            type="button"
            onClick={() => switchRoutine("morning")}
            className={`flex-1 min-w-[130px] py-2.5 px-2.5 sm:px-3 rounded-xl flex flex-wrap items-center justify-center text-center gap-1.5 font-serif font-bold text-sm transition-all cursor-pointer leading-snug break-words ${
              activeRoutine === "morning"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-[#78530D] dark:text-[#E5C158] border border-[#78530D]/40 dark:border-[#D4AF37]/50 shadow-sm"
                : "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]"
            }`}
          >
            <Sun size={15} className={activeRoutine === "morning" ? "text-amber-600 dark:text-amber-400 fill-amber-500/20 shrink-0" : "shrink-0"} />
            <span className="hidden sm:inline break-words">{texts.morningTitle}</span>
            <span className="sm:hidden break-words">{(ROUTINE_SHORT_LABELS[locale] || ROUTINE_SHORT_LABELS.es).morning}</span>
          </button>

          <button
            type="button"
            onClick={() => switchRoutine("night")}
            className={`flex-1 min-w-[130px] py-2.5 px-2.5 sm:px-3 rounded-xl flex flex-wrap items-center justify-center text-center gap-1.5 font-serif font-bold text-sm transition-all cursor-pointer leading-snug break-words ${
              activeRoutine === "night"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-indigo-800 dark:text-indigo-300 border border-indigo-400/40 shadow-sm"
                : "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]"
            }`}
          >
            <Moon size={15} className={activeRoutine === "night" ? "text-indigo-600 dark:text-indigo-400 fill-indigo-400/20 shrink-0" : "shrink-0"} />
            <span className="hidden sm:inline break-words">{texts.nightTitle}</span>
            <span className="sm:hidden break-words">{(ROUTINE_SHORT_LABELS[locale] || ROUTINE_SHORT_LABELS.es).night}</span>
          </button>

          <button
            type="button"
            onClick={() => switchRoutine("youth")}
            className={`flex-1 min-w-[130px] py-2.5 px-2.5 sm:px-3 rounded-xl flex flex-wrap items-center justify-center text-center gap-1.5 font-serif font-bold text-sm transition-all cursor-pointer leading-snug break-words ${
              activeRoutine === "youth"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-[#78530D] dark:text-[#E5C158] border border-[#78530D]/40 dark:border-[#D4AF37]/50 shadow-sm"
                : "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]"
            }`}
          >
            <BookOpen size={15} className={activeRoutine === "youth" ? "text-[#78530D] dark:text-[#D4AF37] fill-[#D4AF37]/20 shrink-0" : "shrink-0"} />
            <span className="hidden sm:inline break-words">{YOUTH_ROUTINE_LABELS[locale]?.tab || YOUTH_ROUTINE_LABELS.es.tab}</span>
            <span className="sm:hidden break-words">{(ROUTINE_SHORT_LABELS[locale] || ROUTINE_SHORT_LABELS.es).youth}</span>
          </button>

          <button
            type="button"
            onClick={() => switchRoutine("psalms")}
            className={`flex-1 min-w-[130px] py-2.5 px-2.5 sm:px-3 rounded-xl flex flex-wrap items-center justify-center text-center gap-1.5 font-serif font-bold text-sm transition-all cursor-pointer leading-snug break-words ${
              activeRoutine === "psalms"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-[#78530D] dark:text-[#E5C158] border border-[#78530D]/40 dark:border-[#D4AF37]/50 shadow-sm"
                : "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]"
            }`}
          >
            <Shield size={15} className={activeRoutine === "psalms" ? "text-[#78530D] dark:text-[#D4AF37] fill-[#D4AF37]/20 shrink-0" : "shrink-0"} />
            <span className="hidden sm:inline break-words">{ui(locale, 'refuge_psalms')}</span>
            <span className="sm:hidden break-words">{(ROUTINE_SHORT_LABELS[locale] || ROUTINE_SHORT_LABELS.es).psalms}</span>
          </button>

          <button
            type="button"
            onClick={() => switchRoutine("children")}
            className={`flex-1 min-w-[140px] py-2.5 px-2.5 sm:px-3 rounded-xl flex flex-wrap items-center justify-center text-center gap-1.5 font-serif font-bold text-sm transition-all cursor-pointer leading-snug break-words ${
              activeRoutine === "children"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-[#78530D] dark:text-[#E5C158] border border-[#78530D]/40 dark:border-[#D4AF37]/50 shadow-sm"
                : "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]"
            }`}
          >
            <Heart size={15} className={activeRoutine === "children" ? "text-[#78530D] dark:text-[#D4AF37] fill-[#D4AF37]/20 shrink-0" : "shrink-0"} />
            <span className="break-words">
              {locale === "la"
                ? CHILDREN_FAMILY_MODULE_LABELS.la.tab
                : (dDict.children_tab || CHILDREN_FAMILY_MODULE_LABELS[locale]?.tab || CHILDREN_FAMILY_MODULE_LABELS.es.tab)}
            </span>
          </button>
        </div>
      </div>

      {/* Banner Sacramental: Preparación para la Confesión */}
      <div className="max-w-3xl lg:max-w-4xl mx-auto w-full px-4 pt-3">
        <button
          type="button"
          onClick={handleOpenConfessionModal}
          className="w-full p-3.5 rounded-2xl bg-[#78530D]/10 dark:bg-[#D4AF37]/10 hover:bg-[#78530D]/15 dark:hover:bg-[#D4AF37]/20 border border-[#78530D]/30 dark:border-[#D4AF37]/35 text-[#78530D] dark:text-[#E5C158] transition-all flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 shadow-xs cursor-pointer active:scale-98"
        >
          <div className="flex items-center gap-3 text-left min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#78530D]/15 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
              <Feather size={18} className="text-[#78530D] dark:text-[#D4AF37]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h4 className="font-serif font-bold text-sm sm:text-base text-[#78530D] dark:text-[#E5C158] leading-snug">
                {CONFESSION_BANNER_LABELS[locale]?.title || CONFESSION_BANNER_LABELS.es.title}
              </h4>
              <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans mt-0.5 leading-relaxed">
                {CONFESSION_BANNER_LABELS[locale]?.subtitle || CONFESSION_BANNER_LABELS.es.subtitle}
              </p>
            </div>
          </div>
          <span className="text-sm font-serif font-semibold text-[#78530D] dark:text-[#E5C158] shrink-0 border border-[#78530D]/35 dark:border-[#D4AF37]/40 px-3.5 py-1.5 rounded-full bg-[#78530D]/10 dark:bg-[#D4AF37]/15 inline-flex items-center justify-center text-center leading-snug">
            {CONFESSION_BANNER_LABELS[locale]?.open || CONFESSION_BANNER_LABELS.es.open}
          </span>
        </button>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="max-w-3xl lg:max-w-4xl mx-auto w-full px-4 pt-3">
          <div className="p-3 rounded-2xl bg-[#78530D]/15 dark:bg-[#D4AF37]/20 border border-[#78530D]/35 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158] text-sm font-serif text-center flex items-center justify-center gap-2 animate-in fade-in">
            <Flame size={14} />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          3. CUERPO DE LECTURA INMERSIVA DE ORACIONES
         ══════════════════════════════════════════════════════════════════ */}
      <section className="max-w-3xl lg:max-w-4xl mx-auto w-full px-4 pt-4 space-y-6">
        {activePrayers.map((item, idx) => {
          if (item.type === "catechism") {
            const latinActive = isPrayerInLatin(item.id);
            const prayerData = resolveRoutinePrayerData(item.id, locale, latinActive);
            if (!prayerData) return null;

            return (
              <article
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F5] dark:bg-[#18181B] border border-black/5 dark:border-white/5 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-black/5 dark:border-white/5 pb-2.5">
                  <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158] font-serif font-bold text-base uppercase tracking-wider">
                    <span>☩</span>
                    <h2>{prayerData.title}</h2>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handlePlaySinglePrayer(idx)}
                      className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                        isPlayingAudio && audioMode === "single" && currentAudioIndex === idx
                          ? "bg-[#D4AF37] text-[#111113] border-[#D4AF37] shadow-sm animate-pulse"
                          : "bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] border-black/15 dark:border-white/15 hover:text-[#78530D] dark:hover:text-[#E5C158]"
                      }`}
                      title={isPlayingAudio && audioMode === "single" && currentAudioIndex === idx ? extra.pauseAudio : extra.playAudio}
                      aria-label={isPlayingAudio && audioMode === "single" && currentAudioIndex === idx ? extra.pauseAudio : extra.playAudio}
                    >
                      {isPlayingAudio && audioMode === "single" && currentAudioIndex === idx ? <Pause size={13} /> : <Headphones size={13} />}
                    </button>

                    <button
                      type="button"
                      onClick={() => togglePrayerLatin(item.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold tracking-wider transition-colors cursor-pointer border ${
                        latinActive
                          ? "bg-[#D4AF37] text-[#111113] font-bold border-[#D4AF37]"
                          : "bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5] border-black/15 dark:border-white/15"
                      }`}
                      title={extra.toggleLatinPrayer}
                    >
                      LAT
                    </button>
                  </div>
                </div>

                {prayerData.subtitle && (
                  <p className="text-sm font-serif italic text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                    {prayerData.subtitle}
                  </p>
                )}

                <p className={`font-serif text-[#111113] dark:text-[#F4F4F5] select-text whitespace-pre-line ${fontClasses}`}>
                  {prayerData.content}
                </p>
              </article>
            );
          }

          // Salmos de Refugio
          if (item.type === "psalm" && item.psalm) {
            const latinActive = isPrayerInLatin(item.id);
            const psalmData = (latinActive ? REFUGE_PSALMS.la : (REFUGE_PSALMS[locale] || REFUGE_PSALMS.es))?.find(p => p.id === item.id) || item.psalm;

            return (
              <article
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F5] dark:bg-[#18181B] border border-black/5 dark:border-white/5 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between gap-2 border-b border-black/5 dark:border-white/5 pb-2.5">
                  <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158] font-serif font-bold text-base uppercase tracking-wider">
                    <Shield size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" aria-hidden="true" />
                    <h2>{psalmData.title}</h2>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.audioKey && (
                      <button
                        type="button"
                        onClick={() => handlePlaySinglePrayer(idx)}
                        className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                          isPlayingAudio && audioMode === "single" && currentAudioIndex === idx
                            ? "bg-[#D4AF37] text-[#111113] border-[#D4AF37] shadow-sm animate-pulse"
                            : "bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] border-black/15 dark:border-white/15 hover:text-[#78530D] dark:hover:text-[#E5C158]"
                        }`}
                        title={isPlayingAudio && audioMode === "single" && currentAudioIndex === idx ? extra.pauseAudio : extra.playAudio}
                        aria-label={isPlayingAudio && audioMode === "single" && currentAudioIndex === idx ? extra.pauseAudio : extra.playAudio}
                      >
                        {isPlayingAudio && audioMode === "single" && currentAudioIndex === idx ? <Pause size={13} /> : <Headphones size={13} />}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => togglePrayerLatin(item.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold tracking-wider transition-colors cursor-pointer border ${
                        latinActive
                          ? "bg-[#D4AF37] text-[#111113] font-bold border-[#D4AF37]"
                          : "bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5] border-black/15 dark:border-white/15"
                      }`}
                      title={extra.toggleLatinPsalm}
                    >
                      LAT
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  {formatQuotedDevotionalText(psalmData.latinTitle) && (
                    <h3 className="font-serif italic text-base text-[#78530D] dark:text-[#E5C158]">
                      {formatQuotedDevotionalText(psalmData.latinTitle)}
                    </h3>
                  )}
                  {psalmData.subtitle && (
                    <p className="text-sm font-serif text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                      {psalmData.subtitle}
                    </p>
                  )}
                </div>

                {psalmData.antiphon && (
                  <div className="bg-[#78530D]/10 dark:bg-[#D4AF37]/10 border border-[#78530D]/25 dark:border-[#D4AF37]/25 rounded-xl p-3.5 text-left">
                    <span className="text-sm uppercase font-bold text-[#78530D] dark:text-[#E5C158] tracking-wider block mb-1">
                      {latinActive ? "Antiphona" : (dDict.liturgical_antiphon || "Antífona Litúrgica")}
                    </span>
                    <p className="text-sm sm:text-base font-serif italic text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                      «{psalmData.antiphon}»
                    </p>
                  </div>
                )}

                <div className="space-y-3 pt-1">
                  {psalmData.verses.map((verse) => (
                    <div key={verse.num} className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-black/5 dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/30 text-[#78530D] dark:text-[#E5C158] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {verse.num}
                      </span>
                      <p className={`font-serif text-[#111113] dark:text-[#F4F4F5] select-text leading-relaxed ${fontClasses}`}>
                        {verse.text}
                      </p>
                    </div>
                  ))}
                </div>

                <span className="block text-sm font-serif text-[#78530D] dark:text-[#E5C158] font-bold pt-1">
                  {texts.amen}
                </span>
              </article>
            );
          }

          // Oraciones incorporadas auxiliares
          if (item.id === "morning_offering") {
            return (
              <article
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F5] dark:bg-[#18181B] border border-black/5 dark:border-white/5 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158] font-serif font-bold text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.morningPrayers.morning_offering.title}</h2>
                </div>
                <p className={`font-serif text-[#111113] dark:text-[#F4F4F5] select-text whitespace-pre-line ${fontClasses}`}>
                  {texts.morningPrayers.morning_offering.content}
                </p>
                <span className="block text-sm font-serif text-[#78530D] dark:text-[#E5C158] font-bold">
                  {texts.amen}
                </span>
              </article>
            );
          }

          if (item.id === "examination_conscience") {
            return (
              <article
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F5] dark:bg-[#18181B] border border-black/5 dark:border-white/5 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-2 text-indigo-800 dark:text-indigo-300 font-serif font-bold text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.nightPrayers.examination_conscience.title}</h2>
                </div>
                <p className={`font-serif text-[#111113] dark:text-[#F4F4F5] select-text whitespace-pre-line ${fontClasses}`}>
                  {texts.nightPrayers.examination_conscience.content}
                </p>
                <span className="block text-sm font-serif text-indigo-700 dark:text-indigo-300 font-bold">
                  {texts.amen}
                </span>
              </article>
            );
          }

          if (item.id === "patron_saint") {
            return (
              <article
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F5] dark:bg-[#18181B] border border-black/5 dark:border-white/5 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158] font-serif font-bold text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.morningPrayers.patron_saint.titleTemplate.replace("{name}", activePatronTitle)}</h2>
                </div>
                <p className={`font-serif text-[#111113] dark:text-[#F4F4F5] select-text whitespace-pre-line ${fontClasses}`}>
                  {activePatronPrayer || texts.morningPrayers.patron_saint.defaultContent}
                </p>
                <span className="block text-sm font-serif text-[#78530D] dark:text-[#E5C158] font-bold">
                  {texts.amen}
                </span>
              </article>
            );
          }

          if (item.id === "marian_devotion") {
            return (
              <article
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F5] dark:bg-[#18181B] border border-black/5 dark:border-white/5 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158] font-serif font-bold text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.nightPrayers.marian_devotion.titleTemplate.replace("{name}", activeMarianTitle)}</h2>
                </div>
                <p className={`font-serif text-[#111113] dark:text-[#F4F4F5] select-text whitespace-pre-line ${fontClasses}`}>
                  {activeMarianPrayer || texts.nightPrayers.marian_devotion.defaultContent}
                </p>
                <span className="block text-sm font-serif text-[#78530D] dark:text-[#E5C158] font-bold">
                  {texts.amen}
                </span>
              </article>
            );
          }

          if (item.id === "psalm_91") {
            return (
              <article
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F5] dark:bg-[#18181B] border border-black/5 dark:border-white/5 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-2 text-indigo-800 dark:text-indigo-300 font-serif font-bold text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.nightPrayers.psalm_91.title}</h2>
                </div>
                <p className={`font-serif text-[#111113] dark:text-[#F4F4F5] select-text whitespace-pre-line ${fontClasses}`}>
                  {texts.nightPrayers.psalm_91.content}
                </p>
                <span className="block text-sm font-serif text-indigo-700 dark:text-indigo-300 font-bold">
                  {texts.amen}
                </span>
              </article>
            );
          }

          if (item.id === "night_rest") {
            return (
              <article
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F5] dark:bg-[#18181B] border border-black/5 dark:border-white/5 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-2 text-indigo-800 dark:text-indigo-300 font-serif font-bold text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.nightPrayers.night_rest.title}</h2>
                </div>
                <p className={`font-serif text-[#111113] dark:text-[#F4F4F5] select-text whitespace-pre-line ${fontClasses}`}>
                  {texts.nightPrayers.night_rest.content}
                </p>
                <span className="block text-sm font-serif text-indigo-700 dark:text-indigo-300 font-bold">
                  {texts.amen}
                </span>
              </article>
            );
          }

          return null;
        })}

        {/* ══════════════════════════════════════════════════════════════════
            4. BOTÓN DE CONCLUSIÓN SACRA Y ENLACES DE PROFUNDIZACIÓN
           ══════════════════════════════════════════════════════════════════ */}
        <div className="pt-4 pb-8 space-y-3">
          {!isCompleted ? (
            <button
              type="button"
              onClick={handleCompleteDevocionario}
              className="w-full py-4 px-6 rounded-2xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-serif font-bold text-base tracking-wide transition-all active:scale-[0.99] cursor-pointer shadow-md flex items-center justify-center gap-2"
            >
              <Check size={18} />
              <span>{activeRoutine === "psalms" ? (dDict.conclude_psalms || "Concluir Salmos de Refugio") : (dDict.conclude_liturgy || "Concluir Oración Litúrgica")}</span>
            </button>
          ) : (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-center font-serif space-y-2 animate-in zoom-in-95">
              <div className="flex items-center justify-center gap-2 font-bold text-base">
                <Check size={18} />
                <span>{activeRoutine === "psalms" ? extra.psalmsCompletedTitle : extra.prayerCompletedTitle}</span>
              </div>
              <p className="text-sm leading-relaxed">
                {activeRoutine === "psalms"
                  ? extra.psalmsCompletedDesc
                  : extra.prayerCompletedDesc}
              </p>
              <div className="pt-2">
                <Link
                  href={`/${locale}`}
                  className="inline-flex items-center justify-center text-center gap-1.5 text-sm font-bold px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 transition-colors"
                >
                  <span>{dDict.back_to_altar || "Volver al Altar"}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          )}

          {/* Enlace al Santoral y Oraciones */}
          <div className="text-center pt-2 flex flex-col items-center gap-2">
            <Link
              href={`/${locale}/santoral`}
              className="inline-flex items-center justify-center gap-1.5 text-sm font-serif text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-colors"
            >
              <BookOpen size={15} />
              <span>{dDict.explore_saints_link || "Explorar más oraciones en el Santoral →"}</span>
            </Link>

            <button
              type="button"
              onClick={() => downloadPrayerCalendarIcs(locale)}
              className="inline-flex items-center justify-center gap-1.5 text-sm font-serif text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-colors py-2 px-4 rounded-xl border border-black/10 dark:border-white/10 hover:border-[#78530D]/40 dark:hover:border-[#D4AF37]/40 bg-black/5 dark:bg-white/5 cursor-pointer active:scale-95"
            >
              <span>{CALENDAR_REMINDER_LABELS[locale]?.btn || CALENDAR_REMINDER_LABELS.es.btn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          5. MODAL DE PERSONALIZACIÓN DE LA RUTINA
         ══════════════════════════════════════════════════════════════════ */}
      {showConfigModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-95">
            <div className="flex items-center justify-between gap-3 w-full mb-4 pb-3 border-b border-[#D6CFC2] dark:border-zinc-800">
              <div className="flex items-center gap-2 text-[#111113] dark:text-[#F4F4F5] font-serif font-bold text-base min-w-0">
                <Settings2 size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span>{isMorning ? extra.customizeMorningTitle : extra.customizeNightTitle}</span>
              </div>
              <button
                type="button"
                onClick={handleCloseConfigModal}
                aria-label={aDict.close_dialog || "Cerrar ventana"}
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-sm text-[#4A463F] dark:text-[#D4D4D8] font-serif pb-3 leading-relaxed">
              {isMorning ? extra.customizeMorningDesc : extra.customizeNightDesc}
            </p>

            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {/* Sección Destacada: Mis Devociones del Altar */}
              <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-3.5 space-y-2.5 shadow-sm">
                <div className="flex items-center gap-1.5 text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] uppercase tracking-wide">
                  <span>•</span>
                  <span>{texts.altarDevotionsTitle}</span>
                </div>
                <p className="text-sm font-serif text-[#4A463F] dark:text-[#D4D4D8] leading-relaxed">
                  {texts.altarDevotionsSubtitle}
                </p>

                <div className="space-y-1.5 pt-1">
                  {/* Santo Patrono */}
                  {(() => {
                    const routineKey: "morning" | "night" = activeRoutine === "night" ? "night" : "morning";
                    const isSelected = config[routineKey]?.patron_saint !== false;
                    return (
                      <button
                        type="button"
                        onClick={() => togglePrayerInConfig('patron_saint')}
                        className={`w-full text-left p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border-[#78530D]/45 dark:border-[#D4AF37]/50 text-[#111113] dark:text-[#F4F4F5]"
                            : "bg-transparent border-black/15 dark:border-white/15 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-mono uppercase text-[#78530D] dark:text-[#E5C158] font-semibold">
                            {texts.patronDevotionLabel}
                          </div>
                          <div className="font-serif font-bold text-sm sm:text-base line-clamp-2 leading-snug">
                            {texts.morningPrayers.patron_saint.titleTemplate.replace("{name}", activePatronTitle)}
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? "bg-[#D4AF37] border-[#D4AF37] text-[#111113]"
                            : "border-black/20 dark:border-white/20"
                        }`}>
                          {isSelected && <Check size={12} />}
                        </div>
                      </button>
                    );
                  })()}

                  {/* Advocación Mariana */}
                  {(() => {
                    const routineKey: "morning" | "night" = activeRoutine === "night" ? "night" : "morning";
                    const isSelected = config[routineKey]?.marian_devotion !== false;
                    return (
                      <button
                        type="button"
                        onClick={() => togglePrayerInConfig('marian_devotion')}
                        className={`w-full text-left p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border-[#78530D]/45 dark:border-[#D4AF37]/50 text-[#111113] dark:text-[#F4F4F5]"
                            : "bg-transparent border-black/15 dark:border-white/15 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-mono uppercase text-[#78530D] dark:text-[#E5C158] font-semibold">
                            {texts.marianDevotionLabel}
                          </div>
                          <div className="font-serif font-bold text-sm sm:text-base line-clamp-2 leading-snug">
                            {texts.nightPrayers.marian_devotion.titleTemplate.replace("{name}", activeMarianTitle)}
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? "bg-[#D4AF37] border-[#D4AF37] text-[#111113]"
                            : "border-black/20 dark:border-white/20"
                        }`}>
                          {isSelected && <Check size={12} />}
                        </div>
                      </button>
                    );
                  })()}
                </div>
              </div>

              {/* Oraciones del Catecismo */}
              <div className="space-y-1.5 pt-1">
                <span className="text-sm font-serif uppercase tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] font-semibold block px-1">
                  {texts.catechismTitle}
                </span>

                {[...CATECHISM_PRAYERS, ...YOUTH_PASTORAL_PRAYERS, ...EXTRA_YOUTH_PRAYERS, ...CHILDREN_FAMILY_PRAYERS].map((p) => {
                  const data = resolveRoutinePrayerData(p.id, locale);
                  const routineKey: "morning" | "night" = activeRoutine === "night" ? "night" : "morning";
                  const isSelected = Boolean(config[routineKey]?.[p.id]);

                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => togglePrayerInConfig(p.id)}
                      className={`w-full text-left p-3 rounded-xl border flex items-center justify-between gap-2 transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#78530D]/10 dark:bg-[#D4AF37]/10 border-[#78530D]/45 dark:border-[#D4AF37]/50 text-[#111113] dark:text-[#F4F4F5]"
                          : "bg-transparent border-black/15 dark:border-white/15 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-serif font-bold text-sm sm:text-base leading-snug">
                          {data?.title || p.canonical_name}
                        </div>
                        <div className="text-xs font-mono text-[#3F3F46] dark:text-[#E4E4E7]">
                          {p.latin_name}
                        </div>
                      </div>

                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? "bg-[#D4AF37] border-[#D4AF37] text-[#111113]"
                          : "border-black/20 dark:border-white/20"
                      }`}>
                        {isSelected && <Check size={12} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[#D6CFC2] dark:border-zinc-800 flex justify-end">
              <button
                type="button"
                onClick={handleCloseConfigModal}
                className="px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-serif font-semibold text-sm uppercase tracking-wider cursor-pointer transition-colors"
              >
                {dDict.save_routine || "Guardar Rutina"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          6. MODAL INFORMATIVO MODO ACOMPAÑADO (CUSTODIOS)
         ══════════════════════════════════════════════════════════════════ */}
      {showAccompaniedModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-in fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-6 shadow-2xl text-center space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-end w-full -mb-2">
              <button
                type="button"
                onClick={() => setShowAccompaniedModal(false)}
                aria-label={aDict.close_dialog || "Cerrar"}
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/40 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] mx-auto">
              <Headphones size={24} />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#111113] dark:text-[#F4F4F5]">
              {dDict.choral_accompanied_mode || "Modo Acompañado Coral"}
            </h3>
            <p className="text-sm text-[#4A463F] dark:text-[#D4D4D8] font-serif leading-relaxed">
              {extra.choralModalDesc}
            </p>
            <div className="flex flex-col gap-2 pt-2">
              <Link
                href={`/${locale}/ajustes`}
                onClick={() => setNavigatingState(true)}
                className="w-full py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-serif font-semibold text-sm uppercase tracking-wider text-center transition-colors"
              >
                {dDict.know_custody || "Conocer la Custodia"}
              </Link>
              <button
                type="button"
                onClick={() => setShowAccompaniedModal(false)}
                className="w-full py-2.5 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 text-sm font-semibold transition-colors cursor-pointer"
              >
                {aDict.close_dialog || "Cerrar"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preparación para la Confesión Modal */}
      <ConfessionModal
        isOpen={showConfessionModal}
        onClose={handleCloseConfessionModal}
        locale={locale}
        initialTab={confessionTab}
        onTabChange={handleConfessionTabChange}
      />
    </main>
  );
}
