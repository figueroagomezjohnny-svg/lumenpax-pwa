"use client";

import { useEffect } from 'react';
import { X, Calendar, Flame, Heart, Church } from 'lucide-react';
import type { DailyLiturgy } from '@/lib/liturgy';
import { useScrollLock } from '@/lib/scrollLock';
import { useLocaleDict } from '@/components/DictionaryProvider';

interface LiturgyModalProps {
  isOpen: boolean;
  onClose: () => void;
  liturgy: DailyLiturgy;
  locale: string;
}

export default function LiturgyModal({
  isOpen,
  onClose,
  liturgy,
  locale
}: LiturgyModalProps) {
  useScrollLock(isOpen);
  const { dict } = useLocaleDict();
  const lDict = dict.Liturgy || {};
  const aDict = dict.Accessibility || {};

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const colorDisplayName = liturgy.colorName[locale] || liturgy.colorName.es;
  const theologicalMeaning = liturgy.theologicalMeaning?.[locale] || liturgy.theologicalMeaning?.es;
  const spiritualAdvice = liturgy.spiritualAdvice?.[locale] || liturgy.spiritualAdvice?.es;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fadeIn overscroll-contain"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="liturgy-modal-title"
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl overflow-hidden overscroll-contain transition-all duration-300 animate-scaleUp max-h-[90dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        style={{
          boxShadow: `0 20px 50px rgba(0,0,0,0.3), 0 0 40px ${liturgy.hex}25`
        }}
      >
        {/* Barra superior con color litúrgico oficial */}
        <div
          className="h-2 w-full transition-colors"
          style={{ backgroundColor: liturgy.hex }}
        />

        {/* Header */}
        <div className="flex items-center justify-between gap-3 w-full p-5 pb-3 border-b border-[#D6CFC2] dark:border-zinc-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${liturgy.hex}18`, color: liturgy.hex }}
            >
              <Church size={18} />
            </div>
            <div className="min-w-0">
              <h2 id="liturgy-modal-title" className="font-serif font-bold text-base sm:text-lg text-[#111113] dark:text-[#F4F4F5]">
                {lDict.title || "Calendario Litúrgico"}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] flex items-center gap-1 font-sans">
                <Calendar size={12} className="shrink-0" />
                <span>{liturgy.formattedDate}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
            aria-label={aDict.close_dialog || "Cerrar ventana"}
          >
            <X size={18} />
          </button>
        </div>

        {/* Contenido scrolleable */}
        <div className="p-5 sm:p-6 pb-24 overflow-y-auto overscroll-contain space-y-4">

          {/* Tarjeta de Celebración del Día */}
          <div
            className="p-4 sm:p-5 rounded-2xl border relative overflow-hidden"
            style={{
              backgroundColor: `${liturgy.hex}10`,
              borderColor: `${liturgy.hex}40`
            }}
          >
            {/* Halo de fondo */}
            <div
              className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full blur-2xl pointer-events-none opacity-40"
              style={{ backgroundColor: liturgy.hex }}
            />

            <div className="relative z-10">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span
                  className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shadow-xs inline-flex items-center justify-center text-center"
                  style={{
                    backgroundColor: `${liturgy.hex}25`,
                    borderColor: `${liturgy.hex}60`,
                    color: liturgy.color === 'white' ? '#78530D' : liturgy.hex
                  }}
                >
                  {liturgy.seasonName}
                </span>

                {liturgy.celebrationRank && (
                  <span className="text-xs sm:text-sm font-serif italic text-[#4A463F] dark:text-[#D4D4D8]">
                    • {liturgy.celebrationRank}
                  </span>
                )}

                {liturgy.seasonWeek && (
                  <span className="text-xs sm:text-sm font-medium text-[#4A463F] dark:text-[#D4D4D8]">
                    ({lDict.week_label || "Semana"} {liturgy.seasonWeek})
                  </span>
                )}
              </div>

              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5] leading-snug">
                {liturgy.celebrationTitle}
              </h3>

              {liturgy.optionalCelebrationTitle && (
                <p className="mt-1.5 text-sm text-[#4A463F] dark:text-[#D4D4D8] font-sans leading-relaxed">
                  <span className="font-semibold text-[#111113] dark:text-[#F4F4F5]">
                    {lDict.optional_memorial || "Memoria libre:"}
                  </span>{' '}
                  {liturgy.optionalCelebrationTitle}
                </p>
              )}

              {liturgy.cycle && (
                <div className="mt-2.5 flex items-center gap-2 text-xs text-[#4A463F] dark:text-[#D4D4D8] font-sans">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 text-xs font-semibold text-[#111113] dark:text-[#F4F4F5]">
                    {liturgy.cycle}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Sección: Color Litúrgico & Significado Teológico */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700">
            <div className="flex items-center gap-3 mb-3">
              <div className="relative flex items-center justify-center shrink-0 w-8 h-8">
                <span
                  className="absolute w-full h-full rounded-full animate-ping opacity-30"
                  style={{ backgroundColor: liturgy.hex }}
                />
                <span
                  className="w-6 h-6 rounded-full shadow-[0_0_12px_currentColor] border-2 border-white/40"
                  style={{ backgroundColor: liturgy.hex, color: liturgy.hex }}
                />
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-[#4A463F] dark:text-[#D4D4D8]">
                  {lDict.liturgical_color || "Color Litúrgico"}
                </p>
                <p className="text-sm sm:text-base font-serif font-bold text-[#111113] dark:text-[#F4F4F5]">
                  {colorDisplayName}
                  {liturgy.latinColorName && (
                    <span className="text-xs sm:text-sm font-normal text-[#4A463F] dark:text-[#D4D4D8] ml-1.5 italic">
                      ({liturgy.latinColorName})
                    </span>
                  )}
                </p>
              </div>
            </div>

            {theologicalMeaning && (
              <p className="text-sm text-[#111113] dark:text-[#F4F4F5] leading-relaxed font-sans mt-2">
                {theologicalMeaning}
              </p>
            )}
          </div>

          {/* Sección: Para Vivir Hoy la Liturgia */}
          {spiritualAdvice && (
            <div className="p-4 sm:p-5 rounded-2xl bg-[#D4AF37]/10 dark:bg-[#D4AF37]/10 border border-[#78530D]/25 dark:border-[#D4AF37]/30">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] mb-1.5">
                <Flame size={14} />
                <span>{lDict.live_liturgy_title || "Vivir la Liturgia en LumenPax"}</span>
              </div>
              <p className="text-sm text-[#111113] dark:text-[#F4F4F5] leading-relaxed italic font-serif">
                &ldquo;{spiritualAdvice}&rdquo;
              </p>
            </div>
          )}

          {/* Enlace y Comunión espiritual */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] px-1 leading-relaxed">
            <Heart size={12} className="text-red-500 shrink-0" />
            <span>
              {lDict.synced_note || "Sincronizado con el Calendario Romano de la Iglesia Católica universal."}
            </span>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-[#F3EFE6]/60 dark:bg-[#18181B] border-t border-[#D6CFC2] dark:border-zinc-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-serif font-semibold text-sm text-[#111113] bg-[#D4AF37] hover:bg-[#C29B27] transition-all duration-200 shadow-md cursor-pointer active:scale-95 text-center"
          >
            {lDict.close_btn || "Amén • Cerrar"}
          </button>
        </div>
      </div>
    </div>
  );
}
