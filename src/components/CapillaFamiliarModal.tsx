"use client";

import React, { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";
import { X, Flame, Copy, Check, Share2, MessageCircle, Send, ExternalLink } from "lucide-react";

export interface CapillaFamiliarModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: string;
  intentionText: string;
  altarName?: string;
  dict?: Record<string, string>;
  onOpenCircle?: () => void;
}

export default function CapillaFamiliarModal({
  isOpen,
  onClose,
  locale,
  intentionText,
  altarName,
  dict,
  onOpenCircle,
}: CapillaFamiliarModalProps) {
  const [svgContent, setSvgContent] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string>("");
  const [customIntention, setCustomIntention] = useState<string>("");
  const copyTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setCustomIntention(intentionText || "");
  }, [intentionText, isOpen]);

  const cleanIntention = (customIntention || intentionText || "").trim();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const origin = window.location.origin;
    const url = new URL(`/${locale}/intercesion`, origin);
    url.searchParams.set("create", "circle");
    url.searchParams.set("urgent", "1");
    if (cleanIntention) {
      url.searchParams.set("title", cleanIntention);
    }
    const finalUrl = url.toString();
    setShareUrl(finalUrl);

    let active = true;
    QRCode.toString(finalUrl, {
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
        console.error("[CapillaIntimaModal] Error generando QR:", err);
      });

    return () => {
      active = false;
    };
  }, [locale, cleanIntention]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  if (!isOpen) return null;

  const titleTemplate =
    dict?.capilla_share_message_template ||
    "Te invito a nuestra Capilla Íntima de oración en LumenPax: «{title}». Enciende tu cirio y oremos juntos aquí: {url}";

  const shareMessage = titleTemplate
    .replace("{title}", cleanIntention || (altarName ? `${altarName}` : "Nuestra Intención"))
    .replace("{url}", shareUrl);

  const handleCopyLink = () => {
    if (!navigator?.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(shareUrl)
      .then(() => {
        setCopied(true);
        if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
        copyTimeoutRef.current = setTimeout(() => setCopied(false), 2500);
      })
      .catch(() => {});
  };

  const handleShareSystem = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `LumenPax · ${dict?.capilla_modal_title || "Capilla Íntima de Oración"}`,
          text: shareMessage,
          url: shareUrl,
        });
      } catch (err: unknown) {
        if ((err as Error)?.name !== "AbortError") {
          handleCopyLink();
        }
      }
    } else {
      handleCopyLink();
    }
  };

  const whatsappHref = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage)}`;
  const telegramHref = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareMessage)}`;

  return (
    <div
      className="fixed inset-0 z-[170] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-lg bg-[#FAF7F0] dark:bg-[#121214] text-[#111113] dark:text-[#F4F4F5] border-2 border-[#D4AF37]/50 rounded-3xl p-5 sm:p-7 shadow-2xl flex flex-col gap-4 sm:gap-5 max-h-[92vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        {/* Cabecera Solemne */}
        <div className="flex items-start justify-between border-b border-[#E5DFD3] dark:border-[#27272A] pb-3 gap-3">
          <div className="flex items-start gap-3 text-left">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-0.5 text-[#D4AF37]">
              <Flame size={22} className="text-amber-500 fill-amber-500 animate-pulse" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-[#78540B] dark:text-[#E5C158] block">
                LumenPax • Capilla Íntima
              </span>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                {dict?.capilla_modal_title || "Capilla Íntima de Oración"}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shrink-0"
            aria-label="Cerrar modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Intención Activa Vinculada o Campo para escribirla */}
        {cleanIntention && !(!intentionText && customIntention) ? (
          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-left">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#78540B] dark:text-[#E5C158] mb-1">
              <Flame size={14} className="text-amber-500 fill-amber-500 shrink-0" />
              <span>Intención de Oración</span>
            </div>
            <p className="font-serif text-sm sm:text-base italic text-[#1C1917] dark:text-[#F4F4F5] leading-relaxed">
              &ldquo;{cleanIntention}&rdquo;
            </p>
          </div>
        ) : (
          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-left flex flex-col gap-2">
            <label className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#78540B] dark:text-[#E5C158]">
              <Flame size={14} className="text-amber-500 fill-amber-500 shrink-0" />
              <span>Causa o Urgencia de Intercesión</span>
            </label>
            <input
              type="text"
              value={customIntention}
              onChange={(e) => setCustomIntention(e.target.value)}
              placeholder="Ej. Salud de mi madre, Paz en mi familia..."
              className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-[#18181B] border border-[#D4AF37]/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
            />
          </div>
        )}

        <p className="text-xs sm:text-sm font-serif text-zinc-700 dark:text-zinc-300 leading-relaxed text-left">
          {dict?.capilla_modal_subtitle ||
            "Invita a tus seres queridos y comunidad a encender su cirio y unirse en oración continua en un círculo privado sin registro."}
        </p>

        {/* Código QR Dinámico + Tarjeta de Compartir en Escritorio */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-white/70 dark:bg-[#18181B]/80 border border-[#E5DFD3] dark:border-[#27272A] rounded-2xl p-4 shadow-xs">
          {/* Código QR (Escaneo desde el móvil) */}
          <div className="sm:col-span-5 flex flex-col items-center justify-center gap-1.5 text-center">
            <div className="p-2.5 bg-white rounded-xl shadow-xs border border-zinc-200 shrink-0 max-w-[150px] max-h-[150px] flex items-center justify-center">
              {svgContent ? (
                <div
                  className="w-28 h-28 [&>svg]:w-full [&>svg]:h-full"
                  dangerouslySetInnerHTML={{ __html: svgContent }}
                />
              ) : (
                <div className="w-28 h-28 flex items-center justify-center text-xs text-zinc-400">
                  ...
                </div>
              )}
            </div>
            <span className="text-[11px] font-sans text-zinc-500 dark:text-zinc-400 leading-tight">
              {dict?.capilla_scan_qr_desc ||
                "Escanea este código con tu teléfono para llevarte la Capilla Íntima o enviarla a tus grupos."}
            </span>
          </div>

          {/* Botones de Compartir Inmediatos */}
          <div className="sm:col-span-7 flex flex-col gap-2 w-full">
            {/* Botón Copiar Enlace con Confirmación Inmediata */}
            <button
              type="button"
              onClick={handleCopyLink}
              className={`w-full py-2.5 px-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-xs ${
                copied
                  ? "bg-emerald-600 text-white border border-emerald-500"
                  : "bg-[#D4AF37] hover:bg-[#ebd074] text-zinc-950 border border-[#D4AF37]"
              }`}
            >
              {copied ? (
                <>
                  <Check size={16} strokeWidth={2.5} />
                  <span>{dict?.capilla_link_copied || "¡Enlace copiado al portapapeles!"}</span>
                </>
              ) : (
                <>
                  <Copy size={16} />
                  <span>{dict?.capilla_copy_link || "Copiar Enlace de Invitación"}</span>
                </>
              )}
            </button>

            {/* Accesos Directos WhatsApp Web y Telegram Desktop */}
            <div className="grid grid-cols-2 gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#128C7E] dark:text-[#25D366] font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95 text-center truncate"
              >
                <MessageCircle size={15} className="shrink-0" />
                <span className="truncate">WhatsApp</span>
              </a>

              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 rounded-xl bg-[#0088cc]/15 hover:bg-[#0088cc]/25 border border-[#0088cc]/40 text-[#0088cc] dark:text-[#38a9e0] font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95 text-center truncate"
              >
                <Send size={15} className="shrink-0" />
                <span className="truncate">Telegram</span>
              </a>
            </div>

            {/* Invocación de navigator.share si está soportado nativamente */}
            {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
              <button
                type="button"
                onClick={handleShareSystem}
                className="w-full py-2 px-3 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
              >
                <Share2 size={14} />
                <span>{dict?.capilla_share_system || "Compartir en el Dispositivo"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Acceso a Círculos de Intercesión Completa */}
        {onOpenCircle && (
          <div className="pt-1 border-t border-[#E5DFD3] dark:border-[#27272A] flex justify-end">
            <button
              type="button"
              onClick={onOpenCircle}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#78540B] dark:text-[#E5C158] hover:underline cursor-pointer"
            >
              <span>Ver en el Centro de Intercesión</span>
              <ExternalLink size={13} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
