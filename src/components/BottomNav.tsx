"use client"
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Church, Users, BookOpen, Shield } from 'lucide-react';

export default function BottomNav({ locale, dict }: { locale: string, dict: Record<string, string> }) {
  const pathname = usePathname();

  // Pantallas de inmersión completa (Oración guiada e invitación): sin barra inferior
  const hideNav = pathname.startsWith(`/${locale}/rezo`) || pathname.startsWith(`/${locale}/invitacion`);

  // Determinar la ruta activa
  const isAltar = pathname === `/${locale}` || pathname === '/';
  const isComunidad = pathname.startsWith(`/${locale}/comunidad`);
  const isSantoral = pathname.startsWith(`/${locale}/santoral`);
  const isAjustes = pathname.startsWith(`/${locale}/ajustes`);

  if (hideNav) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#F3EFE6]/95 dark:bg-[#18181B]/95 backdrop-blur-md border-t border-[#E5DFD3] dark:border-[#27272A] pb-[env(safe-area-inset-bottom)] shadow-[0_-5px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_-5px_20px_rgba(0,0,0,0.5)] transition-colors duration-300">
      <div className="flex justify-around items-center py-2 px-1 max-w-lg mx-auto">
        <Link href={`/${locale}`} className={`flex flex-col items-center gap-1 py-1 px-3 min-w-[62px] min-h-[48px] justify-center rounded-xl transition-all ${isAltar ? 'text-[#78540B] dark:text-[#D4AF37] font-bold bg-[#D4AF37]/20 dark:bg-[#D4AF37]/15' : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200'}`}>
          <Church size={22} strokeWidth={isAltar ? 2.5 : 2} />
          <span className="text-[11px] font-semibold tracking-wide">{dict?.altar || 'Altar'}</span>
        </Link>

        <Link href={`/${locale}/comunidad`} className={`flex flex-col items-center gap-1 py-1 px-3 min-w-[62px] min-h-[48px] justify-center rounded-xl transition-all ${isComunidad ? 'text-[#78540B] dark:text-[#D4AF37] font-bold bg-[#D4AF37]/20 dark:bg-[#D4AF37]/15' : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200'}`}>
          <Users size={22} strokeWidth={isComunidad ? 2.5 : 2} />
          <span className="text-[11px] font-semibold tracking-wide">{dict?.community || dict?.comunidad || 'Community'}</span>
        </Link>
        
        <Link href={`/${locale}/santoral`} className={`flex flex-col items-center gap-1 py-1 px-3 min-w-[62px] min-h-[48px] justify-center rounded-xl transition-all ${isSantoral ? 'text-[#78540B] dark:text-[#D4AF37] font-bold bg-[#D4AF37]/20 dark:bg-[#D4AF37]/15' : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200'}`}>
          <BookOpen size={22} strokeWidth={isSantoral ? 2.5 : 2} />
          <span className="text-[11px] font-semibold tracking-wide">{dict?.saints || dict?.santoral || 'Saints'}</span>
        </Link>

        <Link 
          href={`/${locale}/ajustes`} 
          title="Custodia & Sostenimiento"
          aria-label={dict?.settings || 'Custodia'}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 min-w-[62px] min-h-[48px] justify-center rounded-xl transition-all ${isAjustes ? 'text-[#78540B] dark:text-[#D4AF37] font-bold bg-[#D4AF37]/20 dark:bg-[#D4AF37]/15' : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200'}`}
        >
          <Shield size={22} strokeWidth={isAjustes ? 2.5 : 2} />
          <span className="text-[11px] font-semibold tracking-wide text-center">
            {dict?.settings || 'Custodia'}
          </span>
        </Link>
      </div>
    </nav>
  );
}
