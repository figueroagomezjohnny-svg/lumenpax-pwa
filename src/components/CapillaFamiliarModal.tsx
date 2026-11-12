"use client";

import React, { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";
import { X, Flame, Copy, Check, Share2, MessageCircle, Send, ExternalLink } from "lucide-react";
import { useLocaleDict } from "@/components/DictionaryProvider";

const CAPILLA_I18N: Record<string, {
  badge: string;
  intentionLabel: string;
  causeLabel: string;
  placeholder: string;
  viewInCenter: string;
  defaultIntention: string;
}> = {
  es: {
    badge: "LumenPax • Capilla Íntima",
    intentionLabel: "Intención de Oración",
    causeLabel: "Causa o Urgencia de Intercesión",
    placeholder: "Ej. Salud de mi madre, Paz en mi familia...",
    viewInCenter: "Ver en el Centro de Intercesión",
    defaultIntention: "Nuestra Intención",
  },
  en: {
    badge: "LumenPax • Intimate Chapel",
    intentionLabel: "Prayer Intention",
    causeLabel: "Intercession Cause or Urgency",
    placeholder: "E.g. My mother's health, Peace in my family...",
    viewInCenter: "View in Intercession Center",
    defaultIntention: "Our Intention",
  },
  pt: {
    badge: "LumenPax • Capela Íntima",
    intentionLabel: "Intenção de Oração",
    causeLabel: "Causa ou Urgência de Intercessão",
    placeholder: "Ex. Saúde da minha mãe, Paz na minha família...",
    viewInCenter: "Ver no Centro de Intercessão",
    defaultIntention: "Nossa Intenção",
  },
  it: {
    badge: "LumenPax • Cappella Intima",
    intentionLabel: "Intenzione di Preghiera",
    causeLabel: "Causa o Urgenza di Intercessione",
    placeholder: "Es. Salute di mia madre, Pace in famiglia...",
    viewInCenter: "Vedi nel Centro di Intercessione",
    defaultIntention: "La Nostra Intenzione",
  },
  fr: {
    badge: "LumenPax • Chapelle Intime",
    intentionLabel: "Intention de Prière",
    causeLabel: "Cause ou Urgence d'Intercession",
    placeholder: "Ex. Santé de ma mère, Paix dans ma famille...",
    viewInCenter: "Voir au Centre d'Intercession",
    defaultIntention: "Notre Intention",
  },
  de: {
    badge: "LumenPax • Hauskapelle",
    intentionLabel: "Gebetsanliegen",
    causeLabel: "Fürbittanliegen oder Dringlichkeit",
    placeholder: "Z. B. Gesundheit meiner Mutter, Frieden in der Familie...",
    viewInCenter: "Im Fürbittzentrum ansehen",
    defaultIntention: "Unser Anliegen",
  },
  pl: {
    badge: "LumenPax • Kaplica Domowa",
    intentionLabel: "Intencja Modlitewna",
    causeLabel: "Sprawa lub Pilna Prośba o Wstawiennictwo",
    placeholder: "Np. Zdrowie mojej mamy, Pokój w rodzinie...",
    viewInCenter: "Zobacz w Centrum Wstawiennictwa",
    defaultIntention: "Nasza Intencja",
  },
  tl: {
    badge: "LumenPax • Pribadong Kapilya",
    intentionLabel: "Intensyon sa Panalangin",
    causeLabel: "Layunin o Agarang Pamamagitan",
    placeholder: "Hal. Kalusugan ng aking ina, Kapayapaan sa pamilya...",
    viewInCenter: "Tingnan sa Sentro ng Pamamagitan",
    defaultIntention: "Aming Intensyon",
  },
  hr: {
    badge: "LumenPax • Obiteljska Kapelica",
    intentionLabel: "Molitvena Nakana",
    causeLabel: "Nakana ili Hitna Molitva Zagovora",
    placeholder: "Npr. Zdravlje moje majke, Mir u obitelji...",
    viewInCenter: "Pogledaj u Centru Zagovora",
    defaultIntention: "Naša Nakana",
  },
  id: {
    badge: "LumenPax • Kapel Intim",
    intentionLabel: "Intensi Doa",
    causeLabel: "Ujud atau Doa Syafaat Mendesak",
    placeholder: "Mis. Kesehatan ibu saya, Damai dalam keluarga...",
    viewInCenter: "Lihat di Pusat Doa Syafaat",
    defaultIntention: "Intensi Kami",
  },
  vi: {
    badge: "LumenPax • Nhà Nguyện Gia Đình",
    intentionLabel: "Ý Chỉ Cầu Nguyện",
    causeLabel: "Ý Nguyện hoặc Lời Cầu Bầu Khẩn Thiết",
    placeholder: "VD: Sức khỏe của mẹ, Bình an cho gia đình...",
    viewInCenter: "Xem tại Trung tâm Cầu thay",
    defaultIntention: "Ý Nguyện Của Chúng Tôi",
  },
  ko: {
    badge: "LumenPax • 가정 소성당",
    intentionLabel: "기도 지향",
    causeLabel: "전구 지향 또는 긴급 기도 제목",
    placeholder: "예: 어머니의 건강, 가정의 평화...",
    viewInCenter: "전구 기도 센터에서 보기",
    defaultIntention: "우리의 기도 지향",
  },
  ml: {
    badge: "LumenPax • കുടുംബ ചാപ്പൽ",
    intentionLabel: "പ്രാർത്ഥനാ നിയോഗം",
    causeLabel: "മധ്യസ്ഥ പ്രാർത്ഥനാ വിഷയം",
    placeholder: "ഉദാ. അമ്മയുടെ ആരോഗ്യം, കുടുംബത്തിൽ സമാധാനം...",
    viewInCenter: "മധ്യസ്ഥ കേന്ദ്രത്തിൽ കാണുക",
    defaultIntention: "ഞങ്ങളുടെ നിയോഗം",
  },
  sw: {
    badge: "LumenPax • Kikanisa cha Familia",
    intentionLabel: "Nia ya Sala",
    causeLabel: "Sababu au Haraka ya Maombezi",
    placeholder: "Mf. Afya ya mama yangu, Amani katika familia...",
    viewInCenter: "Tazama katika Kituo cha Maombezi",
    defaultIntention: "Nia Yetu",
  },
  ht: {
    badge: "LumenPax • Ti Chapèl Entim",
    intentionLabel: "Entansyon Lapriyè",
    causeLabel: "Koz oswa Ijans Entèsesyon",
    placeholder: "Egz. Sante manman mwen, Lapè nan fanmi mwen...",
    viewInCenter: "Gade nan Sant Entèsesyon an",
    defaultIntention: "Entansyon Nou an",
  },
};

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
  const { dict: ctxDict } = useLocaleDict();
  const resolvedDict = dict || ctxDict.Altar || {};
  const aDict = ctxDict.Accessibility || {};
  const uiText = CAPILLA_I18N[locale] || CAPILLA_I18N.es;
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
    resolvedDict?.capilla_share_message_template ||
    "Te invito a nuestra Capilla Íntima de oración en LumenPax: «{title}». Enciende tu cirio y oremos juntos aquí: {url}";

  const shareMessage = titleTemplate
    .replace("{title}", cleanIntention || (altarName ? `${altarName}` : uiText.defaultIntention))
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
          title: `LumenPax · ${resolvedDict?.capilla_modal_title || "Capilla Íntima de Oración"}`,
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
                {uiText.badge}
              </span>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                {resolvedDict?.capilla_modal_title || "Capilla Íntima de Oración"}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shrink-0"
            aria-label={aDict.close_dialog || "Cerrar ventana"}
          >
            <X size={20} />
          </button>
        </div>

        {/* Intención Activa Vinculada o Campo para escribirla */}
        {cleanIntention && !(!intentionText && customIntention) ? (
          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/35 text-left">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] mb-1">
              <Flame size={14} className="text-amber-500 fill-amber-500 shrink-0" />
              <span>{uiText.intentionLabel}</span>
            </div>
            <p className="font-serif text-sm sm:text-base italic text-[#1C1917] dark:text-[#F4F4F5] leading-relaxed">
              &ldquo;{cleanIntention}&rdquo;
            </p>
          </div>
        ) : (
          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/35 text-left flex flex-col gap-2">
            <label className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158]">
              <Flame size={14} className="text-amber-500 fill-amber-500 shrink-0" />
              <span>{uiText.causeLabel}</span>
            </label>
            <input
              type="text"
              value={customIntention}
              onChange={(e) => setCustomIntention(e.target.value)}
              placeholder={uiText.placeholder}
              className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-[#18181B] border border-[#78530D]/35 dark:border-[#D4AF37]/40 text-[#111113] dark:text-[#F4F4F5] placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
            />
          </div>
        )}

        <p className="text-sm font-serif text-[#111113] dark:text-[#E4E4E7] leading-relaxed text-left">
          {resolvedDict?.capilla_modal_subtitle ||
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
                <div className="w-28 h-28 flex items-center justify-center text-xs text-[#3F3F46]">
                  ...
                </div>
              )}
            </div>
            <span className="text-xs font-sans text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
              {resolvedDict?.capilla_scan_qr_desc ||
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
                  <span>{resolvedDict?.capilla_link_copied || "¡Enlace copiado al portapapeles!"}</span>
                </>
              ) : (
                <>
                  <Copy size={16} />
                  <span>{resolvedDict?.capilla_copy_link || "Copiar Enlace de Invitación"}</span>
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
                <span>{resolvedDict?.capilla_share_system || "Compartir en el Dispositivo"}</span>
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
              <span>{uiText.viewInCenter}</span>
              <ExternalLink size={13} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
