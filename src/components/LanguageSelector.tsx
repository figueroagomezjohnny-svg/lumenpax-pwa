"use client";

import { useRouter, usePathname } from 'next/navigation';
import { SUPPORTED_LOCALES, LOCALE_NAMES, LOCALE_FLAGS, type SupportedLocale } from '@/i18n';

export default function LanguageSelector({ currentLocale }: { currentLocale: string }) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLanguageChange = (newLocale: string) => {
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
    <div className="relative group flex items-center max-w-[210px] sm:max-w-[240px]">
      <select 
        value={currentLocale}
        onChange={(e) => handleLanguageChange(e.target.value)}
        className="w-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 rounded-xl px-2.5 py-1.5 pr-7 text-xs text-zinc-800 dark:text-zinc-200 outline-none cursor-pointer appearance-none font-bold uppercase transition-all shadow-sm focus:ring-1 focus:ring-[#D4AF37]/50 truncate"
        title="Seleccionar idioma del santuario"
      >
        {SUPPORTED_LOCALES.map((loc) => (
          <option key={loc} value={loc} className="bg-[#F3EFE6] text-[#1C1917] dark:bg-[#121214] dark:text-white">
            {LOCALE_FLAGS[loc]} {loc.toUpperCase()} · {LOCALE_NAMES[loc]}
          </option>
        ))}
      </select>
      <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500 dark:text-zinc-400">
        <svg width="8" height="5" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}
