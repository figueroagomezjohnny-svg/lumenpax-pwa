"use client";

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter, usePathname } from 'next/navigation';
import { Globe, X, Check } from 'lucide-react';
import { SUPPORTED_LOCALES, ORDERED_LOCALES, LOCALE_NAMES, LOCALE_FLAGS, LOCALE_SPANISH_NAMES, type SupportedLocale } from '@/i18n';
import { useLocaleDict } from '@/components/DictionaryProvider';
import { safeSetItem } from '@/lib/safeStorage';

interface LanguageSelectorProps {
  currentLocale: string;
}

function persistLocaleCookie(locale: string): void {
  if (typeof document === 'undefined') return;
  try {
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {}
}

export default function LanguageSelector({ currentLocale }: LanguageSelectorProps) {
  const { dict } = useLocaleDict();
  const sDict = dict.Settings || {};
  const aDict = dict.Accessibility || {};
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const activeLocale = (currentLocale || 'es') as SupportedLocale;

  const handleLanguageChange = (newLocale: string) => {
    if (newLocale === currentLocale) {
      setIsOpen(false);
      return;
    }
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 0 && (SUPPORTED_LOCALES as readonly string[]).includes(segments[0])) {
      segments[0] = newLocale;
    } else {
      segments.unshift(newLocale);
    }
    const newPath = `${segments.length > 0 ? '/' + segments.join('/') : '/' + newLocale}${typeof window !== 'undefined' ? window.location.search : ''}`;
    persistLocaleCookie(newLocale);
    safeSetItem('lumenpax_locale', newLocale);
    setIsOpen(false);
    router.push(newPath, { scroll: false });
    router.refresh();
  };

  // Cerrar al presionar tecla Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const modalContent = isOpen && typeof document !== 'undefined' ? createPortal(
    <div
      onClick={() => setIsOpen(false)}
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 bg-black/70 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="language-selector-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[340px] sm:max-w-xl md:max-w-3xl max-h-[90vh] flex flex-col bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between gap-3 w-full px-4 py-3 border-b border-[#D6CFC2] dark:border-[#D4AF37]/20 bg-[#F3EFE6]/70 dark:bg-[#27272A]/60">
          <div className="flex items-center gap-2 min-w-0">
            <Globe size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" aria-hidden="true" />
            <h3 id="language-selector-title" className="font-serif text-sm sm:text-base font-bold text-[#111113] dark:text-[#F4F4F5] break-words">
              {sDict.lang_interface_title || "Idioma del Santuario"} ({sDict.live_15_badge || "15 idiomas vivos"})
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] transition-colors cursor-pointer"
            aria-label={aDict.close_dialog || "Cerrar ventana"}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <p className="px-4 pt-2.5 text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans leading-relaxed">
          {sDict.language_subtitle || sDict.lang_interface_subtitle || "Interfaz y oraciones en 15 idiomas"}
        </p>

        {/* Rejilla armónica de los 15 idiomas (ORDERED_LOCALES: 3x5 en escritorio) */}
        <div className="p-3 sm:p-4 overflow-y-auto max-h-[65vh] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {ORDERED_LOCALES.map((loc) => {
            const isSelected = loc === activeLocale;
            return (
              <button
                key={loc}
                type="button"
                onClick={() => handleLanguageChange(loc)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-1.5 ${
                  isSelected
                    ? 'bg-[#D4AF37]/20 border-[#78530D] dark:border-[#D4AF37] text-[#111113] dark:text-[#F4F4F5] shadow-xs ring-1 ring-[#78530D]/40 dark:ring-[#D4AF37]/50'
                    : 'bg-white/80 dark:bg-zinc-900/80 border-black/10 dark:border-white/10 hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 text-[#111113] dark:text-[#F4F4F5]'
                }`}
              >
                <div className="min-w-0 flex items-center gap-2">
                  <span className="text-base shrink-0">{LOCALE_FLAGS[loc]}</span>
                  <div className="min-w-0">
                    <span className="font-sans font-bold text-xs block break-words leading-tight">
                      {LOCALE_NAMES[loc]}
                    </span>
                    <span className="font-sans text-xs text-[#3F3F46] dark:text-[#E4E4E7] block break-words">
                      {LOCALE_SPANISH_NAMES[loc]} · <span className="font-mono uppercase">{loc}</span>
                    </span>
                  </div>
                </div>
                {isSelected && <Check size={14} className="text-[#78530D] dark:text-[#E5C158] shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Pie */}
        <div className="px-4 py-2.5 border-t border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-between text-xs text-[#3F3F46] dark:text-[#E4E4E7]">
          <span>LumenPax · {sDict.live_15_badge || "15 idiomas vivos"} + {sDict.latin_liturgical_badge || "Latín Litúrgico"}</span>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="text-xs font-semibold text-[#78530D] dark:text-[#E5C158] hover:underline cursor-pointer"
          >
            {aDict.close_dialog || "Cerrar"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  ) : null;

  return (
    <div className="relative">
      {/* Botón Disparador en TopBar / Ajustes */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={sDict.lang_interface_title || "Idioma del Santuario"}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-xs text-[#111113] dark:text-[#F4F4F5] font-bold transition-all shadow-2xs hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 cursor-pointer max-w-[190px] sm:max-w-[240px] min-h-[38px] leading-snug"
      >
        <span className="text-sm shrink-0">{LOCALE_FLAGS[activeLocale] || '🌐'}</span>
        <span className="uppercase font-mono tracking-wider shrink-0 leading-snug">{activeLocale}</span>
        <span className="hidden sm:inline text-[#3F3F46] dark:text-[#E4E4E7] font-normal shrink-0">·</span>
        <span className="hidden sm:inline font-sans font-medium text-xs text-[#111113] dark:text-[#E4E4E7] break-words leading-snug">
          {LOCALE_NAMES[activeLocale] || activeLocale}
        </span>
        <Globe size={13} className="text-[#D4AF37] shrink-0 ml-auto" />
      </button>

      {modalContent}
    </div>
  );
}
