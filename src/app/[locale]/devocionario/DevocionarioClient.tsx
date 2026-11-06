"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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
} from "lucide-react";
import { 
  DevocionarioConfig, 
  getDevocionarioConfig, 
  saveDevocionarioConfig, 
  DEVOCIONARIO_TEXTS,
  DEFAULT_DEVOCIONARIO_CONFIG
} from "@/lib/devocionario";
import { 
  CATECHISM_PRAYERS, 
  getCatechismPrayerData
} from "@/lib/catechismPrayers";
import { nextAvailableAudio, markAudioMissing, type PrayerAudioKey } from "@/lib/audioMap";
import { markReminderDayCompleted } from "@/lib/PrayerReminders";
import { useWakeLock } from "@/hooks/useWakeLock";
import { formatSaintTitle } from "@/lib/saints";
import { REFUGE_PSALMS, type RefugePsalm } from "@/lib/prayers";
import { ui } from "@/lib/ui";
import ConfessionModal from "@/components/ConfessionModal";
import { downloadPrayerCalendarIcs, CALENDAR_REMINDER_LABELS } from "@/lib/calendarReminder";
import { useModalBackNavigation } from "@/hooks/useModalBackNavigation";
import { 
  getActiveAltarDevotions, 
  ALTAR_DEVOTIONS_CHANGED_EVENT, 
  ALTAR_RESTORED_EVENT, 
  type ActiveAltarDevotions 
} from "@/lib/altarSync";
import { useScrollLock } from "@/lib/scrollLock";

