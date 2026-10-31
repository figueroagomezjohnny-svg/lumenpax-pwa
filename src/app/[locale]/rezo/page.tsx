"use client"

import React, { useState, useEffect, useRef, use } from 'react';
import Link from 'next/link';
import { PRAYERS, getMysteryOfTheDay, DIVINE_MERCY_PRAYERS } from './prayers';
import {
  RotateCcw,
  ChevronLeft,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Headphones,
  Pause,
  BellOff,
  X,
  Settings2,
} from 'lucide-react';
import RosaryIcon from '@/components/RosaryIcon';
import { ui, type UiKey } from '@/lib/ui';
import { mysteryAudioKey, type PrayerAudioKey } from '@/lib/audioMap';
import { useRosaryAudio } from '@/hooks/useRosaryAudio';
import { getRosaryGuide, getMysteryMeditation } from '@/lib/rosaryGuide';
import { markReminderDayCompleted } from '@/lib/PrayerReminders';
import { isSupportedLocale, type SupportedLocale } from '@/i18n';
import { triggerTactileFeedback } from '@/lib/haptics';
import { downloadPrayerCalendarIcs, CALENDAR_REMINDER_LABELS } from '@/lib/calendarReminder';
import { useModalBackNavigation } from '@/hooks/useModalBackNavigation';

export type PrayerMode = 'rosary' | 'chaplet';
export type RosaryViewMode = 'traditional' | 'guided';

interface SavedRosaryProgress {
  mysteryIndex: number;
  beadIndex: number;
  mode: RosaryViewMode;
  prayerType: PrayerMode;
  timestamp: number;
}

const ROSARY_PROGRESS_KEY = 'lumenpax_rosary_progress';

const PRAYER_MODE_LABELS: Record<SupportedLocale, { rosary: string; chaplet: string }> = {
  es: { rosary: 'Santo Rosario', chaplet: 'Divina Misericordia' },
  en: { rosary: 'Holy Rosary', chaplet: 'Divine Mercy' },
  pt: { rosary: 'Santo Rosário', chaplet: 'Divina Misericórdia' },
  it: { rosary: 'Santo Rosario', chaplet: 'Divina Misericordia' },
  fr: { rosary: 'Saint Rosaire', chaplet: 'Divine Miséricorde' },
  pl: { rosary: 'Różaniec Święty', chaplet: 'Miłosierdzie Boże' },
  de: { rosary: 'Rosenkranz', chaplet: 'Barmherzigkeit' },
  tl: { rosary: 'Santo Rosaryo', chaplet: 'Banal na Awa' },
};

const MYSTERY_NAMES: Record<string, Record<string, string>> = {
  joyful: {
    es: "Misterios Gozosos (Lunes y Sábado)",
    en: "Joyful Mysteries (Monday & Saturday)",
    pt: "Mistérios Gozosos (Segunda e Sábado)",
    it: "Misteri Gaudiosi (Lunedì e Sabato)",
    fr: "Mystères Joyeux (Lundi et Samedi)",
    pl: "Tajemnice Radosne (Poniedziałek i Sobota)",
    de: "Freudenreiche Geheimnisse (Montag & Samstag)",
    tl: "Mahiwagang Tuwa (Lunes at Sabado)",
  },
  sorrowful: {
    es: "Misterios Dolorosos (Martes y Viernes)",
    en: "Sorrowful Mysteries (Tuesday & Friday)",
    pt: "Mistérios Dolorosos (Terça e Sexta)",
    it: "Misteri Dolorosi (Martedì e Venerdì)",
    fr: "Mystères Douloureux (Mardi et Vendredi)",
    pl: "Tajemnice Bolesne (Wtorek i Piątek)",
    de: "Schmerzhafte Geheimnisse (Dienstag & Freitag)",
    tl: "Mahiwagang Hapis (Martes at Biyernes)",
  },
  glorious: {
    es: "Misterios Gloriosos (Miércoles y Domingo)",
    en: "Glorious Mysteries (Wednesday & Sunday)",
    pt: "Mistérios Gloriosos (Quarta e Domingo)",
    it: "Misteri Gloriosi (Mercoledì e Domenica)",
    fr: "Mystères Glorieux (Mercredi et Dimanche)",
    pl: "Tajemnice Chwalebne (Środa i Niedziela)",
    de: "Glorreiche Geheimnisse (Mittwoch & Sonntag)",
    tl: "Mahiwagang Luwalhati (Miyerkules at Linggo)",
  },
  luminous: {
    es: "Misterios Luminosos (Jueves)",
    en: "Luminous Mysteries (Thursday)",
    pt: "Mistérios Luminosos (Quinta-feira)",
    it: "Misteri Luminosi (Giovedì)",
    fr: "Mystères Lumineux (Jeudi)",
    pl: "Tajemnice Światła (Czwartek)",
    de: "Lichtreiche Geheimnisse (Donnerstag)",
    tl: "Mahiwagang Liwanag (Huwebes)",
  },
};

const RECOLLECTION_ALERT: Record<SupportedLocale, string> = {
  es: "Sugerencia: Silencia las notificaciones de tu teléfono (Modo No Molestar) para evitar interrupciones durante tu oración.",
  en: "Tip: Silence notifications on your phone (Do Not Disturb mode) to prevent interruptions during your prayer.",
  pt: "Sugestão: Silencie as notificações do seu celular (Modo Não Perturbe) para evitar interrupções durante sua oração.",
  it: "Suggerimento: Silenzia le notifiche del tuo telefono (Modalità Non Disturbare) per evitare interruzioni durante la tua preghiera.",
  fr: "Suggestion : Coupez les notifications de votre téléphone (Mode Ne pas déranger) pour éviter toute interruption pendant votre prière.",
  pl: "Wskazówka: Wycisz powiadomienia w telefonie (Tryb Nie Przeszkadzać), aby uniknąć przerw podczas modlitwy.",
  de: "Tipp: Bitte schalte Benachrichtigungen stumm (Nicht-Stören-Modus), um Ablenkungen während des Gebets zu vermeiden.",
  tl: "Mungkahi: I-mute ang mga abiso ng iyong telepono (Huwag Gambalain) upang maiwasan ang mga abala sa iyong panalangin.",
};

const BG_ACCOMPANIMENT_LABELS: Record<SupportedLocale, string> = {
  es: "Audio Coral Continuo",
  en: "Continuous Choral Audio",
  pt: "Áudio Coral Contínuo",
  it: "Audio Corale Continuo",
  fr: "Audio Choral Continu",
  pl: "Ciągłe Audio Chóralne",
  de: "Kontinuierliches Choraudio",
  tl: "Tuloy-tuloy na Koral na Audio",
};

