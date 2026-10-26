"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  Sun,
  Moon,
  Settings2,
  Check,
  BookOpen,
  Headphones,
  Pause,
  Sparkles,
  X,
  ArrowRight,
  Shield,
} from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { 
  DevocionarioConfig, 
  getDevocionarioConfig, 
  saveDevocionarioConfig, 
  DEVOCIONARIO_TEXTS,
  DEFAULT_DEVOCIONARIO_CONFIG
} from "@/lib/devocionario";
import { 
  CATECHISM_PRAYERS, 
  getCatechismPrayerData, 
  CatechismPrayer 
} from "@/lib/catechismPrayers";
import { nextAvailableAudio, markAudioMissing, type PrayerAudioKey } from "@/lib/audioMap";
import { markReminderDayCompleted } from "@/lib/PrayerReminders";
import { formatSaintTitle } from "@/lib/saints";
import { REFUGE_PSALMS, type RefugePsalm } from "@/lib/prayers";
import { ui } from "@/lib/ui";

export type DevocionarioRoutine = "morning" | "night" | "psalms";

interface DevocionarioClientProps {
  locale: string;
  initialMode: DevocionarioRoutine;
  dict?: Record<string, Record<string, string>>;
}

export default function DevocionarioClient({
  locale = "es",
  initialMode = "morning",
  dict
}: DevocionarioClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const turnoQuery = searchParams.get("turno");

  const [activeRoutine, setActiveRoutine] = useState<DevocionarioRoutine>(
    turnoQuery === "salmos" || turnoQuery === "psalms" || (!turnoQuery && initialMode === "psalms")
      ? "psalms"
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
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Audio choral acompañado
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [currentAudioIndex, setCurrentAudioIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Devociones de usuario
  const [patronTitle, setPatronTitle] = useState("Santo Patrono");
  const [patronPrayer, setPatronPrayer] = useState<string | null>(null);
  const [marianTitle, setMarianTitle] = useState("Santísima Virgen María");
  const [marianPrayer, setMarianPrayer] = useState<string | null>(null);

  const texts = DEVOCIONARIO_TEXTS[locale] || DEVOCIONARIO_TEXTS.es;
  const isMorning = activeRoutine === "morning";

  // Cargar configuración de localStorage
  useEffect(() => {
    setConfig(getDevocionarioConfig());
    try {
      const savedFont = localStorage.getItem("lumenpax_prayer_font_size");
      if (savedFont !== null) {
        const parsed = parseInt(savedFont, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 3) {
          setFontSizeLevel(parsed);
        }
      }

      const rawP = localStorage.getItem("patron_saint");
      if (rawP) {
        const p = JSON.parse(rawP);
        if (p.title) setPatronTitle(p.title);
        if (p.prayer) setPatronPrayer(p.prayer);
      }

      const rawM = localStorage.getItem("marian_devotion");
      if (rawM) {
        const m = JSON.parse(rawM);
        if (m.title) setMarianTitle(m.title);
        if (m.prayer) setMarianPrayer(m.prayer);
      }
    } catch {
      // Ignorar fallos de modo incógnito
    }
  }, []);

  // Actualizar modo si cambia el query param externamente
  useEffect(() => {
    if (turnoQuery === "salmos" || turnoQuery === "psalms") {
      setActiveRoutine("psalms");
    } else if (turnoQuery === "noche" || turnoQuery === "night") {
      setActiveRoutine("night");
    } else if (turnoQuery === "manana" || turnoQuery === "morning") {
      setActiveRoutine("morning");
    }
  }, [turnoQuery]);

  // Cambiar rutina y sincronizar URL
  const switchRoutine = (newRoutine: DevocionarioRoutine) => {
    setActiveRoutine(newRoutine);
    setCurrentAudioIndex(0);
    setIsPlayingAudio(false);
    setIsCompleted(false);
    const paramVal = newRoutine === "morning" ? "manana" : newRoutine === "night" ? "noche" : "salmos";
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

  const isPrayerInLatin = (id: string) => {
    if (typeof latinOverrides[id] === "boolean") return latinOverrides[id];
    return globalLatin;
  };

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
      { id: "veni_sancte_spiritus", audioKey: "veni_sancte_spiritus" }
    ];

    coreIds.forEach(({ id, audioKey }) => {
      if (routine[id]) {
        list.push({ id, type: "catechism", audioKey });
      }
    });

    // 4. Intercesores
    if (routine.patron_saint) {
      list.push({ id: "patron_saint", type: "builtin" });
    }
    if (routine.marian_devotion) {
      list.push({ id: "marian_devotion", type: "builtin" });
    }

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
      return;
    }

    const currentItem = activePrayers[currentAudioIndex];
    if (!currentItem || !currentItem.audioKey) {
      if (currentAudioIndex < activePrayers.length - 1) {
        setCurrentAudioIndex((prev) => prev + 1);
      } else {
        setIsPlayingAudio(false);
      }
      return;
    }

    const isLatin = isPrayerInLatin(currentItem.id);
    const audioLocale = isLatin ? "la" : locale;
    const audioKey = currentItem.audioKey;

    const giveUp = () => {
      if (cancelled) return;
      if (currentAudioIndex < activePrayers.length - 1) {
        setCurrentAudioIndex((prev) => prev + 1);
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
        giveUp();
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
    };
  }, [isPlayingAudio, currentAudioIndex, activePrayers, locale, globalLatin, latinOverrides, isMorning, texts, activeRoutine]);

  const handleToggleAccompanied = () => {
    let isCustodio = false;
    if (typeof window !== "undefined") {
      try {
        isCustodio =
          localStorage.getItem("lumenpax_is_custodio") === "true" ||
          Boolean(localStorage.getItem("lumenpax_custodio_key"));
      } catch {
        isCustodio = false;
      }
    }
    if (!isCustodio && !isPlayingAudio) {
      setShowAccompaniedModal(true);
      return;
    }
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
        ? "✦ Salmos de Refugio completados. Bajo el amparo del Altísimo estás seguro. ✦"
        : "✦ Oración consagrada en el Altar. La paz del Señor quede contigo. ✦"
    );
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Guardar configuración modificada
  const togglePrayerInConfig = (prayerId: string) => {
    if (activeRoutine === "psalms") return;
    const routineKey: "morning" | "night" = activeRoutine;
    const current = config[routineKey] || {};
    const updatedRoutine = {
      ...current,
      [prayerId]: !current[prayerId]
    };
    const newConfig: DevocionarioConfig = {
      ...config,
      [routineKey]: updatedRoutine
    };
    saveDevocionarioConfig(newConfig);
    setConfig(newConfig);
  };

  const formattedPatronTitle = formatSaintTitle(patronTitle, locale);
  const formattedMarianTitle = formatSaintTitle(marianTitle, locale);

  return (
    <main className="min-h-[100dvh] supports-[-webkit-touch-callout:none]:min-h-[-webkit-fill-available] flex flex-col w-full bg-[#FDFBF7] dark:bg-[#121214] text-text-main font-sans transition-colors duration-300 pb-36 [-webkit-overflow-scrolling:touch]">
      <audio ref={audioRef} preload="none" className="hidden" />

      {/* ══════════════════════════════════════════════════════════════════
          1. HEADER PRINCIPAL DEL DEVOCIONARIO
         ══════════════════════════════════════════════════════════════════ */}
      <header className="sticky top-0 z-40 bg-[#FDFBF7]/90 dark:bg-[#121214]/90 backdrop-blur-md border-b border-black/10 dark:border-white/10 px-4 py-3">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
          {/* Botón Volver al Altar */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-1.5 text-xs font-serif font-semibold text-[#78540B] dark:text-[#D4AF37] hover:opacity-80 transition-opacity px-2.5 py-1.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30"
          >
            <ChevronLeft size={16} />
            <span>Altar</span>
          </Link>

          {/* Título Central */}
          <div className="text-center min-w-0 flex-1">
            <h1 className="font-serif text-base font-bold text-zinc-900 dark:text-zinc-100 truncate">
              {activeRoutine === "psalms" ? ui(locale, 'refuge_psalms') : isMorning ? texts.morningTitle : texts.nightTitle}
            </h1>
            <span className="text-[10px] font-sans tracking-wide text-zinc-500 dark:text-zinc-400 block truncate">
              {activeRoutine === "psalms"
                ? (locale === 'la' ? "Psalmi ad tutelam et fiduciam in Deo" : "5 Salmos de Consuelo, Amparo y Protección")
                : isMorning ? texts.morningSubtitle : texts.nightSubtitle}
            </span>
          </div>

          {/* Herramientas Rápidas (A-/A+, Latín, Audio, Ajustes) */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Control Tamaño de Fuente */}
            <div className="flex items-center bg-black/5 dark:bg-white/5 rounded-lg p-0.5 border border-black/10 dark:border-white/10 text-xs font-serif">
              <button
                type="button"
                onClick={() => handleFontSizeChange(-1)}
                disabled={fontSizeLevel === 0}
                className="px-1.5 py-0.5 disabled:opacity-30 hover:text-[#D4AF37] cursor-pointer"
                title="Reducir tamaño de letra"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => handleFontSizeChange(1)}
                disabled={fontSizeLevel === 3}
                className="px-1.5 py-0.5 disabled:opacity-30 hover:text-[#D4AF37] cursor-pointer font-bold"
                title="Aumentar tamaño de letra"
              >
                A+
              </button>
            </div>

            {/* Alternador Global de Latín */}
            <button
              type="button"
              onClick={() => setGlobalLatin(!globalLatin)}
              className={`px-2 py-1 rounded-lg text-[10px] font-mono tracking-wider transition-colors cursor-pointer border ${
                globalLatin
                  ? "bg-[#D4AF37] text-zinc-950 font-bold border-[#D4AF37]"
                  : "bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border-black/10 dark:border-white/10 hover:text-[#D4AF37]"
              }`}
              title="Alternar latín canónico global"
            >
              LAT
            </button>

            {/* Botón Modo Acompañado Choral */}
            <button
              type="button"
              onClick={handleToggleAccompanied}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                isPlayingAudio
                  ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37] animate-pulse"
                  : "bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border-black/10 dark:border-white/10 hover:text-[#D4AF37]"
              }`}
              title={isPlayingAudio ? "Pausar audio coral" : "Rezar en modo coral acompañado"}
            >
              {isPlayingAudio ? <Pause size={14} /> : <Headphones size={14} />}
            </button>

            {/* Configurar Rutina (Oculto en Salmos) */}
            {activeRoutine !== "psalms" && (
              <button
                type="button"
                onClick={() => setShowConfigModal(true)}
                className="p-1.5 rounded-lg bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border border-black/10 dark:border-white/10 hover:text-[#D4AF37] transition-colors cursor-pointer"
                title="Personalizar oraciones de la rutina"
              >
                <Settings2 size={14} />
              </button>
            )}

            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════════════
          2. SELECTOR DE TURNO (TRÍPTICO MAÑANA / NOCHE / SALMOS)
         ══════════════════════════════════════════════════════════════════ */}
      <div className="max-w-xl mx-auto w-full px-4 pt-4">
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#EAE4D7]/70 dark:bg-[#1c1c1f] border border-black/5 dark:border-white/5 shadow-inner">
          <button
            type="button"
            onClick={() => switchRoutine("morning")}
            className={`py-2 px-2 sm:px-3 rounded-xl flex items-center justify-center gap-1.5 font-serif font-bold text-xs transition-all cursor-pointer ${
              activeRoutine === "morning"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/50 shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            <Sun size={14} className={activeRoutine === "morning" ? "text-amber-500 fill-amber-500/20 shrink-0" : "shrink-0"} />
            <span className="truncate">{texts.morningTitle}</span>
          </button>

          <button
            type="button"
            onClick={() => switchRoutine("night")}
            className={`py-2 px-2 sm:px-3 rounded-xl flex items-center justify-center gap-1.5 font-serif font-bold text-xs transition-all cursor-pointer ${
              activeRoutine === "night"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-indigo-700 dark:text-indigo-300 border border-indigo-400/40 shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            <Moon size={14} className={activeRoutine === "night" ? "text-indigo-400 fill-indigo-400/20 shrink-0" : "shrink-0"} />
            <span className="truncate">{texts.nightTitle}</span>
          </button>

          <button
            type="button"
            onClick={() => switchRoutine("psalms")}
            className={`py-2 px-2 sm:px-3 rounded-xl flex items-center justify-center gap-1.5 font-serif font-bold text-xs transition-all cursor-pointer ${
              activeRoutine === "psalms"
                ? "bg-[#FAF8F5] dark:bg-[#27272A] text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/50 shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            <Shield size={14} className={activeRoutine === "psalms" ? "text-[#D4AF37] fill-[#D4AF37]/20 shrink-0" : "shrink-0"} />
            <span className="truncate">{ui(locale, 'refuge_psalms')}</span>
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="max-w-xl mx-auto w-full px-4 pt-3">
          <div className="p-3 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#78540B] dark:text-[#D4AF37] text-xs font-serif text-center flex items-center justify-center gap-2 animate-in fade-in">
            <Sparkles size={14} />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          3. CUERPO DE LECTURA INMERSIVA DE ORACIONES
         ══════════════════════════════════════════════════════════════════ */}
      <section className="max-w-xl mx-auto w-full px-4 pt-4 space-y-6">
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
                      className={`px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wider transition-colors cursor-pointer border ${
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
                      className={`px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wider transition-colors cursor-pointer border ${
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
                    <span className="text-[10px] uppercase font-bold text-[#78540B] dark:text-[#D4AF37] tracking-wider block mb-0.5">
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
                      <span className="w-5 h-5 rounded-full bg-black/5 dark:bg-[#27272A] border border-[#D4AF37]/30 text-[#78540B] dark:text-[#D4AF37] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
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
                  <h2>{texts.morningPrayers.patron_saint.titleTemplate.replace("{name}", formattedPatronTitle)}</h2>
                </div>
                <p className={`font-serif text-[#1C1917] dark:text-[#F3EFE6] select-text whitespace-pre-line ${fontClasses}`}>
                  {patronPrayer || texts.morningPrayers.patron_saint.defaultContent}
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
                  <h2>{texts.nightPrayers.marian_devotion.titleTemplate.replace("{name}", formattedMarianTitle)}</h2>
                </div>
                <p className={`font-serif text-[#1C1917] dark:text-[#F3EFE6] select-text whitespace-pre-line ${fontClasses}`}>
                  {marianPrayer || texts.nightPrayers.marian_devotion.defaultContent}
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
          <div className="text-center pt-2">
            <Link
              href={`/${locale}/santoral`}
              className="inline-flex items-center gap-1.5 text-xs font-serif text-zinc-500 dark:text-zinc-400 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-colors"
            >
              <BookOpen size={14} />
              <span>Explorar más oraciones en el Santoral →</span>
            </Link>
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

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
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
                      <div className="font-serif font-bold text-sm line-clamp-2 leading-snug">
                        {data?.title || p.canonical_name}
                      </div>
                      <div className="text-[10px] font-mono opacity-70 truncate">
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
              El rezo coral en latín y lenguas vernáculas acompaña tu oración diaria como en un monasterio. Esta función está reservada para los Custodios de LumenPax.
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
    </main>
  );
}
