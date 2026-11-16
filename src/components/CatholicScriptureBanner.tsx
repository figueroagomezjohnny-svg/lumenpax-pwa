import React from 'react';
import { getScriptureVerse, type ScriptureVerseId } from '@/lib/scriptureVerses';

interface CatholicScriptureBannerProps {
  verseId: ScriptureVerseId;
  locale: string;
  className?: string;
  showLatin?: boolean;
}

export function CatholicScriptureBanner({
  verseId,
  locale,
  className = '',
  showLatin = false,
}: CatholicScriptureBannerProps) {
  const { text, reference, latin } = getScriptureVerse(verseId, locale);

  return (
    <figure
      lang={locale}
      className={`rounded-2xl border border-[#D4AF37]/20 bg-[#FAF7F0]/70 dark:bg-[#141416]/70 px-4 py-3.5 sm:px-5 sm:py-4 text-center shadow-sm ${className}`.trim()}
    >
      <blockquote className="font-serif italic text-[15px] sm:text-base leading-relaxed text-[#2A2419] dark:text-[#F4F1EA] break-words">
        {text}
      </blockquote>
      <figcaption className="mt-1.5 flex flex-col items-center gap-0.5">
        <span className="text-[11px] sm:text-xs font-serif font-semibold tracking-wider uppercase text-[#78530D] dark:text-[#D4AF37] lining-nums tabular-nums">
          — {reference}
        </span>
        {showLatin && (
          <span
            lang="la"
            className="text-[11px] font-serif italic text-[#6B6559] dark:text-zinc-400 break-words"
          >
            {latin.text}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