export type DevocionarioRoutine = "morning" | "night" | "youth" | "psalms";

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
  es: ["es-ES", "es-MX", "es-US", "es"],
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
  void _dict;
  const searchParams = useSearchParams();
  const turnoQuery = searchParams.get("turno");

  const [activeRoutine, setActiveRoutine] = useState<DevocionarioRoutine>(
    turnoQuery === "salmos" || turnoQuery === "psalms" || (!turnoQuery && initialMode === "psalms")
      ? "psalms"
      : turnoQuery === "jovenes" || turnoQuery === "youth" || (!turnoQuery && initialMode === "youth")
      ? "youth"
      : turnoQuery === "noche" || turnoQuery === "night" || (!turnoQuery && initialMode === "night")
      ? "night"
      : "morning"
  );

  const [config, setConfig] = useState<DevocionarioConfig>(DEFAULT_DEVOCIONARIO_CONFIG);
  const [globalLatin, setGlobalLatin] = useState(false);
  const [latinOverrides, setLatinOverrides] = useState<Record<string, boolean>>({});
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1); // 0: 16px, 1: 18px, 2: 21px, 3: 24px
  const [isCompleted, setIsCompleted] = useState(false);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [showAccompaniedModal, setShowAccompaniedModal] = useState(false);
  const [showConfessionModal, setShowConfessionModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Blindaje de Historial PWA (Gesto "Atrás" / Swipe Back cierra modales)
  useModalBackNavigation(showConfigModal, () => setShowConfigModal(false), 'devocionario-config');
  useModalBackNavigation(showAccompaniedModal, () => setShowAccompaniedModal(false), 'devocionario-accompanied');
  useModalBackNavigation(showConfessionModal, () => setShowConfessionModal(false), 'devocionario-confession');
  useScrollLock(showConfigModal || showAccompaniedModal || showConfessionModal);

  // Menú desplegable superior de controles (A-/A+, LAT, Configurar)
  const [showControlsDropdown, setShowControlsDropdown] = useState(false);
  const optionsDropdownRef = useRef<HTMLDivElement | null>(null);

  // Audio choral acompañado
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [currentAudioIndex, setCurrentAudioIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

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

      try {
        const savedFont = localStorage.getItem("lumenpax_prayer_font_size");
        if (savedFont !== null) {
          const parsed = parseInt(savedFont, 10);
          if (!isNaN(parsed) && parsed >= 0 && parsed <= 3) {
            setFontSizeLevel(parsed);
          }
        }
      } catch {
        // Ignorar fallos de modo incógnito
      }
    });

    const handleUpdate = () => {
      setAltarDevotions(getActiveAltarDevotions(undefined, locale));
      setConfig(getDevocionarioConfig());
    };

    window.addEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, handleUpdate);
    window.addEventListener(ALTAR_RESTORED_EVENT, handleUpdate);
    window.addEventListener("storage", handleUpdate);

    return () => {
      window.removeEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, handleUpdate);
      window.removeEventListener(ALTAR_RESTORED_EVENT, handleUpdate);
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

  // Actualizar modo si cambia el query param externamente
  useEffect(() => {
    queueMicrotask(() => {
      if (turnoQuery === "salmos" || turnoQuery === "psalms") {
        setActiveRoutine("psalms");
      } else if (turnoQuery === "jovenes" || turnoQuery === "youth") {
        setActiveRoutine("youth");
      } else if (turnoQuery === "noche" || turnoQuery === "night") {
        setActiveRoutine("night");
      } else if (turnoQuery === "manana" || turnoQuery === "morning") {
        setActiveRoutine("morning");
      }
    });
  }, [turnoQuery]);

  // Cambiar rutina y sincronizar URL
  const switchRoutine = (newRoutine: DevocionarioRoutine) => {
    setActiveRoutine(newRoutine);
    setCurrentAudioIndex(0);
    setIsPlayingAudio(false);
    setIsCompleted(false);
    const paramVal = newRoutine === "morning" ? "manana" : newRoutine === "night" ? "noche" : newRoutine === "youth" ? "jovenes" : "salmos";
    if (typeof window !== "undefined") {
      const newUrl = `/${locale}/devocionario?turno=${paramVal}`;
      window.history.replaceState({ ...window.history.state, as: newUrl, url: newUrl }, "", newUrl);
    }
  };

  const handleFontSizeChange = (delta: number) => {
    setFontSizeLevel((prev) => {
      const next = Math.max(0, Math.min(3, prev + delta));
      try {
        localStorage.setItem("lumenpax_prayer_font_size", String(next));
      } catch {}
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
      { id: "oratio_puritatis_acutis" }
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

  // Manejo de Audio Choral
  useEffect(() => {
    let cancelled = false;
    const audio = audioRef.current;
    if (!audio) return;

    if (!isPlayingAudio) {
      audio.pause();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    const currentItem = activePrayers[currentAudioIndex];
    if (!currentItem || !currentItem.audioKey) {
      queueMicrotask(() => {
        if (currentAudioIndex < activePrayers.length - 1) {
          setCurrentAudioIndex((prev) => prev + 1);
        } else {
          setIsPlayingAudio(false);
        }
      });
      return;
    }

    const isLatin = isPrayerInLatin(currentItem.id);
    const audioLocale = isLatin ? "la" : locale;
    const audioKey = currentItem.audioKey;

    const playTtsFallback = () => {
      if (cancelled) return;
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        if (currentAudioIndex < activePrayers.length - 1) {
          setCurrentAudioIndex((prev) => prev + 1);
        } else {
          setIsPlayingAudio(false);
        }
        return;
      }
      try {
        window.speechSynthesis.cancel();
        let text = "";
        if (currentItem.type === "catechism") {
          const pData = getCatechismPrayerData(currentItem.id, locale, isLatin);
          if (pData) text = pData.content;
        } else if (currentItem.type === "psalm" && currentItem.psalm) {
          const pData = (isLatin ? REFUGE_PSALMS.la : (REFUGE_PSALMS[locale] || REFUGE_PSALMS.es))?.find(p => p.id === currentItem.id) || currentItem.psalm;
          text = pData?.verses?.map(v => v.text).join(". ") || "";
        }
        const clean = text.replace(/["«»]/g, "").replace(/\n+/g, ". ").trim();
        if (!clean) {
          if (currentAudioIndex < activePrayers.length - 1) {
            setCurrentAudioIndex((prev) => prev + 1);
          } else {
            setIsPlayingAudio(false);
          }
          return;
        }
        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.rate = 0.92;
        utterance.pitch = 1.0;
        const targetLangTags = DEVOCIONARIO_SPEECH_MAP[audioLocale] || [audioLocale];
        const availableVoices = window.speechSynthesis.getVoices();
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
          utterance.lang = targetLangTags[0] || "es-ES";
        }
        utterance.onend = () => {
          if (cancelled) return;
          if (currentAudioIndex < activePrayers.length - 1) {
            setCurrentAudioIndex((prev) => prev + 1);
          } else {
            setIsPlayingAudio(false);
          }
        };
        utterance.onerror = (e) => {
          if ((e as SpeechSynthesisErrorEvent).error !== "canceled") {
            if (currentAudioIndex < activePrayers.length - 1) {
              setCurrentAudioIndex((prev) => prev + 1);
            } else {
              setIsPlayingAudio(false);
            }
          }
        };
        window.speechSynthesis.speak(utterance);
      } catch {
        if (currentAudioIndex < activePrayers.length - 1) {
          setCurrentAudioIndex((prev) => prev + 1);
        } else {
          setIsPlayingAudio(false);
        }
      }
    };

    const attempt = () => {
      if (cancelled || !audio) return;
      const src = nextAvailableAudio(audioLocale, audioKey);
      if (!src) return playTtsFallback();

      audio.onerror = () => {
        markAudioMissing(src);
        attempt();
      };

      audio.onended = () => {
        if (currentAudioIndex < activePrayers.length - 1) {
          setCurrentAudioIndex((prev) => prev + 1);
        } else {
          setIsPlayingAudio(false);
        }
      };

      audio.src = src;
      audio.play().then(() => {
        if ("mediaSession" in navigator) {
          navigator.mediaSession.playbackState = "playing";
        }
      }).catch(() => {
        playTtsFallback();
      });
    };

    attempt();

    // Metadatos de pantalla de bloqueo
    if ("mediaSession" in navigator && typeof MediaMetadata !== "undefined") {
      try {
        let prayerTitle = currentItem.id;
        if (currentItem.type === "catechism") {
          const pData = getCatechismPrayerData(currentItem.id, locale, isLatin);
          if (pData) prayerTitle = pData.title;
        } else if (currentItem.type === "psalm" && currentItem.psalm) {
          const pData = (isLatin ? REFUGE_PSALMS.la : (REFUGE_PSALMS[locale] || REFUGE_PSALMS.es))?.find(p => p.id === currentItem.id) || currentItem.psalm;
          prayerTitle = `${pData.title} · «${pData.latinTitle}»`;
        }

        const albumTitle = activeRoutine === "psalms"
          ? `${ui(locale, 'refuge_psalms')} · ${currentAudioIndex + 1}/${activePrayers.length}`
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

        navigator.mediaSession.setActionHandler("play", () => setIsPlayingAudio(true));
        navigator.mediaSession.setActionHandler("pause", () => setIsPlayingAudio(false));
      } catch {}
    }

    return () => {
      cancelled = true;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }
    };
  }, [isPlayingAudio, currentAudioIndex, activePrayers, locale, globalLatin, latinOverrides, isMorning, texts, activeRoutine, isPrayerInLatin]);

  const handleToggleAccompanied = () => {
    setIsPlayingAudio((prev) => !prev);
  };

  const handlePlaySinglePrayer = (idx: number) => {
    if (isPlayingAudio && currentAudioIndex === idx) {
      setIsPlayingAudio(false);
      return;
    }
    setCurrentAudioIndex(idx);
    setIsPlayingAudio(true);
  };

  // Concluir oración
  const handleCompleteDevocionario = () => {
    setIsCompleted(true);
    const reminderId = activeRoutine === "psalms" ? "devotional_psalms" : isMorning ? "devotional_morning" : "devotional_evening";
    markReminderDayCompleted(reminderId);
    setToastMessage(
      activeRoutine === "psalms"
        ? "Salmos de Refugio completados. Bajo el amparo del Altísimo estás seguro."
        : "Oración consagrada en el Altar. La paz del Señor quede contigo."
    );
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Guardar configuración modificada (respetando valores por defecto para patron_saint y marian_devotion)
  const togglePrayerInConfig = (prayerId: string) => {
    if (activeRoutine === "psalms" || activeRoutine === "youth") return;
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
      <audio ref={audioRef} preload="none" className="hidden" />

      {/* ══════════════════════════════════════════════════════════════════
          1. HEADER DESCONGESTIONADO (Regla de Oro: solo Volver/Altar, Conteo y Dropdown)
         ══════════════════════════════════════════════════════════════════ */}
      <header className="sticky top-0 z-30 bg-[#FDFBF7]/90 dark:bg-[#121214]/90 backdrop-blur-md border-b border-black/5 dark:border-white/5 px-4 py-2.5 transition-colors">
        <div className="max-w-3xl lg:max-w-4xl mx-auto flex items-center justify-between gap-2">
          {/* Izquierda: Únicamente botón limpio de regreso */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-1.5 text-xs font-serif font-semibold text-[#78540B] dark:text-[#D4AF37] hover:opacity-80 transition-opacity px-2.5 py-1.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 shrink-0"
          >
            <ChevronLeft size={16} />
            <span>Altar</span>
          </Link>

          {/* Centro: Indicador numérico mínimo */}
          <div className="flex items-center justify-center">
            {activePrayers.length > 0 && (
              <span className="text-xs font-mono font-bold text-[#78540B] dark:text-[#D4AF37] px-2.5 py-0.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25 inline-flex items-center justify-center text-center leading-none">
                {currentAudioIndex + 1} / {activePrayers.length}
              </span>
            )}
          </div>

          {/* Derecha: Máximo 2 elementos: [ 🎧 Audio ] y [ ⚙️ Opciones ] */}
          <div className="flex items-center gap-1.5 shrink-0 relative" ref={optionsDropdownRef}>
            {/* 1. Botón Modo Acompañado Choral */}
            <button
              type="button"
              onClick={handleToggleAccompanied}
              className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                isPlayingAudio
                  ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37] animate-pulse shadow-sm"
                  : "bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border-black/10 dark:border-white/10 hover:text-[#D4AF37]"
              }`}
              title={isPlayingAudio ? "Pausar audio coral" : "Rezar en modo coral acompañado"}
              aria-label={isPlayingAudio ? "Pausar audio coral" : "Rezar en modo coral acompañado"}
            >
              {isPlayingAudio ? <Pause size={14} /> : <Headphones size={14} />}
            </button>

            {/* 2. Botón desplegable [ ⚙️ Opciones ] */}
            <button
              type="button"
              onClick={() => setShowControlsDropdown(prev => !prev)}
              className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                showControlsDropdown
                  ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37]"
                  : "bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border-black/10 dark:border-white/10 hover:text-[#D4AF37]"
              }`}
              title="Ajustes de lectura y oraciones"
              aria-label="Ajustes de lectura y oraciones"
              aria-expanded={showControlsDropdown}
            >
              <Settings2 size={14} />
            </button>

            {/* Dropdown flotante */}
            {showControlsDropdown && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-[#FAF8F5] dark:bg-[#18181B] border border-[#D4AF37]/40 rounded-2xl p-3 shadow-2xl z-50 space-y-3 animate-in fade-in zoom-in-95">
                {/* Tamaño de fuente */}
                <div className="flex items-center justify-between pb-2 border-b border-black/10 dark:border-white/10 text-xs font-serif">
                  <span className="text-zinc-700 dark:text-zinc-300">Tamaño de letra:</span>
                  <div className="flex items-center gap-1 bg-black/5 dark:bg-black/40 rounded-lg p-0.5 border border-black/10 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => handleFontSizeChange(-1)}
                      disabled={fontSizeLevel === 0}
                      className="px-2 py-0.5 rounded text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
                      title="Reducir letra"
                    >
                      A-
                    </button>
                    <span className="w-[1px] h-3 bg-black/10 dark:bg-white/10" />
                    <button
                      type="button"
                      onClick={() => handleFontSizeChange(1)}
                      disabled={fontSizeLevel === 3}
                      className="px-2 py-0.5 rounded text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
                      title="Aumentar letra"
                    >
                      A+
                    </button>
                  </div>
                </div>

                {/* Alternador de Latín */}
                <div className="flex items-center justify-between pb-2 border-b border-black/10 dark:border-white/10 text-xs font-serif">
                  <span className="text-zinc-700 dark:text-zinc-300">Idioma Oraciones:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setGlobalLatin(!globalLatin);
                      setLatinOverrides({});
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold tracking-wider transition-all cursor-pointer border ${
                      globalLatin
                        ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37]"
                        : "bg-black/5 dark:bg-black/40 border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    {globalLatin ? "LATÍN" : locale.toUpperCase()}
                  </button>
                </div>

                {/* Configurar oraciones de la rutina (si no es salmos) */}
                {activeRoutine !== "psalms" && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowConfigModal(true);
                      setShowControlsDropdown(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78540B] dark:text-[#D4AF37] text-xs font-serif font-bold transition-all cursor-pointer"
                  >
                    <span>{texts.configureBtn}</span>
                    <Settings2 size={13} />
                  </button>
                )}

                {/* Recordatorio en calendario .ics */}
                <button
                  type="button"
                  onClick={() => {
                    setShowControlsDropdown(false);
                    downloadPrayerCalendarIcs(locale);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#D4AF37]/15 text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] text-xs font-serif transition-all cursor-pointer"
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
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight leading-tight">
          {activeRoutine === "psalms"
            ? ui(locale, 'refuge_psalms')
            : activeRoutine === "youth"
            ? (YOUTH_ROUTINE_LABELS[locale]?.title || YOUTH_ROUTINE_LABELS.es.title)
            : isMorning ? texts.morningTitle : texts.nightTitle}
        </h1>
        <p className="text-xs sm:text-sm font-serif text-zinc-600 dark:text-zinc-400 mt-1">
          {activeRoutine === "psalms"
            ? (locale === 'la' ? "Psalmi ad tutelam et fiduciam in Deo" : "5 Salmos de Consuelo, Amparo y Protección")
            : activeRoutine === "youth"
            ? (YOUTH_ROUTINE_LABELS[locale]?.subtitle || YOUTH_ROUTINE_LABELS.es.subtitle)
            : isMorning ? texts.morningSubtitle : texts.nightSubtitle}
        </p>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          2. SELECTOR DE TURNO (MAÑANA / NOCHE / JÓVENES / SALMOS)
         ══════════════════════════════════════════════════════════════════ */}
      <div className="max-w-3xl lg:max-w-4xl mx-auto w-full px-4 pt-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-2xl bg-[#EAE4D7]/70 dark:bg-[#1c1c1f] border border-black/5 dark:border-white/5 shadow-inner">
          <button
            type="button"
            onClick={() => switchRoutine("morning")}
            className={`py-2 px-1.5 sm:px-3 rounded-xl flex items-center justify-center gap-1 sm:gap-1.5 font-serif font-bold text-xs transition-all cursor-pointer ${
              activeRoutine === "morning"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/50 shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            <Sun size={14} className={activeRoutine === "morning" ? "text-amber-500 fill-amber-500/20 shrink-0" : "shrink-0"} />
            <span className="hidden sm:inline">{texts.morningTitle}</span>
            <span className="sm:hidden">{(ROUTINE_SHORT_LABELS[locale] || ROUTINE_SHORT_LABELS.es).morning}</span>
          </button>

          <button
            type="button"
            onClick={() => switchRoutine("night")}
            className={`py-2 px-1.5 sm:px-3 rounded-xl flex items-center justify-center gap-1 sm:gap-1.5 font-serif font-bold text-xs transition-all cursor-pointer ${
              activeRoutine === "night"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-indigo-700 dark:text-indigo-300 border border-indigo-400/40 shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            <Moon size={14} className={activeRoutine === "night" ? "text-indigo-400 fill-indigo-400/20 shrink-0" : "shrink-0"} />
            <span className="hidden sm:inline">{texts.nightTitle}</span>
            <span className="sm:hidden">{(ROUTINE_SHORT_LABELS[locale] || ROUTINE_SHORT_LABELS.es).night}</span>
          </button>

          <button
            type="button"
            onClick={() => switchRoutine("youth")}
            className={`py-2 px-1.5 sm:px-3 rounded-xl flex items-center justify-center gap-1 sm:gap-1.5 font-serif font-bold text-xs transition-all cursor-pointer ${
              activeRoutine === "youth"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/50 shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            <BookOpen size={14} className={activeRoutine === "youth" ? "text-[#D4AF37] fill-[#D4AF37]/20 shrink-0" : "shrink-0"} />
            <span className="hidden sm:inline">{YOUTH_ROUTINE_LABELS[locale]?.tab || YOUTH_ROUTINE_LABELS.es.tab}</span>
            <span className="sm:hidden">{(ROUTINE_SHORT_LABELS[locale] || ROUTINE_SHORT_LABELS.es).youth}</span>
          </button>

          <button
            type="button"
            onClick={() => switchRoutine("psalms")}
            className={`py-2 px-1.5 sm:px-3 rounded-xl flex items-center justify-center gap-1 sm:gap-1.5 font-serif font-bold text-xs transition-all cursor-pointer ${
              activeRoutine === "psalms"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/50 shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            <Shield size={14} className={activeRoutine === "psalms" ? "text-[#D4AF37] fill-[#D4AF37]/20 shrink-0" : "shrink-0"} />
            <span className="hidden sm:inline">{ui(locale, 'refuge_psalms')}</span>
            <span className="sm:hidden">{(ROUTINE_SHORT_LABELS[locale] || ROUTINE_SHORT_LABELS.es).psalms}</span>
          </button>
        </div>
      </div>

      {/* Banner Sacramental: Preparación para la Confesión */}
      <div className="max-w-3xl lg:max-w-4xl mx-auto w-full px-4 pt-3">
        <button
          type="button"
          onClick={() => setShowConfessionModal(true)}
          className="w-full p-3 rounded-2xl bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/35 text-[#78540B] dark:text-[#D4AF37] transition-all flex items-center justify-between gap-3 shadow-xs cursor-pointer active:scale-98"
        >
          <div className="flex items-center gap-2.5 text-left">
            <span className="text-xl shrink-0">🕊️</span>
            <div>
              <h4 className="font-serif font-bold text-xs sm:text-sm text-[#78540B] dark:text-[#D4AF37]">
                {CONFESSION_BANNER_LABELS[locale]?.title || CONFESSION_BANNER_LABELS.es.title}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-sans mt-0.5">
                {CONFESSION_BANNER_LABELS[locale]?.subtitle || CONFESSION_BANNER_LABELS.es.subtitle}
              </p>
            </div>
          </div>
          <span className="text-xs sm:text-sm font-serif font-semibold text-[#78540B] dark:text-[#D4AF37] shrink-0 border border-[#D4AF37]/40 px-3 py-1 rounded-full bg-[#D4AF37]/15 inline-flex items-center justify-center text-center leading-none">
            {CONFESSION_BANNER_LABELS[locale]?.open || CONFESSION_BANNER_LABELS.es.open}
          </span>
        </button>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="max-w-3xl lg:max-w-4xl mx-auto w-full px-4 pt-3">
          <div className="p-3 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#78540B] dark:text-[#D4AF37] text-xs font-serif text-center flex items-center justify-center gap-2 animate-in fade-in">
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
            const prayerData = getCatechismPrayerData(item.id, locale, latinActive);
            if (!prayerData) return null;

            return (
              <article
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F5] dark:bg-[#18181B] border border-black/5 dark:border-white/5 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-black/5 dark:border-white/5 pb-2.5">
                  <div className="flex items-center gap-2 text-[#78540B] dark:text-[#D4AF37] font-serif font-bold text-sm sm:text-base uppercase tracking-wider">
                    <span>☩</span>
                    <h2>{prayerData.title}</h2>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.audioKey && (
                      <button
                        type="button"
                        onClick={() => handlePlaySinglePrayer(idx)}
                        className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                          isPlayingAudio && currentAudioIndex === idx
                            ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37] shadow-sm animate-pulse"
                            : "bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border-black/10 dark:border-white/10 hover:text-[#D4AF37]"
                        }`}
                        title={isPlayingAudio && currentAudioIndex === idx ? "Pausar audio" : "Reproducir audio litúrgico"}
                        aria-label={isPlayingAudio && currentAudioIndex === idx ? "Pausar audio" : "Reproducir audio litúrgico"}
                      >
                        {isPlayingAudio && currentAudioIndex === idx ? <Pause size={12} /> : <Headphones size={12} />}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => togglePrayerLatin(item.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold tracking-wider transition-colors cursor-pointer border ${
                        latinActive
                          ? "bg-[#D4AF37] text-zinc-950 font-bold border-[#D4AF37]"
                          : "bg-black/5 dark:bg-white/5 text-zinc-500 hover:text-black dark:hover:text-white border-black/10 dark:border-white/10"
                      }`}
                      title="Alternar latín para esta oración"
                    >
                      LAT
                    </button>
                  </div>
                </div>

                {prayerData.subtitle && (
                  <p className="text-xs font-serif italic text-zinc-500 dark:text-zinc-400">
                    {prayerData.subtitle}
                  </p>
                )}

                <p className={`font-serif text-[#1C1917] dark:text-[#F3EFE6] select-text whitespace-pre-line ${fontClasses}`}>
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
                  <div className="flex items-center gap-2 text-[#78540B] dark:text-[#D4AF37] font-serif font-bold text-sm sm:text-base uppercase tracking-wider">
                    <span>🛡️</span>
                    <h2>{psalmData.title}</h2>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.audioKey && (
                      <button
                        type="button"
                        onClick={() => handlePlaySinglePrayer(idx)}
                        className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                          isPlayingAudio && currentAudioIndex === idx
                            ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37] shadow-sm animate-pulse"
                            : "bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border-black/10 dark:border-white/10 hover:text-[#D4AF37]"
                        }`}
                        title={isPlayingAudio && currentAudioIndex === idx ? "Pausar audio" : "Reproducir audio litúrgico"}
                        aria-label={isPlayingAudio && currentAudioIndex === idx ? "Pausar audio" : "Reproducir audio litúrgico"}
                      >
                        {isPlayingAudio && currentAudioIndex === idx ? <Pause size={12} /> : <Headphones size={12} />}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => togglePrayerLatin(item.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold tracking-wider transition-colors cursor-pointer border ${
                        latinActive
                          ? "bg-[#D4AF37] text-zinc-950 font-bold border-[#D4AF37]"
                          : "bg-black/5 dark:bg-white/5 text-zinc-500 hover:text-black dark:hover:text-white border-black/10 dark:border-white/10"
                      }`}
                      title="Alternar latín para este salmo"
                    >
                      LAT
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif italic text-sm text-[#78540B] dark:text-[#D4AF37]">
                    «{psalmData.latinTitle}»
                  </h3>
                  {psalmData.subtitle && (
                    <p className="text-xs font-serif text-zinc-500 dark:text-zinc-400">
                      {psalmData.subtitle}
                    </p>
                  )}
                </div>

                {psalmData.antiphon && (
                  <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-xl p-3 text-left">
                    <span className="text-xs sm:text-sm uppercase font-bold text-[#78540B] dark:text-[#D4AF37] tracking-wider block mb-0.5">
                      {latinActive ? "Antiphona" : "Antífona Litúrgica"}
                    </span>
                    <p className="text-xs sm:text-sm font-serif italic text-zinc-800 dark:text-zinc-200">
                      «{psalmData.antiphon}»
                    </p>
                  </div>
                )}

                <div className="space-y-3 pt-1">
                  {psalmData.verses.map((verse) => (
                    <div key={verse.num} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-black/5 dark:bg-[#27272A] border border-[#D4AF37]/30 text-[#78540B] dark:text-[#D4AF37] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {verse.num}
                      </span>
                      <p className={`font-serif text-[#1C1917] dark:text-[#F3EFE6] select-text leading-relaxed ${fontClasses}`}>
                        {verse.text}
                      </p>
                    </div>
                  ))}
                </div>

                <span className="block text-xs font-serif text-[#78540B] dark:text-[#D4AF37] font-bold pt-1">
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
                <div className="flex items-center gap-2 text-[#78540B] dark:text-[#D4AF37] font-serif font-bold text-sm sm:text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.morningPrayers.morning_offering.title}</h2>
                </div>
                <p className={`font-serif text-[#1C1917] dark:text-[#F3EFE6] select-text whitespace-pre-line ${fontClasses}`}>
                  {texts.morningPrayers.morning_offering.content}
                </p>
                <span className="block text-xs font-serif text-[#78540B] dark:text-[#D4AF37] font-bold">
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
                <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-serif font-bold text-sm sm:text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.nightPrayers.examination_conscience.title}</h2>
                </div>
                <p className={`font-serif text-[#1C1917] dark:text-[#F3EFE6] select-text whitespace-pre-line ${fontClasses}`}>
                  {texts.nightPrayers.examination_conscience.content}
                </p>
                <span className="block text-xs font-serif text-indigo-600 dark:text-indigo-400 font-bold">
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
                <div className="flex items-center gap-2 text-[#78540B] dark:text-[#D4AF37] font-serif font-bold text-sm sm:text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.morningPrayers.patron_saint.titleTemplate.replace("{name}", activePatronTitle)}</h2>
                </div>
                <p className={`font-serif text-[#1C1917] dark:text-[#F3EFE6] select-text whitespace-pre-line ${fontClasses}`}>
                  {activePatronPrayer || texts.morningPrayers.patron_saint.defaultContent}
                </p>
                <span className="block text-xs font-serif text-[#78540B] dark:text-[#D4AF37] font-bold">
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
                <div className="flex items-center gap-2 text-[#78540B] dark:text-[#D4AF37] font-serif font-bold text-sm sm:text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.nightPrayers.marian_devotion.titleTemplate.replace("{name}", activeMarianTitle)}</h2>
                </div>
                <p className={`font-serif text-[#1C1917] dark:text-[#F3EFE6] select-text whitespace-pre-line ${fontClasses}`}>
                  {activeMarianPrayer || texts.nightPrayers.marian_devotion.defaultContent}
                </p>
                <span className="block text-xs font-serif text-[#78540B] dark:text-[#D4AF37] font-bold">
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
                <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-serif font-bold text-sm sm:text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.nightPrayers.psalm_91.title}</h2>
                </div>
                <p className={`font-serif text-[#1C1917] dark:text-[#F3EFE6] select-text whitespace-pre-line ${fontClasses}`}>
                  {texts.nightPrayers.psalm_91.content}
                </p>
                <span className="block text-xs font-serif text-indigo-600 dark:text-indigo-400 font-bold">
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
                <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-serif font-bold text-sm sm:text-base uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>☩</span>
                  <h2>{texts.nightPrayers.night_rest.title}</h2>
                </div>
                <p className={`font-serif text-[#1C1917] dark:text-[#F3EFE6] select-text whitespace-pre-line ${fontClasses}`}>
                  {texts.nightPrayers.night_rest.content}
                </p>
                <span className="block text-xs font-serif text-indigo-600 dark:text-indigo-400 font-bold">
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
              className="w-full py-4 px-6 rounded-2xl bg-[#D4AF37] hover:bg-[#ebd074] text-zinc-950 font-serif font-bold text-sm sm:text-base tracking-wide transition-all active:scale-[0.99] cursor-pointer shadow-md flex items-center justify-center gap-2"
            >
              <Check size={18} />
              <span>{activeRoutine === "psalms" ? "Concluir Salmos de Refugio" : "Concluir Oración Litúrgica"}</span>
            </button>
          ) : (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-center font-serif space-y-2 animate-in zoom-in-95">
              <div className="flex items-center justify-center gap-2 font-bold text-sm sm:text-base">
                <Check size={18} />
                <span>{activeRoutine === "psalms" ? "Salmos de Refugio Completados" : "Oración Consagrada en el Altar"}</span>
              </div>
              <p className="text-xs opacity-90">
                {activeRoutine === "psalms"
                  ? "Bajo sus alas encuentras tu refugio. El Señor es tu amparo y tu fortaleza hoy y siempre."
                  : "La paz del Señor quede contigo. Tu día ha sido iluminado con la gracia de la oración."}
              </p>
              <div className="pt-2">
                <Link
                  href={`/${locale}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 transition-colors"
                >
                  <span>Volver al Altar</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          )}

          {/* Enlace al Santoral y Oraciones */}
          <div className="text-center pt-2 flex flex-col items-center gap-2">
            <Link
              href={`/${locale}/santoral`}
              className="inline-flex items-center gap-1.5 text-xs font-serif text-zinc-500 dark:text-zinc-400 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-colors"
            >
              <BookOpen size={14} />
              <span>Explorar más oraciones en el Santoral →</span>
            </Link>

            <button
              type="button"
              onClick={() => downloadPrayerCalendarIcs(locale)}
              className="inline-flex items-center gap-1.5 text-xs font-serif text-zinc-500 dark:text-zinc-400 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-colors py-1.5 px-3 rounded-xl border border-black/5 dark:border-white/5 hover:border-[#D4AF37]/40 bg-black/5 dark:bg-white/5 cursor-pointer active:scale-95"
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
          <div className="w-full max-w-lg bg-[#FAF8F5] dark:bg-[#18181B] border border-[#D4AF37]/35 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
              <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 font-serif font-bold text-base">
                <Settings2 size={18} className="text-[#D4AF37]" />
                <span>Personalizar Rutina {isMorning ? "del Alba" : "del Ocaso"}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowConfigModal(false)}
                className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-zinc-500 hover:text-black dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-zinc-600 dark:text-zinc-400 font-serif py-3">
              Activa o desactiva las oraciones que deseas incluir en tu devocionario de{" "}
              {isMorning ? "la mañana" : "la noche"}:
            </p>

            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {/* Sección Destacada: Mis Devociones del Altar */}
              <div className="bg-[#FAF8F5] dark:bg-[#27272A] border border-[#D4AF37]/40 rounded-2xl p-3.5 space-y-2.5 shadow-sm">
                <div className="flex items-center gap-1.5 text-xs font-serif font-bold text-[#78540B] dark:text-[#D4AF37] uppercase tracking-wide">
                  <span>•</span>
                  <span>{texts.altarDevotionsTitle}</span>
                </div>
                <p className="text-xs sm:text-sm font-serif text-zinc-600 dark:text-zinc-400 leading-snug">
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
                            ? "bg-[#D4AF37]/15 border-[#D4AF37]/50 text-zinc-900 dark:text-zinc-100"
                            : "bg-transparent border-black/10 dark:border-white/10 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-mono uppercase text-[#78540B] dark:text-[#D4AF37] font-semibold">
                            {texts.patronDevotionLabel}
                          </div>
                          <div className="font-serif font-bold text-sm sm:text-base line-clamp-2 leading-snug">
                            {texts.morningPrayers.patron_saint.titleTemplate.replace("{name}", activePatronTitle)}
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? "bg-[#D4AF37] border-[#D4AF37] text-zinc-950"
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
                            ? "bg-[#D4AF37]/15 border-[#D4AF37]/50 text-zinc-900 dark:text-zinc-100"
                            : "bg-transparent border-black/10 dark:border-white/10 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-mono uppercase text-[#78540B] dark:text-[#D4AF37] font-semibold">
                            {texts.marianDevotionLabel}
                          </div>
                          <div className="font-serif font-bold text-sm sm:text-base line-clamp-2 leading-snug">
                            {texts.nightPrayers.marian_devotion.titleTemplate.replace("{name}", activeMarianTitle)}
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? "bg-[#D4AF37] border-[#D4AF37] text-zinc-950"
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
                <span className="text-xs sm:text-sm font-serif uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold block px-1">
                  {texts.catechismTitle}
                </span>

                {CATECHISM_PRAYERS.map((p) => {
                  const data = getCatechismPrayerData(p.id, locale);
                  const routineKey: "morning" | "night" = activeRoutine === "night" ? "night" : "morning";
                  const isSelected = Boolean(config[routineKey]?.[p.id]);

                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => togglePrayerInConfig(p.id)}
                      className={`w-full text-left p-3 rounded-xl border flex items-center justify-between gap-2 transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#D4AF37]/10 border-[#D4AF37]/50 text-zinc-900 dark:text-zinc-100"
                          : "bg-transparent border-black/10 dark:border-white/10 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-serif font-bold text-sm sm:text-base leading-snug">
                          {data?.title || p.canonical_name}
                        </div>
                        <div className="text-xs font-mono opacity-70">
                          {p.latin_name}
                        </div>
                      </div>

                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? "bg-[#D4AF37] border-[#D4AF37] text-zinc-950"
                          : "border-black/20 dark:border-white/20"
                      }`}>
                        {isSelected && <Check size={12} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-black/10 dark:border-white/10 flex justify-end">
              <button
                type="button"
                onClick={() => setShowConfigModal(false)}
                className="px-5 py-2 rounded-xl bg-[#D4AF37] text-zinc-950 font-serif font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                Guardar Rutina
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
          <div className="w-full max-w-sm bg-[#18181B] border border-[#D4AF37]/40 rounded-3xl p-6 shadow-2xl text-center space-y-4 animate-in zoom-in-95">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mx-auto">
              <Headphones size={24} />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#F4F4F5]">
              Modo Acompañado Coral
            </h3>
            <p className="text-xs text-zinc-400 font-serif leading-relaxed">
              La oración coral en latín y lenguas vernáculas acompaña tu oración diaria como en un monasterio. Esta función está reservada para los Custodios de LumenPax.
            </p>
            <div className="flex flex-col gap-2 pt-2">
              <Link
                href={`/${locale}/ajustes`}
                className="w-full py-2.5 rounded-xl bg-[#D4AF37] text-zinc-950 font-serif font-bold text-xs uppercase tracking-wider text-center"
              >
                Conocer la Custodia
              </Link>
              <button
                type="button"
                onClick={() => setShowAccompaniedModal(false)}
                className="w-full py-2 rounded-xl text-xs text-zinc-400 hover:text-white"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preparación para la Confesión Modal */}
      <ConfessionModal
        isOpen={showConfessionModal}
        onClose={() => setShowConfessionModal(false)}
        locale={locale}
      />
    </main>
  );
}
