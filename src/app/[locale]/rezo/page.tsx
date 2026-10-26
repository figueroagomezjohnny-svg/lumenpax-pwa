"use client"

import React, { useState, useEffect, useRef, use } from 'react';
import Link from 'next/link';
import { PRAYERS, getMysteryOfTheDay, DIVINE_MERCY_PRAYERS } from './prayers';
import { RotateCcw, ChevronLeft, ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Headphones, Pause, BellOff, X, Shield, BookOpen } from 'lucide-react';
import RosaryIcon from '@/components/RosaryIcon';
import { ui, type UiKey } from '@/lib/ui';
import { mysteryAudioKey, type PrayerAudioKey } from '@/lib/audioMap';
import { useRosaryAudio } from '@/hooks/useRosaryAudio';

import { isSupportedLocale, type SupportedLocale } from '@/i18n';

export type PrayerMode = 'rosary' | 'chaplet';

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

export default function RezoPage(props: { params: Promise<{ locale: string }> }) {
  const params = use(props.params);
  const t = (k: UiKey) => ui(params.locale, k);
  
  const [displayLocale, setDisplayLocale] = useState(params.locale);
  const [prayerMode, setPrayerMode] = useState<PrayerMode>('rosary');
  const [beadIndex, setBeadIndex] = useState(0);
  const [mysteryType] = useState<'joyful'|'sorrowful'|'glorious'|'luminous'>(() => getMysteryOfTheDay(new Date()));
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1); // 0: 16px, 1: 18px, 2: 21px, 3: 24px
  const [activeIntention, setActiveIntention] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [showAccompaniedModal, setShowAccompaniedModal] = useState<boolean>(false);
  
  useEffect(() => {
    try {
      // Cargar preferencia de tamaño de fuente
      const savedFontSize = localStorage.getItem('lumenpax_prayer_font_size');
      if (savedFontSize !== null) {
        const parsed = parseInt(savedFontSize, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 3) {
          setFontSizeLevel(parsed);
        }
      }
      
      // Cargar intención activa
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
    } catch {
      // Modo incógnito
    }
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
  const headerTitle = prayerMode === 'chaplet' ? dmTexts.title : texts.title;

  const activeLang = displayLocale === 'la' ? params.locale : displayLocale;
  const mysteryNames: Record<string, string> = {
    joyful: MYSTERY_NAMES.joyful[activeLang] || MYSTERY_NAMES.joyful.es,
    sorrowful: MYSTERY_NAMES.sorrowful[activeLang] || MYSTERY_NAMES.sorrowful.es,
    glorious: MYSTERY_NAMES.glorious[activeLang] || MYSTERY_NAMES.glorious.es,
    luminous: MYSTERY_NAMES.luminous[activeLang] || MYSTERY_NAMES.luminous.es,
  };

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
      seq.push({ name: `${u('mystery')} ${num}: ${mystery.title}`, text: `${mystery.title}\n\n${u('mystery_fruit')}: ${mystery.fruit}`, audioKey: mysteryAudioKey(mysteryType, num) });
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

  // Estructura Canónica de Santa Faustina Kowalska para la Coronilla de la Divina Misericordia (79 estados)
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

  // Construcción Matemática de un Collar Físico de Rosario Completo
  const visualNodes = React.useMemo(() => {
    const nodes: { id: number, type: 'cross'|'medal'|'large'|'small', states: number[], cx: number, cy: number, r: number }[] = [];
    let id = 0;
    const pushN = (type: 'cross'|'medal'|'large'|'small', states: number[], cx: number, cy: number, r: number) => 
      nodes.push({ id: id++, type, states, cx, cy, r });

    // Colgante Recto Inferior (Crucifijo en la punta)
    pushN('cross', [0, 1], 150, 490, 0); 
    pushN('large', [2], 150, 425, 6);    
    pushN('small', [3], 150, 400, 4);    
    pushN('small', [4], 150, 380, 4);    
    pushN('small', [5], 150, 360, 4);    
    pushN('large', [6], 150, 330, 6);    
    pushN('medal', [7, 8], 150, 280, 0); // Centro exacto del collar

    // Collar Circular (54 cuentas: 50 Ave Marías, 4 Padre Nuestros divisorios)
    const startAngle = 100 * Math.PI / 180;
    const endAngle = 440 * Math.PI / 180;
    const step = (endAngle - startAngle) / 53;
    let loopIndex = 0;

    for(let i=0; i<5; i++) {
      const base = 7 + i * 14;
      for(let a=0; a<10; a++) {
        const angle = startAngle + loopIndex * step;
        pushN('small', [base + 2 + a], 150 + 110 * Math.cos(angle), 140 + 110 * Math.sin(angle), 4);
        loopIndex++;
      }
      if (i < 4) {
        const nextBase = base + 14;
        const angle = startAngle + loopIndex * step;
        pushN('large', [base + 12, base + 13, nextBase, nextBase + 1], 150 + 110 * Math.cos(angle), 140 + 110 * Math.sin(angle), 6);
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

  const pendantPath = "M 150 280 L 150 490";
  const loopNodes = visualNodes.slice(7); // Todo después de la medalla
  const loopPath = `M 150 280 ` + loopNodes.map(n => `L ${n.cx} ${n.cy}`).join(' ') + ` L 150 280`;

  const currentPrayer = activeSequence[beadIndex] || { name: '', text: '', audioKey: '' as PrayerAudioKey };

  const listRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll: la cuenta activa se centra en el flujo vertical
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-bead="${beadIndex}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [beadIndex]);

  // Hook centralizado de audio coral con Media Session API y degradación elegante
  const activeAudioKey = currentPrayer.audioKey;
  const activePrayerName = currentPrayer.name;
  const activeAlbumTitle = prayerMode === 'chaplet'
    ? (dmTexts.title || 'Coronilla de la Divina Misericordia')
    : (texts.title || 'Santo Rosario');

  const { audioOn, audioError, toggleAudio, setAudioOn } = useRosaryAudio({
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

  const handleToggleAccompanied = () => {
    let isCustodio = false;
    try {
      isCustodio = typeof window !== 'undefined' && (
        localStorage.getItem('lumenpax_is_custodio') === 'true' ||
        Boolean(localStorage.getItem('lumenpax_custodio_key'))
      );
    } catch {
      isCustodio = false;
    }
    if (!isCustodio && !audioOn) {
      setShowAccompaniedModal(true);
      return;
    }
    toggleAudio();
  };

  const nextBead = () => {
    if (beadIndex < activeSequence.length - 1) {
      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(15);
      }
      setBeadIndex(b => b + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const prevBead = () => {
    if (beadIndex > 0) {
      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(10);
      }
      setBeadIndex(b => b - 1);
    }
  };
  
  const reset = () => {
    setBeadIndex(0);
    setIsCompleted(false);
  };

  // Clases de tamaño de fuente accesibles para personas mayores
  const fontClasses = [
    "text-[16px] leading-relaxed",
    "text-[18px] leading-relaxed",
    "text-[21px] leading-loose",
    "text-[24px] leading-loose"
  ][fontSizeLevel];

  return (
    <main className="fixed inset-0 z-[60] flex flex-col font-sans bg-background text-text-main overflow-hidden transition-colors duration-300">
      {/* Header Accesible con botón para volver al Altar */}
      <header className="relative w-full flex flex-col z-40 bg-background/95 dark:bg-[#121214]/95 border-b border-black/5 dark:border-white/5 backdrop-blur-md shrink-0 transition-colors">
        <div className="w-full flex items-center justify-between px-3 py-2 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Link 
              href={`/${params.locale}`}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-black/5 dark:bg-[#1a1a1c]/90 hover:bg-black/10 dark:hover:bg-[#27272a] border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-all shadow-sm active:scale-95 shrink-0"
              title={t('back_to_altar')}
            >
              <ChevronLeft size={16} className="text-[#D4AF37]" />
              <span className="text-xs font-semibold">{t('altar_short')}</span>
            </Link>
            
            <h1 className="text-xs sm:text-sm font-serif text-[#D4AF37] tracking-wider uppercase font-bold truncate">
              {headerTitle}
            </h1>
          </div>
          
          {/* Controles de Accesibilidad: Tamaño de Letra, Idioma y Reinicio */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Ajuste de Letra A- / A+ */}
            <div className="flex items-center bg-black/5 dark:bg-[#1a1a1c]/90 rounded-lg border border-black/10 dark:border-white/10 p-0.5 shadow-sm">
              <button 
                onClick={() => changeFontSize(-1)}
                disabled={fontSizeLevel <= 0}
                className="px-2 py-1 text-[11px] font-bold text-zinc-700 dark:text-zinc-300 hover:text-[#D4AF37] disabled:opacity-30 transition-colors rounded cursor-pointer"
                title={t('font_smaller')}
                aria-label={t('font_smaller')}
              >
                A-
              </button>
              <span className="w-[1px] h-3 bg-black/10 dark:bg-white/10"></span>
              <button 
                onClick={() => changeFontSize(1)}
                disabled={fontSizeLevel >= 3}
                className="px-2 py-1 text-[11px] font-bold text-zinc-700 dark:text-zinc-300 hover:text-[#D4AF37] disabled:opacity-30 transition-colors rounded cursor-pointer"
                title={t('font_larger')}
                aria-label={t('font_larger')}
              >
                A+
              </button>
            </div>

            {/* Conmutador litúrgico [ LAT / IDIOMA ] */}
            <button
              type="button"
              onClick={() => setDisplayLocale(l => (l === 'la' ? params.locale : 'la'))}
              className="bg-black/5 dark:bg-[#1a1a1c]/90 rounded-lg border border-black/10 dark:border-white/10 shadow-sm px-2 py-1 text-[10px] uppercase tracking-wider font-bold cursor-pointer active:scale-95 transition-all"
              aria-label={t('lang_toggle')}
              aria-pressed={displayLocale === 'la'}
            >
              <span className={displayLocale === 'la' ? 'text-[#D4AF37]' : 'text-zinc-500'}>LAT</span>
              <span className="text-zinc-500">/</span>
              <span className={displayLocale !== 'la' ? 'text-[#D4AF37]' : 'text-zinc-500'}>{params.locale.toUpperCase()}</span>
            </button>

            {/* Reiniciar */}
            <button 
              onClick={reset} 
              className="text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors p-1.5 flex items-center justify-center bg-black/5 dark:bg-[#1a1a1c]/90 rounded-lg border border-black/10 dark:border-white/10 active:scale-95 shadow-sm cursor-pointer"
              title={t('restart')}
              aria-label={t('restart')}
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        {/* Barra de Selección de Modo: Motor de Cuentas [ Santo Rosario | Divina Misericordia ] y Enlace a Salmos */}
        <div className="w-full flex items-center justify-between px-3 pb-2 pt-0.5 gap-2 overflow-x-auto scrollbar-none border-t border-black/5 dark:border-white/5">
          {/* Selector tipo píldora sobrio [ Santo Rosario | Divina Misericordia ] con bordes #27272A y texto activo en #D4AF37 */}
          <div className="inline-flex items-center p-0.5 rounded-full bg-black/5 dark:bg-[#18181B] border border-[#27272A] shadow-inner shrink-0">
            <button
              type="button"
              onClick={() => {
                setPrayerMode('rosary');
                setBeadIndex(0);
                setIsCompleted(false);
              }}
              className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                prayerMode === 'rosary'
                  ? 'bg-[#27272A] text-[#D4AF37] font-bold shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200'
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
              className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                prayerMode === 'chaplet'
                  ? 'bg-[#27272A] text-[#D4AF37] font-bold shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200'
              }`}
            >
              {modeLabels.chaplet}
            </button>
          </div>

          {/* Acceso a Salmos de Refugio en el Devocionario */}
          <Link
            href={`/${params.locale}/devocionario?turno=salmos`}
            className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold border transition-all cursor-pointer shrink-0 flex items-center gap-1.5 bg-black/5 dark:bg-[#18181B] border-[#27272A] text-zinc-600 dark:text-zinc-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/50"
            title={t('refuge_psalms')}
          >
            <BookOpen size={13} className="text-[#D4AF37]" />
            <span>{t('refuge_psalms')}</span>
          </Link>
        </div>
      </header>

      {/* Tarjeta de Control de Audio Coral y Avisos Informativos Compactos */}
      <section className="w-full bg-[#18181B] border-b border-[#D4AF37]/30 px-3 py-2 sm:px-4 sm:py-2.5 z-30 shadow-md shrink-0 transition-colors">
        <div className="max-w-2xl mx-auto flex flex-col gap-1.5">
          {/* Botón principal de reproducción coral */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleToggleAccompanied}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer ${
                audioOn
                  ? "bg-[#D4AF37] text-zinc-950 hover:bg-[#ebd074] shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                  : "bg-[#27272A] hover:bg-[#323238] border border-[#D4AF37]/40 text-[#F4F4F5] hover:text-[#D4AF37]"
              }`}
              aria-label={audioOn ? t('rosary_audio_pause') : t('rosary_audio_play')}
              aria-pressed={audioOn}
            >
              {audioOn ? (
                <>
                  <Pause size={14} className="text-zinc-950" />
                  <span>[ ⏸ {t('rosary_audio_pause')} ]</span>
                </>
              ) : (
                <>
                  <Headphones size={14} className="text-[#D4AF37]" />
                  <span>[ 🎧 {t('rosary_audio_play')} ]</span>
                </>
              )}
            </button>

            {audioError ? (
              <span className="text-[10px] text-red-400 font-sans italic truncate">
                {t('audio_unavailable')}
              </span>
            ) : (
              <span className="text-[10px] text-[#A1A1AA] font-sans truncate">
                {beadIndex >= 1
                  ? "Acompañamiento en segundo plano activo"
                  : (prayerMode === 'chaplet' ? dmTexts.title : (mysteryNames[mysteryType] || "Santo Rosario"))}
              </span>
            )}
          </div>

          {/* Avisos informativos compactos: visibles al inicio (cuenta 1) o colapsados al avanzar */}
          {beadIndex === 0 && (
            <div className="space-y-1 pt-1 border-t border-[#27272A]/80 text-[10px] text-[#A1A1AA] font-sans">
              <p className="leading-tight flex items-start gap-1">
                <Sparkles size={11} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{t('rosary_lockscreen_caption')}</span>
              </p>
              <p className="leading-tight flex items-start gap-1 text-zinc-400">
                <BellOff size={11} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{t('rosary_recollection_tip')}</span>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Flujo Principal: Collar Físico del Rosario 2D Reutilizado */}
      <div
        ref={listRef}
        className="flex-1 overflow-y-auto flex flex-col items-center w-full relative z-10 px-4 scroll-smooth pb-64 scroll-pb-64"
      >
        {/* Gráfico Sticky del Rosario: se mantiene estático mientras la lista se desplaza */}
        <div className="sticky top-0 z-20 w-full flex flex-col items-center shrink-0 pt-1 pb-3 px-2 bg-gradient-to-b from-background via-background/95 to-transparent dark:from-[#121214] dark:via-[#121214]/95 dark:to-transparent backdrop-blur-sm transition-colors pointer-events-auto">
          <div className="relative flex flex-col items-center">
            {/* Anillo interactivo: toca para avanzar */}
            <svg
              viewBox="0 0 300 560"
              className="w-auto h-[175px] sm:h-[210px] md:h-[245px] max-w-[210px] shrink-0 object-contain drop-shadow-[0_8px_30px_rgba(0,0,0,0.5)] cursor-pointer select-none transition-transform duration-300 active:scale-95"
              onClick={nextBead}
              aria-label={prayerMode === 'chaplet' ? "Collar de la Divina Misericordia" : "Collar del Santo Rosario interactivo"}
            >
                  <defs>
                    <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur1" />
                      <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur2" />
                      <feMerge>
                        <feMergeNode in="blur1" />
                        <feMergeNode in="blur2" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <radialGradient id="gold-radial" cx="35%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#FFF8DC" />
                      <stop offset="45%" stopColor="#D4AF37" />
                      <stop offset="100%" stopColor="#AA820A" />
                    </radialGradient>
                  </defs>
                  
                  {/* Hilos conectores (Cadenas) visibles y sutiles en modo oscuro */}
                  <path d={pendantPath} stroke="#71717A" strokeWidth="1.5" strokeOpacity="0.65" fill="none" />
                  <path d={loopPath} stroke="#71717A" strokeWidth="1.5" strokeOpacity="0.65" fill="none" />
                  
                  {/* Cuentas y Medallas */}
                  {visualNodes.map(node => {
                    const isActive = node.states.includes(beadIndex);
                    const isPast = Math.max(...node.states) < beadIndex;
                    
                    if (node.type === 'cross') {
                      return (
                        <g 
                          key={node.id} 
                          transform={`translate(${node.cx - 35}, ${node.cy - 55})`} 
                          className="transition-all duration-700 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (typeof window !== 'undefined' && window.navigator?.vibrate) {
                              window.navigator.vibrate(12);
                            }
                            setBeadIndex(node.states[0]);
                          }}
                        >
                           <CrucifixG active={isActive} isPast={isPast} />
                        </g>
                      );
                    }
                    if (node.type === 'medal') {
                      return (
                        <g 
                          key={node.id} 
                          transform={`translate(${node.cx - 30}, ${node.cy - 35})`} 
                          className="transition-all duration-700 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (typeof window !== 'undefined' && window.navigator?.vibrate) {
                              window.navigator.vibrate(12);
                            }
                            setBeadIndex(node.states[0]);
                          }}
                        >
                           <MedalG active={isActive} isPast={isPast} />
                        </g>
                      );
                    }
                    
                    // Cuentas normales: diferenciación clara entre cuentas grandes y pequeñas con alta visibilidad
                    const isLarge = node.type === 'large';
                    const beadFill = isActive 
                      ? "url(#gold-radial)" 
                      : isPast 
                        ? "rgba(212,175,55,0.4)" 
                        : isLarge 
                          ? "#52525B" 
                          : "#3F3F46";
                    const beadStroke = isActive 
                      ? "#FFFFFF" 
                      : isPast 
                        ? "rgba(212,175,55,0.7)" 
                        : isLarge 
                          ? "rgba(212,175,55,0.5)" 
                          : "#71717A";
                    const beadStrokeWidth = isActive ? 1.5 : isLarge ? 1.5 : 1;
                    
                    return (
                      <g
                        key={node.id}
                        className="cursor-pointer transition-all duration-500"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (typeof window !== 'undefined' && window.navigator?.vibrate) {
                            window.navigator.vibrate(12);
                          }
                          setBeadIndex(node.states[0]);
                        }}
                      >
                        {/* Halo de luz dorada #D4AF37 sobre la cuenta activa */}
                        {isActive && (
                          <circle
                            cx={node.cx}
                            cy={node.cy}
                            r={node.r * 2.2}
                            fill="none"
                            stroke="#D4AF37"
                            strokeWidth={1.5}
                            strokeOpacity={0.8}
                            filter="url(#glow)"
                            className="animate-pulse"
                          />
                        )}
                        <circle 
                          cx={node.cx} 
                          cy={node.cy} 
                          r={isActive ? node.r * 1.6 : node.r} 
                          fill={beadFill} 
                          stroke={beadStroke}
                          strokeWidth={beadStrokeWidth}
                          className="transition-all duration-500"
                          filter={isActive ? "url(#glow)" : ""}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Micro-indicador de cuenta activa bajo el collar */}
                <div className="mt-1 flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-black/5 dark:bg-black/40 border border-black/5 dark:border-[#D4AF37]/20 backdrop-blur-sm text-[11px] font-mono tracking-wider text-[#D4AF37]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                  <span className="font-semibold">{beadIndex + 1} / {activeSequence.length}</span>
                </div>
              </div>
            </div>

            {/* Flujo vertical 2D de oraciones */}
            <ol className="w-full max-w-md flex flex-col gap-2 relative mt-2" aria-label={prayerMode === 'chaplet' ? "Secuencia de la Coronilla" : "Secuencia del Santo Rosario"}>
              <span className="absolute left-[11px] top-2 bottom-2 w-px bg-zinc-500/40" aria-hidden />
              {activeSequence.map((item, i) => {
                const isActive = i === beadIndex;
                const isPast = i < beadIndex;
                const isOurFather = item.audioKey === 'pater_noster' || item.audioKey === 'padre_eterno' || item.audioKey === 'chaplet_eternal_father';
                const isHailMary = item.audioKey === 'ave_maria' || item.audioKey === 'por_su_dolorosa_pasion' || item.audioKey === 'chaplet_sorrowful_passion';

                const beadStyle = isActive
                  ? "w-6 h-6 bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]"
                  : isPast
                    ? "w-3.5 h-3.5 mx-[5px] bg-[#D4AF37]/45 border border-[#D4AF37]/60"
                    : isOurFather
                      ? "w-3.5 h-3.5 mx-[5px] bg-zinc-600 border border-[#D4AF37]/40 shadow-sm"
                      : isHailMary
                        ? "w-3 h-3 mx-[6px] bg-zinc-700 border border-zinc-500/50"
                        : "w-3 h-3 mx-[6px] bg-zinc-700 border border-zinc-500/50";

                return (
                  <li key={i} data-bead={i}>
                    <button
                      type="button"
                      onClick={() => setBeadIndex(i)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`relative w-full flex items-center gap-3 text-left pl-0 pr-3 py-2 rounded-xl transition-all duration-500 cursor-pointer ${isActive ? 'bg-[#D4AF37]/10 scale-[1.02]' : 'opacity-70 hover:opacity-100'}`}
                    >
                      <span
                        className={`relative z-10 shrink-0 rounded-full transition-all duration-500 ${beadStyle}`}
                      />
                      <span className={`text-xs sm:text-sm font-serif truncate ${isActive ? 'text-[#D4AF37] font-bold' : isPast ? 'text-[#A1A1AA]' : 'text-zinc-700 dark:text-zinc-300'}`}>
                        {item.name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
      </div>

      {/* Tarjeta de Oración Inferior Accesible (Bottom Sheet) para Cuentas */}
      <div className="absolute bottom-0 left-0 w-full bg-[#F3EFE6]/95 dark:bg-[#18181B]/95 backdrop-blur-xl border-t border-[#E5DFD3] dark:border-[#D4AF37]/20 p-5 sm:p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] z-50 rounded-t-3xl shadow-[0_-15px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_-15px_50px_rgba(0,0,0,0.9)] flex flex-col items-center text-center pointer-events-auto transition-colors">
        {/* Banner de Intención Dedicada si existe */}
        {activeIntention && (
          <div className="mb-3 bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#D4AF37] px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 max-w-md shadow-sm">
            <Sparkles size={14} className="shrink-0 text-[#D4AF37]" />
            <span className="truncate">{t('offered_for')} <strong>{activeIntention}</strong></span>
          </div>
        )}

        {/* Identificador de la Cuenta y Progreso */}
        <div className="flex items-center justify-between w-full max-w-md mb-2 px-1">
          <span className="text-xs sm:text-sm uppercase tracking-wider text-[#D4AF37] font-bold text-left truncate flex-1">
            {currentPrayer.name}
          </span>
          <span className="text-[11px] text-zinc-600 dark:text-zinc-400 bg-black/5 dark:bg-black/40 px-2.5 py-0.5 rounded-full font-mono shrink-0 ml-2 border border-black/5 dark:border-white/5">
            {beadIndex + 1} / {activeSequence.length}
          </span>
        </div>
        
        {/* Contenedor del Texto con altura generosa y scroll cómodo */}
        <div className="w-full max-w-md max-h-[32vh] sm:max-h-[36vh] overflow-y-auto px-2 py-1 scrollbar-thin">
          <p className={`${fontClasses} font-serif text-zinc-900 dark:text-zinc-100 italic animate-in fade-in slide-in-from-bottom-2 duration-300 whitespace-pre-line`} key={beadIndex + displayLocale + fontSizeLevel}>
            &quot;{currentPrayer.text}&quot;
          </p>
        </div>
        
        {/* Botones de Control: Anterior y Avanzar con tamaño táctil accesible */}
        <div className="mt-4 flex items-center justify-center gap-3 w-full max-w-md">
          {beadIndex > 0 && (
            <button 
              onClick={prevBead} 
              className="bg-[#EAE4D7] dark:bg-[#27272a] hover:bg-[#DFD8C9] dark:hover:bg-[#323236] border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-300 px-5 py-3.5 rounded-full font-bold uppercase tracking-wider text-xs active:scale-95 transition-all flex items-center gap-1.5 min-h-[48px] cursor-pointer"
              title={t('prev_bead')}
              aria-label={t('prev_bead')}
            >
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">{t('prev_bead')}</span>
            </button>
          )}

          {beadIndex < activeSequence.length - 1 ? (
            <button 
              onClick={nextBead} 
              className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-black px-8 py-3.5 rounded-full font-bold uppercase tracking-wider text-xs sm:text-sm active:scale-95 transition-all shadow-[0_4px_20px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
            >
              <span>{t('next_bead')}</span>
              <ArrowRight size={18} strokeWidth={2.5} />
            </button>
          ) : (
            <button 
              onClick={() => setIsCompleted(true)} 
              className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-black px-8 py-3.5 rounded-full font-bold uppercase tracking-wider text-xs sm:text-sm active:scale-95 transition-all shadow-[0_4px_20px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
            >
              <span>{prayerMode === 'chaplet' ? t('finish_chaplet') : t('finish_rosary')}</span>
              <CheckCircle2 size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Modal de Oración Completada */}
      {isCompleted && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#1C1917] dark:text-white border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 max-w-md w-full text-center flex flex-col items-center shadow-2xl relative">
            <div className="w-20 h-20 bg-[#D4AF37]/15 rounded-full flex items-center justify-center text-[#D4AF37] mb-5 border border-[#D4AF37]/30">
              <RosaryIcon size={40} />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl text-[#D4AF37] font-bold mb-2">
              {prayerMode === 'chaplet'
                ? t('chaplet_completed_title')
                : t('completed_title')}
            </h2>

            <p className="text-zinc-700 dark:text-zinc-300 text-sm sm:text-base leading-relaxed mb-4 font-serif italic">
              {prayerMode === 'chaplet'
                ? "«Santo Dios, Santo Fuerte, Santo Inmortal, ten piedad de nosotros y del mundo entero. ¡Jesús, en Ti confío!»"
                : "«Bajo tu amparo nos acogemos, Santa Madre de Dios; no deseches las súplicas que te dirigimos en nuestras necesidades...»"}
            </p>

            {activeIntention && (
              <div className="bg-[#EAE4D7] dark:bg-[#121214] border border-[#D4AF37]/20 p-3.5 rounded-2xl w-full mb-6 text-left">
                <span className="text-[11px] text-[#D4AF37] uppercase tracking-wider font-bold block mb-1">
                  {t('your_intention')}
                </span>
                <p className="text-zinc-800 dark:text-zinc-200 text-xs sm:text-sm italic">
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
                className="w-full bg-[#EAE4D7] dark:bg-[#27272a] hover:bg-[#DFD8C9] dark:hover:bg-[#323236] text-zinc-800 dark:text-zinc-300 font-semibold py-3 px-6 rounded-2xl text-xs uppercase tracking-wider border border-black/10 dark:border-white/10 transition-colors cursor-pointer"
              >
                {t('prayer_again')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Sheet Pedagógico: Oración en Comunidad Coral para usuarios sin llave */}
      {showAccompaniedModal && (
        <div 
          className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-[#18181B] border border-[#D4AF37]/40 rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 space-y-5 text-[#F4F4F5] shadow-[0_0_50px_rgba(212,175,55,0.25)] animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30 flex items-center gap-1.5">
                <Headphones size={13} className="text-[#D4AF37]" />
                <span>Comunión Coral</span>
              </span>
              <button
                type="button"
                onClick={() => setShowAccompaniedModal(false)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#F4F4F5]">
                Oración en Comunidad Coral
              </h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed font-sans">
                El acompañamiento coral continuo y en segundo plano (incluso con la pantalla bloqueada) es sostenido por la comunión fraterna de los Custodios de LumenPax.
              </p>
              <p className="text-xs text-[#A1A1AA] leading-relaxed font-sans">
                Puedes acceder a este modo asumiendo un compromiso de Custodio en tu santuario o canjeando una Llave Fraterna o Parroquial entregada por un familiar o sacerdote.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <Link
                href={`/${params.locale}/ajustes`}
                className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider text-center transition-all active:scale-98 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Shield size={15} />
                <span>[ Conocer Custodia o Ingresar Llave ]</span>
              </Link>
              <button
                type="button"
                onClick={() => setShowAccompaniedModal(false)}
                className="w-full bg-[#27272A] hover:bg-[#323238] border border-white/10 text-zinc-300 hover:text-white font-medium py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                [ Continuar en Oración Silenciosa ]
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function CrucifixG({ active, isPast }: { active: boolean, isPast: boolean }) {
  const color = active ? "#D4AF37" : isPast ? "#D4AF37" : "#F4F4F5";
  const crossColor = active ? "#2c2c2e" : "#27272A";
  const strokeColor = active ? "#D4AF37" : isPast ? "#D4AF37" : "#71717A";
  return (
    <>
      <rect x="33" y="0" width="4" height="110" rx="1" fill={crossColor} stroke={strokeColor} strokeWidth="1" />
      <rect x="15" y="25" width="40" height="4" rx="1" fill={crossColor} stroke={strokeColor} strokeWidth="1" />
      {active && <circle cx="35" cy="27" r="18" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.8" filter="url(#glow)" />}
      <circle cx="35" cy="19" r="2.5" fill={color} fillOpacity="0.95" />
      <path d="M35 24 C 25 24, 18 26, 18 26 L 18 27 C 22 26, 30 25, 35 25 C 40 25, 48 26, 52 27 L 52 26 C 52 26, 45 24, 35 24 Z" fill={color} fillOpacity="0.95" />
      <path d="M34 24 H 36 L 35.5 45 H 34.5 Z" fill={color} fillOpacity="0.95" />
      <path d="M34.5 45 H 35.5 L 35 60 H 35 Z" stroke={color} strokeWidth="1.5" strokeOpacity="0.95" strokeLinecap="round" />
    </>
  );
}

function MedalG({ active, isPast }: { active: boolean, isPast: boolean }) {
  const color = active ? "#D4AF37" : isPast ? "#D4AF37" : "#F4F4F5";
  const strokeColor = active ? "#D4AF37" : isPast ? "#D4AF37" : "#71717A";
  return (
    <>
      <circle cx="30" cy="5" r="4" fill="#27272A" stroke={strokeColor} strokeWidth="1.5" />
      <circle cx="30" cy="65" r="4" fill="#27272A" stroke={strokeColor} strokeWidth="1.5" />
      <ellipse cx="30" cy="35" rx="22" ry="26" fill="#27272A" stroke={strokeColor} strokeWidth="1.5" />
      <ellipse cx="30" cy="35" rx="20" ry="24" fill="#1C1C1E" stroke={color} strokeWidth="1.5" strokeDasharray={active ? "none" : "2 2"} />
      {active && <circle cx="30" cy="28" r="10" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.8" filter="url(#glow)" />}
      <path d="M24 45 C 24 35, 26 28, 30 28 C 34 28, 36 35, 36 45 Z" fill={color} fillOpacity="0.9" />
      <circle cx="30" cy="26" r="4" fill={color} fillOpacity="0.95" />
      <path d="M34 43 C 34 38, 35 34, 37 34 C 39 34, 40 38, 40 43 Z" fill={color} fillOpacity="0.85" />
      <circle cx="37" cy="32" r="2.5" fill={color} fillOpacity="0.95" />
      <path d="M22 47 Q 30 50 38 47" stroke={color} strokeWidth="1" fill="none" strokeOpacity="0.7" />
    </>
  );
}
