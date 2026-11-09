"use client";

import React, { useState, useEffect } from 'react';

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

  const [imgSrc, setImgSrc] = useState<string>(src && src.trim().length > 0 ? src : defaultFallback);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (src && src.trim().length > 0) {
      setImgSrc(src);
      setHasError(false);
    } else {
      setImgSrc(defaultFallback);
      setHasError(false);
    }
  }, [src, defaultFallback]);

  // Blindaje visual: elimina preventivamente cualquier clase de filtro destructivo
  const pureColorClassName = className
    .replace(/\bgrayscale(-[0-9]+)?\b/g, '')
    .replace(/\bcontrast-[0-9]+\b/g, '')
    .trim();

  return (
    <div className={`relative w-full h-full overflow-hidden ${containerClassName}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={imgSrc}
        src={hasError ? defaultFallback : imgSrc}
        alt={alt}
        className={`object-cover object-top w-full h-full transition-transform duration-700 ${pureColorClassName}`}
        loading={priority ? 'eager' : 'lazy'}
        onError={() => {
          if (!hasError) {
            setHasError(true);
            setImgSrc(defaultFallback);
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
