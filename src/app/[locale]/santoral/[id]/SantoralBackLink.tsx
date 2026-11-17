"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

interface SantoralBackLinkProps {
  locale: string;
  label: string;
}

/**
 * Enlace de retorno desde la ficha de un Santo al Santoral.
 * Si el usuario llegó desde `/[locale]/santoral` (con posición guardada en `sessionStorage`),
 * usa `router.back()` para regresar exactamente a la misma URL, filtros y `scrollY`.
 */
export default function SantoralBackLink({ locale, label }: SantoralBackLinkProps) {
  const router = useRouter();
  const fallbackHref = `/${locale}/santoral`;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window === "undefined") return;
    try {
      const hasSavedRouteScroll = Boolean(
        window.sessionStorage.getItem(`lumenpax_route_nav_scroll:/${locale}/santoral`)
      );
      const sameOriginReferrer =
        document.referrer &&
        new URL(document.referrer).pathname.startsWith(`/${locale}/santoral`) &&
        new URL(document.referrer).pathname === `/${locale}/santoral`;

      if ((hasSavedRouteScroll || sameOriginReferrer) && window.history.length > 1) {
        e.preventDefault();
        router.back();
      }
    } catch {
      // Fallback limpio al <Link href> estándar
    }
  };

  return (
    <Link
      href={fallbackHref}
      scroll={false}
      onClick={handleClick}
      className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-colors py-1.5 px-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 active:scale-95 min-h-[42px]"
    >
      <ChevronLeft size={18} className="text-[#78530D] dark:text-[#E5C158]" />
      <span>{label}</span>
    </Link>
  );
}
