"use client"
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Church, Users, BookOpen, Shield } from 'lucide-react';
import type { DailyLiturgy } from '@/lib/liturgy';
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

function getMobileNavItemClassName(isActive: boolean): string {
  const activeStyles = 'text-[#78540B] dark:text-[#D4AF37] font-bold bg-[#D4AF37]/20 dark:bg-[#D4AF37]/15';
  const inactiveStyles = 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200';
  return `flex flex-col items-center gap-1 py-1 px-1 w-full min-h-[48px] justify-center rounded-xl transition-all overflow-hidden ${
    isActive ? activeStyles : inactiveStyles
  }`;
}

export interface AdaptiveNavProps {
  locale: string;
  dict: Record<string, string>;
  liturgy?: DailyLiturgy | null;
  children?: React.ReactNode;
}

export default function BottomNav({ locale, dict, liturgy, children }: AdaptiveNavProps) {
  const pathname = usePathname();

  // Pantallas de inmersión completa (Oración guiada del Rosario, invitación y widgets embebidos):
  // no renderizan barras de navegación para ofrecer máxima concentración y silencio visual
  const isImmersive =
    pathname.startsWith(`/${locale}/rezo`) ||
    pathname.startsWith(`/${locale}/invitacion`) ||
    pathname.includes('/embed');

  if (isImmersive) {
    return <>{children}</>;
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
  const altarLabel = dict?.altar || 'Altar';
  const santoralLabel = dict?.saints || dict?.santoral || 'Santoral';

  const navItems = [
    { href: `/${locale}`, label: altarLabel, icon: Church, isActive: isAltar },
    { href: `/${locale}/intercesion`, label: intercessionLabel, icon: Users, isActive: isIntercesion },
    { href: `/${locale}/santoral`, label: santoralLabel, icon: BookOpen, isActive: isSantoral },
    { href: `/${locale}/ajustes`, label: custodiansLabel, icon: Shield, isActive: isCustodios },
  ];

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-background text-text-main transition-colors duration-300">
      {/* ══════════════════════════════════════════════════════════════════
          1. BARRA LATERAL IZQUIERDA FIJA (TABLET Y ESCRITORIO >= 768px)
         ══════════════════════════════════════════════════════════════════ */}
      <aside className="hidden md:flex fixed top-0 left-0 h-screen w-56 lg:w-64 flex-col justify-between z-50 bg-[#F3EFE6]/95 dark:bg-[#18181B]/95 backdrop-blur-md border-r border-[#E5DFD3] dark:border-[#27272A] shadow-xs select-none transition-colors">
        <div className="flex flex-col">
          {/* Cabecera Tectónica: Logotipo y Cruz de LumenPax */}
          <Link
            href={`/${locale}`}
            className="p-5 border-b border-[#E5DFD3] dark:border-[#27272A] flex items-center gap-3 group transition-opacity hover:opacity-90"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shadow-sm shrink-0 group-hover:scale-105 transition-transform">
              <Church size={22} className="text-[#D4AF37]" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif font-bold text-xl tracking-wider text-zinc-900 dark:text-[#F4F4F5] leading-none truncate">
                LumenPax
              </span>
              <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-[#78540B] dark:text-[#D4AF37] mt-1.5 leading-none truncate">
                Altar Litúrgico
              </span>
            </div>
          </Link>

          {/* 4 Módulos alineados verticalmente con iconos dorados */}
          <nav className="px-3 py-4 flex flex-col gap-1.5" aria-label="Navegación principal">
            {navItems.map((item) => {
              const active = item.isActive;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all text-xs lg:text-sm font-medium ${
                    active
                      ? 'bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] font-bold border border-[#D4AF37]/35 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-black/5 dark:hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <item.icon
                    size={20}
                    className={
                      active
                        ? 'text-[#78540B] dark:text-[#D4AF37] shrink-0'
                        : 'text-zinc-500 group-hover:text-[#D4AF37] shrink-0 transition-colors'
                    }
                  />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Al pie de la barra lateral: Indicador del Tiempo Litúrgico */}
        {liturgy && (
          <div className="p-3.5 m-3 rounded-2xl bg-black/5 dark:bg-[#121214] border border-[#E5DFD3] dark:border-[#27272A] flex flex-col gap-1.5 shadow-xs">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0 shadow-[0_0_8px_currentColor] animate-pulse"
                style={{ backgroundColor: liturgy.hex, color: liturgy.hex }}
              />
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#78540B] dark:text-[#D4AF37]">
                Tiempo Litúrgico
              </span>
            </div>
            <p className="text-xs font-serif font-bold text-zinc-900 dark:text-zinc-100 truncate">
              {liturgy.seasonName}
            </p>
            {liturgy.celebrationRank && (
              <p className="text-[10px] font-serif italic text-zinc-500 dark:text-zinc-400 truncate">
                {liturgy.celebrationRank}
              </p>
            )}
          </div>
        )}
      </aside>

      {/* ══════════════════════════════════════════════════════════════════
          2. CONTENEDOR PRINCIPAL ADAPTATIVO (DESPLAZAMIENTO LATERAL EN MD:)
         ══════════════════════════════════════════════════════════════════ */}
      <div className="flex-1 w-full md:pl-56 lg:pl-64 min-h-screen flex flex-col">
        {children}
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          3. BARRA INFERIOR MÓVIL (< 768px, CON SAFE-AREA-INSET-BOTTOM)
         ══════════════════════════════════════════════════════════════════ */}
      <nav className="fixed bottom-0 w-full pb-[max(0.75rem,env(safe-area-inset-bottom))] z-50 md:hidden bg-[#F3EFE6]/95 dark:bg-[#18181B]/95 backdrop-blur-md border-t border-[#E5DFD3] dark:border-[#27272A] shadow-[0_-5px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_-5px_20px_rgba(0,0,0,0.5)] transition-colors duration-300">
        <div className="grid grid-cols-4 items-center py-2 px-2 max-w-lg mx-auto w-full">
          {navItems.map((item) => {
            const active = item.isActive;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={getMobileNavItemClassName(active)}
              >
                <item.icon
                  size={22}
                  strokeWidth={active ? 2.5 : 2}
                  className={active ? 'text-[#78540B] dark:text-[#D4AF37]' : ''}
                />
                <span className="text-[11px] font-semibold tracking-wide text-center truncate max-w-full w-full block px-0.5">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
