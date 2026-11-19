"use client";

import { useState } from 'react';
import { Smartphone, Sparkles, Crown } from 'lucide-react';
import { universalImageDownload } from '@/lib/universalImageDownload';

interface SantoralResourcesSectionProps {
  saintId: string;
  slug?: string;
  imageUrl?: string | null;
  locale: string;
  dict?: {
    resources_header?: string;
    download_wallpaper?: string;
    download_stamp?: string;
    prayer_formats_title?: string;
    lockscreen_hd?: string;
    lockscreen_hd_desc?: string;
  };
}

export default function SantoralResourcesSection({
  saintId,
  slug,
  imageUrl,
  locale,
  dict,
}: SantoralResourcesSectionProps) {
  const [downloadingFormat, setDownloadingFormat] = useState<string | null>(null);
  const isDownloading = downloadingFormat !== null;

  const encodedId = encodeURIComponent(saintId);
  const safeSlug = slug || saintId;
  const encodedSlug = encodeURIComponent(safeSlug);
  const imageParam = imageUrl ? `&imageUrl=${encodeURIComponent(imageUrl)}` : '';

  const estampaUrl = `/api/og/descargable?id=${encodedId}&slug=${encodedSlug}&locale=${locale}&format=estampa&download=1&v=4${imageParam}`;
  const wallpaperUrl = `/api/og/descargable?id=${encodedId}&slug=${encodedSlug}&locale=${locale}&format=wallpaper&download=1&v=4${imageParam}`;
  const hdWallpaperUrl = `/api/og/descargable?id=${encodedId}&slug=${encodedSlug}&locale=${locale}&format=hd_wallpaper&isCustodian=true&download=1&v=4${imageParam}`;

  const handleResourceClick = async (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    format: string,
    title: string
  ) => {
    e.preventDefault();
    if (isDownloading) return;
    setDownloadingFormat(format);
    try {
      await universalImageDownload({
        url,
        filename: `lumenpax-${safeSlug}-${format}.png`,
        title,
        locale,
      });
    } finally {
      setDownloadingFormat(null);
    }
  };

  return (
    <section className="pt-2 space-y-4">
      {/* 1. NIVEL PÚBLICO GENERAL */}
      <div>
        <h3 className="text-sm uppercase tracking-widest text-[#3F3F46] dark:text-[#E4E4E7] font-bold mb-3 text-center">
          {dict?.resources_header || "Recursos y Estampas de Devoción"}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Estampa Devocional (2:3 — 1080x1620px) */}
          <a
            href={estampaUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={`lumenpax-${safeSlug}-estampa-2x3.png`}
            onClick={(e) =>
              handleResourceClick(
                e,
                estampaUrl,
                'estampa-2x3',
                dict?.download_stamp || 'Estampa Devocional'
              )
            }
            aria-disabled={isDownloading}
            className={`border-2 border-[#78530D]/55 dark:border-[#D4AF37]/60 hover:border-[#78530D] dark:hover:border-[#D4AF37] bg-transparent hover:bg-[#78530D]/10 dark:hover:bg-[#D4AF37]/10 text-[#78530D] dark:text-[#E5C158] rounded-2xl py-3.5 px-4 font-semibold text-sm tracking-wider uppercase transition-all inline-flex items-center justify-center gap-2.5 active:scale-98 shadow-sm cursor-pointer group text-center leading-snug ${
              downloadingFormat === 'estampa-2x3' ? 'opacity-60 cursor-wait' : ''
            }`}
          >
            <Crown size={16} className="text-[#78530D] dark:text-[#D4AF37] group-hover:scale-110 transition-transform shrink-0" />
            <div className="flex flex-col items-center">
              <span>{dict?.download_stamp || "↓ Estampa Devocional"}</span>
              <span className="text-xs text-[#3F3F46] dark:text-[#E4E4E7] font-mono normal-case">2:3 • 1080×1620px</span>
            </div>
          </a>

          {/* Estado / Fondo de Altar (9:16 — 1080x1920px) */}
          <a
            href={wallpaperUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={`lumenpax-${safeSlug}-fondo-9x16.png`}
            onClick={(e) =>
              handleResourceClick(
                e,
                wallpaperUrl,
                'fondo-9x16',
                dict?.download_wallpaper || 'Fondo de Altar'
              )
            }
            aria-disabled={isDownloading}
            className={`border-2 border-[#78530D]/55 dark:border-[#D4AF37]/60 hover:border-[#78530D] dark:hover:border-[#D4AF37] bg-transparent hover:bg-[#78530D]/10 dark:hover:bg-[#D4AF37]/10 text-[#78530D] dark:text-[#E5C158] rounded-2xl py-3.5 px-4 font-semibold text-sm tracking-wider uppercase transition-all inline-flex items-center justify-center gap-2.5 active:scale-98 shadow-sm cursor-pointer group text-center leading-snug ${
              downloadingFormat === 'fondo-9x16' ? 'opacity-60 cursor-wait' : ''
            }`}
          >
            <Smartphone size={16} className="text-[#78530D] dark:text-[#D4AF37] group-hover:scale-110 transition-transform shrink-0" />
            <div className="flex flex-col items-center">
              <span>{dict?.download_wallpaper || "↓ Fondo de Altar"}</span>
              <span className="text-xs text-[#3F3F46] dark:text-[#E4E4E7] font-mono normal-case">9:16 • 1080×1920px</span>
            </div>
          </a>
        </div>
      </div>

      {/* 2. EDICIÓN ALTA DEFINICIÓN (FONDO HD - 100% LIBRE PARA TODOS) */}
      <div className="pt-2 border-t border-[#78530D]/20 dark:border-[#D4AF37]/20">
        <div className="flex items-center justify-center gap-1.5 mb-2.5">
          <Sparkles size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
          <h4 className="text-xs uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] font-serif font-bold text-center">
            {dict?.prayer_formats_title || "Formatos de Oración y Contemplación Personal"}
          </h4>
        </div>

        <div className="max-w-md mx-auto">
          {/* Fondo Móvil Alta Definición (1080x1920px - Zona segura anti-parallax y reloj despejado) */}
          <a
            href={hdWallpaperUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={`lumenpax-${safeSlug}-lockscreen-hd.png`}
            onClick={(e) =>
              handleResourceClick(
                e,
                hdWallpaperUrl,
                'lockscreen-hd',
                dict?.lockscreen_hd || 'Fondo Lockscreen HD'
              )
            }
            aria-disabled={isDownloading}
            className={`border-2 border-[#78530D] dark:border-[#D4AF37] bg-[#78530D]/10 dark:bg-[#D4AF37]/10 hover:bg-[#78530D]/20 dark:hover:bg-[#D4AF37]/20 text-[#78530D] dark:text-[#E5C158] rounded-2xl py-3 px-4 font-semibold text-sm tracking-wider uppercase transition-all flex items-center justify-center gap-2 active:scale-98 shadow-md cursor-pointer group text-center leading-snug ${
              downloadingFormat === 'lockscreen-hd' ? 'opacity-60 cursor-wait' : ''
            }`}
          >
            <Smartphone size={16} className="text-[#78530D] dark:text-[#D4AF37] group-hover:scale-110 transition-transform shrink-0" />
            <div className="flex flex-col items-center">
              <span>{dict?.lockscreen_hd || "Fondo Lockscreen HD"}</span>
              <span className="text-xs text-[#3F3F46] dark:text-[#E4E4E7] font-mono normal-case">
                {(dict?.lockscreen_hd_desc || "1080×1920px • Reloj despejado").replace(/1080[x×]2400/gi, '1080×1920')}
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
