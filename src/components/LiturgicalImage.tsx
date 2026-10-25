import React from 'react';

export interface LiturgicalImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

/**
 * Componente LiturgicalImage:
 * Muestra retratos devocionales oficiales a todo color (colores originales de estampita/cuadro),
 * con enfoque superior para el rostro y degradado oscuro inferior para legibilidad.
 */
export default function LiturgicalImage({
  src,
  alt,
  className = '',
  containerClassName = ''
}: LiturgicalImageProps) {
  return (
    <div className={`relative w-full h-full overflow-hidden ${containerClassName}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`object-cover object-top w-full h-full transition-transform duration-700 ${className}`}
        loading="lazy"
      />
      {/* Degradado oscuro inferior para legibilidad del texto */}
      <div 
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#121214] via-transparent to-transparent"
      />
    </div>
  );
}
