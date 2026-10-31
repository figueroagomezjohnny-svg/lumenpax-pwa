"use client"
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Church, Users, BookOpen, Shield, Maximize, Minimize, Smartphone, QrCode } from 'lucide-react';
import type { DailyLiturgy } from '@/lib/liturgy';
import { isSupportedLocale, type SupportedLocale } from '@/i18n';
import LiturgicalQrModal from '@/components/LiturgicalQrModal';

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
  settingsDict?: Record<string, string>;
  liturgy?: DailyLiturgy | null;
  children?: React.ReactNode;
}

export default function BottomNav({ locale, dict, settingsDict, liturgy, children }: AdaptiveNavProps) {
  const pathname = usePathname();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [syncUrl, setSyncUrl] = useState('');

  // Detección y listener de Pantalla Completa + atajo de teclado 'F'
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement || (document as any).webkitFullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === 'f' || e.key === 'F') &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName) &&
        !(e.target as HTMLElement)?.isContentEditable
      ) {
        if (!document.fullscreenElement && !(document as any).webkitFullscreenElement) {
          if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(() => {});
          } else if ((document.documentElement as any).webkitRequestFullscreen) {
            (document.documentElement as any).webkitRequestFullscreen();
          }
        } else {
          if (document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
          } else if ((document as any).webkitExitFullscreen) {
            (document as any).webkitExitFullscreen();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleFullscreen = () => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement && !(document as any).webkitFullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if ((document.documentElement as any).webkitRequestFullscreen) {
        (document.documentElement as any).webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if ((document as any).webkitExitFullscreen) {
        (document as any).webkitExitFullscreen();
      }
    }
  };

  const handleOpenSyncModal = async () => {
    if (typeof window === 'undefined') return;
    const origin = window.location.origin;
    const url = new URL(`/${locale}`, origin);

    let name = '';
    let key = '';
    let userToken = '';
    try {
      name = localStorage.getItem('lumenpax_user_name') || '';
      if (name) url.searchParams.set('altarName', name);

      const patronRaw = localStorage.getItem('lumenpax_patron_devotion') || localStorage.getItem('patron_saint');
      if (patronRaw) {
        try {
          const p = JSON.parse(patronRaw);
          if (p.id) url.searchParams.set('patron', p.id);
          else if (p.title) url.searchParams.set('patron', p.title);
        } catch {
          url.searchParams.set('patron', patronRaw);
        }
      }

      const marianRaw = localStorage.getItem('lumenpax_marian_devotion') || localStorage.getItem('marian_devotion');
      if (marianRaw) {
        try {
          const m = JSON.parse(marianRaw);
          if (m.id) url.searchParams.set('marian', m.id);
          else if (m.title) url.searchParams.set('marian', m.title);
        } catch {
          url.searchParams.set('marian', marianRaw);
        }
      }

      key = localStorage.getItem('lumenpax_custodio_key') || localStorage.getItem('lumenpax_restoration_key') || '';
      userToken = localStorage.getItem('lumenpax_user_token') || '';
    } catch {}

    // BLINDAJE DEFENSIVO: Emisión de Magic Link Efímero (15 min) en lugar de token crudo en URL
    if (key || userToken) {
      try {
        const res = await fetch('/api/keys/restore', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'create_magic',
            key,
            user_token: userToken,
            altar_name: name,
          }),
        });
        const magicData = await res.json();
        if (magicData.ok && magicData.temp_code) {
          url.searchParams.set('magic', magicData.temp_code);
        }
      } catch (err) {
        console.error('[BottomNav] Error creando Magic Link efímero:', err);
      }
    }

    setSyncUrl(url.toString());
    setSyncModalOpen(true);
  };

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

        {/* Al pie de la barra lateral izquierda: Módulo Santuario en Navegador (Modo Retiro & Sincronización Móvil) */}
        <div className="p-3 m-3 rounded-xl bg-[#F3EFE6]/70 dark:bg-[#27272A]/60 border border-[#D4AF37]/30 flex flex-col gap-2 shadow-xs transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#78540B] dark:text-[#D4AF37] flex items-center gap-1.5">
              <span>{settingsDict?.browser_sanctuary_title || dict?.browser_sanctuary_title || "Santuario en Navegador"}</span>
            </span>
            <span className="text-[9px] font-mono text-zinc-600 dark:text-zinc-400 font-semibold bg-black/5 dark:bg-white/5 px-1.5 py-0.5 rounded border border-black/5 dark:border-white/5">
              Web
            </span>
          </div>

          <div className="flex flex-col gap-1.5 pt-0.5">
            {/* Botón 1: Modo Retiro (Pantalla Completa) */}
            <button
              type="button"
              onClick={toggleFullscreen}
              className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg bg-white/70 dark:bg-black/30 hover:bg-[#D4AF37]/15 border border-[#E5DFD3] dark:border-white/10 hover:border-[#D4AF37]/50 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-all cursor-pointer text-left active:scale-98 shadow-2xs"
              title="Alternar pantalla completa para orar sin distracciones (Atajo: tecla F)"
            >
              <div className="flex items-center gap-2 min-w-0">
                {isFullscreen ? (
                  <Minimize size={14} className="text-[#D4AF37] shrink-0" />
                ) : (
                  <Maximize size={14} className="text-[#D4AF37] shrink-0" />
                )}
                <span className="truncate text-[11px] font-sans font-medium">
                  {isFullscreen
                    ? (settingsDict?.exit_fullscreen || "Salir de Retiro")
                    : (settingsDict?.fullscreen || "Modo Retiro")}
                </span>
              </div>
              <span className="text-[9px] font-mono text-zinc-600 dark:text-zinc-400 font-semibold px-1 py-0.5 rounded bg-black/5 dark:bg-white/5">
                F
              </span>
            </button>

            {/* Botón 2: Sincronizar con Móvil (QR) */}
            <button
              type="button"
              onClick={handleOpenSyncModal}
              className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg bg-white/70 dark:bg-black/30 hover:bg-[#D4AF37]/15 border border-[#E5DFD3] dark:border-white/10 hover:border-[#D4AF37]/50 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-all cursor-pointer text-left active:scale-98 shadow-2xs"
              title="Escanea un código QR desde tu teléfono para transferir tu Altar sin registrarte"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Smartphone size={14} className="text-[#D4AF37] shrink-0" />
                <span className="truncate text-[11px] font-sans font-medium">
                  {settingsDict?.sync_phone_btn || dict?.sync_phone_btn || "Llevar a mi Móvil"}
                </span>
              </div>
              <QrCode size={13} className="text-[#78540B] dark:text-[#D4AF37] shrink-0" />
            </button>
          </div>
        </div>
      </aside>

      {/* Modal Litúrgico de Código QR para Sincronizar con el Móvil */}
      <LiturgicalQrModal
        isOpen={syncModalOpen}
        onClose={() => setSyncModalOpen(false)}
        url={syncUrl}
        title={settingsDict?.sync_modal_title || dict?.sync_modal_title || "Llevar mi Altar a mi Teléfono"}
        subtitle={settingsDict?.sync_modal_subtitle || dict?.sync_modal_subtitle || "Escanea este código con la cámara de tu móvil para transferir tu Altar al instante sin crear cuentas ni usar contraseñas."}
        badge={settingsDict?.sync_modal_badge || dict?.sync_modal_badge || "LumenPax • Sincronización Sin Cuentas"}
      />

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
