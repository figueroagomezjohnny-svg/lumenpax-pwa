"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Church, Users, BookOpen, Shield } from "lucide-react";
import type { DailyLiturgy } from "@/lib/liturgy";
import { isSupportedLocale, type SupportedLocale } from "@/i18n";
import SideNav, { getNavRouteFlags } from "@/components/SideNav";

const INTERCESSION_FALLBACKS: Record<SupportedLocale, string> = {
  en: "Intercession",
  pt: "Intercessão",
  it: "Intercessione",
  fr: "Intercession",
  pl: "Wstawiennictwo",
  de: "Fürbitte",
  tl: "Pamamagitan",
  es: "Intercesión",
  ml: "മധ്യസ്ഥത",
  id: "Doa Syafaat",
  vi: "Cầu thay",
  ko: "전구 기도",
  sw: "Maombezi",
  hr: "Zagovor",
  ht: "Lapriyè Entècesyon",
};

function getMobileNavItemClassName(isActive: boolean): string {
  const activeStyles =
    "text-[#78530D] dark:text-[#E5C158] font-bold bg-[#78530D]/15 dark:bg-[#D4AF37]/15";
  const inactiveStyles =
    "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5]";
  return `flex flex-col items-center gap-1 py-1.5 px-1 w-full min-w-0 min-h-[48px] justify-center rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158] ${
    isActive ? activeStyles : inactiveStyles
  }`;
}

export interface AdaptiveNavProps {
  locale: string;
  dict: Record<string, string>;
  settingsDict?: Record<string, string>;
  liturgy?: DailyLiturgy | null;
  children?: React.ReactNode;
}

interface MobileNavItem {
  href: string;
  label: string;
  icon: typeof Church;
  isActive: boolean;
}

function MobileNavItemsGrid({
  navItems,
  normalizedPath,
  searchString,
}: {
  navItems: MobileNavItem[];
  normalizedPath: string;
  searchString?: string;
}) {
  return (
    <div className="grid grid-cols-4 items-center py-2 px-2 max-w-lg mx-auto w-full">
      {navItems.map((item) => {
        const active = item.isActive;
        const effectiveSearch =
          searchString !== undefined
            ? searchString
            : typeof window !== "undefined"
              ? window.location.search.replace(/^\?/, "")
              : "";
        const isExactRootWithoutQuery =
          normalizedPath === item.href && (!effectiveSearch || effectiveSearch === "");
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            onClick={(e) => {
              if (isExactRootWithoutQuery && typeof window !== "undefined") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className={getMobileNavItemClassName(active)}
          >
            <item.icon
              size={22}
              strokeWidth={active ? 2.5 : 2}
              aria-hidden="true"
              className={active ? "text-[#78530D] dark:text-[#E5C158] shrink-0" : "shrink-0"}
            />
            <span className="text-[clamp(10.5px,2.7vw,12.5px)] font-medium tracking-wide text-center leading-snug max-w-full w-full block px-0.5 break-words">
              {item.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

function MobileNavItemsWithSearch({
  navItems,
  normalizedPath,
}: {
  navItems: MobileNavItem[];
  normalizedPath: string;
}) {
  const searchParams = useSearchParams();
  return (
    <MobileNavItemsGrid
      navItems={navItems}
      normalizedPath={normalizedPath}
      searchString={searchParams.toString()}
    />
  );
}

export default function BottomNav({
  locale,
  dict,
  settingsDict,
  children,
}: AdaptiveNavProps) {
  const pathname = usePathname();
  const currentPath = pathname || "";

  // Pantallas de inmersión completa (Oración guiada del Rosario, invitación y widgets embebidos)
  const isImmersive =
    currentPath.startsWith(`/${locale}/rezo`) ||
    currentPath.startsWith(`/${locale}/invitacion`) ||
    currentPath.includes("/embed");

  if (isImmersive) {
    return <>{children}</>;
  }

  // Determinar la ruta activa con precisión sin falsos positivos entre módulos
  const { normalized: normalizedPath, isAltar, isIntercesion, isSantoral, isCustodios } =
    getNavRouteFlags(currentPath, locale);

  const intercessionLabel =
    dict?.intercession ||
    (isSupportedLocale(locale)
      ? INTERCESSION_FALLBACKS[locale]
      : locale === "es"
        ? INTERCESSION_FALLBACKS.es
        : INTERCESSION_FALLBACKS.en);
  const custodiansLabel = dict?.custodians || dict?.settings || (locale === "es" ? "Custodios" : "Custodians");
  const altarLabel = dict?.altar || "Altar";
  const santoralLabel = dict?.saints || dict?.santoral || (locale === "es" ? "Santoral" : "Saints");

  const navItems = [
    { href: `/${locale}`, label: altarLabel, icon: Church, isActive: isAltar },
    { href: `/${locale}/intercesion`, label: intercessionLabel, icon: Users, isActive: isIntercesion },
    { href: `/${locale}/santoral`, label: santoralLabel, icon: BookOpen, isActive: isSantoral },
    { href: `/${locale}/ajustes`, label: custodiansLabel, icon: Shield, isActive: isCustodios },
  ];

  return (
    <div className="min-h-[100dvh] w-full flex flex-col md:flex-row bg-background text-text-main transition-colors duration-300">
      {/* ══════════════════════════════════════════════════════════════════
          1. BARRA LATERAL IZQUIERDA DE ESCRITORIO (TABLET Y DESKTOP >= 768px)
         ══════════════════════════════════════════════════════════════════ */}
      <SideNav locale={locale} dict={dict} settingsDict={settingsDict} />

      {/* ══════════════════════════════════════════════════════════════════
          2. LIENZO PRINCIPAL ADAPTATIVO (DESPLAZAMIENTO FLUIDO EN MD:)
         ══════════════════════════════════════════════════════════════════ */}
      <div className="flex-1 min-w-0 w-full md:pl-56 lg:pl-64 min-h-[100dvh] flex flex-col">
        {children}
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          3. BARRA INFERIOR MÓVIL (< 768px, CON SAFE-AREA-INSET-BOTTOM)
         ══════════════════════════════════════════════════════════════════ */}
      <nav
        className="fixed bottom-0 w-full pb-[max(0.75rem,env(safe-area-inset-bottom))] z-50 md:hidden bg-[#F3EFE6]/95 dark:bg-[#18181B]/95 backdrop-blur-md border-t border-[#E5DFD3] dark:border-[#27272A] shadow-[0_-5px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_-5px_20px_rgba(0,0,0,0.5)] transition-colors duration-300"
        aria-label={dict?.mobile_nav_aria || "Navegación Móvil"}
      >
        <Suspense fallback={<MobileNavItemsGrid navItems={navItems} normalizedPath={normalizedPath} />}>
          <MobileNavItemsWithSearch navItems={navItems} normalizedPath={normalizedPath} />
        </Suspense>
      </nav>
    </div>
  );
}
