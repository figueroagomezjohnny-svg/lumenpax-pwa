"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { 
  X, 
  Sun, 
  Moon, 
  Settings2, 
  Check, 
  BookOpen, 
  ExternalLink,
  Scroll, 
  Plus, 
  Bell, 
  Headphones, 
  Pause, 
  Shield 
} from "lucide-react";
import { nextAvailableAudio, markAudioMissing, type PrayerAudioKey } from "@/lib/audioMap";
import Link from "next/link";
import ReminderConsentModal from "./ReminderConsentModal";
import { getReminders, markReminderDayCompleted } from "@/lib/PrayerReminders";
import { 
  triggerSilentPreferencesBackup, 
  ALTAR_RESTORED_EVENT,
  ALTAR_DEVOTIONS_CHANGED_EVENT,
  getActiveAltarDevotions,
  type ActiveAltarDevotions
} from "@/lib/altarSync";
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
import { formatSaintTitle } from "@/lib/saints";

interface SequenceItem {
  type: 'catechism' | 'builtin';
  id: string;
}

// Orden canónico de lectura para la mañana: incluye ambas devociones personales consagradas
const MORNING_SEQUENCE: readonly SequenceItem[] = [
  { type: 'catechism', id: 'signum_crucis' },
  { type: 'builtin', id: 'morning_offering' },
  { type: 'builtin', id: 'patron_saint' },
  { type: 'builtin', id: 'marian_devotion' },
  { type: 'catechism', id: 'pater_noster' },
  { type: 'catechism', id: 'ave_maria' },
  { type: 'catechism', id: 'gloria_patri' },
  { type: 'catechism', id: 'credo' },
  { type: 'catechism', id: 'guardian_angel' },
  { type: 'catechism', id: 'act_of_contrition' },
  { type: 'catechism', id: 'angelus' },
  { type: 'catechism', id: 'anima_christi' },
  { type: 'catechism', id: 'veni_sancte_spiritus' },
  { type: 'catechism', id: 'sub_tuum_praesidium' },
  { type: 'catechism', id: 'salve_regina' },
];

// Orden canónico de lectura para la noche: incluye ambas devociones personales consagradas
const NIGHT_SEQUENCE: readonly SequenceItem[] = [
  { type: 'catechism', id: 'signum_crucis' },
  { type: 'catechism', id: 'act_of_contrition' },
  { type: 'builtin', id: 'examination_conscience' },
  { type: 'builtin', id: 'marian_devotion' },
  { type: 'builtin', id: 'patron_saint' },
  { type: 'catechism', id: 'pater_noster' },
  { type: 'catechism', id: 'ave_maria' },
  { type: 'catechism', id: 'gloria_patri' },
  { type: 'catechism', id: 'credo' },
  { type: 'catechism', id: 'guardian_angel' },
  { type: 'builtin', id: 'night_rest' },
  { type: 'builtin', id: 'psalm_91' },
  { type: 'catechism', id: 'angelus' },
  { type: 'catechism', id: 'anima_christi' },
  { type: 'catechism', id: 'veni_sancte_spiritus' },
  { type: 'catechism', id: 'sub_tuum_praesidium' },
  { type: 'catechism', id: 'salve_regina' },
];

interface DevocionarioModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'morning' | 'night';
  locale?: string;
  patronTitle?: string;
  patronPrayer?: string | null;
  marianTitle?: string;
  marianPrayer?: string | null;
  initialSaints?: unknown[];
}

