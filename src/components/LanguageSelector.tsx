"use client";

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter, usePathname } from 'next/navigation';
import { Globe, X, Check } from 'lucide-react';
import { SUPPORTED_LOCALES, ORDERED_LOCALES, LOCALE_NAMES, LOCALE_FLAGS, LOCALE_SPANISH_NAMES, type SupportedLocale } from '@/i18n';

interface LanguageSelectorProps {
  currentLocale: string;
}

export default function LanguageSelector({ currentLocale }: LanguageSelectorProps) {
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
    try {
      document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
      localStorage.setItem('lumenpax_locale', newLocale);
    } catch {}
    setIsOpen(false);
    router.push(newPath);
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
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[340px] sm:max-w-xl md:max-w-3xl max-h-[90vh] flex flex-col bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37]/60 rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
          <div className="flex items-center gap-2">
            <Globe size={16} className="text-[#D4AF37]" />
            <h3 className="font-serif text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
              Idioma del Santuario (15 Idiomas)
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
            aria-label="Cerrar selector"
          >
            <X size={16} />
          </button>
        </div>

        <p className="px-4 pt-2.5 text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-400 font-sans">
          15 idiomas vivos de la Iglesia Católica Universal (3 filas × 5 columnas):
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
                    ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-zinc-950 dark:text-zinc-50 shadow-xs ring-1 ring-[#D4AF37]/50'
                    : 'bg-white/80 dark:bg-zinc-900/80 border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50 text-zinc-800 dark:text-zinc-200'
                }`}
              >
                <div className="min-w-0 flex items-center gap-2">
                  <span className="text-base shrink-0">{LOCALE_FLAGS[loc]}</span>
                  <div className="min-w-0">
                    <span className="font-sans font-bold text-xs block truncate leading-tight">
                      {LOCALE_NAMES[loc]}
                    </span>
                    <span className="font-sans text-[10px] text-zinc-500 dark:text-zinc-400 block truncate">
                      {LOCALE_SPANISH_NAMES[loc]} · <span className="font-mono uppercase">{loc}</span>
                    </span>
                  </div>
                </div>
                {isSelected && <Check size={14} className="text-[#78540B] dark:text-[#D4AF37] shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Pie */}
        <div className="px-4 py-2.5 border-t border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-between text-[11px] text-zinc-500">
          <span>LumenPax · 15 Idiomas + Latín Litúrgico</span>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="text-xs font-semibold text-[#78540B] dark:text-[#D4AF37] hover:underline cursor-pointer"
          >
            Cerrar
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
        aria-label="Seleccionar idioma del santuario"
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-xs text-zinc-800 dark:text-zinc-200 font-bold transition-all shadow-2xs hover:border-[#D4AF37]/50 cursor-pointer max-w-[190px] sm:max-w-[220px] truncate min-h-[38px]"
      >
        <span className="text-sm shrink-0">{LOCALE_FLAGS[activeLocale] || '🌐'}</span>
        <span className="truncate uppercase font-mono tracking-wider">{activeLocale}</span>
        <span className="hidden sm:inline text-zinc-400 dark:text-zinc-500 font-normal">·</span>
        <span className="hidden sm:inline truncate font-sans font-medium text-[11px] text-zinc-700 dark:text-zinc-300">
          {LOCALE_NAMES[activeLocale] || activeLocale}
        </span>
        <Globe size={13} className="text-[#D4AF37] shrink-0 ml-auto" />
      </button>

      {modalContent}
    </div>
  );
}
