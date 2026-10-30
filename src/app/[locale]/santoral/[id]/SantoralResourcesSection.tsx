"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Smartphone, Sparkles, Watch, Shield, Crown } from 'lucide-react';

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
  const [isCustodio, setIsCustodio] = useState(true);
  const [custodioToken, setCustodioToken] = useState<string | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const foundationalOpen = new Date().getFullYear() <= 2026;
        const active =
          foundationalOpen ||
          localStorage.getItem('lumenpax_is_custodio') === 'true' ||
          Boolean(localStorage.getItem('lumenpax_custodio_key'));
        const token = localStorage.getItem('lumenpax_user_token');
        setIsCustodio(active);
        setCustodioToken(token);
      } catch {
        setIsCustodio(true);
      }
    });
  }, []);

  const encodedId = encodeURIComponent(saintId);
  const custodianParam = isCustodio
    ? `&isCustodian=true${custodioToken ? `&token=${encodeURIComponent(custodioToken)}` : ''}`
    : '';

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
            <Sparkles size={16} className="text-[#D4AF37] group-hover:scale-110 transition-transform" />
            <div className="flex flex-col items-center">
              <span>{dict?.download_stamp || "[ ↓ Estampa Devocional ]"}</span>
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
              <span>{dict?.download_wallpaper || "[ ↓ Fondo de Altar ]"}</span>
              <span className="text-[10px] opacity-75 font-mono normal-case">9:16 • 1080×1920px</span>
            </div>
          </a>
        </div>
      </div>

      {/* 2. NIVEL EXCLUSIVO DE CUSTODIOS Y PORTADORES DE LLAVES */}
      {isCustodio ? (
        <div className="pt-2 border-t border-[#D4AF37]/20">
          <div className="flex items-center justify-center gap-1.5 mb-2.5">
            <Crown size={13} className="text-[#D4AF37]" />
            <h4 className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-serif font-bold">
              Edición Exclusiva para Custodios
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Fondo Móvil Alta Definición (1080x2400px - 300px superiores despejados) */}
            <a
              href={`/api/og/descargable?id=${encodedId}&locale=${locale}&format=hd_wallpaper${custodianParam}&download=1`}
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
              href={`/api/og/descargable?id=${encodedId}&locale=${locale}&format=smartwatch${custodianParam}&download=1`}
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
      ) : (
        <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 text-center">
          <Link
            href={`/${locale}/ajustes`}
            className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400 hover:text-[#D4AF37] transition-colors"
          >
            <Shield size={12} className="text-[#D4AF37]" />
            <span>Fondo Móvil HD (1080×2400) y Esfera Smartwatch AMOLED disponibles para Custodios de LumenPax</span>
          </Link>
        </div>
      )}
    </section>
  );
}
