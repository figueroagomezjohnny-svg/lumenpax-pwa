"use client";

import React, { useCallback } from 'react';
import { MapPin } from 'lucide-react';
import { useLocaleDict } from '@/components/DictionaryProvider';

interface NearbyChurchButtonProps {
  label?: string;
  className?: string;
}

export default function NearbyChurchButton({
  label,
  className = "inline-flex items-center justify-center gap-2 text-base font-semibold tracking-wide text-[#27272A] dark:text-[#D4D4D8] hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-colors py-3 px-4 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 text-center active:scale-98 cursor-pointer"
}: NearbyChurchButtonProps) {
  const { dict } = useLocaleDict();
  const resolvedLabel = label || dict.Altar?.find_church_btn || "Localizar Iglesia Católica más cercana";
  const handleLocate = useCallback(() => {
    const fallbackUrl = 'https://www.google.com/maps/search/?api=1&query=Iglesia+Catolica';
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const exactUrl = `https://www.google.com/maps/search/Iglesia+Catolica/@${lat},${lng},15z`;
        window.open(exactUrl, '_blank', 'noopener,noreferrer');
      },
      () => {
        window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
      },
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 60000 }
    );
  }, []);

  return (
    <button
      type="button"
      onClick={handleLocate}
      className={className}
    >
      <MapPin size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
      <span>{resolvedLabel}</span>
    </button>
  );
}

