"use client";

import React, { useEffect, useState, useRef } from "react";
import QRCode from "qrcode";
import { X, QrCode as QrIcon, Check, Copy, Printer, Download, Sparkles } from "lucide-react";

interface LiturgicalQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  title: string;
  subtitle?: string;
  badge?: string;
}

export default function LiturgicalQrModal({
  isOpen,
  onClose,
  url,
  title,
  subtitle = "Escanea con la cámara de tu móvil o imprime para tu comunidad parroquial",
  badge = "LumenPax • Código Litúrgico",
}: LiturgicalQrModalProps) {
  const [svgContent, setSvgContent] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const copyTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    let active = true;
    if (url) {
      QRCode.toString(url, {
        type: "svg",
        margin: 2,
        color: {
          dark: "#121214",
          light: "#FFFFFF",
        },
      })
        .then((svg) => {
          if (active) setSvgContent(svg);
        })
        .catch((err) => {
          console.error("[LiturgicalQrModal] Error generating QR:", err);
        });
    }
    return () => {
      active = false;
    };
  }, [url]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const handleCopy = () => {
    if (!navigator?.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(url)
      .then(() => {
        setCopied(true);
        if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
        copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  const handleDownloadSvg = () => {
    if (!svgContent) return;
    const blob = new Blob([svgContent], { type: "image/svg+xml" });
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `lumenpax-qr-${Date.now()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(downloadUrl);
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[160] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-sm sm:max-w-md bg-[#121214] text-[#F4F4F5] border-2 border-[#D4AF37]/50 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 text-center animate-in zoom-in-95 duration-200">
        {/* Cabecera */}
        <div className="flex items-center justify-between pb-3 border-b border-[#D4AF37]/20">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30 flex items-center gap-1.5 mx-auto">
            <Sparkles size={11} />
            <span>{badge}</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-xl text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Título y Subtítulo con Contraste Litúrgico Óptimo */}
        <div className="space-y-2 mb-3 text-center">
          <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#F4F4F5] tracking-tight">
            {title}
          </h3>
          <p className="text-sm sm:text-base text-zinc-100 dark:text-zinc-100 font-sans font-normal leading-relaxed max-w-sm mx-auto !opacity-100">
            {subtitle}
          </p>
        </div>

        {/* Contenedor del Código QR en Alto Contraste con marco dorado #D4AF37 */}
        <div className="flex justify-center py-1">
          <div className="p-3.5 bg-white rounded-2xl shadow-xl border-2 border-[#D4AF37] flex items-center justify-center">
            {svgContent ? (
              <div
                className="w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                dangerouslySetInnerHTML={{ __html: svgContent }}
              />
            ) : (
              <div className="w-48 h-48 sm:w-56 sm:h-56 flex flex-col items-center justify-center text-zinc-400 gap-2">
                <QrIcon size={36} className="text-[#D4AF37] animate-pulse" />
                <span className="text-xs font-semibold">Generando QR...</span>
              </div>
            )}
          </div>
        </div>

        {/* Enlace en texto y botón copiar */}
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-2 text-left">
          <span className="text-[11px] font-mono text-zinc-300 truncate max-w-[210px] sm:max-w-[260px]">
            {url}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="p-1.5 rounded-lg bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer shrink-0"
            title="Copiar enlace"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? "Copiado" : "Copiar"}</span>
          </button>
        </div>

        {/* Botones de Acción (Descargar / Imprimir cartel) */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="py-2.5 px-3 rounded-xl bg-[#27272A] hover:bg-[#323238] border border-white/10 text-xs font-semibold text-zinc-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Download size={14} className="text-[#D4AF37]" />
            <span>Descargar SVG</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="py-2.5 px-3 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-zinc-950 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md active:scale-95"
          >
            <Printer size={14} />
            <span>Imprimir Cartel</span>
          </button>
        </div>
      </div>
    </div>
  );
}
