"use client";

import { useState, useEffect } from "react";
import { X, Heart, ChevronRight, Flame } from "lucide-react";
import { getConfessionGuide } from "@/lib/confession";
import { useScrollLock } from "@/lib/scrollLock";
import { useLocaleDict } from "@/components/DictionaryProvider";
import { formatQuotedDevotionalText } from "@/lib/devotionalTextResolver";

export type ConfessionTab = "examination" | "steps" | "contrition";

interface ConfessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: string;
  initialTab?: ConfessionTab;
  onTabChange?: (tab: ConfessionTab) => void;
}

export default function ConfessionModal({
  isOpen,
  onClose,
  locale,
  initialTab,
  onTabChange,
}: ConfessionModalProps) {
  useScrollLock(isOpen);
  const { dict } = useLocaleDict();
  const cDict = dict.Confession || {};
  const guide = getConfessionGuide(locale);
  const [activeTab, setActiveTab] = useState<ConfessionTab>(initialTab || "examination");
  const [checkedPoints, setCheckedPoints] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialTab) {
      queueMicrotask(() => setActiveTab(initialTab));
    }
  }, [initialTab]);

  const handleSelectTab = (tab: ConfessionTab) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const togglePoint = (key: string) => {
    setCheckedPoints((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const clearChecked = () => {
    setCheckedPoints({});
  };

  return (
    <div
      className="fixed inset-0 z-[160] flex flex-col justify-end md:justify-center md:items-center pointer-events-auto animate-in fade-in duration-200 overscroll-contain"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border-t md:border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-t-3xl md:rounded-2xl w-full max-w-2xl md:mx-auto shadow-2xl flex flex-col max-h-[90dvh] overflow-hidden overscroll-contain animate-in slide-in-from-bottom-full md:slide-in-from-bottom-0 md:zoom-in-95 duration-200">
        {/* Cabecera Litúrgica */}
        <div className="p-5 sm:p-6 border-b border-[#D6CFC2] dark:border-zinc-800 bg-[#F3EFE6]/60 dark:bg-[#18181B]">
          <div className="flex items-start justify-between gap-3 w-full mb-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xs uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-1 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/30 inline-flex items-center justify-center gap-1 text-center leading-tight">
                  <span>🕊️</span>
                  <span>{cDict.badge || "Sacramento del Perdón"}</span>
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#111113] dark:text-[#F4F4F5] leading-tight">
                {guide.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] font-serif italic mt-0.5 max-w-xl">
                {guide.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
              aria-label={cDict.close_aria || "Cerrar preparación para la confesión"}
            >
              <X size={18} />
            </button>
          </div>

          {/* Navegación interna tipo píldora */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700">
            <button
              type="button"
              onClick={() => handleSelectTab("examination")}
              className={`py-1.5 px-2 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer break-words leading-tight inline-flex items-center justify-center text-center ${
                activeTab === "examination"
                  ? "bg-[#FDFBF7] dark:bg-[#18181B] text-[#78530D] dark:text-[#E5C158] shadow-sm"
                  : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white"
              }`}
            >
              {cDict.tab_commandments || "10 Mandamientos"}
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab("steps")}
              className={`py-1.5 px-2 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer break-words leading-tight inline-flex items-center justify-center text-center ${
                activeTab === "steps"
                  ? "bg-[#FDFBF7] dark:bg-[#18181B] text-[#78530D] dark:text-[#E5C158] shadow-sm"
                  : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white"
              }`}
            >
              {cDict.tab_steps || "Los 5 Pasos"}
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab("contrition")}
              className={`py-1.5 px-2 rounded-lg text-xs font-serif font-bold transition-all cursor-pointer break-words leading-tight inline-flex items-center justify-center text-center ${
                activeTab === "contrition"
                  ? "bg-[#FDFBF7] dark:bg-[#18181B] text-[#78530D] dark:text-[#E5C158] shadow-sm"
                  : "text-[#4A463F] dark:text-[#D4D4D8] hover:text-[#111113] dark:hover:text-white"
              }`}
            >
              {cDict.tab_contrition || "Acto de Contrición"}
            </button>
          </div>
        </div>

        {/* Contenido con scroll fluido */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 mt-3 pt-4 pb-20 md:pb-6 space-y-4">
          {/* TAB 1: EXAMEN SEGÚN LOS 10 MANDAMIENTOS */}
          {activeTab === "examination" && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-[#4A463F] dark:text-[#D4D4D8] font-serif italic text-sm">
                  {cDict.instruction || "Toca cada falta identificada para recordarla ante el confesor:"}
                </span>
                {Object.values(checkedPoints).some(Boolean) && (
                  <button
                    type="button"
                    onClick={clearChecked}
                    className="text-xs text-[#78530D] dark:text-[#E5C158] hover:underline cursor-pointer font-bold"
                  >
                    {cDict.clear_selection || "Limpiar selección"}
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {guide.commandments.map((item) => (
                  <div
                    key={item.number}
                    className="p-4 sm:p-5 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#D4AF37]/20 border border-[#78530D]/30 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        {item.number}
                      </span>
                      <h4 className="font-serif font-bold text-base sm:text-lg text-[#111113] dark:text-[#F4F4F5]">
                        {item.commandment}
                      </h4>
                    </div>

                    <div className="space-y-1 pl-2 sm:pl-3">
                      {item.points.map((point, pIdx) => {
                        const key = `${item.number}-${pIdx}`;
                        const isChecked = Boolean(checkedPoints[key]);
                        return (
                          <label
                            key={pIdx}
                            className="flex items-start gap-3.5 py-2 cursor-pointer select-none rounded-xl px-2 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => togglePoint(key)}
                              className="w-5 h-5 shrink-0 mt-1 accent-[#78530D] dark:accent-[#D4AF37] rounded cursor-pointer"
                            />
                            <span
                              className={`font-sans text-base sm:text-[17px] font-medium leading-relaxed ${
                                isChecked
                                  ? "text-[#78530D] dark:text-[#E5C158] line-through opacity-80"
                                  : "text-[#111113] dark:text-[#F4F4F5]"
                              }`}
                            >
                              {point}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Botón hacia el Acto de Contrición */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleSelectTab("contrition")}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-serif font-semibold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <span>{cDict.pray_contrition_btn || "Orar el Acto de Contrición"}</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: LOS 5 PASOS PARA UNA BUENA CONFESIÓN */}
          {activeTab === "steps" && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="space-y-3">
                {guide.steps.map((s) => (
                  <div
                    key={s.number}
                    className="p-4 sm:p-5 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 flex items-start gap-3.5"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 text-[#78530D] dark:text-[#E5C158] font-mono text-sm font-bold flex items-center justify-center shrink-0">
                      {s.number}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-base sm:text-lg text-[#111113] dark:text-[#F4F4F5]">
                        {s.title}
                      </h4>
                      <p className="text-sm sm:text-base text-[#4A463F] dark:text-[#D4D4D8] font-serif leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ACTO DE CONTRICIÓN */}
          {activeTab === "contrition" && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="p-5 sm:p-7 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border-2 border-[#D4AF37]/40 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-[#D4AF37]" />
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#78530D] dark:text-[#E5C158] mb-3 flex items-center gap-2">
                  <Flame size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <span>{guide.actOfContritionTitle}</span>
                </h3>
                {formatQuotedDevotionalText(guide.actOfContrition) && (
                  <p className="font-serif italic text-lg leading-relaxed text-[#111113] dark:text-[#F4F4F5] whitespace-pre-line">
                    {formatQuotedDevotionalText(guide.actOfContrition)}
                  </p>
                )}
              </div>

              {/* Mensaje pastoral de aliento */}
              <div className="p-4 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 flex items-start gap-2.5 text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] leading-relaxed font-serif">
                <Heart size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
                <p>{guide.absolutionNote}</p>
              </div>
            </div>
          )}
        </div>

        {/* Pie con botón de cierre */}
        <div className="p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#D6CFC2] dark:border-zinc-800 bg-[#F3EFE6]/60 dark:bg-[#18181B] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            {guide.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
