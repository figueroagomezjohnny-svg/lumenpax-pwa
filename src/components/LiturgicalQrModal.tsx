"use client";

import React, { useEffect, useState, useRef } from "react";
import QRCode from "qrcode";
import { X, QrCode as QrIcon, Check, Copy, Printer, Download } from "lucide-react";
import { useLocaleDict } from "@/components/DictionaryProvider";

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
  subtitle,
  badge,
}: LiturgicalQrModalProps) {
  const { dict } = useLocaleDict();
  const sDict = dict.Share || {};
  const aDict = dict.Accessibility || {};
  const resolvedSubtitle =
    subtitle ||
    sDict.qr_subtitle_default ||
    "Escanea con la cámara de tu móvil o imprime para tu comunidad parroquial";
  const resolvedBadge = badge || sDict.qr_badge_default || "LumenPax • Código Litúrgico";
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
    setTimeout(() => {
      try {
        URL.revokeObjectURL(downloadUrl);
      } catch {}
    }, 40000);
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[160] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overscroll-contain"
      role="dialog"
      aria-modal="true"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-sm sm:max-w-md max-h-[92dvh] overflow-y-auto overscroll-contain bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-7 shadow-2xl space-y-5 text-center animate-in zoom-in-95 duration-200">
        {/* Cabecera */}
        <div className="flex items-center justify-between gap-3 w-full mb-4 pb-3 border-b border-[#D6CFC2] dark:border-[#D4AF37]/20">
          <span className="text-xs uppercase font-mono font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center gap-1.5 min-w-0 flex-wrap">
            <QrIcon size={12} className="shrink-0" />
            <span className="break-words leading-snug">{resolvedBadge}</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
            aria-label={aDict.close_dialog || "Cerrar ventana"}
          >
            <X size={18} />
          </button>
        </div>

        {/* Título y Subtítulo con Contraste Litúrgico Óptimo */}
        <div className="space-y-2 mb-3 text-center">
          <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#111113] dark:text-[#F4F4F5] tracking-tight">
            {title}
          </h3>
          <p className="text-sm sm:text-base text-[#4A463F] dark:text-[#D4D4D8] font-sans font-normal leading-relaxed max-w-sm mx-auto">
            {resolvedSubtitle}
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
              <div className="w-48 h-48 sm:w-56 sm:h-56 flex flex-col items-center justify-center text-[#4A463F] gap-2">
                <QrIcon size={36} className="text-[#78530D] animate-pulse" />
                <span className="text-xs font-semibold">{sDict.qr_generating || "Generando QR..."}</span>
              </div>
            )}
          </div>
        </div>

        {/* Enlace en texto y botón copiar */}
        <div className="p-2.5 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 text-[#111113] dark:text-[#F4F4F5] flex items-center justify-between gap-2 text-left">
          <span className="text-xs font-mono text-[#111113] dark:text-[#F4F4F5] break-all leading-snug min-w-0 flex-1">
            {url}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="p-1.5 px-2.5 rounded-lg bg-[#FDFBF7] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#18181B] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer shrink-0"
            title={sDict.qr_copy_title || "Copiar enlace"}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? (sDict.copied || "Copiado") : (sDict.copy || "Copiar")}</span>
          </button>
        </div>

        {/* Botones de Acción (Descargar / Imprimir cartel) */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="py-2.5 px-3 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Download size={14} className="shrink-0" />
            <span>{sDict.qr_download_svg || "Descargar SVG"}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="py-2.5 px-3 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md active:scale-95"
          >
            <Printer size={14} className="shrink-0" />
            <span>{sDict.qr_print_poster || "Imprimir Cartel"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
