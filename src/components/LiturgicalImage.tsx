export interface LiturgicalImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

/**
 * Componente LiturgicalImage:
 * Muestra retratos devocionales y litúrgicos oficiales a TODO COLOR (colores reales e intactos de la obra sacra),
 * garantizando la política de CERO filtros destructivos (sin grayscale, sin contrast-125 ni saturaciones sintéticas).
 * Conserva únicamente un viñeteado inferior suave para garantizar la legibilidad del texto tipográfico.
 */
export default function LiturgicalImage({
  src,
  alt,
  className = '',
  containerClassName = ''
}: LiturgicalImageProps) {
  // Blindaje visual: elimina preventivamente cualquier clase de filtro destructivo
  const pureColorClassName = className
    .replace(/\bgrayscale(-[0-9]+)?\b/g, '')
    .replace(/\bcontrast-[0-9]+\b/g, '')
    .trim();

  return (
    <div className={`relative w-full h-full overflow-hidden ${containerClassName}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`object-cover object-top w-full h-full transition-transform duration-700 ${pureColorClassName}`}
        loading="lazy"
      />
      {/* Viñeteado inferior suave para garantizar la legibilidad del texto */}
      <div 
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#121214] via-transparent to-transparent"
      />
    </div>
  );
}