export default function RezoPage(props: { params: Promise<{ locale: string }> }) {
  const params = use(props.params);
  const activeLocale: SupportedLocale = isSupportedLocale(params.locale) ? (params.locale as SupportedLocale) : 'es';
  const t = (k: UiKey) => ui(params.locale, k);

  const [displayLocale, setDisplayLocale] = useState(params.locale);
  const [prayerMode, setPrayerMode] = useState<PrayerMode>('rosary');
  const [viewMode, setViewMode] = useState<RosaryViewMode>('guided');
  const [beadIndex, setBeadIndex] = useState(0);
  const [mysteryType] = useState<'joyful' | 'sorrowful' | 'glorious' | 'luminous'>(() => getMysteryOfTheDay(new Date()));
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1); // 0: 18px, 1: 20px, 2: 22px, 3: 24px
  const [activeIntention, setActiveIntention] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [showRecollectionToast, setShowRecollectionToast] = useState<boolean>(false);
  const [showOptionsDropdown, setShowOptionsDropdown] = useState<boolean>(false);
  const [showGuideModal, setShowGuideModal] = useState<boolean>(false);
  const [savedProgressBanner, setSavedProgressBanner] = useState<SavedRosaryProgress | null>(null);

  // Blindaje de Historial PWA (Gesto "Atrás" / Swipe Back)
  useModalBackNavigation(showGuideModal, () => setShowGuideModal(false), 'rezo-guide');
  useModalBackNavigation(isCompleted, () => setIsCompleted(false), 'rezo-completed');
  const optionsDropdownRef = useRef<HTMLDivElement | null>(null);

  // Cerrar dropdown al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (optionsDropdownRef.current && !optionsDropdownRef.current.contains(e.target as Node)) {
        setShowOptionsDropdown(false);
      }
    };
    if (showOptionsDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showOptionsDropdown]);

  // Detectar parámetro ?m=coronilla y leer progreso guardado en localStorage
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const modeParam = urlParams.get('m');
        if (modeParam === 'coronilla' || modeParam === 'chaplet') {
          setPrayerMode('chaplet');
        }

        const rawSaved = localStorage.getItem(ROSARY_PROGRESS_KEY);
        if (rawSaved) {
          const parsed = JSON.parse(rawSaved) as SavedRosaryProgress;
          if (parsed && typeof parsed.beadIndex === 'number' && parsed.beadIndex > 0) {
            setSavedProgressBanner(parsed);
          }
        }
      } catch {}
    });
  }, []);

  // Cargar preferencias de tamaño de fuente e intención activa
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const savedFontSize = localStorage.getItem('lumenpax_prayer_font_size');
        if (savedFontSize !== null) {
          const parsed = parseInt(savedFontSize, 10);
          if (!isNaN(parsed) && parsed >= 0 && parsed <= 3) {
            setFontSizeLevel(parsed);
          }
        }

        const directIntention = localStorage.getItem('lumenpax_active_rosary_intention');
        if (directIntention) {
          setActiveIntention(directIntention);
        } else {
          const dedicated = localStorage.getItem('dedicated_intention');
          if (dedicated) {
            try {
              const parsed = JSON.parse(dedicated);
              if (parsed && parsed.text && (parsed.type === 'rosario' || !parsed.type)) {
                setActiveIntention(parsed.text);
              }
            } catch {}
          }
        }
      } catch {}
    });
  }, []);

  const changeFontSize = (delta: number) => {
    setFontSizeLevel(prev => {
      const next = Math.max(0, Math.min(3, prev + delta));
      try {
        localStorage.setItem('lumenpax_prayer_font_size', String(next));
      } catch {}
      return next;
    });
  };

  const texts = PRAYERS[displayLocale] || PRAYERS.es;
  const dmTexts = DIVINE_MERCY_PRAYERS[displayLocale] || DIVINE_MERCY_PRAYERS.es;
  const modeLabels = isSupportedLocale(params.locale) ? PRAYER_MODE_LABELS[params.locale] : PRAYER_MODE_LABELS.es;
  const activeLang = displayLocale === 'la' ? params.locale : displayLocale;
  const guideData = React.useMemo(() => getRosaryGuide(params.locale), [params.locale]);

  // Cálculo del índice de Misterio activo (0 a 4)
  const activeDecadeIndex = React.useMemo(() => {
    if (beadIndex < 7) return 0;
    if (beadIndex > 76) return 4;
    return Math.min(4, Math.max(0, Math.floor((beadIndex - 7) / 14)));
  }, [beadIndex]);

  // Cuenta dentro de la decena (1 a 10)
  const activeBeadInDecade = React.useMemo(() => {
    if (beadIndex < 7) {
      // En las cuentas introductorias mostramos progreso 1 a 10 relativo o 1
      return Math.min(10, Math.max(1, beadIndex + 1));
    }
    if (beadIndex > 76) return 10;
    const offsetInDecade = (beadIndex - 7) % 14;
    if (offsetInDecade < 2) return 1;
    if (offsetInDecade >= 2 && offsetInDecade <= 11) return offsetInDecade - 1; // 1..10
    return 10;
  }, [beadIndex]);

  const activeMystery = React.useMemo(() => {
    if (!texts?.mysteries?.[mysteryType]) return null;
    return texts.mysteries[mysteryType][activeDecadeIndex] || texts.mysteries[mysteryType][0] || null;
  }, [activeDecadeIndex, texts, mysteryType]);

  const activeMeditation = React.useMemo(() => {
    return getMysteryMeditation(mysteryType, activeDecadeIndex, activeLang);
  }, [activeDecadeIndex, mysteryType, activeLang]);

  // Auto-guardado persistente en localStorage en cada avance de cuenta
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (isCompleted) {
        localStorage.removeItem(ROSARY_PROGRESS_KEY);
        markReminderDayCompleted('rosary_daily');
        return;
      }
      if (beadIndex > 0) {
        const payload: SavedRosaryProgress = {
          mysteryIndex: activeDecadeIndex,
          beadIndex,
          mode: viewMode,
          prayerType: prayerMode,
          timestamp: Date.now(),
        };
        localStorage.setItem(ROSARY_PROGRESS_KEY, JSON.stringify(payload));
      }
    } catch {}
  }, [beadIndex, activeDecadeIndex, viewMode, prayerMode, isCompleted]);

  const handleResumeProgress = () => {
    if (!savedProgressBanner) return;
    setPrayerMode(savedProgressBanner.prayerType || 'rosary');
    setViewMode(savedProgressBanner.mode || 'guided');
    setBeadIndex(savedProgressBanner.beadIndex);
    setSavedProgressBanner(null);
  };

  const handleRestartProgress = () => {
    setSavedProgressBanner(null);
    setBeadIndex(0);
    setIsCompleted(false);
    try {
      localStorage.removeItem(ROSARY_PROGRESS_KEY);
    } catch {}
  };

  // Secuencia completa del Santo Rosario (incluyendo Credo de los Apóstoles íntegro)
  const rosarySequence = React.useMemo(() => {
    if (!texts || !texts.mysteries) return [];
    const seq: { name: string; text: string; audioKey: PrayerAudioKey }[] = [];
    const L = params.locale;
    const u = (k: UiKey) => ui(L, k);
    seq.push({ name: u('sign_of_cross'), text: texts.signOfCross, audioKey: 'signum_crucis' });
    seq.push({ name: u('creed'), text: texts.creed, audioKey: 'credo' });
    seq.push({ name: `${u('our_father')} (${u('initial')})`, text: texts.ourFather, audioKey: 'pater_noster' });
    seq.push({ name: `${u('hail_mary')} (1/3 · ${u('faith')})`, text: texts.hailMary, audioKey: 'ave_maria' });
    seq.push({ name: `${u('hail_mary')} (2/3 · ${u('hope')})`, text: texts.hailMary, audioKey: 'ave_maria' });
    seq.push({ name: `${u('hail_mary')} (3/3 · ${u('charity')})`, text: texts.hailMary, audioKey: 'ave_maria' });
    seq.push({ name: u('glory_be'), text: texts.gloryBe, audioKey: 'gloria' });

    const mysteries = texts.mysteries[mysteryType];
    for (let i = 0; i < 5; i++) {
      const mystery = mysteries[i];
      const num = i + 1;
      seq.push({
        name: `${u('mystery')} ${num}: ${mystery.title}`,
        text: `${mystery.title}\n\n${u('mystery_fruit')}: ${mystery.fruit}`,
        audioKey: mysteryAudioKey(mysteryType, num),
      });
      seq.push({ name: `${u('our_father')} (${u('mystery')} ${num})`, text: texts.ourFather, audioKey: 'pater_noster' });
      for (let a = 1; a <= 10; a++) {
        seq.push({ name: `${u('mystery')} ${num} • ${u('hail_mary')} (${a}/10)`, text: texts.hailMary, audioKey: 'ave_maria' });
      }
      seq.push({ name: `${u('glory_be')} (${u('mystery')} ${num})`, text: texts.gloryBe, audioKey: 'gloria' });
      seq.push({ name: `${u('fatima')} (${u('mystery')} ${num})`, text: texts.fatima, audioKey: 'fatima_jaculatory' });
    }
    seq.push({ name: u('salve'), text: texts.salveRegina, audioKey: 'salve_regina' });
    seq.push({ name: u('litany'), text: texts.litanySummary, audioKey: 'litany' });

    return seq;
  }, [texts, mysteryType, params.locale]);

  // Secuencia de la Coronilla de la Divina Misericordia
  const divineMercySequence = React.useMemo(() => {
    const dm = DIVINE_MERCY_PRAYERS[displayLocale] || DIVINE_MERCY_PRAYERS.es;
    const seq: { name: string; text: string; audioKey: PrayerAudioKey }[] = [];
    const L = params.locale;
    const u = (k: UiKey) => ui(L, k);

    seq.push({ name: u('sign_of_cross'), text: dm.signOfCross, audioKey: 'signum_crucis' });
    seq.push({ name: 'Oración Inicial (Santa Faustina)', text: `${dm.openingPrayer}\n\n${dm.bloodAndWater} (3x)`, audioKey: 'misericordia_opening' });
    seq.push({ name: `${u('our_father')} (${u('initial')})`, text: dm.ourFather, audioKey: 'pater_noster' });
    seq.push({ name: `${u('hail_mary')} (${u('faith')})`, text: dm.hailMary, audioKey: 'ave_maria' });
    seq.push({ name: `${u('creed')} (${u('hope')})`, text: dm.creed, audioKey: 'credo' });
    seq.push({ name: 'Oh Sangre y Agua (Jaculatoria)', text: dm.bloodAndWater, audioKey: 'misericordia_blood_water' });
    seq.push({ name: 'Ofrecimiento a la Divina Misericordia', text: dm.eternalFather, audioKey: 'chaplet_eternal_father' });

    for (let i = 0; i < 5; i++) {
      const decadeName = dm.decades[i] || `Decena ${i + 1}`;
      const num = i + 1;
      seq.push({ name: decadeName, text: `${decadeName}\n\n"${dm.jesusITrustInYou}"`, audioKey: 'chaplet_eternal_father' });
      seq.push({ name: `Cuenta Grande (Decena ${num}) · Padre Eterno`, text: dm.eternalFather, audioKey: 'chaplet_eternal_father' });
      for (let a = 1; a <= 10; a++) {
        seq.push({ name: `Decena ${num} • Dolorosa Pasión (${a}/10)`, text: dm.sorrowfulPassion, audioKey: 'chaplet_sorrowful_passion' });
      }
      seq.push({ name: `Decena ${num} • ${u('glory_be')}`, text: texts.gloryBe, audioKey: 'gloria' });
      seq.push({ name: `Decena ${num} • ${dm.jesusITrustInYou}`, text: `${dm.bloodAndWater}\n\n${dm.jesusITrustInYou}`, audioKey: 'misericordia_blood_water' });
    }

    seq.push({ name: 'Santo Dios (Trisagio · 3 veces)', text: `${dm.holyGod}\n${dm.holyGod}\n${dm.holyGod}`, audioKey: 'chaplet_holy_god' });
    seq.push({ name: 'Oración Conclusiva e Invocación', text: `${dm.closingPrayer}\n\n${dm.jesusITrustInYou} (3x)`, audioKey: 'misericordia_conclusion' });

    return seq;
  }, [displayLocale, params.locale, texts.gloryBe]);

  const activeSequence = prayerMode === 'chaplet' ? divineMercySequence : rosarySequence;

  // Corona completa de 59 cuentas esféricas tridimensionales + Medalla de la Virgen + Crucifijo principal
  const visualNodes = React.useMemo(() => {
    const nodes: { id: number; type: 'cross' | 'medal' | 'large' | 'small'; states: number[]; cx: number; cy: number; r: number }[] = [];
    let id = 0;
    const pushN = (type: 'cross' | 'medal' | 'large' | 'small', states: number[], cx: number, cy: number, r: number) =>
      nodes.push({ id: id++, type, states, cx, cy, r });

    // Colgante inicial (5 cuentas esféricas + Crucifijo + Medalla)
    pushN('cross', [0, 1], 160, 495, 0);
    pushN('large', [2], 160, 430, 7);
    pushN('small', [3], 160, 404, 4.8);
    pushN('small', [4], 160, 384, 4.8);
    pushN('small', [5], 160, 364, 4.8);
    pushN('large', [6], 160, 336, 7);
    pushN('medal', [7, 8], 160, 286, 0);

    // Arco de 54 cuentas esféricas (5 decenas de 10 Ave Marías + 4 cuentas mayores del Padre Nuestro)
    const startAngle = (102 * Math.PI) / 180;
    const endAngle = (438 * Math.PI) / 180;
    const step = (endAngle - startAngle) / 53;
    let loopIndex = 0;

    for (let i = 0; i < 5; i++) {
      const base = 7 + i * 14;
      for (let a = 0; a < 10; a++) {
        const angle = startAngle + loopIndex * step;
        pushN('small', [base + 2 + a], 160 + 122 * Math.cos(angle), 148 + 122 * Math.sin(angle), 4.8);
        loopIndex++;
      }
      if (i < 4) {
        const nextBase = base + 14;
        const angle = startAngle + loopIndex * step;
        pushN('large', [base + 12, base + 13, nextBase, nextBase + 1], 160 + 122 * Math.cos(angle), 148 + 122 * Math.sin(angle), 7.2);
        loopIndex++;
      } else {
        const medalNode = nodes.find(n => n.type === 'medal');
        if (medalNode) {
          medalNode.states.push(base + 12, base + 13, 77, 78);
        }
      }
    }
    return nodes;
  }, []);

  const pendantPath = 'M 160 286 L 160 495';
  const loopNodes = visualNodes.slice(7);
  const loopPath = `M 160 286 ` + loopNodes.map(n => `L ${n.cx} ${n.cy}`).join(' ') + ` L 160 286`;

  const currentPrayer = activeSequence[beadIndex] || { name: '', text: '', audioKey: '' as PrayerAudioKey };

  // Reproductor de Audio Coral continuo con Media Session API para pantalla bloqueada
  const activeAudioKey = currentPrayer.audioKey;
  const activePrayerName = currentPrayer.name;
  const activeAlbumTitle =
    prayerMode === 'chaplet'
      ? dmTexts.title || 'Coronilla de la Divina Misericordia'
      : texts.title || 'Santo Rosario';

  const { audioOn, audioError, toggleAudio } = useRosaryAudio({
    locale: displayLocale,
    audioKey: activeAudioKey,
    prayerName: activePrayerName,
    albumTitle: activeAlbumTitle,
    beadIndex,
    totalBeads: activeSequence.length,
    onAdvance: () => {
      setBeadIndex(b => Math.min(b + 1, activeSequence.length - 1));
    },
    onPrevious: () => {
      setBeadIndex(b => Math.max(b - 1, 0));
    },
    onComplete: () => {
      setIsCompleted(true);
    },
  });

  const nextBead = () => {
    setSavedProgressBanner(null);
    if (beadIndex < activeSequence.length - 1) {
      triggerTactileFeedback(25);
      setBeadIndex(b => b + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const prevBead = () => {
    if (beadIndex > 0) {
      triggerTactileFeedback(10);
      setBeadIndex(b => b - 1);
    }
  };

  const reset = () => {
    setBeadIndex(0);
    setIsCompleted(false);
    setSavedProgressBanner(null);
    try {
      localStorage.removeItem(ROSARY_PROGRESS_KEY);
    } catch {}
  };

  // Escala tipográfica balanceada (18px a 20px+ con leading-relaxed 1.6)
  const fontClasses = [
    'text-lg leading-relaxed',
    'text-xl leading-relaxed',
    'text-2xl leading-relaxed',
    'text-2xl sm:text-3xl leading-relaxed',
  ][fontSizeLevel];

  // Nombre del Misterio guardado para el banner de auto-guardado
  const savedMysteryTitle = React.useMemo(() => {
    if (!savedProgressBanner) return '';
    const idx = Math.min(4, Math.max(0, savedProgressBanner.mysteryIndex || 0));
    const m = texts?.mysteries?.[mysteryType]?.[idx];
    return m?.title || `${ui(params.locale, 'mystery')} ${idx + 1}`;
  }, [savedProgressBanner, texts, mysteryType, params.locale]);

  const savedBeadCount10 = React.useMemo(() => {
    if (!savedProgressBanner) return 1;
    const b = savedProgressBanner.beadIndex;
    if (b < 7) return Math.min(10, Math.max(1, b + 1));
    if (b > 76) return 10;
    const offset = (b - 7) % 14;
    if (offset < 2) return 1;
    if (offset >= 2 && offset <= 11) return offset - 1;
    return 10;
  }, [savedProgressBanner]);

  return (
    <main className="fixed inset-0 z-[60] flex flex-col font-sans bg-background text-text-main overflow-hidden transition-colors duration-300">
      {/* Aviso de Recogimiento opcional */}
      {showRecollectionToast && (
        <aside
          role="status"
          aria-live="polite"
          className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-[150] w-[94%] max-w-lg bg-[#18181B] text-[#D4AF37] border border-[#D4AF37]/50 rounded-2xl p-3.5 shadow-2xl flex items-start justify-between gap-3 animate-in fade-in duration-300"
        >
          <div className="flex items-start gap-2.5 flex-1 min-w-0">
            <BellOff size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="text-base font-sans font-medium leading-snug text-[#F4F4F5]">
              {RECOLLECTION_ALERT[activeLocale] || RECOLLECTION_ALERT.es}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowRecollectionToast(false)}
            className="text-[#D4D4D8] hover:text-[#D4AF37] p-1 rounded-lg transition-colors cursor-pointer shrink-0"
            aria-label="Cerrar aviso"
          >
            <X size={16} />
          </button>
        </aside>
      )}

      {/* HEADER SUPERIOR CON SELECTOR DE VISTA [ Rosario Tradicional | Rosario Guiado ] JUNTO A [ LAT / IDIOMA ] */}
      <header className="relative w-full flex flex-col z-40 bg-background/95 dark:bg-[#121214]/95 border-b border-black/10 dark:border-white/10 backdrop-blur-md shrink-0 transition-colors">
        <div className="w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between px-3 sm:px-6 py-2.5 gap-2">
          {/* Izquierda: Retorno al Altar y selector Santo Rosario / Coronilla */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/${params.locale}`}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/5 dark:bg-[#27272A] hover:bg-black/10 dark:hover:bg-[#323236] border border-black/10 dark:border-white/10 text-[#18181B] dark:text-[#F4F4F5] transition-all shadow-xs active:scale-95 shrink-0"
              title={t('back_to_altar')}
            >
              <ChevronLeft size={16} className="text-[#D4AF37]" />
              <span className="text-sm font-semibold">{t('altar_short')}</span>
            </Link>

            <div className="hidden sm:inline-flex items-center p-0.5 rounded-xl bg-black/5 dark:bg-[#18181B] border border-black/10 dark:border-[#27272A]">
              <button
                type="button"
                onClick={() => {
                  setPrayerMode('rosary');
                  setBeadIndex(0);
                  setIsCompleted(false);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  prayerMode === 'rosary'
                    ? 'bg-[#27272A] text-[#D4AF37] font-bold shadow-xs'
                    : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {modeLabels.rosary}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPrayerMode('chaplet');
                  setBeadIndex(0);
                  setIsCompleted(false);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  prayerMode === 'chaplet'
                    ? 'bg-[#27272A] text-[#D4AF37] font-bold shadow-xs'
                    : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {modeLabels.chaplet}
              </button>
            </div>
          </div>

          {/* Derecha / Centro: Conmutador [ Rosario Tradicional | Rosario Guiado ] junto a [ LAT / IDIOMA ] */}
          <div className="flex items-center gap-2 flex-wrap justify-end">
            {/* Conmutador Superior de Vistas: [ Rosario Tradicional | Rosario Guiado ] */}
            <div
              role="tablist"
              aria-label="Modo de visualización del Santo Rosario"
              className="inline-flex items-center p-1 rounded-xl bg-[#EAE4D7] dark:bg-[#18181B] border border-[#D4AF37]/35 shadow-inner"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'traditional'}
                onClick={() => setViewMode('traditional')}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-serif font-bold transition-all cursor-pointer ${
                  viewMode === 'traditional'
                    ? 'bg-[#D4AF37] text-[#121214] shadow-sm'
                    : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
                }`}
              >
                Rosario Tradicional
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'guided'}
                onClick={() => setViewMode('guided')}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-serif font-bold transition-all cursor-pointer ${
                  viewMode === 'guided'
                    ? 'bg-[#D4AF37] text-[#121214] shadow-sm'
                    : 'text-[#27272A] dark:text-[#D4D4D8] hover:text-[#18181B] dark:hover:text-[#F4F4F5]'
                }`}
              >
                Rosario Guiado
              </button>
            </div>

            {/* Conmutador [ LAT / IDIOMA ] */}
            <button
              type="button"
              onClick={() => setDisplayLocale(l => (l === 'la' ? params.locale : 'la'))}
              className="px-3 py-1.5 rounded-xl bg-[#EAE4D7] dark:bg-[#27272A] border border-[#D4AF37]/35 text-xs font-mono font-bold uppercase tracking-wider cursor-pointer transition-colors flex items-center gap-1 shadow-xs"
              title="Alternar Latín / Idioma actual"
            >
              <span className={displayLocale === 'la' ? 'text-[#78540B] dark:text-[#D4AF37]' : 'text-[#27272A] dark:text-[#D4D4D8]'}>
                LAT
              </span>
              <span className="text-[#27272A]/50 dark:text-[#D4D4D8]/50">/</span>
              <span className={displayLocale !== 'la' ? 'text-[#78540B] dark:text-[#D4AF37]' : 'text-[#27272A] dark:text-[#D4D4D8]'}>
                {params.locale.toUpperCase()}
              </span>
            </button>

            {/* Menú de Opciones (A-/A+, Reiniciar, Calendario) */}
            <div className="relative" ref={optionsDropdownRef}>
              <button
                type="button"
                onClick={() => setShowOptionsDropdown(prev => !prev)}
                className="p-2 rounded-xl bg-black/5 dark:bg-[#27272A] text-[#18181B] dark:text-[#F4F4F5] hover:text-[#D4AF37] border border-black/10 dark:border-white/10 transition-all cursor-pointer"
                aria-label="Opciones de lectura"
              >
                <Settings2 size={16} />
              </button>

              {showOptionsDropdown && (
                <div className="absolute right-0 top-full mt-2 w-60 rounded-2xl bg-[#FDFBF7] dark:bg-[#18181B] border border-[#D4AF37]/40 shadow-2xl p-3 z-50 flex flex-col gap-2.5 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between px-2 py-1 text-sm">
                    <span className="text-[#27272A] dark:text-[#D4D4D8] font-medium">Tamaño de letra</span>
                    <div className="flex items-center bg-black/5 dark:bg-[#27272A] rounded-lg border border-black/10 dark:border-white/10 p-0.5">
                      <button
                        type="button"
                        onClick={() => changeFontSize(-1)}
                        disabled={fontSizeLevel <= 0}
                        className="px-2.5 py-1 text-xs font-bold text-[#18181B] dark:text-[#F4F4F5] hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
                      >
                        A-
                      </button>
                      <span className="w-px h-3 bg-black/10 dark:bg-white/10" />
                      <button
                        type="button"
                        onClick={() => changeFontSize(1)}
                        disabled={fontSizeLevel >= 3}
                        className="px-2.5 py-1 text-xs font-bold text-[#18181B] dark:text-[#F4F4F5] hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
                      >
                        A+
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowOptionsDropdown(false);
                      reset();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-sm font-semibold text-[#18181B] dark:text-[#F4F4F5] hover:text-[#D4AF37] hover:bg-black/5 dark:hover:bg-[#27272A] transition-colors cursor-pointer text-left"
                  >
                    <RotateCcw size={15} className="text-[#D4AF37]" />
                    <span>{t('restart')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowOptionsDropdown(false);
                      downloadPrayerCalendarIcs(params.locale);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-sm font-serif text-[#18181B] dark:text-[#F4F4F5] hover:text-[#D4AF37] hover:bg-black/5 dark:hover:bg-[#27272A] transition-colors cursor-pointer text-left"
                  >
                    <span className="truncate">{CALENDAR_REMINDER_LABELS[params.locale]?.btn || CALENDAR_REMINDER_LABELS.es.btn}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BANNER SUPERIOR DESTACADO EN BRONCE #D4AF37 SI HAY UN SANTO ROSARIO EN CURSO */}
        {savedProgressBanner && (
          <div className="w-full bg-[#D4AF37]/20 dark:bg-[#D4AF37]/15 border-t border-[#D4AF37] px-4 py-2.5">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
              <p className="text-base font-serif font-medium text-[#18181B] dark:text-[#F4F4F5]">
                Tienes un Santo Rosario en curso (<strong className="text-[#78540B] dark:text-[#D4AF37]">{savedMysteryTitle} — Cuenta {savedBeadCount10} de 10</strong>).
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleResumeProgress}
                  className="px-3.5 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-serif font-bold text-xs uppercase tracking-wider cursor-pointer shadow-xs"
                >
                  Retomar donde lo dejé
                </button>
                <span className="text-[#D4AF37] font-bold">|</span>
                <button
                  type="button"
                  onClick={handleRestartProgress}
                  className="px-3.5 py-1.5 rounded-xl bg-black/10 dark:bg-[#27272A] hover:bg-black/20 dark:hover:bg-[#323236] text-[#18181B] dark:text-[#F4F4F5] font-serif font-semibold text-xs uppercase tracking-wider cursor-pointer border border-[#D4AF37]/40"
                >
                  Reiniciar
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Alerta si el audio no está disponible */}
      {audioError && (
        <div className="w-full bg-red-950/80 border-b border-red-500/30 px-3 py-1.5 text-center text-sm text-red-200">
          {t('audio_unavailable')}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════════
          MODO A — "ROSARIO TRADICIONAL"
          Corona completa de 59 cuentas esféricas 3D + Medalla + Crucifijo + Tarjeta Central Sobria
         ═══════════════════════════════════════════════════════════════════════════ */}
      {viewMode === 'traditional' && (
        <div className="flex-1 w-full max-w-7xl mx-auto overflow-y-auto px-4 py-4 sm:py-6 md:grid md:grid-cols-12 md:gap-8 md:items-center">
          {/* Columna Corona Completa de 59 Cuentas con Tarjeta Central dentro del Arco */}
          <div className="md:col-span-6 lg:col-span-6 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 320 550"
                className="w-full h-auto max-h-[68vh] drop-shadow-[0_12px_35px_rgba(0,0,0,0.65)] select-none"
                aria-label="Corona completa de 59 cuentas del Santo Rosario"
              >
                <defs>
                  <filter id="gold-glow" x="-60%" y="-60%" width="220%" height="220%">
                    <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#D4AF37" floodOpacity="0.85" />
                  </filter>
                  {/* Perlas de oro luminoso #D4AF37 tridimensionales para cuentas rezadas y activa */}
                  <radialGradient id="pearl-gold-3d" cx="35%" cy="30%" r="68%">
                    <stop offset="0%" stopColor="#FFFBEB" />
                    <stop offset="40%" stopColor="#D4AF37" />
                    <stop offset="85%" stopColor="#9A7B1C" />
                    <stop offset="100%" stopColor="#5C480B" />
                  </radialGradient>
                  {/* Perlas de ónix/grafito #27272A tridimensionales para cuentas pendientes */}
                  <radialGradient id="pearl-onyx-3d" cx="35%" cy="30%" r="68%">
                    <stop offset="0%" stopColor="#71717A" />
                    <stop offset="45%" stopColor="#27272A" />
                    <stop offset="100%" stopColor="#09090B" />
                  </radialGradient>
                </defs>

                {/* Cadena de engarce */}
                <path d={pendantPath} stroke="#A1A1AA" strokeWidth="1.6" strokeOpacity="0.6" fill="none" />
                <path d={loopPath} stroke="#A1A1AA" strokeWidth="1.6" strokeOpacity="0.6" fill="none" />

                {/* 59 Cuentas esféricas + Medalla de la Virgen + Crucifijo */}
                {visualNodes.map(node => {
                  const isActive = node.states.includes(beadIndex);
                  const isPrayed = Math.max(...node.states) < beadIndex;

                  if (node.type === 'cross') {
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.cx - 35}, ${node.cy - 50})`}
                        className="cursor-pointer transition-transform duration-300"
                        onClick={() => setBeadIndex(node.states[0])}
                      >
                        <CrucifixG active={isActive} isPast={isPrayed} />
                      </g>
                    );
                  }

                  if (node.type === 'medal') {
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.cx - 30}, ${node.cy - 35})`}
                        className="cursor-pointer transition-transform duration-300"
                        onClick={() => setBeadIndex(node.states[0])}
                      >
                        <MedalG active={isActive} isPast={isPrayed} />
                      </g>
                    );
                  }

                  const isLarge = node.type === 'large';
                  const fillUrl = isActive || isPrayed ? 'url(#pearl-gold-3d)' : 'url(#pearl-onyx-3d)';
                  const strokeCol = isActive ? '#FFFBEB' : isPrayed ? '#D4AF37' : isLarge ? '#D4AF37' : '#52525B';

                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer transition-all duration-300"
                      onClick={() => {
                        triggerTactileFeedback(15);
                        setBeadIndex(node.states[0]);
                      }}
                    >
                      {(isActive || isPrayed) && (
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r={isActive ? node.r * 1.9 : node.r * 1.25}
                          fill="none"
                          stroke="#D4AF37"
                          strokeWidth={isActive ? 1.8 : 0.9}
                          strokeOpacity={isActive ? 0.9 : 0.45}
                          filter="url(#gold-glow)"
                        />
                      )}
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={isActive ? node.r * 1.45 : node.r}
                        fill={fillUrl}
                        stroke={strokeCol}
                        strokeWidth={isActive ? 1.6 : isLarge ? 1.3 : 0.8}
                        filter={isActive || isPrayed ? 'url(#gold-glow)' : undefined}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Tarjeta sobria en el centro del arco/corona (visible en móvil/compacto sobre el centro de la corona) */}
              <div className="md:hidden w-full -mt-4 bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37]/50 rounded-2xl p-4 shadow-2xl space-y-3 text-center">
                <div className="flex items-center justify-between gap-2 text-xs font-serif font-bold text-[#78540B] dark:text-[#D4AF37] uppercase tracking-wider">
                  <span>{activeMystery ? activeMystery.title : headerTitle(prayerMode, modeLabels)}</span>
                  <span className="font-mono px-2 py-0.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30">
                    Cuenta {activeBeadInDecade}/10
                  </span>
                </div>
                <h2 className="font-serif text-lg font-bold text-[#18181B] dark:text-[#F4F4F5]">
                  {currentPrayer.name}
                </h2>
                <p className={`${fontClasses} font-serif text-[#18181B] dark:text-[#F4F4F5] italic max-h-40 overflow-y-auto px-1 whitespace-pre-line`}>
                  {currentPrayer.text}
                </p>
                <div className="flex items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={toggleAudio}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                      audioOn
                        ? 'bg-[#D4AF37] text-[#121214] border-[#D4AF37] shadow-[0_0_12px_#D4AF37]'
                        : 'bg-black/5 dark:bg-[#27272A] text-[#18181B] dark:text-[#F4F4F5] border-[#D4AF37]/35'
                    }`}
                  >
                    {audioOn ? <Pause size={15} /> : <Headphones size={15} />}
                    <span>{audioOn ? 'Pausar Audio' : 'Audio Coral'}</span>
                  </button>
                  <div className="flex items-center gap-2">
                    {beadIndex > 0 && (
                      <button
                        type="button"
                        onClick={prevBead}
                        className="p-2.5 rounded-xl bg-black/5 dark:bg-[#27272A] text-[#18181B] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 cursor-pointer"
                        aria-label={t('prev_bead')}
                      >
                        <ArrowLeft size={16} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={nextBead}
                      className="active:scale-95 transition-transform px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-serif font-bold text-sm flex items-center gap-1.5 cursor-pointer shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                    >
                      <span>Siguiente ({activeBeadInDecade}/10)</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta Sobria de Alto Contraste en Escritorio (Panel Derecho del Misal Abierto) */}
          <section
            aria-label="Tarjeta de Misterio y Oración Activa"
            className="hidden md:flex md:col-span-6 lg:col-span-6 flex-col justify-between bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37]/45 rounded-3xl p-7 lg:p-8 shadow-2xl space-y-5"
          >
            <div className="space-y-2 border-b border-black/10 dark:border-white/10 pb-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-serif font-bold uppercase tracking-widest text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30 inline-flex items-center justify-center text-center">
                  {MYSTERY_NAMES[mysteryType]?.[activeLocale] || MYSTERY_NAMES[mysteryType]?.es}
                </span>
                <span className="text-xs font-mono font-bold text-[#78540B] dark:text-[#D4AF37] bg-black/5 dark:bg-[#27272A] px-3 py-1 rounded-full border border-[#D4AF37]/30 inline-flex items-center justify-center text-center">
                  Misterio {activeDecadeIndex + 1}/5 · Cuenta {activeBeadInDecade}/10
                </span>
              </div>

              {activeMystery && (
                <h2 className="font-serif text-xl lg:text-2xl font-bold text-[#18181B] dark:text-[#F4F4F5]">
                  {activeMystery.title}
                </h2>
              )}
              {activeMystery?.fruit && (
                <p className="text-base font-serif text-[#78540B] dark:text-[#D4AF37] font-semibold">
                  {ui(params.locale, 'mystery_fruit')}: {activeMystery.fruit}
                </p>
              )}
            </div>

            <div className="space-y-3 my-auto max-h-[42vh] overflow-y-auto pr-1">
              <h3 className="font-serif text-lg font-bold text-[#78540B] dark:text-[#D4AF37] uppercase tracking-wide">
                {currentPrayer.name}
              </h3>
              <p className={`${fontClasses} font-serif text-[#18181B] dark:text-[#F4F4F5] italic whitespace-pre-line`}>
                {currentPrayer.text}
              </p>
            </div>

            {/* Reproductor de Audio Coral continuo + Controles táctiles */}
            <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-3 flex-wrap">
              <button
                type="button"
                onClick={toggleAudio}
                className={`px-4 py-3 rounded-2xl text-sm font-serif font-bold border flex items-center gap-2 transition-all cursor-pointer ${
                  audioOn
                    ? 'bg-[#D4AF37] text-[#121214] border-[#D4AF37] shadow-[0_0_12px_#D4AF37]'
                    : 'bg-black/5 dark:bg-[#27272A] text-[#18181B] dark:text-[#F4F4F5] border-[#D4AF37]/40 hover:border-[#D4AF37]'
                }`}
              >
                {audioOn ? <Pause size={16} /> : <Headphones size={16} />}
                <span>{audioOn ? t('rosary_audio_pause') : (BG_ACCOMPANIMENT_LABELS[activeLocale] || BG_ACCOMPANIMENT_LABELS.es)}</span>
              </button>

              <div className="flex items-center gap-2.5">
                {beadIndex > 0 && (
                  <button
                    type="button"
                    onClick={prevBead}
                    className="px-4 py-3 rounded-2xl bg-black/5 dark:bg-[#27272A] text-[#18181B] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 font-serif font-bold text-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft size={16} />
                    <span>{t('prev_bead')}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={nextBead}
                  className="active:scale-95 transition-transform px-6 py-3 rounded-2xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-serif font-bold text-sm uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                >
                  <span>Siguiente Cuenta ({activeBeadInDecade}/10)</span>
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════════
          MODO B — "ROSARIO GUIADO" (Fusión Hilo de Luz + Modo Contemplativo/Pedagógico)
         ═══════════════════════════════════════════════════════════════════════════ */}
      {viewMode === 'guided' && (
        <div className="flex-1 w-full max-w-5xl mx-auto flex flex-col justify-between overflow-hidden px-4 sm:px-6 py-3 sm:py-5 gap-3">
          {/* PARTE SUPERIOR: 5 barras horizontales de progreso (Misterios 1 al 5) + botón píldora [ ? Guía Pedagógica ] */}
          <div className="w-full bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D4AF37]/30 rounded-2xl p-3 sm:p-4 shadow-sm shrink-0 space-y-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <RosaryIcon size={16} />
                <span className="text-xs sm:text-sm font-serif font-bold text-[#78540B] dark:text-[#D4AF37]">
                  {MYSTERY_NAMES[mysteryType]?.[activeLocale] || MYSTERY_NAMES[mysteryType]?.es} · Misterio {activeDecadeIndex + 1} de 5
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowGuideModal(true)}
                className="px-3.5 py-1 rounded-full bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/50 text-[#78540B] dark:text-[#D4AF37] text-xs font-serif font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <span className="font-mono font-bold">?</span>
                <span>Guía Pedagógica</span>
              </button>
            </div>

            {/* 5 Barras Horizontales de Progreso (Misterios 1 al 5) */}
            <div className="grid grid-cols-5 gap-2" aria-label="Progreso de los 5 Misterios">
              {[0, 1, 2, 3, 4].map(mIdx => {
                const isCompletedMystery = mIdx < activeDecadeIndex || isCompleted;
                const isCurrentMystery = mIdx === activeDecadeIndex && !isCompleted;
                const pct = isCompletedMystery ? 100 : isCurrentMystery ? Math.round((activeBeadInDecade / 10) * 100) : 0;
                return (
                  <button
                    key={mIdx}
                    type="button"
                    onClick={() => setBeadIndex(7 + mIdx * 14)}
                    className="group flex flex-col gap-1 text-left cursor-pointer"
                    title={`Ir al Misterio ${mIdx + 1}`}
                  >
                    <div className="h-2.5 w-full rounded-full bg-black/10 dark:bg-[#27272A] overflow-hidden border border-black/10 dark:border-white/10">
                      <div
                        className="h-full bg-[#D4AF37] transition-all duration-300 shadow-[0_0_8px_#D4AF37]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className={`text-xs sm:text-sm font-mono ${isCurrentMystery ? 'text-[#78540B] dark:text-[#D4AF37] font-bold' : 'text-[#27272A] dark:text-[#D4D4D8]'}`}>
                      Misterio {mIdx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTRO: Grabado sacro/imagen del Misterio con el "Fruto del Misterio", punto breve de meditación y texto íntegro de la oración actual */}
          <div className="flex-1 overflow-y-auto bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37]/35 rounded-3xl p-5 sm:p-7 shadow-xl flex flex-col gap-4">
            {/* Tarjeta de Grabado Sacro + Fruto del Misterio + Meditación */}
            {activeMystery && (
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl bg-background/80 dark:bg-[#27272A]/90 border border-[#D4AF37]/30">
                {/* Grabado Sacro / Medallón Contemplativo del Misterio */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#D4AF37]/25 via-[#27272A] to-[#121214] border-2 border-[#D4AF37]/60 flex flex-col items-center justify-center shrink-0 shadow-[0_0_20px_rgba(212,175,55,0.25)] text-[#D4AF37]">
                  <RosaryIcon size={28} />
                  <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-widest mt-0.5">
                    M · {activeDecadeIndex + 1}
                  </span>
                </div>

                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-[#18181B] dark:text-[#F4F4F5]">
                      {activeMystery.title}
                    </h2>
                    <span className="text-xs font-serif font-bold px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/40">
                      {ui(params.locale, 'mystery_fruit')}: {activeMystery.fruit}
                    </span>
                  </div>
                  {activeMeditation && (
                    <p className="text-base text-[#27272A] dark:text-[#D4D4D8] font-serif italic leading-relaxed">
                      {activeMeditation}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Intención dedicada si existe */}
            {activeIntention && (
              <div className="bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#78540B] dark:text-[#D4AF37] px-4 py-2 rounded-xl text-sm font-serif flex items-center gap-2">
                <Sparkles size={15} className="shrink-0 text-[#D4AF37]" />
                <span className="truncate">
                  {t('offered_for')} <strong>{activeIntention}</strong>
                </span>
              </div>
            )}

            {/* Texto íntegro de la oración actual (incluyendo el Credo de los Apóstoles completo) en tipografía amplia */}
            <div className="my-auto space-y-2.5 py-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#78540B] dark:text-[#D4AF37] uppercase tracking-wide">
                  {currentPrayer.name}
                </h3>
                <span className="text-xs font-mono text-[#27272A] dark:text-[#D4D4D8] bg-black/5 dark:bg-[#27272A] px-2.5 py-1 rounded-full border border-black/10 dark:border-white/10">
                  Paso {beadIndex + 1} / {activeSequence.length}
                </span>
              </div>

              <p className={`${fontClasses} font-serif text-[#18181B] dark:text-[#F4F4F5] italic whitespace-pre-line select-text`}>
                {currentPrayer.text}
              </p>
            </div>
          </div>

          {/* BASE INTERACTIVA: Cinta horizontal "Hilo de Luz" con las 10 perlas esféricas realistas de la decena actual + Audio Coral + Botón [ Siguiente Cuenta (X/10) ] */}
          <div className="w-full bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37]/40 rounded-3xl p-4 sm:p-5 shadow-2xl shrink-0 space-y-3.5">
            {/* Cinta horizontal "Hilo de Luz": 10 perlas esféricas realistas */}
            <div className="relative flex items-center justify-between px-2 sm:px-6 py-1.5" aria-label="Hilo de Luz: 10 cuentas de la decena actual">
              {/* Hilo dorado central */}
              <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37]/70 to-[#D4AF37]/20 pointer-events-none" />

              {Array.from({ length: 10 }, (_, idx) => {
                const pearlNum = idx + 1;
                const isPrayed = pearlNum < activeBeadInDecade;
                const isCurrent = pearlNum === activeBeadInDecade;
                const targetBeadIdx = 7 + activeDecadeIndex * 14 + 1 + pearlNum;

                return (
                  <button
                    key={pearlNum}
                    type="button"
                    onClick={() => {
                      triggerTactileFeedback(15);
                      setBeadIndex(Math.min(activeSequence.length - 1, targetBeadIdx));
                    }}
                    className={`relative z-10 rounded-full transition-all duration-300 flex items-center justify-center font-mono text-xs sm:text-sm font-bold cursor-pointer ${
                      isCurrent
                        ? 'w-8 h-8 sm:w-9 sm:h-9 text-[#121214] scale-110 shadow-[0_0_12px_#D4AF37] border-2 border-white'
                        : isPrayed
                        ? 'w-6 h-6 sm:w-7 sm:h-7 text-[#121214] shadow-[0_0_12px_#D4AF37] border border-[#FFFBEB]/80'
                        : 'w-6 h-6 sm:w-7 sm:h-7 text-[#D4D4D8] border border-white/20'
                    }`}
                    style={{
                      background:
                        isCurrent || isPrayed
                          ? 'radial-gradient(circle at 35% 30%, #FFFBEB 0%, #D4AF37 45%, #8A6B10 100%)'
                          : 'radial-gradient(circle at 35% 30%, #52525B 0%, #27272A 60%, #09090B 100%)',
                    }}
                    title={`Cuenta ${pearlNum} de 10`}
                    aria-label={`Cuenta ${pearlNum} de 10`}
                  >
                    {pearlNum}
                  </button>
                );
              })}
            </div>

            {/* Controles de Audio Coral + Botón táctil amplio [ Siguiente Cuenta (X/10) ] */}
            <div className="flex items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={toggleAudio}
                className={`px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-serif font-bold border flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
                  audioOn
                    ? 'bg-[#D4AF37] text-[#121214] border-[#D4AF37] shadow-[0_0_12px_#D4AF37]'
                    : 'bg-black/5 dark:bg-[#27272A] text-[#18181B] dark:text-[#F4F4F5] border-[#D4AF37]/40 hover:border-[#D4AF37]'
                }`}
                title={audioOn ? t('rosary_audio_pause') : t('rosary_audio_play')}
              >
                {audioOn ? <Pause size={16} /> : <Headphones size={16} />}
                <span>{audioOn ? 'Pausar Audio' : 'Audio Coral'}</span>
              </button>

              {beadIndex > 0 && (
                <button
                  type="button"
                  onClick={prevBead}
                  className="px-4 py-3.5 rounded-2xl bg-black/5 dark:bg-[#27272A] hover:bg-black/10 dark:hover:bg-[#323236] border border-black/10 dark:border-white/10 text-[#18181B] dark:text-[#F4F4F5] font-serif font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer shrink-0"
                  title={t('prev_bead')}
                >
                  <ArrowLeft size={16} />
                  <span className="hidden sm:inline">{t('prev_bead')}</span>
                </button>
              )}

              {beadIndex < activeSequence.length - 1 ? (
                <button
                  type="button"
                  onClick={nextBead}
                  className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] px-6 py-3.5 rounded-2xl font-serif font-bold uppercase tracking-wider text-sm sm:text-base active:scale-95 transition-all shadow-[0_0_16px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2 min-h-[50px] cursor-pointer"
                >
                  <span>Siguiente Cuenta ({activeBeadInDecade}/10)</span>
                  <ArrowRight size={18} strokeWidth={2.5} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsCompleted(true)}
                  className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] px-6 py-3.5 rounded-2xl font-serif font-bold uppercase tracking-wider text-sm sm:text-base active:scale-95 transition-all shadow-[0_0_16px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2 min-h-[50px] cursor-pointer"
                >
                  <span>{prayerMode === 'chaplet' ? t('finish_chaplet') : t('finish_rosary')}</span>
                  <CheckCircle2 size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Oración Completada */}
      {isCompleted && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#18181B] dark:text-[#F4F4F5] border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 max-w-md md:max-w-lg w-full text-center flex flex-col items-center shadow-2xl relative">
            <div className="w-20 h-20 bg-[#D4AF37]/15 rounded-full flex items-center justify-center text-[#D4AF37] mb-5 border border-[#D4AF37]/30">
              <RosaryIcon size={40} />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl text-[#D4AF37] font-bold mb-2">
              {prayerMode === 'chaplet' ? t('chaplet_completed_title') : t('completed_title')}
            </h2>

            <p className="text-[#27272A] dark:text-[#D4D4D8] text-base sm:text-lg leading-relaxed mb-4 font-serif italic">
              {prayerMode === 'chaplet'
                ? '«Santo Dios, Santo Fuerte, Santo Inmortal, ten piedad de nosotros y del mundo entero. ¡Jesús, en Ti confío!»'
                : '«Bajo tu amparo nos acogemos, Santa Madre de Dios; no deseches las súplicas que te dirigimos en nuestras necesidades...»'}
            </p>

            {activeIntention && (
              <div className="bg-[#EAE4D7] dark:bg-[#121214] border border-[#D4AF37]/20 p-3.5 rounded-2xl w-full mb-6 text-left">
                <span className="text-xs text-[#D4AF37] uppercase tracking-wider font-bold block mb-1">
                  {t('your_intention')}
                </span>
                <p className="text-[#18181B] dark:text-[#F4F4F5] text-base italic">
                  &quot;{activeIntention}&quot;
                </p>
              </div>
            )}

            <div className="flex flex-col gap-3 w-full">
              <Link
                href={`/${params.locale}`}
                className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold py-4 px-6 rounded-2xl text-sm uppercase tracking-wider shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
              >
                <ChevronLeft size={18} />
                {t('back_to_altar')}
              </Link>

              <button
                onClick={reset}
                className="w-full bg-[#EAE4D7] dark:bg-[#27272a] hover:bg-[#DFD8C9] dark:hover:bg-[#323236] text-[#18181B] dark:text-[#F4F4F5] font-semibold py-3 px-6 rounded-2xl text-xs uppercase tracking-wider border border-black/10 dark:border-white/10 transition-colors cursor-pointer"
              >
                {t('prayer_again')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL PEDAGÓGICO: LOS 4 PASOS PARA APRENDER A REZAR EL SANTO ROSARIO */}
      {showGuideModal && (
        <div
          className="fixed inset-0 z-[150] flex flex-col justify-end md:justify-center md:items-center pointer-events-auto animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setShowGuideModal(false)} />

          <div className="relative bg-[#FDFBF7] dark:bg-[#18181B] text-[#18181B] dark:text-[#F4F4F5] border-t md:border border-[#D4AF37]/35 rounded-t-3xl md:rounded-2xl w-full max-w-xl md:mx-auto shadow-2xl flex flex-col max-h-[88vh] overflow-hidden animate-in slide-in-from-bottom-full md:slide-in-from-bottom-0 md:zoom-in-95 duration-200">
            <div className="p-5 sm:p-6 border-b border-[#E5DFD3] dark:border-[#27272A] relative bg-[#F3EFE6]/60 dark:bg-[#202024]/60">
              <button
                onClick={() => setShowGuideModal(false)}
                className="absolute top-4 right-4 text-[#27272A] hover:text-black dark:text-[#D4D4D8] dark:hover:text-white p-2 min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Cerrar guía"
              >
                <X size={20} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#78540B] dark:text-[#D4AF37] shrink-0">
                  <RosaryIcon size={22} />
                </div>
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#78540B] dark:text-[#D4AF37] leading-tight">
                    {guideData.title}
                  </h3>
                  <p className="text-sm text-[#27272A] dark:text-[#D4D4D8] mt-0.5">
                    {guideData.subtitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-4 max-h-[60vh]">
              {guideData.steps.map(st => (
                <div
                  key={st.step}
                  className="p-4 rounded-xl bg-white/70 dark:bg-[#202024]/80 border border-[#D4AF37]/25 shadow-xs flex gap-3.5 items-start"
                >
                  <div className="w-7 h-7 rounded-full bg-[#D4AF37] text-zinc-950 font-bold font-serif text-sm flex items-center justify-center shrink-0 shadow-xs">
                    {st.step}
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <h4 className="font-serif font-bold text-base text-[#78540B] dark:text-[#D4AF37]">
                      {st.title}
                    </h4>
                    <p className="text-base text-[#18181B] dark:text-[#F4F4F5] leading-relaxed font-serif">
                      {st.desc}
                    </p>
                    <div className="pt-1 text-xs font-mono text-[#78540B] dark:text-[#D4AF37]">
                      ☩ {st.prayers}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-[#E5DFD3] dark:border-[#27272A] bg-[#F3EFE6]/60 dark:bg-[#202024]/60">
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-full bg-[#D4AF37] hover:bg-[#C59F2D] text-zinc-950 font-bold font-serif py-3 px-4 rounded-xl text-xs uppercase tracking-wider text-center transition-all active:scale-98 shadow-sm cursor-pointer"
              >
                {guideData.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function headerTitle(mode: PrayerMode, labels: { rosary: string; chaplet: string }) {
  return mode === 'chaplet' ? labels.chaplet : labels.rosary;
}

function CrucifixG({ active, isPast }: { active: boolean; isPast: boolean }) {
  const color = active ? '#D4AF37' : isPast ? '#D4AF37' : '#F4F4F5';
  const crossColor = active ? '#2c2c2e' : '#27272A';
  const strokeColor = active ? '#D4AF37' : isPast ? '#D4AF37' : '#71717A';
  return (
    <>
      <rect x="33" y="0" width="4" height="100" rx="1" fill={crossColor} stroke={strokeColor} strokeWidth="1.2" />
      <rect x="15" y="24" width="40" height="4" rx="1" fill={crossColor} stroke={strokeColor} strokeWidth="1.2" />
      {active && <circle cx="35" cy="26" r="18" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeOpacity="0.85" filter="url(#gold-glow)" />}
      <circle cx="35" cy="18" r="2.5" fill={color} fillOpacity="0.95" />
      <path d="M35 23 C 25 23, 18 25, 18 25 L 18 26 C 22 25, 30 24, 35 24 C 40 24, 48 25, 52 26 L 52 25 C 52 25, 45 23, 35 23 Z" fill={color} fillOpacity="0.95" />
      <path d="M34 23 H 36 L 35.5 44 H 34.5 Z" fill={color} fillOpacity="0.95" />
    </>
  );
}

function MedalG({ active, isPast }: { active: boolean; isPast: boolean }) {
  const color = active ? '#D4AF37' : isPast ? '#D4AF37' : '#F4F4F5';
  const strokeColor = active ? '#D4AF37' : isPast ? '#D4AF37' : '#71717A';
  return (
    <>
      <circle cx="30" cy="5" r="3.5" fill="#27272A" stroke={strokeColor} strokeWidth="1.5" />
      <circle cx="30" cy="65" r="3.5" fill="#27272A" stroke={strokeColor} strokeWidth="1.5" />
      <ellipse cx="30" cy="35" rx="21" ry="25" fill="#27272A" stroke={strokeColor} strokeWidth="1.6" />
      <ellipse cx="30" cy="35" rx="19" ry="23" fill="#1C1C1E" stroke={color} strokeWidth="1.4" strokeDasharray={active ? 'none' : '2 2'} />
      {active && <circle cx="30" cy="28" r="10" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.85" filter="url(#gold-glow)" />}
      <path d="M24 45 C 24 35, 26 28, 30 28 C 34 28, 36 35, 36 45 Z" fill={color} fillOpacity="0.9" />
      <circle cx="30" cy="26" r="4" fill={color} fillOpacity="0.95" />
      <path d="M34 43 C 34 38, 35 34, 37 34 C 39 34, 40 38, 40 43 Z" fill={color} fillOpacity="0.85" />
      <circle cx="37" cy="32" r="2.5" fill={color} fillOpacity="0.95" />
    </>
  );
}
