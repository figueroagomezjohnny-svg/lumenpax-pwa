"use client";

import React, { useState, useEffect } from "react";
import { 
  X, 
  Sun, 
  Moon, 
  Settings2, 
  Check, 
  BookOpen, 
  ChevronLeft, 
  ExternalLink,
  Sparkles,
  ShieldCheck,
  Scroll,
  Plus,
  Bell
} from "lucide-react";
import Link from "next/link";
import ReminderConsentModal from "./ReminderConsentModal";
import { getReminders, markReminderDayCompleted } from "@/lib/PrayerReminders";
import { triggerSilentPreferencesBackup, ALTAR_RESTORED_EVENT } from "@/lib/altarSync";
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
import { formatSaintTitle } from "@/lib/saints";

interface DevocionarioModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'morning' | 'night';
  locale?: string;
  patronTitle?: string;
  patronPrayer?: string | null;
  marianTitle?: string;
  marianPrayer?: string | null;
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
}: DevocionarioModalProps) {
  const [activeRoutine, setActiveRoutine] = useState<'morning' | 'night'>(initialMode);
  const [viewTab, setViewTab] = useState<'reader' | 'catechism' | 'configure'>('reader');
  const [globalLatin, setGlobalLatin] = useState(false);
  const [latinOverrides, setLatinOverrides] = useState<Record<string, boolean>>({});
  const [config, setConfig] = useState<DevocionarioConfig>(DEFAULT_DEVOCIONARIO_CONFIG);
  const [showToast, setShowToast] = useState<string | null>(null);
  const [reminderModalTarget, setReminderModalTarget] = useState<'devotional_morning' | 'devotional_evening' | null>(null);

  const texts = DEVOCIONARIO_TEXTS[locale] || DEVOCIONARIO_TEXTS.es;

  useEffect(() => {
    if (isOpen) {
      setActiveRoutine(initialMode);
      setViewTab('reader');
      setConfig(getDevocionarioConfig());
      setLatinOverrides({});
    }

    const onRestored = () => {
      setConfig(getDevocionarioConfig());
    };
    window.addEventListener(ALTAR_RESTORED_EVENT, onRestored);
    return () => window.removeEventListener(ALTAR_RESTORED_EVENT, onRestored);
  }, [isOpen, initialMode]);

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

  const formattedPatronTitle = formatSaintTitle(patronTitle || texts.patronFallbackTitle, locale);
  const formattedMarianTitle = formatSaintTitle(marianTitle || texts.marianFallbackTitle, locale);

  const isMorning = activeRoutine === 'morning';

  // Orden canónico de lectura para la mañana
  const morningSequence = [
    { type: 'catechism', id: 'signum_crucis' },
    { type: 'builtin', id: 'morning_offering' },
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
    { type: 'builtin', id: 'patron_saint' },
  ];

  // Orden canónico de lectura para la noche
  const nightSequence = [
    { type: 'catechism', id: 'signum_crucis' },
    { type: 'catechism', id: 'act_of_contrition' },
    { type: 'builtin', id: 'examination_conscience' },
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
    { type: 'builtin', id: 'marian_devotion' },
  ];

  const currentSequence = isMorning ? morningSequence : nightSequence;
  const currentConfig = isMorning ? config.morning : config.night;

  // Filtrar las oraciones activas
  const activePrayers = currentSequence.filter(item => Boolean(currentConfig[item.id]));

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
        {/* Cabecera Sagrada */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#1f1f23]">
          <div className="flex items-center gap-2.5 min-w-0">
            {isMorning ? (
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-amber-500/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
                <Sun size={18} className="text-[#D4AF37] animate-pulse" />
              </div>
            ) : (
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-indigo-300 shrink-0">
                <Moon size={18} className="text-indigo-300" />
              </div>
            )}
            <div className="min-w-0">
              <h2 id="devocionario-title" className="text-sm sm:text-base font-serif font-bold text-[#D4AF37] leading-tight truncate">
                {isMorning ? texts.morningTitle : texts.nightTitle}
              </h2>
              <span className="text-[10px] sm:text-[11px] font-sans tracking-wide text-zinc-400 block truncate">
                {isMorning ? texts.morningSubtitle : texts.nightSubtitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Conmutador global de Latín [ LAT ] */}
            <button
              type="button"
              onClick={() => {
                const nextVal = !globalLatin;
                setGlobalLatin(nextVal);
                setLatinOverrides({});
                triggerToast(nextVal ? "Modo Latín activado" : "Idioma local restaurado");
              }}
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-mono font-bold tracking-wider transition-all cursor-pointer ${
                globalLatin
                  ? "bg-[#D4AF37] text-zinc-950 border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                  : "bg-white/5 hover:bg-white/10 border-white/15 text-zinc-300 hover:text-[#D4AF37]"
              }`}
              title="Conmutar oraciones en Latín"
            >
              LAT
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label={texts.closeBtn}
            >
              <X size={18} />
            </button>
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
                  if (item.id === 'morning_offering') {
                    return (
                      <article key={item.id} className="border-b border-white/5 pb-7 last:border-b-0">
                        <div className="flex items-center gap-2 text-[#D4AF37] text-sm sm:text-base font-serif font-bold uppercase tracking-wider mb-2.5">
                          <span>☩</span>
                          <h3>{texts.morningPrayers.morning_offering.title}</h3>
                        </div>
                        <p className="text-base sm:text-xl font-serif leading-relaxed text-[#F3EFE6] select-text whitespace-pre-line">
                          {texts.morningPrayers.morning_offering.content}
                        </p>
                        <span className="block mt-2 text-xs font-serif text-[#D4AF37] font-semibold">
                          {texts.amen}
                        </span>
                      </article>
                    );
                  }

                  if (item.id === 'patron_saint') {
                    return (
                      <article key={item.id} className="border-b border-white/5 pb-7 last:border-b-0">
                        <div className="flex items-center gap-2 text-[#D4AF37] text-sm sm:text-base font-serif font-bold uppercase tracking-wider mb-2.5">
                          <span>☩</span>
                          <h3>{texts.morningPrayers.patron_saint.titleTemplate.replace("{name}", formattedPatronTitle)}</h3>
                        </div>
                        <p className="text-base sm:text-xl font-serif leading-relaxed text-[#F3EFE6] select-text whitespace-pre-line">
                          {patronPrayer || texts.morningPrayers.patron_saint.defaultContent}
                        </p>
                        <span className="block mt-2 text-xs font-serif text-[#D4AF37] font-semibold">
                          {texts.amen}
                        </span>
                      </article>
                    );
                  }

                  if (item.id === 'examination_conscience') {
                    return (
                      <article key={item.id} className="border-b border-white/5 pb-7 last:border-b-0">
                        <div className="flex items-center gap-2 text-indigo-300 text-sm sm:text-base font-serif font-bold uppercase tracking-wider mb-2.5">
                          <span>☩</span>
                          <h3>{texts.nightPrayers.examination_conscience.title}</h3>
                        </div>
                        <p className="text-base sm:text-xl font-serif leading-relaxed text-[#F3EFE6] select-text whitespace-pre-line">
                          {texts.nightPrayers.examination_conscience.content}
                        </p>
                        <span className="block mt-2 text-xs font-serif text-indigo-300 font-semibold">
                          {texts.amen}
                        </span>
                      </article>
                    );
                  }

                  if (item.id === 'night_rest') {
                    return (
                      <article key={item.id} className="border-b border-white/5 pb-7 last:border-b-0">
                        <div className="flex items-center gap-2 text-indigo-300 text-sm sm:text-base font-serif font-bold uppercase tracking-wider mb-2.5">
                          <span>☩</span>
                          <h3>{texts.nightPrayers.night_rest.title}</h3>
                        </div>
                        <p className="text-base sm:text-xl font-serif leading-relaxed text-[#F3EFE6] select-text whitespace-pre-line">
                          {texts.nightPrayers.night_rest.content}
                        </p>
                        <span className="block mt-2 text-xs font-serif text-indigo-300 font-semibold">
                          {texts.amen}
                        </span>
                      </article>
                    );
                  }

                  if (item.id === 'psalm_91') {
                    return (
                      <article key={item.id} className="border-b border-white/5 pb-7 last:border-b-0">
                        <div className="flex items-center gap-2 text-indigo-300 text-sm sm:text-base font-serif font-bold uppercase tracking-wider mb-2.5">
                          <span>☩</span>
                          <h3>{texts.nightPrayers.psalm_91.title}</h3>
                        </div>
                        <p className="text-base sm:text-xl font-serif leading-relaxed text-[#F3EFE6] select-text whitespace-pre-line">
                          {texts.nightPrayers.psalm_91.content}
                        </p>
                        <span className="block mt-2 text-xs font-serif text-indigo-300 font-semibold">
                          {texts.amen}
                        </span>
                      </article>
                    );
                  }

                  if (item.id === 'marian_devotion') {
                    return (
                      <article key={item.id} className="border-b border-white/5 pb-7 last:border-b-0">
                        <div className="flex items-center gap-2 text-indigo-300 text-sm sm:text-base font-serif font-bold uppercase tracking-wider mb-2.5">
                          <span>☩</span>
                          <h3>{texts.nightPrayers.marian_devotion.titleTemplate.replace("{name}", formattedMarianTitle)}</h3>
                        </div>
                        <p className="text-base sm:text-xl font-serif leading-relaxed text-[#F3EFE6] select-text whitespace-pre-line">
                          {marianPrayer || texts.nightPrayers.marian_devotion.defaultContent}
                        </p>
                        <span className="block mt-2 text-xs font-serif text-indigo-300 font-semibold">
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
              <div className="bg-[#27272A]/70 border border-[#D4AF37]/30 rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-wider text-[#D4AF37]">
                  <Sun size={15} />
                  <span>{texts.morningRoutine}</span>
                </div>

                <div className="space-y-1.5">
                  {/* Oración al Santo Patrono */}
                  <label className="flex items-center gap-3 p-2 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 cursor-pointer transition-all">
                    <input
                      type="checkbox"
                      checked={Boolean(config.morning.patron_saint)}
                      onChange={() => handleTogglePrayer('morning', 'patron_saint')}
                      className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                    />
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-serif font-bold text-[#D4AF37] block truncate">
                        {texts.morningPrayers.patron_saint.titleTemplate.replace("{name}", formattedPatronTitle)}
                      </span>
                    </div>
                  </label>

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
              <div className="bg-[#27272A]/70 border border-indigo-400/30 rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-serif font-bold uppercase tracking-wider text-indigo-300">
                  <Moon size={15} />
                  <span>{texts.nightRoutine}</span>
                </div>

                <div className="space-y-1.5">
                  {/* Oración a la Advocación Mariana */}
                  <label className="flex items-center gap-3 p-2 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 cursor-pointer transition-all">
                    <input
                      type="checkbox"
                      checked={Boolean(config.night.marian_devotion)}
                      onChange={() => handleTogglePrayer('night', 'marian_devotion')}
                      className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                    />
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-serif font-bold text-indigo-300 block truncate">
                        {texts.nightPrayers.marian_devotion.titleTemplate.replace("{name}", formattedMarianTitle)}
                      </span>
                    </div>
                  </label>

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
              } catch (e) {
                console.warn(e);
              }
              onClose();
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
      </div>
    </div>
  );
}
