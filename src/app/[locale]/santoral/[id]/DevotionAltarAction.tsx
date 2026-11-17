"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Shield } from 'lucide-react';
import { getActiveAltarDevotions, saveActiveAltarDevotions, triggerSilentPreferencesBackup } from '@/lib/altarSync';
import { DEVOTIONAL_STATE_EVENT } from '@/lib/devotionalState';
import { schedulePatronFeastReminders } from '@/lib/PrayerReminders';
import { safeGetItem, safeSetItem } from '@/lib/safeStorage';

export default function DevotionAltarAction({
  id,
  title,
  category,
  imageUrl,
  prayer,
  locale,
  dict
}: {
  id?: string;
  title: string;
  category: string;
  imageUrl?: string | null;
  prayer?: string | null;
  locale: string;
  dict?: {
    placed_on_altar?: string;
    go_to_altar?: string;
    place_marian?: string;
    place_patron?: string;
  };
}) {
  const router = useRouter();
  const [assigned, setAssigned] = useState(false);

  useEffect(() => {
    try {
      const devotions = getActiveAltarDevotions(undefined, locale);
      const isMarian = category === 'mariana';
      const activeId = isMarian ? devotions.marianId : devotions.patronId;
      const activeTitle = isMarian ? devotions.marianTitle : devotions.patronTitle;
      const normalizedTitle = title.trim().toLowerCase();
      const normalizedActiveTitle = (activeTitle || '').trim().toLowerCase();
      const matchesId = Boolean(id && activeId && activeId === id);
      const hasStoredSelection = Boolean(safeGetItem(isMarian ? 'marian_devotion' : 'patron_saint'));
      const matchesTitle = Boolean(
        (activeId || hasStoredSelection) &&
        normalizedActiveTitle &&
        normalizedActiveTitle === normalizedTitle
      );
      if (matchesId || matchesTitle) {
        queueMicrotask(() => setAssigned(true));
      }
    } catch {
      // Almacenamiento bloqueado en navegación privada estricta
    }
  }, [id, title, category, locale]);

  const handlePlaceOnAltar = () => {
    try {
      const type = category === 'mariana' ? 'marian' : 'patron';
      saveActiveAltarDevotions(type, {
        id: id || null,
        title,
        image_url: imageUrl || null,
        ...(prayer ? { prayer } : {}),
      });
      safeSetItem('lumenpax_onboarding_completed', 'true');
      schedulePatronFeastReminders(undefined, locale);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent(DEVOTIONAL_STATE_EVENT));
      }
      triggerSilentPreferencesBackup(500);
    } catch {
      // Navegación en modo incógnito estricto o almacenamiento bloqueado
    }
    setAssigned(true);
  };

  return (
    <div className="flex justify-center items-center gap-2 mt-4 max-w-full">
      {assigned ? (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="bg-[#78530D]/15 dark:bg-[#D4AF37]/20 border border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158] text-sm font-semibold px-4 py-2.5 rounded-xl inline-flex items-center justify-center text-center leading-tight gap-1.5 shadow-sm">
            <Shield size={14} className="shrink-0" /> <span>{dict?.placed_on_altar || "Colocado en tu Altar"}</span>
          </span>
          <button 
            onClick={() => router.push(`/${locale}`)}
            className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] text-sm font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm active:scale-95 inline-flex items-center justify-center text-center leading-tight"
          >
            {dict?.go_to_altar || "Ir al Altar"}
          </button>
        </div>
      ) : (
        <button 
          onClick={handlePlaceOnAltar}
          className="bg-surface dark:bg-white/5 hover:bg-[#78530D]/10 dark:hover:bg-[#D4AF37]/15 border border-black/15 dark:border-white/15 hover:border-[#78530D] dark:hover:border-[#D4AF37] text-[#111113] dark:text-[#F4F4F5] text-sm font-semibold px-4 py-2.5 rounded-xl inline-flex items-center justify-center text-center gap-2 transition-all active:scale-95 shadow-sm cursor-pointer leading-snug max-w-full break-words"
        >
          <Shield size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
          <span className="text-center">
            {category === 'mariana' 
              ? (dict?.place_marian || 'Colocar como Advocación Mariana en mi Altar') 
              : (dict?.place_patron || 'Colocar como Santo Patrono en mi Altar')}
          </span>
        </button>
      )}
    </div>
  )
}
