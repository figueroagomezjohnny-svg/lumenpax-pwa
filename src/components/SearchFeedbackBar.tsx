"use client";

import React from 'react';
import { Sparkles, X, Loader2 } from 'lucide-react';
import { useLocaleDict } from '@/components/DictionaryProvider';

interface SearchFeedbackBarProps {
  totalResults: number;
  query?: string;
  category?: string;
  isPending?: boolean;
  onClear?: () => void;
  labelSingular?: string;
  labelPlural?: string;
  className?: string;
}

/**
 * LumenPax · Barra de Estado y Retroalimentación Visual de Búsqueda
 * Proporciona confirmación inmediata, conteo claro y flujo visual continuo.
 */
export function SearchFeedbackBar({
  totalResults,
  query,
  category,
  isPending = false,
  onClear,
  labelSingular,
  labelPlural,
  className = '',
}: SearchFeedbackBarProps) {
  const { dict } = useLocaleDict();
  const sDict = dict.Search || {};
  const resolvedSingular = labelSingular || sDict.result_singular || 'resultado';
  const resolvedPlural = labelPlural || sDict.result_plural || 'resultados';
  const hasQuery = Boolean(query && query.trim().length > 0);
  const hasCategory = Boolean(category && category !== 'Todos' && category !== 'todos' && category !== 'all');

  if (!hasQuery && !hasCategory && !isPending) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`search-status-bar flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FAF7F0] dark:bg-[#1A1A1D] border border-[#D4AF37]/30 text-xs sm:text-sm text-[#111113] dark:text-[#F4F4F5] shadow-xs transition-all ${className}`}
    >
      <div className="flex items-center gap-2 flex-wrap min-w-0">
        <div className="flex items-center gap-1.5 font-serif font-bold text-[#78530D] dark:text-[#E5C158]">
          {isPending ? (
            <Loader2 size={13} aria-hidden="true" className="animate-spin text-[#D4AF37] shrink-0" />
          ) : (
            <Sparkles size={13} aria-hidden="true" className="text-[#D4AF37] shrink-0 animate-pulse" />
          )}
          <span className="lining-nums tabular-nums">
            {isPending
              ? (sDict.searching || 'Buscando...')
              : `${totalResults} ${totalResults === 1 ? resolvedSingular : resolvedPlural}`}
          </span>
        </div>

        {hasQuery && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-sans font-medium bg-[#78530D]/10 dark:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] border border-[#78530D]/20 dark:border-[#D4AF37]/30 truncate max-w-[180px]">
            &ldquo;{query?.trim()}&rdquo;
          </span>
        )}

        {hasCategory && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-sans font-medium bg-black/5 dark:bg-white/10 text-zinc-700 dark:text-zinc-300 border border-black/10 dark:border-white/10">
            {category}
          </span>
        )}
      </div>

      {onClear && (
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-sans font-semibold text-[#78530D] dark:text-[#E5C158] hover:text-[#523808] dark:hover:text-[#F0D57A] underline cursor-pointer inline-flex items-center gap-1 shrink-0 px-1 py-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158] rounded"
          title={sDict.clear_title || "Limpiar búsqueda y filtros"}
        >
          <span>{sDict.clear || "Limpiar"}</span>
          <X size={12} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default SearchFeedbackBar;
