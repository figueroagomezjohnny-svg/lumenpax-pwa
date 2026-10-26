"use client"
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Church, Users, BookOpen, Shield } from 'lucide-react';

import { isSupportedLocale, type SupportedLocale } from '@/i18n';

const INTERCESSION_FALLBACKS: Record<SupportedLocale, string> = {
  en: 'Intercession',
  pt: 'Intercessão',
  it: 'Intercessione',
  fr: 'Intercession',
  pl: 'Wstawiennictwo',
  de: 'Fürbitte',
  tl: 'Pamamagitan',
  es: 'Intercesión'
};

function getNavItemClassName(isActive: boolean): string {
  const activeStyles = 'text-[#78540B] dark:text-[#D4AF37] font-bold bg-[#D4AF37]/20 dark:bg-[#D4AF37]/15';
  const inactiveStyles = 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200';
  return `flex flex-col items-center gap-1 py-1 px-1 w-full min-h-[48px] justify-center rounded-xl transition-all overflow-hidden ${
    isActive ? activeStyles : inactiveStyles
  }`;
}

export default function BottomNav({ locale, dict }: { locale: string; dict: Record<string, string> }) {
  const pathname = usePathname();

  // Pantallas de inmersión completa (Oración guiada, invitación y widgets embebidos): sin barra inferior (Early Return)
  if (
    pathname.startsWith(`/${locale}/rezo`) ||
    pathname.startsWith(`/${locale}/invitacion`) ||
    pathname.includes('/embed')
  ) {
    return null;
  }

  // Determinar la ruta activa
  const isAltar = pathname === `/${locale}` || pathname === '/';
  const isIntercesion = pathname.startsWith(`/${locale}/intercesion`) || pathname.startsWith(`/${locale}/comunidad`);
  const isSantoral = pathname.startsWith(`/${locale}/santoral`);
  const isCustodios = pathname.startsWith(`/${locale}/ajustes`);

  const intercessionLabel =
    dict?.intercession ||
    (isSupportedLocale(locale) ? INTERCESSION_FALLBACKS[locale] : INTERCESSION_FALLBACKS.es);
  const custodiansLabel = dict?.custodians || dict?.settings || 'Custodios';

  return (
    <nav className="fixed bottom-0 w-full pb-[env(safe-area-inset-bottom)] z-50 bg-[#F3EFE6]/95 dark:bg-[#18181B]/95 backdrop-blur-md border-t border-[#E5DFD3] dark:border-[#27272A] shadow-[0_-5px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_-5px_20px_rgba(0,0,0,0.5)] transition-colors duration-300">
      <div className="grid grid-cols-4 items-center py-2 px-2 max-w-lg mx-auto w-full">
        {/* 1. Altar */}
        <Link 
          href={`/${locale}`} 
          className={getNavItemClassName(isAltar)}
        >
          <Church size={22} strokeWidth={isAltar ? 2.5 : 2} />
          <span className="text-[11px] font-semibold tracking-wide text-center truncate max-w-full w-full block px-0.5">
            {dict?.altar || 'Altar'}
          </span>
        </Link>

        {/* 2. Intercesión */}
        <Link 
          href={`/${locale}/intercesion`} 
          className={getNavItemClassName(isIntercesion)}
        >
          <Users size={22} strokeWidth={isIntercesion ? 2.5 : 2} />
          <span className="text-[11px] font-semibold tracking-wide text-center truncate max-w-full w-full block px-0.5">
            {intercessionLabel}
          </span>
        </Link>
        
        {/* 3. Santoral */}
        <Link 
          href={`/${locale}/santoral`} 
          className={getNavItemClassName(isSantoral)}
        >
          <BookOpen size={22} strokeWidth={isSantoral ? 2.5 : 2} />
          <span className="text-[11px] font-semibold tracking-wide text-center truncate max-w-full w-full block px-0.5">
            {dict?.saints || dict?.santoral || 'Santoral'}
          </span>
        </Link>

        {/* 4. Custodios */}
        <Link 
          href={`/${locale}/ajustes`} 
          title={custodiansLabel}
          aria-label={custodiansLabel}
          className={getNavItemClassName(isCustodios)}
        >
          <Shield size={22} strokeWidth={isCustodios ? 2.5 : 2} />
          <span className="text-[11px] font-semibold tracking-wide text-center truncate max-w-full w-full block px-0.5">
            {custodiansLabel}
          </span>
        </Link>
      </div>
    </nav>
  );
}
