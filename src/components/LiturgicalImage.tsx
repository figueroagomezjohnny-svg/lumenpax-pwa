import React from 'react';

export interface LiturgicalImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

/**
 * Componente LiturgicalImage:
 * Aplica filtros CSS solemnes (escala de grises, contraste aumentado)
 * y una viñeta perimetral oscura para fundir retratos devocionales
 * con la atmósfera sagrada de LumenPax.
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
        className={`grayscale sepia-[0.15] contrast-125 object-cover w-full h-full transition-transform duration-700 ${className}`}
        loading="lazy"
      />
      {/* Sombra interior (viñeta) y gradiente para oscurecer bordes y fundirse con el fondo */}
      <div 
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#121214] via-transparent to-[#121214]/50 shadow-[inset_0_0_45px_rgba(18,18,20,0.85)]"
      />
    </div>
  );
}
