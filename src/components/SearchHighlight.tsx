import React, { memo } from 'react';

interface SearchHighlightProps {
  text: string;
  query?: string;
  className?: string;
  highlightClassName?: string;
}

/**
 * LumenPax · Resaltado visual suave y accesible para resultados de búsqueda
 */
export const SearchHighlight = memo(function SearchHighlight({
  text,
  query,
  className = '',
  highlightClassName = 'bg-[#D4AF37]/30 text-inherit font-bold rounded px-0.5 transition-colors',
}: SearchHighlightProps) {
  if (!text) return null;
  const trimmed = (query || '').trim();
  if (!trimmed || trimmed.length < 1) {
    return <span className={className}>{text}</span>;
  }

  // Regex seguro con escape de caracteres especiales
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));

  return (
    <span className={className}>
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === trimmed.toLowerCase();
        return isMatch ? (
          <mark key={index} className={highlightClassName}>
            {part}
          </mark>
        ) : (
          part
        );
      })}
    </span>
  );
});

export default SearchHighlight;
