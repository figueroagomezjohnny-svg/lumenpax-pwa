"use client";

import React, { useEffect, useState } from "react";
import { X, Flame, CalendarClock, Clock, Share2, RefreshCw, ArrowRight, RotateCcw } from "lucide-react";
import RosaryIcon from "@/components/RosaryIcon";
import {
  type ActiveCandleState,
  type ActiveNovenaState,
  type ActiveRosaryState,
  getRemainingCandleTime,
  getLocalizedNovenaSaintName,
  getMysteryNumberFromStep,
  getNovenaDailyProgress,
  sanitizeIntentionTitle,
} from "@/lib/devotionalState";

interface ActiveCandleVigilModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCandle: ActiveCandleState | null;
  onShare: () => void;
  onReplace: () => void;
  dict?: Record<string, string>;
  accessibilityDict?: Record<string, string>;
}

export function ActiveCandleVigilModal({
  isOpen,
  onClose,
  activeCandle,
  onShare,
  onReplace,
  dict,
  accessibilityDict,
}: ActiveCandleVigilModalProps) {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (!isOpen) return;
    queueMicrotask(() => setNowMs(Date.now()));
    const interval = setInterval(() => {
      setNowMs(Date.now());
    }, 60000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen || !activeCandle) return null;

  const remaining = getRemainingCandleTime(activeCandle, nowMs);
  const cleanIntention = sanitizeIntentionTitle(activeCandle.intentionTitle);
  const remainingLabel = (dict?.vigil_remaining || "{days}d {hours}h restantes")
    .replace("{days}", String(remaining.days))
    .replace("{hours}", String(remaining.hours));

  return (
    <div
      className="fixed inset-0 z-[125] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vigil-sheet-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7 shadow-2xl flex flex-col gap-5 animate-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between gap-3 w-full border-b border-[#D6CFC2] dark:border-zinc-800 pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
              <Flame size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
            </div>
            <div className="min-w-0">
              <h3
                id="vigil-sheet-title"
                className="font-serif text-lg sm:text-xl font-bold text-[#78530D] dark:text-[#E5C158] leading-snug"
              >
                {dict?.vigil_sheet_title || "Ficha de Vigilia Activa"}
              </h3>
              <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A463F] dark:text-[#D4D4D8] mt-0.5 lining-nums tabular-nums">
                <Clock size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span>{remainingLabel}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
            aria-label={accessibilityDict?.close_dialog || "Cerrar"}
          >
            <X size={18} />
          </button>
        </div>

        {cleanIntention && (
          <div className="rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 text-[#111113] dark:text-[#F4F4F5] p-4">
            <span className="text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] block mb-1.5">
              {dict?.vigil_intention_label || "Intención del Cirio"}
            </span>
            <p className="font-serif text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
              {cleanIntention}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            onClick={onShare}
            className="w-full py-3.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold text-sm uppercase tracking-wider transition-all active:scale-95 cursor-pointer shadow-sm inline-flex items-center justify-center gap-2"
          >
            <Share2 size={16} className="text-[#111113] shrink-0" />
            <span>{dict?.vigil_share_btn || "Compartir Vigilia"}</span>
          </button>

          <button
            type="button"
            onClick={onReplace}
            className="w-full py-3.5 px-4 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 font-semibold text-sm transition-all active:scale-95 cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <RefreshCw size={15} className="shrink-0" />
            <span>{dict?.vigil_replace_btn || "Reemplazar Intención"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface ActiveNovenaConflictModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeNovena: ActiveNovenaState | null;
  locale: string;
  onContinue: () => void;
  onAbandonAndStartNew: () => void;
  dict?: Record<string, string>;
  accessibilityDict?: Record<string, string>;
}

export function ActiveNovenaConflictModal({
  isOpen,
  onClose,
  activeNovena,
  locale,
  onContinue,
  onAbandonAndStartNew,
  dict,
  accessibilityDict,
}: ActiveNovenaConflictModalProps) {
  if (!isOpen || !activeNovena) return null;

  const saintName = getLocalizedNovenaSaintName(activeNovena.saintId, locale);
  const { displayDay } = getNovenaDailyProgress(activeNovena);
  const titleText = (
    dict?.novena_active_dialog_title ||
    "Ya tienes una Novena en curso (Día {day} de 9 — {saint})"
  )
    .replace("{day}", String(displayDay))
    .replace("{saint}", saintName);

  const cleanIntention = sanitizeIntentionTitle(activeNovena.intentionTitle);

  return (
    <div
      className="fixed inset-0 z-[125] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="novena-conflict-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7 shadow-2xl flex flex-col gap-5 animate-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between gap-3 w-full border-b border-[#D6CFC2] dark:border-zinc-800 pb-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0 mt-0.5">
              <CalendarClock size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
            </div>
            <h3
              id="novena-conflict-title"
              className="font-serif text-lg sm:text-xl font-bold text-[#78530D] dark:text-[#E5C158] leading-snug lining-nums tabular-nums"
            >
              {titleText}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
            aria-label={accessibilityDict?.close_dialog || "Cerrar"}
          >
            <X size={18} />
          </button>
        </div>

        {cleanIntention && (
          <div className="rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 text-[#111113] dark:text-[#F4F4F5] p-4">
            <p className="font-serif text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
              {cleanIntention}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            onClick={onContinue}
            className="w-full py-3.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold text-sm uppercase tracking-wider transition-all active:scale-95 cursor-pointer shadow-sm inline-flex items-center justify-center gap-2"
          >
            <span>{dict?.novena_active_continue || "Continuar Novena Actual"}</span>
            <ArrowRight size={16} className="text-[#111113] shrink-0" />
          </button>

          <button
            type="button"
            onClick={onAbandonAndStartNew}
            className="w-full py-3.5 px-4 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 font-semibold text-sm transition-all active:scale-95 cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <RotateCcw size={15} className="shrink-0" />
            <span>{dict?.novena_active_abandon || "Abandonar e Iniciar Nueva"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface ActiveRosaryResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeRosary: ActiveRosaryState | null;
  onResume: () => void;
  onRestart: () => void;
  dict?: Record<string, string>;
  accessibilityDict?: Record<string, string>;
}

export function ActiveRosaryResumeModal({
  isOpen,
  onClose,
  activeRosary,
  onResume,
  onRestart,
  dict,
  accessibilityDict,
}: ActiveRosaryResumeModalProps) {
  if (!isOpen || !activeRosary) return null;

  const mysteryNumber = getMysteryNumberFromStep(
    activeRosary.currentStepIndex,
    activeRosary.totalSteps
  );
  const titleText = (
    dict?.rosary_active_dialog_title ||
    "Tienes un Santo Rosario en curso (Misterio {mystery})"
  ).replace("{mystery}", String(mysteryNumber));

  const resumeLabel = (
    dict?.rosary_active_resume || "Retomar Rosario (Misterio {mystery})"
  ).replace("{mystery}", String(mysteryNumber));

  const cleanIntention = sanitizeIntentionTitle(activeRosary.intentionTitle);

  return (
    <div
      className="fixed inset-0 z-[125] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rosary-resume-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7 shadow-2xl flex flex-col gap-5 animate-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between gap-3 w-full border-b border-[#D6CFC2] dark:border-zinc-800 pb-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0 mt-0.5">
              <RosaryIcon size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
            </div>
            <h3
              id="rosary-resume-title"
              className="font-serif text-lg sm:text-xl font-bold text-[#78530D] dark:text-[#E5C158] leading-snug lining-nums tabular-nums"
            >
              {titleText}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
            aria-label={accessibilityDict?.close_dialog || "Cerrar"}
          >
            <X size={18} />
          </button>
        </div>

        {cleanIntention && (
          <div className="rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 text-[#111113] dark:text-[#F4F4F5] p-4">
            <p className="font-serif text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
              {cleanIntention}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            onClick={onResume}
            className="w-full py-3.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold text-sm uppercase tracking-wider transition-all active:scale-95 cursor-pointer shadow-sm inline-flex items-center justify-center gap-2 lining-nums tabular-nums"
          >
            <span>{resumeLabel}</span>
            <ArrowRight size={16} className="text-[#111113] shrink-0" />
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="w-full py-3.5 px-4 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 font-semibold text-sm transition-all active:scale-95 cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <RotateCcw size={15} className="shrink-0" />
            <span>{dict?.rosary_active_restart || "Reiniciar desde cero"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
