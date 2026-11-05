"use client";

import { Smartphone, Watch, Sparkles, Crown } from 'lucide-react';

interface SantoralResourcesSectionProps {
  saintId: string;
  locale: string;
  dict?: {
    resources_header?: string;
    download_wallpaper?: string;
    download_stamp?: string;
  };
}

export default function SantoralResourcesSection({
  saintId,
  locale,
  dict,
}: SantoralResourcesSectionProps) {
  const encodedId = encodeURIComponent(saintId);

  return (
    <section className="pt-2 space-y-4">
      {/* 1. NIVEL PÚBLICO GENERAL */}
      <div>
        <h3 className="text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-bold mb-3 text-center">
          {dict?.resources_header || "Recursos y Estampas de Devoción"}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Estampa Devocional (2:3 — 1200x1800px) */}
          <a
            href={`/api/og/descargable?id=${encodedId}&locale=${locale}&format=estampa&download=1`}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="border-2 border-[#D4AF37]/60 hover:border-[#D4AF37] bg-transparent hover:bg-[#D4AF37]/10 text-[#78540B] dark:text-[#D4AF37] rounded-2xl py-3.5 px-4 font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2.5 active:scale-98 shadow-sm cursor-pointer group text-center"
          >
            <Crown size={16} className="text-[#D4AF37] group-hover:scale-110 transition-transform" />
            <div className="flex flex-col items-center">
              <span>{dict?.download_stamp || "↓ Estampa Devocional"}</span>
              <span className="text-[10px] opacity-75 font-mono normal-case">2:3 • 1200×1800px</span>
            </div>
          </a>

          {/* Estado / Fondo de Altar (9:16 — 1080x1920px) */}
          <a
            href={`/api/og/descargable?id=${encodedId}&locale=${locale}&format=wallpaper&download=1`}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="border-2 border-[#D4AF37]/60 hover:border-[#D4AF37] bg-transparent hover:bg-[#D4AF37]/10 text-[#78540B] dark:text-[#D4AF37] rounded-2xl py-3.5 px-4 font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2.5 active:scale-98 shadow-sm cursor-pointer group text-center"
          >
            <Smartphone size={16} className="text-[#D4AF37] group-hover:scale-110 transition-transform" />
            <div className="flex flex-col items-center">
              <span>{dict?.download_wallpaper || "↓ Fondo de Altar"}</span>
              <span className="text-[10px] opacity-75 font-mono normal-case">9:16 • 1080×1920px</span>
            </div>
          </a>
        </div>
      </div>

      {/* 2. EDICIÓN ALTA DEFINICIÓN (FONDO HD Y SMARTWATCH AMOLED - 100% LIBRE PARA TODOS) */}
      <div className="pt-2 border-t border-[#D4AF37]/20">
        <div className="flex items-center justify-center gap-1.5 mb-2.5">
          <Sparkles size={13} className="text-[#D4AF37]" />
          <h4 className="text-[11px] uppercase tracking-widest text-[#78540B] dark:text-[#D4AF37] font-serif font-bold">
            Formatos de Oración y Contemplación Personal
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Fondo Móvil Alta Definición (1080x2400px - 300px superiores despejados) */}
          <a
            href={`/api/og/descargable?id=${encodedId}&locale=${locale}&format=hd_wallpaper&isCustodian=true&download=1`}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="border-2 border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37] rounded-2xl py-3 px-3 font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 active:scale-98 shadow-md cursor-pointer group text-center"
          >
            <Smartphone size={15} className="text-[#D4AF37] group-hover:scale-110 transition-transform" />
            <div className="flex flex-col items-center">
              <span>Fondo Lockscreen HD</span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono normal-case">
                1080×2400px • Reloj despejado
              </span>
            </div>
          </a>

          {/* Esfera Minimalista para Smartwatch AMOLED (800x800px) */}
          <a
            href={`/api/og/descargable?id=${encodedId}&locale=${locale}&format=smartwatch&isCustodian=true&download=1`}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="border-2 border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37] rounded-2xl py-3 px-3 font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 active:scale-98 shadow-md cursor-pointer group text-center"
          >
            <Watch size={15} className="text-[#D4AF37] group-hover:scale-110 transition-transform" />
            <div className="flex flex-col items-center">
              <span>Esfera Smartwatch AMOLED</span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono normal-case">
                800×800px • Negro puro #000000
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
