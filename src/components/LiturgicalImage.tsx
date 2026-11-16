"use client";

import React, { useState } from 'react';

export interface LiturgicalImageProps {
  src?: string | null;
  alt: string;
  category?: string;
  fallbackSrc?: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
}

/**
 * Componente LiturgicalImage:
 * Muestra retratos devocionales y litúrgicos oficiales a TODO COLOR (colores reales e intactos de la obra sacra),
 * garantizando la política de CERO filtros destructivos (sin grayscale, sin contrast-125 ni saturaciones sintéticas).
 * Maneja caídas de red o URLs inválidas con fallback canónico automático a /images/saint_default.jpg o /images/marian_default.jpg.
 */
export default function LiturgicalImage({
  src,
  alt,
  category,
  fallbackSrc,
  className = '',
  containerClassName = '',
  priority = false,
}: LiturgicalImageProps) {
  const isMarian =
    category === 'mariana' ||
    /virgen|mar[ií]a|madonna|our lady|notre-dame|nossa senhora|matka|gospa|bunda|aparecida|fatima|lourdes|carmen|guadalupe|coromoto|chiquinquira/i.test(alt);

  const defaultFallback = fallbackSrc || (isMarian ? '/images/marian_default.jpg' : '/images/saint_default.jpg');

  const primarySrc = src && src.trim().length > 0 ? src : defaultFallback;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === primarySrc;
  const activeSrc = hasError ? defaultFallback : primarySrc;

  // Blindaje visual: elimina preventivamente cualquier clase de filtro destructivo (incl. variantes con prefijo)
  const pureColorClassName = className
    .replace(/(?:^|\s)(?:[a-z0-9-]+:)*(?:grayscale(?:-[0-9]+|-\[[^\]]+\])?|sepia|saturate-0|contrast-[0-9]+)(?=\s|$)/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return (
    <div className={`relative w-full h-full overflow-hidden ${containerClassName}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={activeSrc}
        src={activeSrc}
        alt={alt}
        className={`object-cover object-top w-full h-full transition-transform duration-700 ${pureColorClassName}`}
        style={{ filter: 'none' }}
        loading={priority ? 'eager' : 'lazy'}
        onError={() => {
          if (!hasError) {
            setFailedSrc(primarySrc);
          }
        }}
      />
      {/* Viñeteado inferior suave para garantizar la legibilidad del texto */}
      <div 
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#121214] via-transparent to-transparent"
      />
    </div>
  );
}