export default function DevocionarioModal({
  isOpen,
  onClose,
  initialMode = 'morning',
  locale = 'es',
  patronTitle = "Santo Patrono",
  patronPrayer = null,
  marianTitle = "Nuestra Señora del Socorro",
  marianPrayer = null,
  initialSaints = [],
}: DevocionarioModalProps) {
  const [activeRoutine, setActiveRoutine] = useState<'morning' | 'night'>(initialMode);
  const [viewTab, setViewTab] = useState<'reader' | 'catechism' | 'configure'>('reader');
  const [globalLatin, setGlobalLatin] = useState(false);
  const [latinOverrides, setLatinOverrides] = useState<Record<string, boolean>>({});
  const [config, setConfig] = useState<DevocionarioConfig>(DEFAULT_DEVOCIONARIO_CONFIG);
  const [showToast, setShowToast] = useState<string | null>(null);
  const [reminderModalTarget, setReminderModalTarget] = useState<'devotional_morning' | 'devotional_evening' | null>(null);

  // Menú desplegable de controles de lectura (A-/A+, LAT, Configurar)
  const [showOptionsDropdown, setShowOptionsDropdown] = useState(false);
  const optionsDropdownRef = useRef<HTMLDivElement | null>(null);

  // Nivel de tamaño de fuente (0 a 3) sincronizado
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(() => {
    if (typeof window === "undefined") return 1;
    try {
      const saved = localStorage.getItem('lumenpax_prayer_font_size');
      if (saved) {
        const p = parseInt(saved, 10);
        if (!isNaN(p) && p >= 0 && p <= 3) return p;
      }
    } catch {}
    return 1;
  });

  const changeFontSize = (delta: number) => {
    setFontSizeLevel(prev => {
      const next = Math.max(0, Math.min(3, prev + delta));
      try {
        localStorage.setItem('lumenpax_prayer_font_size', String(next));
      } catch {}
      return next;
    });
  };

  const fontClasses = [
    "text-sm sm:text-base leading-relaxed",
    "text-base sm:text-lg leading-relaxed",
    "text-lg sm:text-xl leading-relaxed",
    "text-xl sm:text-2xl leading-relaxed"
  ][fontSizeLevel];

  // Sincronización reactiva del Santo Patrono y Advocación Mariana del Altar
  const [altarDevotions, setAltarDevotions] = useState<ActiveAltarDevotions>(() =>
    getActiveAltarDevotions(initialSaints, locale)
  );

  useEffect(() => {
    const handleDevotionsUpdate = () => {
      setAltarDevotions(getActiveAltarDevotions(initialSaints, locale));
    };

    window.addEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, handleDevotionsUpdate);
    window.addEventListener(ALTAR_RESTORED_EVENT, handleDevotionsUpdate);
    window.addEventListener('storage', handleDevotionsUpdate);

    return () => {
      window.removeEventListener(ALTAR_DEVOTIONS_CHANGED_EVENT, handleDevotionsUpdate);
      window.removeEventListener(ALTAR_RESTORED_EVENT, handleDevotionsUpdate);
      window.removeEventListener('storage', handleDevotionsUpdate);
    };
  }, [initialSaints, locale]);

  // Cierre de menú desplegable al hacer clic fuera
  useEffect(() => {
    if (!showOptionsDropdown) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (optionsDropdownRef.current && !optionsDropdownRef.current.contains(e.target as Node)) {
        setShowOptionsDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showOptionsDropdown]);

  // Modo Acompañado de Audio Coral en Segundo Plano
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [currentAudioIndex, setCurrentAudioIndex] = useState(0);
  const [showAccompaniedModal, setShowAccompaniedModal] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Audio individual para oraciones del Catecismo
  const [activeSingleAudioId, setActiveSingleAudioId] = useState<string | null>(null);
  const singleAudioRef = useRef<HTMLAudioElement | null>(null);

  const texts = DEVOCIONARIO_TEXTS[locale] || DEVOCIONARIO_TEXTS.es;

  useEffect(() => {
    if (isOpen) {
      setActiveRoutine(initialMode);
      setViewTab('reader');
      setConfig(getDevocionarioConfig());
      setLatinOverrides({});
      setCurrentAudioIndex(0);
      setIsPlayingAudio(false);
      setActiveSingleAudioId(null);
      setShowOptionsDropdown(false);
      setAltarDevotions(getActiveAltarDevotions(initialSaints, locale));
    }

    const onRestored = () => {
      setConfig(getDevocionarioConfig());
      setAltarDevotions(getActiveAltarDevotions(initialSaints, locale));
    };
    window.addEventListener(ALTAR_RESTORED_EVENT, onRestored);
    return () => window.removeEventListener(ALTAR_RESTORED_EVENT, onRestored);
  }, [isOpen, initialMode, initialSaints, locale]);

  // Audio Cleanup on close or unmount
  useEffect(() => {
    if (!isOpen) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
      }
      if (singleAudioRef.current) {
        singleAudioRef.current.pause();
        singleAudioRef.current.removeAttribute('src');
      }
      setIsPlayingAudio(false);
      setActiveSingleAudioId(null);
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current = null;
      }
      if (singleAudioRef.current) {
        singleAudioRef.current.pause();
        singleAudioRef.current.removeAttribute('src');
        singleAudioRef.current = null;
      }
      if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
        (['play', 'pause', 'nexttrack', 'previoustrack'] as const).forEach(a => {
          try {
            navigator.mediaSession.setActionHandler(a, null);
          } catch {
            // No-op
          }
        });
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(null), 2200);
  };

  const handleTogglePrayer = (routine: 'morning' | 'night', key: string) => {
    setConfig(prev => {
      const routineConfig = prev[routine];
      const currentVal = Boolean(routineConfig[key]);
      const updated = {
        ...prev,
        [routine]: {
          ...routineConfig,
          [key]: !currentVal,
        }
      };
      saveDevocionarioConfig(updated);
      triggerSilentPreferencesBackup();
      triggerToast(
        !currentVal 
          ? (routine === 'morning' ? `Añadida a la Mañana` : `Añadida a la Noche`)
          : (routine === 'morning' ? `Quitada de la Mañana` : `Quitada de la Noche`)
      );
      return updated;
    });
  };

  const togglePrayerLatin = (prayerId: string) => {
    setLatinOverrides(prev => ({
      ...prev,
      [prayerId]: prev[prayerId] !== undefined ? !prev[prayerId] : !globalLatin
    }));
  };

  const isPrayerInLatin = (prayerId: string) => {
    if (latinOverrides[prayerId] !== undefined) {
      return latinOverrides[prayerId];
    }
    return globalLatin;
  };

  const activePatronTitle = formatSaintTitle(altarDevotions.patronTitle || patronTitle || texts.patronFallbackTitle, locale);
  const activePatronPrayer = altarDevotions.patronPrayer || patronPrayer;
  const activeMarianTitle = formatSaintTitle(altarDevotions.marianTitle || marianTitle || texts.marianFallbackTitle, locale);
  const activeMarianPrayer = altarDevotions.marianPrayer || marianPrayer;

  const isMorning = activeRoutine === 'morning';

  // Filtrar las oraciones activas con memoización estable
  const activePrayers = useMemo(() => {
    const sequence = isMorning ? MORNING_SEQUENCE : NIGHT_SEQUENCE;
    const currentConfig = isMorning ? config.morning : config.night;
    return sequence.filter(item => {
      // Las devociones del altar están activas por defecto (true) a menos que se hayan desactivado explícitamente (=== false)
      if (item.id === 'patron_saint' || item.id === 'marian_devotion') {
        return currentConfig[item.id] !== false;
      }
      return Boolean(currentConfig[item.id]);
    });
  }, [isMorning, config]);

  const handleClose = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute('src');
    }
    if (singleAudioRef.current) {
      singleAudioRef.current.pause();
      singleAudioRef.current.removeAttribute('src');
    }
    setIsPlayingAudio(false);
    setActiveSingleAudioId(null);
    setShowOptionsDropdown(false);
    onClose();
  }, [onClose]);

  const getBuiltinPrayerData = (id: string) => {
    switch (id) {
      case 'morning_offering':
        return {
          title: texts.morningPrayers.morning_offering.title,
          content: texts.morningPrayers.morning_offering.content,
          colorClass: 'text-[#D4AF37]'
        };
      case 'patron_saint': {
        const tpl = texts.morningPrayers.patron_saint.titleTemplate || "Oración a {name}";
        return {
          title: tpl.replace("{name}", activePatronTitle),
          content: activePatronPrayer || texts.morningPrayers.patron_saint.defaultContent,
          colorClass: isMorning ? 'text-[#D4AF37]' : 'text-indigo-300'
        };
      }
      case 'marian_devotion': {
        const tpl = texts.nightPrayers.marian_devotion.titleTemplate || "Oración a {name}";
        return {
          title: tpl.replace("{name}", activeMarianTitle),
          content: activeMarianPrayer || texts.nightPrayers.marian_devotion.defaultContent,
          colorClass: isMorning ? 'text-[#D4AF37]' : 'text-indigo-300'
        };
      }
      case 'examination_conscience':
        return {
          title: texts.nightPrayers.examination_conscience.title,
          content: texts.nightPrayers.examination_conscience.content,
          colorClass: 'text-indigo-300'
        };
      case 'night_rest':
        return {
          title: texts.nightPrayers.night_rest.title,
          content: texts.nightPrayers.night_rest.content,
          colorClass: 'text-indigo-300'
        };
      case 'psalm_91':
        return {
          title: texts.nightPrayers.psalm_91.title,
          content: texts.nightPrayers.psalm_91.content,
          colorClass: 'text-indigo-300'
        };
      default:
        return null;
    }
  };

  // Reproducción coral en segundo plano con Media Session API
  useEffect(() => {
    if (!isPlayingAudio || activePrayers.length === 0) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'paused';
      }
      return;
    }

    const currentItem = activePrayers[currentAudioIndex];
    if (!currentItem) {
      setIsPlayingAudio(false);
      return;
    }

    const isLatin = isPrayerInLatin(currentItem.id);
    const audioLocale = isLatin ? 'la' : locale;
    const audioKey = currentItem.id as PrayerAudioKey;

    let audio = audioRef.current;
    if (!audio) {
      audio = new Audio();
      audioRef.current = audio;
    }

    let cancelled = false;

    const giveUp = () => {
      if (cancelled) return;
      if (currentAudioIndex < activePrayers.length - 1) {
        setCurrentAudioIndex(prev => prev + 1);
      } else {
        setIsPlayingAudio(false);
      }
    };

    const attempt = () => {
      if (cancelled || !audio) return;
      const src = nextAvailableAudio(audioLocale, audioKey);
      if (!src) return giveUp();

      audio.onerror = () => {
        markAudioMissing(src);
        attempt();
      };

      audio.onended = () => {
        if (currentAudioIndex < activePrayers.length - 1) {
          setCurrentAudioIndex(prev => prev + 1);
        } else {
          setIsPlayingAudio(false);
        }
      };

      audio.src = src;
      audio.play().then(() => {
        if ('mediaSession' in navigator) {
          navigator.mediaSession.playbackState = 'playing';
        }
      }).catch(() => {
        giveUp();
      });
    };

    attempt();

    // Metadatos de pantalla de bloqueo
    if ('mediaSession' in navigator && typeof MediaMetadata !== 'undefined') {
      try {
        let prayerTitle = currentItem.id;
        if (currentItem.type === 'catechism') {
          const pData = getCatechismPrayerData(currentItem.id, locale, isLatin);
          if (pData) prayerTitle = pData.title;
        } else if (currentItem.id === 'morning_offering') {
          prayerTitle = texts.morningPrayers.morning_offering.title;
        } else if (currentItem.id === 'patron_saint') {
          prayerTitle = texts.morningPrayers.patron_saint.titleTemplate.replace("{name}", activePatronTitle);
        } else if (currentItem.id === 'marian_devotion') {
          prayerTitle = texts.nightPrayers.marian_devotion.titleTemplate.replace("{name}", activeMarianTitle);
        }

        navigator.mediaSession.metadata = new MediaMetadata({
          title: prayerTitle,
          artist: 'LumenPax',
          album: `${isMorning ? texts.morningTitle : texts.nightTitle} · ${currentAudioIndex + 1}/${activePrayers.length}`,
          artwork: [
            { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          ],
        });

        navigator.mediaSession.setActionHandler('play', () => setIsPlayingAudio(true));
        navigator.mediaSession.setActionHandler('pause', () => setIsPlayingAudio(false));
        navigator.mediaSession.setActionHandler('nexttrack', () => {
          if (currentAudioIndex < activePrayers.length - 1) {
            setCurrentAudioIndex(prev => prev + 1);
          }
        });
        navigator.mediaSession.setActionHandler('previoustrack', () => {
          if (currentAudioIndex > 0) {
            setCurrentAudioIndex(prev => prev - 1);
          }
        });
      } catch {
        // Ignorar fallos de metadatos en navegadores antiguos
      }
    }

    return () => {
      cancelled = true;
    };
  }, [isPlayingAudio, currentAudioIndex, activePrayers, locale, globalLatin, latinOverrides, isMorning, texts, activePatronTitle, activeMarianTitle]);

  const handleToggleAccompanied = () => {
    let isCustodio = false;
    if (typeof window !== 'undefined') {
      try {
        isCustodio =
          localStorage.getItem('lumenpax_is_custodio') === 'true' ||
          Boolean(localStorage.getItem('lumenpax_custodio_key'));
      } catch {
        isCustodio = false;
      }
    }
    if (!isCustodio && !isPlayingAudio) {
      setShowAccompaniedModal(true);
      return;
    }
    setIsPlayingAudio(prev => !prev);
  };

  const handlePlayCatechismAudio = (prayerId: string, prayerTitle: string, isLatin: boolean) => {
    if (activeSingleAudioId === prayerId && singleAudioRef.current) {
      singleAudioRef.current.pause();
      setActiveSingleAudioId(null);
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'paused';
      }
      return;
    }

    if (isPlayingAudio) {
      setIsPlayingAudio(false);
      if (audioRef.current) audioRef.current.pause();
    }

    let audio = singleAudioRef.current;
    if (!audio) {
      audio = new Audio();
      singleAudioRef.current = audio;
    }

    const audioLocale = isLatin ? 'la' : locale;
    const src = nextAvailableAudio(audioLocale, prayerId as PrayerAudioKey);
    if (!src) return;

    audio.onerror = () => {
      markAudioMissing(src);
      setActiveSingleAudioId(null);
    };

    audio.onended = () => {
      setActiveSingleAudioId(null);
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'none';
      }
    };

    audio.src = src;
    audio.play().then(() => {
      setActiveSingleAudioId(prayerId);
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'playing';
      }
    }).catch(() => {
      setActiveSingleAudioId(null);
    });

    if ('mediaSession' in navigator && typeof MediaMetadata !== 'undefined') {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: prayerTitle,
          artist: 'LumenPax',
          album: texts.catechismTitle || 'Oraciones del Catecismo',
          artwork: [
            { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' }
          ]
        });

        navigator.mediaSession.setActionHandler('play', () => {
          if (singleAudioRef.current) {
            singleAudioRef.current.play();
            setActiveSingleAudioId(prayerId);
          }
        });
        navigator.mediaSession.setActionHandler('pause', () => {
          if (singleAudioRef.current) {
            singleAudioRef.current.pause();
            setActiveSingleAudioId(null);
          }
        });
      } catch {}
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="devocionario-title"
    >
      <div 
        className="relative w-full max-w-xl bg-[#18181B] border border-[#D4AF37]/35 rounded-3xl shadow-[0_0_50px_rgba(212,175,55,0.22)] flex flex-col max-h-[92vh] overflow-hidden text-[#F4F4F5] animate-in zoom-in-95 duration-200"
      >
        {/* ══════════════════════════════════════════════════════════════════
            BARRA SUPERIOR DESCONGESTIONADA (Regla de Oro: solo Volver/Cerrar, Conteo y Menú de Ajustes)
           ══════════════════════════════════════════════════════════════════ */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-[#1f1f23] shrink-0">
          {/* Izquierda: Únicamente botón limpio de cierre */}
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer"
            aria-label={texts.closeBtn}
            title={texts.closeBtn}
          >
            <X size={18} />
          </button>

          {/* Centro: Vacío o indicador numérico mínimo */}
          <div className="flex items-center justify-center">
            {viewTab === 'reader' && activePrayers.length > 0 && (
              <span className="text-xs font-mono font-bold text-[#D4AF37] px-2.5 py-0.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25">
                {currentAudioIndex + 1} / {activePrayers.length}
              </span>
            )}
          </div>

          {/* Derecha: Máximo 2 elementos: [ 🎧 Audio ] y [ ⚙️ Opciones ] */}
          <div className="flex items-center gap-1.5 shrink-0 relative" ref={optionsDropdownRef}>
            {/* 1. Botón Modo Acompañado [ 🎧 ] */}
            <button
              type="button"
              onClick={handleToggleAccompanied}
              className={`p-2 rounded-xl border text-xs font-serif font-bold transition-all cursor-pointer flex items-center justify-center ${
                isPlayingAudio
                  ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.4)] animate-pulse"
                  : "bg-white/5 hover:bg-white/10 border-white/15 text-zinc-300 hover:text-[#D4AF37]"
              }`}
              title={isPlayingAudio ? "Pausar audio coral" : "Acompañamiento coral en segundo plano"}
              aria-label={isPlayingAudio ? "Pausar audio coral" : "Acompañamiento coral en segundo plano"}
            >
              {isPlayingAudio ? <Pause size={15} className="text-zinc-950" /> : <Headphones size={15} className="text-[#D4AF37]" />}
            </button>

            {/* 2. Botón desplegable [ ⚙️ Opciones ] */}
            <button
              type="button"
              onClick={() => setShowOptionsDropdown(prev => !prev)}
              className={`p-2 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-center ${
                showOptionsDropdown
                  ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37]"
                  : "bg-white/5 hover:bg-white/10 border-white/15 text-zinc-300 hover:text-[#D4AF37]"
              }`}
              title="Opciones de devocionario"
              aria-label="Opciones de devocionario"
              aria-expanded={showOptionsDropdown}
            >
              <Settings2 size={15} />
            </button>

            {/* Menú desplegable flotante */}
            {showOptionsDropdown && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-[#1f1f23] border border-[#D4AF37]/40 rounded-2xl p-3 shadow-2xl z-50 space-y-3 animate-in fade-in zoom-in-95">
                {/* Control de Tamaño de Letra */}
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs font-serif">
                  <span className="text-zinc-300">Tamaño de letra:</span>
                  <div className="flex items-center gap-1 bg-black/40 rounded-lg p-0.5 border border-white/10">
                    <button
                      type="button"
                      onClick={() => changeFontSize(-1)}
                      disabled={fontSizeLevel === 0}
                      className="px-2 py-0.5 rounded text-xs font-bold text-zinc-300 hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
                      title="Reducir letra"
                    >
                      A-
                    </button>
                    <span className="w-[1px] h-3 bg-white/10" />
                    <button
                      type="button"
                      onClick={() => changeFontSize(1)}
                      disabled={fontSizeLevel === 3}
                      className="px-2 py-0.5 rounded text-xs font-bold text-zinc-300 hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
                      title="Aumentar letra"
                    >
                      A+
                    </button>
                  </div>
                </div>

                {/* Alternador de Latín */}
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs font-serif">
                  <span className="text-zinc-300">Idioma Oraciones:</span>
                  <button
                    type="button"
                    onClick={() => {
                      const nextVal = !globalLatin;
                      setGlobalLatin(nextVal);
                      setLatinOverrides({});
                      triggerToast(nextVal ? "Latín canónico activado" : "Idioma local restaurado");
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer border ${
                      globalLatin
                        ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37]"
                        : "bg-black/40 border-white/10 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {globalLatin ? "LATÍN" : locale.toUpperCase()}
                  </button>
                </div>

                {/* Acceso directo a Configurar Oraciones */}
                <button
                  type="button"
                  onClick={() => {
                    setViewTab('configure');
                    setShowOptionsDropdown(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#D4AF37] text-xs font-serif font-bold transition-all cursor-pointer"
                >
                  <span>{texts.configureBtn}</span>
                  <Settings2 size={13} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Pestañas de Navegación del Devocionario: Lector / Catecismo / Configurar */}
        <div className="px-4 sm:px-6 pt-3 pb-2 bg-[#18181B] flex flex-col sm:flex-row items-center justify-between gap-2.5 border-b border-white/5">
          {/* Conmutador Mañana / Noche */}
          <div className="grid grid-cols-2 p-1 bg-black/40 border border-white/10 rounded-xl w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveRoutine('morning')}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer ${
                activeRoutine === 'morning'
                  ? 'bg-[#D4AF37] text-zinc-950 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Sun size={13} />
              <span>{texts.morningRoutine}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveRoutine('night')}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer ${
                activeRoutine === 'night'
                  ? 'bg-indigo-900/90 border border-indigo-400/40 text-indigo-100 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Moon size={13} />
              <span>{texts.nightRoutine}</span>
            </button>
          </div>

          {/* Selector de Vistas: Lector / Catecismo / Configurar */}
          <div className="flex items-center gap-1 bg-black/40 border border-white/10 p-1 rounded-xl w-full sm:w-auto justify-center">
            <button
              type="button"
              onClick={() => setViewTab('reader')}
              className={`px-3 py-1.5 rounded-lg text-xs font-serif font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                viewTab === 'reader'
                  ? 'bg-white/15 text-white border border-white/20'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <BookOpen size={13} />
              <span>{texts.tabReader}</span>
            </button>

            <button
              type="button"
              onClick={() => setViewTab('catechism')}
              className={`px-3 py-1.5 rounded-lg text-xs font-serif font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                viewTab === 'catechism'
                  ? 'bg-[#D4AF37]/25 text-[#D4AF37] border border-[#D4AF37]/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Scroll size={13} />
              <span>{texts.tabCatechism}</span>
            </button>

            <button
              type="button"
              onClick={() => setViewTab('configure')}
              className={`px-3 py-1.5 rounded-lg text-xs font-serif font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                viewTab === 'configure'
                  ? 'bg-white/15 text-white border border-white/20'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Settings2 size={13} />
              <span>{texts.tabConfigure}</span>
            </button>
          </div>
        </div>

        {/* Notificación Toast sutil de acción */}
        {showToast && (
          <div className="mx-6 my-2 p-2 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-serif text-center animate-in fade-in flex items-center justify-center gap-1.5">
            <Check size={14} />
            <span>{showToast}</span>
          </div>
        )}

        {/* Contenedor Principal */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-5 space-y-6">
          {/* ══════════════════════════════════════════════════════════════════
              1. VISTA: LECTOR INMERSIVO (Letra Serif Grande text-xl)
             ══════════════════════════════════════════════════════════════════ */}
          {viewTab === 'reader' && (
            <div className="space-y-8 animate-in fade-in duration-150">
              {activePrayers.length > 0 ? (
                activePrayers.map((item) => {
                  if (item.type === 'catechism') {
                    const latinActive = isPrayerInLatin(item.id);
                    const prayerData = getCatechismPrayerData(item.id, locale, latinActive);
                    if (!prayerData) return null;

                    return (
                      <article key={item.id} className="border-b border-white/5 pb-7 last:border-b-0">
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <div className="flex items-center gap-2 text-[#D4AF37] text-sm sm:text-base font-serif font-bold uppercase tracking-wider">
                            <span>☩</span>
                            <h3>{prayerData.title}</h3>
                          </div>
                          
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handlePlayCatechismAudio(item.id, prayerData.title, latinActive)}
                              className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                                activeSingleAudioId === item.id
                                  ? 'bg-[#D4AF37] text-zinc-950 border-[#D4AF37] shadow-sm animate-pulse'
                                  : 'bg-black/30 text-zinc-400 hover:text-white border-white/10 hover:border-[#D4AF37]/50'
                              }`}
                              title={activeSingleAudioId === item.id ? "Pausar audio" : "Reproducir audio litúrgico"}
                              aria-label={activeSingleAudioId === item.id ? "Pausar audio" : "Reproducir audio litúrgico"}
                            >
                              {activeSingleAudioId === item.id ? <Pause size={12} /> : <Headphones size={12} />}
                            </button>

                            {/* Micro-botón LAT para alternar solo esta oración */}
                            <button
                              type="button"
                              onClick={() => togglePrayerLatin(item.id)}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wider transition-colors cursor-pointer border ${
                                latinActive 
                                  ? 'bg-[#D4AF37] text-zinc-950 font-bold border-[#D4AF37]' 
                                  : 'bg-black/30 text-zinc-400 hover:text-white border-white/10'
                              }`}
                              title="Alternar latín para esta oración"
                            >
                              LAT
                            </button>
                          </div>
                        </div>

                        {prayerData.subtitle && (
                          <span className="text-[11px] font-serif italic text-zinc-400 block mb-2">
                            {prayerData.subtitle}
                          </span>
                        )}

                        <p className="text-base sm:text-xl font-serif leading-relaxed text-[#F3EFE6] select-text whitespace-pre-line">
                          {prayerData.content}
                        </p>
                      </article>
                    );
                  }

                  // Oraciones auxiliares incorporadas (Ofrecimiento, Santo Patrono, Examen, Descanso, Salmo 91, Advocación Mariana)
                  const builtin = getBuiltinPrayerData(item.id);
                  if (builtin) {
                    return (
                      <article key={item.id} className="border-b border-white/5 pb-7 last:border-b-0">
                        <div className={`flex items-center gap-2 ${builtin.colorClass} text-sm sm:text-base font-serif font-bold uppercase tracking-wider mb-2.5`}>
                          <span>☩</span>
                          <h3>{builtin.title}</h3>
                        </div>
                        <p className="text-base sm:text-xl font-serif leading-relaxed text-[#F3EFE6] select-text whitespace-pre-line">
                          {builtin.content}
                        </p>
                        <span className={`block mt-2 text-xs font-serif ${builtin.colorClass} font-semibold`}>
                          {texts.amen}
                        </span>
                      </article>
                    );
                  }

                  return null;
                })
              ) : (
                <div className="py-14 text-center text-zinc-400 font-serif">
                  <BookOpen size={40} className="mx-auto text-zinc-600 mb-3" />
                  <p className="text-sm">No hay oraciones activadas en esta rutina.</p>
                  <button
                    type="button"
                    onClick={() => setViewTab('configure')}
                    className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-xs font-serif text-[#D4AF37] hover:bg-[#D4AF37]/30 transition-all cursor-pointer"
                  >
                    <Settings2 size={14} />
                    <span>Configurar mi Devocionario</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════════════
              2. VISTA: CATÁLOGO DE ORACIONES DEL CATECISMO (12 Oraciones)
             ══════════════════════════════════════════════════════════════════ */}
          {viewTab === 'catechism' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="border-b border-white/10 pb-3">
                <h3 className="text-base sm:text-lg font-serif font-bold text-[#D4AF37]">
                  {texts.catechismTitle}
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5 font-serif">
                  {texts.catechismSubtitle}
                </p>
              </div>

              <div className="space-y-4">
                {CATECHISM_PRAYERS.map((prayer) => {
                  const latinActive = isPrayerInLatin(prayer.id);
                  const pData = getCatechismPrayerData(prayer.id, locale, latinActive);
                  const inMorning = Boolean(config.morning[prayer.id]);
                  const inNight = Boolean(config.night[prayer.id]);

                  return (
                    <div 
                      key={prayer.id}
                      className="bg-[#27272A]/70 border border-white/10 hover:border-[#D4AF37]/40 rounded-2xl p-4 transition-all space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold flex items-center justify-center shrink-0">
                              {prayer.order}
                            </span>
                            <h4 className="text-sm sm:text-base font-serif font-bold text-zinc-100">
                              {pData?.title || prayer.canonical_name}
                            </h4>
                          </div>
                          <span className="text-[11px] font-serif italic text-zinc-400 block mt-0.5 ml-7">
                            {prayer.latin_name}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handlePlayCatechismAudio(prayer.id, pData?.title || prayer.canonical_name, latinActive)}
                            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                              activeSingleAudioId === prayer.id
                                ? 'bg-[#D4AF37] text-zinc-950 border-[#D4AF37] shadow-sm animate-pulse'
                                : 'bg-black/40 text-zinc-400 hover:text-white border-white/10 hover:border-[#D4AF37]/50'
                            }`}
                            title={activeSingleAudioId === prayer.id ? "Pausar audio" : "Reproducir audio litúrgico"}
                            aria-label={activeSingleAudioId === prayer.id ? "Pausar audio" : "Reproducir audio litúrgico"}
                          >
                            {activeSingleAudioId === prayer.id ? <Pause size={12} /> : <Headphones size={12} />}
                          </button>

                          {/* Botón LAT de la tarjeta */}
                          <button
                            type="button"
                            onClick={() => togglePrayerLatin(prayer.id)}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wider transition-colors cursor-pointer border shrink-0 ${
                              latinActive 
                                ? 'bg-[#D4AF37] text-zinc-950 font-bold border-[#D4AF37]' 
                                : 'bg-black/40 text-zinc-400 hover:text-white border-white/10'
                            }`}
                          >
                            LAT
                          </button>
                        </div>
                      </div>

                      {/* Texto de la oración */}
                      <p className="text-xs sm:text-sm font-serif leading-relaxed text-zinc-300 bg-black/25 p-3 rounded-xl border border-white/5 whitespace-pre-line">
                        {pData?.content}
                      </p>

                      {/* Botones de acción rápida: + Mañana / + Noche */}
                      <div className="flex items-center justify-end gap-2 pt-1 border-t border-white/5">
                        <button
                          type="button"
                          onClick={() => handleTogglePrayer('morning', prayer.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-serif font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                            inMorning
                              ? 'bg-[#D4AF37] text-zinc-950 shadow-sm'
                              : 'bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300'
                          }`}
                        >
                          {inMorning ? <Check size={13} strokeWidth={2.5} /> : <Plus size={13} />}
                          <span>{inMorning ? texts.removeMorningBtn : texts.addMorningBtn}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleTogglePrayer('night', prayer.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-serif font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                            inNight
                              ? 'bg-indigo-900 border border-indigo-400/50 text-indigo-100 shadow-sm'
                              : 'bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300'
                          }`}
                        >
                          {inNight ? <Check size={13} strokeWidth={2.5} /> : <Plus size={13} />}
                          <span>{inNight ? texts.removeNightBtn : texts.addNightBtn}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════════════════════════════
              3. VISTA: CONFIGURAR MI DEVOCIONARIO (Checklist integral)
             ══════════════════════════════════════════════════════════════════ */}
          {viewTab === 'configure' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div>
                <h3 className="text-base sm:text-lg font-serif font-bold text-[#D4AF37]">
                  {texts.manageTitle}
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5 font-serif">
                  Activa o desactiva con un toque las oraciones para cada momento sagrado.
                </p>
              </div>

              {/* Sección Mañana */}
              <div className="bg-[#27272A]/70 border border-[#D4AF37]/30 rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-wider text-[#D4AF37]">
                  <Sun size={15} />
                  <span>{texts.morningRoutine}</span>
                </div>

                {/* 1. SECCIÓN DESTACADA: MIS DEVOCIONES DEL ALTAR */}
                <div className="bg-[#18181B] border border-[#D4AF37]/40 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-serif font-bold text-[#D4AF37] uppercase tracking-wide">
                      {texts.altarDevotionsTitle}
                    </span>
                  </div>
                  <p className="text-[11px] font-serif text-zinc-400 leading-snug">
                    {texts.altarDevotionsSubtitle}
                  </p>

                  <div className="space-y-2 pt-1">
                    {/* Santo Patrono */}
                    <label className="flex items-center gap-3 p-2.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/5 cursor-pointer transition-all">
                      <input
                        type="checkbox"
                        checked={config.morning.patron_saint !== false}
                        onChange={() => handleTogglePrayer('morning', 'patron_saint')}
                        className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-mono uppercase text-[#D4AF37] block font-semibold">
                          {texts.patronDevotionLabel}
                        </span>
                        <span className="text-xs sm:text-sm font-serif font-bold text-zinc-100 block leading-snug">
                          {texts.morningPrayers.patron_saint.titleTemplate.replace("{name}", activePatronTitle)}
                        </span>
                      </div>
                    </label>

                    {/* Advocación Mariana */}
                    <label className="flex items-center gap-3 p-2.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/5 cursor-pointer transition-all">
                      <input
                        type="checkbox"
                        checked={config.morning.marian_devotion !== false}
                        onChange={() => handleTogglePrayer('morning', 'marian_devotion')}
                        className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-mono uppercase text-[#D4AF37] block font-semibold">
                          {texts.marianDevotionLabel}
                        </span>
                        <span className="text-xs sm:text-sm font-serif font-bold text-zinc-100 block leading-snug">
                          {texts.nightPrayers.marian_devotion.titleTemplate.replace("{name}", activeMarianTitle)}
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* 2. ORACIONES TRADICIONALES Y DEL CATECISMO */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-serif uppercase tracking-wider text-zinc-400 font-semibold block px-1">
                    {texts.catechismTitle}
                  </span>

                  {/* Ofrecimiento del Día */}
                  <label className="flex items-center gap-3 p-2 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 cursor-pointer transition-all">
                    <input
                      type="checkbox"
                      checked={Boolean(config.morning.morning_offering)}
                      onChange={() => handleTogglePrayer('morning', 'morning_offering')}
                      className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                    />
                    <span className="text-xs sm:text-sm font-serif text-zinc-200">
                      {texts.morningPrayers.morning_offering.title}
                    </span>
                  </label>

                  {/* Oraciones del Catecismo disponibles para la mañana */}
                  {CATECHISM_PRAYERS.map((p) => {
                    const isChecked = Boolean(config.morning[p.id]);
                    const pData = getCatechismPrayerData(p.id, locale, false);
                    return (
                      <label 
                        key={`m_${p.id}`} 
                        className="flex items-center gap-3 p-2 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 cursor-pointer transition-all"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleTogglePrayer('morning', p.id)}
                          className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                        />
                        <div className="flex items-center justify-between flex-1 min-w-0">
                          <span className="text-xs sm:text-sm font-serif text-zinc-200 truncate">
                            {pData?.title || p.canonical_name}
                          </span>
                          <span className="text-[10px] font-serif italic text-zinc-500 shrink-0 ml-2">
                            {p.latin_name}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Sección Noche */}
              <div className="bg-[#27272A]/70 border border-indigo-400/30 rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-wider text-indigo-300">
                  <Moon size={15} />
                  <span>{texts.nightRoutine}</span>
                </div>

                {/* 1. SECCIÓN DESTACADA: MIS DEVOCIONES DEL ALTAR */}
                <div className="bg-[#18181B] border border-indigo-400/40 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-serif font-bold text-indigo-300 uppercase tracking-wide">
                      {texts.altarDevotionsTitle}
                    </span>
                  </div>
                  <p className="text-[11px] font-serif text-zinc-400 leading-snug">
                    {texts.altarDevotionsSubtitle}
                  </p>

                  <div className="space-y-2 pt-1">
                    {/* Santo Patrono */}
                    <label className="flex items-center gap-3 p-2.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/5 cursor-pointer transition-all">
                      <input
                        type="checkbox"
                        checked={config.night.patron_saint !== false}
                        onChange={() => handleTogglePrayer('night', 'patron_saint')}
                        className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-mono uppercase text-[#D4AF37] block font-semibold">
                          {texts.patronDevotionLabel}
                        </span>
                        <span className="text-xs sm:text-sm font-serif font-bold text-zinc-100 block leading-snug">
                          {texts.morningPrayers.patron_saint.titleTemplate.replace("{name}", activePatronTitle)}
                        </span>
                      </div>
                    </label>

                    {/* Advocación Mariana */}
                    <label className="flex items-center gap-3 p-2.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/5 cursor-pointer transition-all">
                      <input
                        type="checkbox"
                        checked={config.night.marian_devotion !== false}
                        onChange={() => handleTogglePrayer('night', 'marian_devotion')}
                        className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-mono uppercase text-indigo-300 block font-semibold">
                          {texts.marianDevotionLabel}
                        </span>
                        <span className="text-xs sm:text-sm font-serif font-bold text-zinc-100 block leading-snug">
                          {texts.nightPrayers.marian_devotion.titleTemplate.replace("{name}", activeMarianTitle)}
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* 2. ORACIONES TRADICIONALES Y DEL CATECISMO */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-serif uppercase tracking-wider text-zinc-400 font-semibold block px-1">
                    {texts.catechismTitle}
                  </span>

                  {/* Breve Examen de Conciencia */}
                  <label className="flex items-center gap-3 p-2 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 cursor-pointer transition-all">
                    <input
                      type="checkbox"
                      checked={Boolean(config.night.examination_conscience)}
                      onChange={() => handleTogglePrayer('night', 'examination_conscience')}
                      className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                    />
                    <span className="text-xs sm:text-sm font-serif text-zinc-200">
                      {texts.nightPrayers.examination_conscience.title}
                    </span>
                  </label>

                  {/* Oración de Descanso */}
                  <label className="flex items-center gap-3 p-2 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 cursor-pointer transition-all">
                    <input
                      type="checkbox"
                      checked={Boolean(config.night.night_rest)}
                      onChange={() => handleTogglePrayer('night', 'night_rest')}
                      className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                    />
                    <span className="text-xs sm:text-sm font-serif text-zinc-200">
                      {texts.nightPrayers.night_rest.title}
                    </span>
                  </label>

                  {/* Salmo 91 */}
                  <label className="flex items-center gap-3 p-2 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 cursor-pointer transition-all">
                    <input
                      type="checkbox"
                      checked={Boolean(config.night.psalm_91)}
                      onChange={() => handleTogglePrayer('night', 'psalm_91')}
                      className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                    />
                    <span className="text-xs sm:text-sm font-serif text-zinc-200">
                      {texts.nightPrayers.psalm_91.title}
                    </span>
                  </label>

                  {/* Oraciones del Catecismo disponibles para la noche */}
                  {CATECHISM_PRAYERS.map((p) => {
                    const isChecked = Boolean(config.night[p.id]);
                    const pData = getCatechismPrayerData(p.id, locale, false);
                    return (
                      <label 
                        key={`n_${p.id}`} 
                        className="flex items-center gap-3 p-2 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 cursor-pointer transition-all"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleTogglePrayer('night', p.id)}
                          className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                        />
                        <div className="flex items-center justify-between flex-1 min-w-0">
                          <span className="text-xs sm:text-sm font-serif text-zinc-200 truncate">
                            {pData?.title || p.canonical_name}
                          </span>
                          <span className="text-[10px] font-serif italic text-zinc-500 shrink-0 ml-2">
                            {p.latin_name}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Recordatorios de Notificación de Oración */}
              <div className="bg-[#27272A]/70 border border-[#D4AF37]/30 rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-wider text-[#D4AF37]">
                  <Bell size={15} />
                  <span>Recordatorios de Oración de la App</span>
                </div>
                <p className="text-xs text-zinc-300 font-serif leading-relaxed">
                  Recibe una alerta suave y solemne en tu dispositivo a la hora que elijas para tu oración diaria.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setReminderModalTarget('devotional_morning')}
                    className="py-2.5 px-3 rounded-xl bg-black/30 hover:bg-[#D4AF37]/15 border border-white/10 hover:border-[#D4AF37]/40 text-xs font-serif text-zinc-200 hover:text-[#D4AF37] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sun size={14} className="text-[#D4AF37]" />
                    <span>🔔 Hora Mañana</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setReminderModalTarget('devotional_evening')}
                    className="py-2.5 px-3 rounded-xl bg-black/30 hover:bg-[#D4AF37]/15 border border-white/10 hover:border-[#D4AF37]/40 text-xs font-serif text-zinc-200 hover:text-[#D4AF37] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Moon size={14} className="text-indigo-400" />
                    <span>🔔 Hora Noche</span>
                  </button>
                </div>
              </div>

              {/* Botón para ir al Santoral */}
              <div className="pt-1">
                <Link
                  href={`/${locale}/santoral`}
                  onClick={onClose}
                  className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-serif text-[#D4AF37] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ExternalLink size={14} />
                  <span>{texts.goToSaintsBtn}</span>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Pie del Lector */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-white/10 bg-[#1f1f23] flex items-center justify-between gap-3">
          <span className="text-[11px] font-serif text-zinc-400">
            LumenPax • Catecismo & Devocionario
          </span>
          <button
            type="button"
            onClick={() => {
              try {
                const list = getReminders();
                const targetType = activeRoutine === 'morning' ? 'devotional_morning' : 'devotional_evening';
                const match = list.find(r => r.type === targetType && r.enabled);
                if (match) {
                  markReminderDayCompleted(match.id);
                }
              } catch {
                // Recordatorio no disponible o permiso omitido
              }
              handleClose();
            }}
            className="py-2 px-4 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/40 text-xs font-serif text-[#D4AF37] transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Check size={14} />
            <span>Concluir Oración</span>
          </button>
        </div>

        {/* Modal de Recordatorio para Devocionario */}
        {reminderModalTarget && (
          <ReminderConsentModal
            isOpen={Boolean(reminderModalTarget)}
            onClose={() => setReminderModalTarget(null)}
            type={reminderModalTarget}
            title={reminderModalTarget === 'devotional_morning' ? 'Oración de la Mañana' : 'Oración de la Noche'}
            defaultTime={reminderModalTarget === 'devotional_morning' ? '07:30' : '20:30'}
            totalDays={-1}
            locale={locale}
            onSuccess={() => triggerToast("Recordatorio configurado")}
          />
        )}

        {/* Bottom Sheet Pedagógico: Oración en Comunidad Coral */}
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
                  El acompañamiento coral continuo y en segundo plano (incluso con la pantalla bloqueada) para el devocionario y las oraciones del Catecismo es sostenido por la comunión fraterna de los Custodios de LumenPax.
                </p>
                <p className="text-xs text-[#A1A1AA] leading-relaxed font-sans">
                  Puedes acceder a este modo asumiendo un compromiso de Custodio en tu santuario o canjeando una Llave Fraterna o Parroquial entregada por un familiar o sacerdote.
                </p>
              </div>

              <div className="pt-2 flex flex-col gap-2.5">
                <Link
                  href={`/${locale}/ajustes`}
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
      </div>
    </div>
  );
}
