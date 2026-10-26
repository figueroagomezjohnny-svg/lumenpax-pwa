"use client";

import type { ChangeEvent } from 'react';
import { useRouter, usePathname } from 'next/navigation';

import { SUPPORTED_LOCALES, type SupportedLocale } from '@/i18n';

export default function LanguageSelector({ currentLocale }: { currentLocale: string }) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLanguageChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value;
    const segments = pathname.split('/').filter(Boolean);
    
    if (segments.length > 0 && (SUPPORTED_LOCALES as readonly string[]).includes(segments[0])) {
      segments[0] = newLocale;
    } else {
      segments.unshift(newLocale);
    }
    
    const newPath = `/${segments.join('/')}`;
    router.push(newPath);
    router.refresh();
  };

  return (
    <div className="relative group flex items-center">
      <select 
        value={currentLocale}
        onChange={handleLanguageChange}
        className="bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 rounded-xl px-2.5 py-1.5 pr-6 text-xs text-zinc-800 dark:text-zinc-200 outline-none cursor-pointer appearance-none font-bold uppercase transition-all shadow-sm focus:ring-1 focus:ring-[#D4AF37]/50"
      >
        <option value="es" className="bg-[#F3EFE6] text-[#1C1917] dark:bg-[#121214] dark:text-white">ES</option>
        <option value="en" className="bg-[#F3EFE6] text-[#1C1917] dark:bg-[#121214] dark:text-white">EN</option>
        <option value="pt" className="bg-[#F3EFE6] text-[#1C1917] dark:bg-[#121214] dark:text-white">PT</option>
        <option value="it" className="bg-[#F3EFE6] text-[#1C1917] dark:bg-[#121214] dark:text-white">IT</option>
        <option value="fr" className="bg-[#F3EFE6] text-[#1C1917] dark:bg-[#121214] dark:text-white">FR</option>
        <option value="pl" className="bg-[#F3EFE6] text-[#1C1917] dark:bg-[#121214] dark:text-white">PL</option>
        <option value="de" className="bg-[#F3EFE6] text-[#1C1917] dark:bg-[#121214] dark:text-white">DE</option>
        <option value="tl" className="bg-[#F3EFE6] text-[#1C1917] dark:bg-[#121214] dark:text-white">TL</option>
      </select>
      <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500 dark:text-zinc-400">
        <svg width="8" height="5" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}
