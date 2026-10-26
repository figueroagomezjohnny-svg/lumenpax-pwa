import type { SVGProps } from 'react';

export default function RosaryIcon({
  size = 20,
  className = '',
  strokeWidth = 1.5,
  ...props
}: {
  size?: number;
  className?: string;
  strokeWidth?: number;
} & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Cuentas de la corona del rosario */}
      <circle cx="12" cy="2.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15.8" cy="3.8" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="18.2" cy="7" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="17.6" cy="10.6" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="13.2" r="1.1" fill="currentColor" stroke="none" />

      <circle cx="8.2" cy="3.8" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="5.8" cy="7" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="6.4" cy="10.6" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="9.2" cy="13.2" r="1.1" fill="currentColor" stroke="none" />

      {/* Cordel de unión */}
      <path
        d="M12 2.5 C18 2.5 19 8 17.5 11 C16.5 13 14 14.5 12 14.8 C10 14.5 7.5 13 6.5 11 C5 8 6 2.5 12 2.5 Z"
        strokeWidth={0.8}
        strokeOpacity={0.4}
      />

      {/* Medalla central */}
      <polygon points="12,14.4 13.5,16.2 10.5,16.2" fill="currentColor" stroke="none" />

      {/* Cuenta del tramo pendiente */}
      <line x1="12" y1="16.2" x2="12" y2="18" strokeWidth={1} />
      <circle cx="12" cy="17.2" r="0.9" fill="currentColor" stroke="none" />

      {/* Crucifijo / Cruz latina */}
      <line x1="12" y1="18.2" x2="12" y2="23" strokeWidth={1.75} />
      <line x1="9.5" y1="20" x2="14.5" y2="20" strokeWidth={1.75} />
    </svg>
  );
}
