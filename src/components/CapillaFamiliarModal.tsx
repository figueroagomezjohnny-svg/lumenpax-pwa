"use client";

import React, { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";
import { X, Flame, Copy, Check, Share2, ExternalLink } from "lucide-react";
import { useLocaleDict } from "@/components/DictionaryProvider";

function stripEmoji(text?: string): string {
  if (!text) return "";
  return text
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

const CAPILLA_I18N: Record<string, {
  badge: string;
  intentionLabel: string;
  causeLabel: string;
  placeholder: string;
  viewInCenter: string;
  defaultIntention: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  fallbackScanQr?: string;
  fallbackCopyLink?: string;
  fallbackLinkCopied?: string;
  fallbackShareSystem?: string;
  fallbackCopyMessage?: string;
  fallbackMessageCopied?: string;
  fallbackShareTemplate?: string;
}> = {
  es: {
    badge: "LumenPax • Capilla Íntima",
    intentionLabel: "Intención de Oración",
    causeLabel: "Causa o Urgencia de Intercesión",
    placeholder: "Ej. Por la salud de mi madre...",
    viewInCenter: "Ver en el Centro de Intercesión",
    defaultIntention: "Nuestra Intención",
    fallbackShareSystem: "Compartir Invitación",
    fallbackCopyMessage: "Copiar Mensaje",
    fallbackMessageCopied: "¡Mensaje copiado!",
  },
  en: {
    badge: "LumenPax • Intimate Chapel",
    intentionLabel: "Prayer Intention",
    causeLabel: "Intercession Cause or Urgency",
    placeholder: "E.g. For my mother's health...",
    viewInCenter: "View in Intercession Center",
    defaultIntention: "Our Intention",
    fallbackShareSystem: "Share Invitation",
    fallbackCopyMessage: "Copy Message",
    fallbackMessageCopied: "Message copied!",
  },
  pt: {
    badge: "LumenPax • Capela Íntima",
    intentionLabel: "Intenção de Oração",
    causeLabel: "Causa ou Urgência de Intercessão",
    placeholder: "Ex. Pela saúde de minha mãe...",
    viewInCenter: "Ver no Centro de Intercessão",
    defaultIntention: "Nossa Intenção",
    fallbackShareSystem: "Compartilhar Convite",
    fallbackCopyMessage: "Copiar Mensagem",
    fallbackMessageCopied: "Mensagem copiada!",
  },
  it: {
    badge: "LumenPax • Cappella Intima",
    intentionLabel: "Intenzione di Preghiera",
    causeLabel: "Causa o Urgenza di Intercessione",
    placeholder: "Es. Per la salute di mia madre...",
    viewInCenter: "Vedi nel Centro di Intercessione",
    defaultIntention: "La Nostra Intenzione",
    fallbackShareSystem: "Condividi Invito",
    fallbackCopyMessage: "Copia Messaggio",
    fallbackMessageCopied: "Messaggio copiato!",
  },
  fr: {
    badge: "LumenPax • Chapelle Intime",
    intentionLabel: "Intention de Prière",
    causeLabel: "Cause ou Urgence d'Intercession",
    placeholder: "Ex. Pour la santé de ma mère...",
    viewInCenter: "Voir au Centre d'Intercession",
    defaultIntention: "Notre Intention",
    fallbackShareSystem: "Partager l'Invitation",
    fallbackCopyMessage: "Copier le Message",
    fallbackMessageCopied: "Message copié !",
  },
  de: {
    badge: "LumenPax • Hauskapelle",
    intentionLabel: "Gebetsanliegen",
    causeLabel: "Fürbittanliegen oder Dringlichkeit",
    placeholder: "Z. B. Gesundheit meiner Mutter...",
    viewInCenter: "Im Fürbittzentrum ansehen",
    defaultIntention: "Unser Anliegen",
    fallbackShareSystem: "Einladung teilen",
    fallbackCopyMessage: "Nachricht kopieren",
    fallbackMessageCopied: "Nachricht kopiert!",
  },
  pl: {
    badge: "LumenPax • Kaplica Domowa",
    intentionLabel: "Intencja Modlitewna",
    causeLabel: "Sprawa lub Pilna Prośba o Wstawiennictwo",
    placeholder: "Np. O zdrowie mojej mamy...",
    viewInCenter: "Zobacz w Centrum Wstawiennictwa",
    defaultIntention: "Nasza Intencja",
    fallbackShareSystem: "Udostępnij Zaproszenie",
    fallbackCopyMessage: "Kopiuj Wiadomość",
    fallbackMessageCopied: "Wiadomość skopiowana!",
  },
  tl: {
    badge: "LumenPax • Pribadong Kapilya",
    intentionLabel: "Intensyon sa Panalangin",
    causeLabel: "Layunin o Agarang Pamamagitan",
    placeholder: "Hal. Kalusugan ng aking ina...",
    viewInCenter: "Tingnan sa Sentro ng Pamamagitan",
    defaultIntention: "Aming Intensyon",
    fallbackShareSystem: "Ibahagi ang Imbitasyon",
    fallbackCopyMessage: "Kopyahin ang Mensahe",
    fallbackMessageCopied: "Nakopya ang mensahe!",
  },
  hr: {
    badge: "LumenPax • Obiteljska Kapelica",
    intentionLabel: "Molitvena Nakana",
    causeLabel: "Nakana ili Hitna Molitva Zagovora",
    placeholder: "Npr. Za zdravlje moje majke...",
    viewInCenter: "Pogledaj u Centru Zagovora",
    defaultIntention: "Naša Nakana",
    fallbackShareSystem: "Podijeli Pozivnicu",
    fallbackCopyMessage: "Kopiraj Poruku",
    fallbackMessageCopied: "Poruka kopirana!",
  },
  id: {
    badge: "LumenPax • Kapel Intim",
    intentionLabel: "Intensi Doa",
    causeLabel: "Ujud atau Doa Syafaat Mendesak",
    placeholder: "Mis. Kesehatan ibu saya...",
    viewInCenter: "Lihat di Pusat Doa Syafaat",
    defaultIntention: "Intensi Kami",
    fallbackShareSystem: "Bagikan Undangan",
    fallbackCopyMessage: "Salin Pesan",
    fallbackMessageCopied: "Pesan disalin!",
  },
  vi: {
    badge: "LumenPax • Nhà Nguyện Gia Đình",
    intentionLabel: "Ý Chỉ Cầu Nguyện",
    causeLabel: "Ý Nguyện hoặc Lời Cầu Bầu Khẩn Thiết",
    placeholder: "VD: Sức khỏe của mẹ tôi...",
    viewInCenter: "Xem tại Trung tâm Cầu thay",
    defaultIntention: "Ý Nguyện Của Chúng Tôi",
    fallbackShareSystem: "Chia sẻ Lời mời",
    fallbackCopyMessage: "Sao chép Lời nhắn",
    fallbackMessageCopied: "Đã sao chép lời nhắn!",
  },
  ko: {
    badge: "LumenPax • 가정 소성당",
    intentionLabel: "기도 지향",
    causeLabel: "전구 지향 또는 긴급 기도 제목",
    placeholder: "예: 어머니의 건강을 위하여...",
    viewInCenter: "전구 기도 센터에서 보기",
    defaultIntention: "우리의 기도 지향",
    fallbackShareSystem: "초대 공유하기",
    fallbackCopyMessage: "메시지 복사",
    fallbackMessageCopied: "메시지가 복사되었습니다!",
  },
  ml: {
    badge: "LumenPax • കുടുംബ ചാപ്പൽ",
    intentionLabel: "പ്രാർത്ഥനാ നിയോഗം",
    causeLabel: "മധ്യസ്ഥ പ്രാർത്ഥനാ വിഷയം",
    placeholder: "ഉദാ. അമ്മയുടെ സൗഖ്യത്തിനായി...",
    viewInCenter: "മധ്യസ്ഥ കേന്ദ്രത്തിൽ കാണുക",
    defaultIntention: "ഞങ്ങളുടെ നിയോഗം",
    fallbackShareSystem: "ക്ഷണം പങ്കിടുക",
    fallbackCopyMessage: "സന്ദേശം പകർത്തുക",
    fallbackMessageCopied: "സന്ദേശം പകർത്തി!",
  },
  sw: {
    badge: "LumenPax • Kikanisa cha Familia",
    intentionLabel: "Nia ya Sala",
    causeLabel: "Sababu au Haraka ya Maombezi",
    placeholder: "Mf. Afya ya mama yangu...",
    viewInCenter: "Tazama katika Kituo cha Maombezi",
    defaultIntention: "Nia Yetu",
    fallbackShareSystem: "Shiriki Mwaliko",
    fallbackCopyMessage: "Nakili Ujumbe",
    fallbackMessageCopied: "Ujumbe umenakiliwa!",
  },
  ht: {
    badge: "LumenPax • Ti Chapèl Entim",
    intentionLabel: "Entansyon Lapriyè",
    causeLabel: "Koz oswa Ijans Entèsesyon",
    placeholder: "Egz. Pou sante manman mwen...",
    viewInCenter: "Gade nan Sant Entèsesyon an",
    defaultIntention: "Entansyon Nou an",
    fallbackShareSystem: "Pataje Envitasyon",
    fallbackCopyMessage: "Kopye Mesaj la",
    fallbackMessageCopied: "Mesaj la kopye!",
  },
  la: {
    badge: "LumenPax • Sacellum Intimum",
    intentionLabel: "Intentio Orationis",
    causeLabel: "Causa vel Necessitas Intercessionis",
    placeholder: "Ex. Pro salute matris meae...",
    viewInCenter: "Vide in Centro Intercessionis",
    defaultIntention: "Intentio Nostra",
    fallbackTitle: "Sacellum Intimum Orationis",
    fallbackSubtitle: "Invita caros tuos et communitatem ut cereum accendant et in circulo privato sine rationibus simul orent.",
    fallbackScanQr: "Hoc signum QR telephono tuo lege ut Sacellum Intimum tecum feras vel amicis mittas.",
    fallbackCopyLink: "Exemplar Nexus Invitationis",
    fallbackLinkCopied: "Nexus in tabulam exscriptus est!",
    fallbackShareSystem: "Partire per Instrumentum",
    fallbackCopyMessage: "Exemplar Nuntium",
    fallbackMessageCopied: "Nuntium exscriptum est!",
    fallbackShareTemplate: "Te invito ad Sacellum nostrum Intimum orationis in LumenPax: «{title}». Accende cereum tuum et simul hic oremus: {url}",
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
  const [copiedMessage, setCopiedMessage] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string>("");
  const [customIntention, setCustomIntention] = useState<string>(intentionText || "");
  const [lastSyncKey, setLastSyncKey] = useState<string>(`${isOpen}:${intentionText}`);
  const copyTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const copyMsgTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const syncKey = `${isOpen}:${intentionText}`;
  if (syncKey !== lastSyncKey) {
    setLastSyncKey(syncKey);
    setCustomIntention(intentionText || "");
  }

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

    let active = true;
    queueMicrotask(() => {
      if (active) setShareUrl(finalUrl);
    });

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
      if (copyMsgTimeoutRef.current) clearTimeout(copyMsgTimeoutRef.current);
    };
  }, []);

  if (!isOpen) return null;

  const modalTitle =
    stripEmoji(resolvedDict?.capilla_modal_title) ||
    uiText.fallbackTitle ||
    "Capilla Íntima de Oración";
  const modalSubtitle =
    stripEmoji(resolvedDict?.capilla_modal_subtitle) ||
    uiText.fallbackSubtitle ||
    "Invita a tus seres queridos y comunidad a encender su cirio y unirse en oración continua en un círculo privado sin registro.";
  const scanQrDesc =
    stripEmoji(resolvedDict?.capilla_scan_qr_desc) ||
    uiText.fallbackScanQr ||
    "Escanea este código con tu teléfono para llevarte la Capilla Íntima o enviarla a tus grupos.";
  const linkCopiedLabel =
    stripEmoji(resolvedDict?.capilla_link_copied) ||
    uiText.fallbackLinkCopied ||
    "¡Enlace copiado al portapapeles!";
  const copyLinkLabel =
    stripEmoji(resolvedDict?.capilla_copy_link) ||
    uiText.fallbackCopyLink ||
    "Copiar Enlace de Invitación";
  const shareSystemLabel =
    stripEmoji(resolvedDict?.capilla_share_system) ||
    uiText.fallbackShareSystem ||
    "Compartir Invitación";
  const copyMessageLabel =
    uiText.fallbackCopyMessage || "Copiar Mensaje";
  const messageCopiedLabel =
    uiText.fallbackMessageCopied || "¡Mensaje copiado!";

  const titleTemplate =
    stripEmoji(resolvedDict?.capilla_share_message_template) ||
    uiText.fallbackShareTemplate ||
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

  const handleCopyMessage = () => {
    if (!navigator?.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(shareMessage)
      .then(() => {
        setCopiedMessage(true);
        if (copyMsgTimeoutRef.current) clearTimeout(copyMsgTimeoutRef.current);
        copyMsgTimeoutRef.current = setTimeout(() => setCopiedMessage(false), 2500);
      })
      .catch(() => {});
  };

  const handleShareSystem = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `LumenPax · ${modalTitle}`,
          text: shareMessage,
          url: shareUrl,
        });
        return;
      } catch (err: unknown) {
        if ((err as Error)?.name === "AbortError") {
          return;
        }
      }
    }
    handleCopyMessage();
  };

  return (
    <div
      className="fixed inset-0 z-[170] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overscroll-contain"
      role="dialog"
      aria-modal="true"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-lg bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7 sm:pb-8 shadow-2xl flex flex-col gap-4 sm:gap-5 max-h-[92dvh] overflow-y-auto overscroll-contain animate-in zoom-in-95 duration-200">
        {/* Cabecera Solemne */}
        <div className="flex items-start justify-between gap-3 w-full border-b border-[#D6CFC2] dark:border-zinc-800 pb-3">
          <div className="flex items-start gap-3 text-left min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-0.5 text-[#78530D] dark:text-[#D4AF37]">
              <Flame size={22} className="text-[#78530D] dark:text-[#D4AF37]" />
            </div>
            <div className="min-w-0">
              <span className="text-xs uppercase tracking-widest font-bold text-[#78530D] dark:text-[#E5C158] block">
                {uiText.badge}
              </span>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5] leading-snug">
                {modalTitle}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
            aria-label={stripEmoji(aDict.close_dialog) || "Cerrar ventana"}
          >
            <X size={18} />
          </button>
        </div>

        {/* Intención Activa Vinculada o Campo para escribirla */}
        {cleanIntention && !(!intentionText && customIntention) ? (
          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/35 text-left">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] mb-1">
              <Flame size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
              <span>{uiText.intentionLabel}</span>
            </div>
            <p className="font-serif text-sm sm:text-base italic text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
              &ldquo;{cleanIntention}&rdquo;
            </p>
          </div>
        ) : (
          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/35 text-left flex flex-col gap-2">
            <label className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158]">
              <Flame size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
              <span>{uiText.causeLabel}</span>
            </label>
            <input
              type="text"
              value={customIntention}
              onChange={(e) => setCustomIntention(e.target.value)}
              placeholder={uiText.placeholder}
              className="w-full px-3 py-2 text-sm rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 text-[#111113] dark:text-[#F4F4F5] placeholder:text-[#5A5449] dark:placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
            />
          </div>
        )}

        <p className="text-sm font-serif text-[#4A463F] dark:text-[#D4D4D8] leading-relaxed text-left">
          {modalSubtitle}
        </p>

        {/* Código QR Dinámico + Tarjeta de Compartir en Escritorio */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-4 shadow-xs">
          {/* Código QR (Escaneo desde el móvil) */}
          <div className="sm:col-span-5 flex flex-col items-center justify-center gap-1.5 text-center">
            <div className="p-2.5 bg-white rounded-xl shadow-xs border border-[#D6CFC2] shrink-0 max-w-[150px] max-h-[150px] flex items-center justify-center">
              {svgContent ? (
                <div
                  className="w-28 h-28 [&>svg]:w-full [&>svg]:h-full"
                  dangerouslySetInnerHTML={{ __html: svgContent }}
                />
              ) : (
                <div className="w-28 h-28 flex items-center justify-center text-xs text-[#4A463F]">
                  ...
                </div>
              )}
            </div>
            <span className="text-xs font-sans text-[#4A463F] dark:text-[#D4D4D8] leading-relaxed">
              {scanQrDesc}
            </span>
          </div>

          {/* Botones Universales de Compartir (Web Share API + Copiar Enlace / Mensaje) */}
          <div className="sm:col-span-7 flex flex-col gap-2.5 w-full">
            {/* Botón Universal: navigator.share con respaldo al portapapeles */}
            <button
              type="button"
              onClick={handleShareSystem}
              className="w-full py-2.5 px-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] border border-[#D4AF37] font-semibold text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-xs"
            >
              <Share2 size={16} className="shrink-0" />
              <span>{shareSystemLabel}</span>
            </button>

            {/* Respaldo universal para escritorio y navegadores sin Web Share API */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className={`py-2 px-3 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95 text-center cursor-pointer border ${
                  copied
                    ? "bg-emerald-600 text-white border-emerald-500"
                    : "bg-[#FDFBF7] hover:bg-[#E7E0D2] text-[#78530D] border-[#78530D]/40 dark:bg-[#18181B] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40"
                }`}
              >
                {copied ? (
                  <>
                    <Check size={14} strokeWidth={2.5} className="shrink-0" />
                    <span className="break-words leading-snug text-center">{linkCopiedLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} className="shrink-0" />
                    <span className="break-words leading-snug text-center">{copyLinkLabel}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className={`py-2 px-3 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95 text-center cursor-pointer border ${
                  copiedMessage
                    ? "bg-emerald-600 text-white border-emerald-500"
                    : "bg-[#FDFBF7] hover:bg-[#E7E0D2] text-[#78530D] border-[#78530D]/40 dark:bg-[#18181B] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40"
                }`}
              >
                {copiedMessage ? (
                  <>
                    <Check size={14} strokeWidth={2.5} className="shrink-0" />
                    <span className="break-words leading-snug text-center">{messageCopiedLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} className="shrink-0" />
                    <span className="break-words leading-snug text-center">{copyMessageLabel}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Acceso a Círculos de Intercesión Completa */}
        {onOpenCircle && (
          <div className="pt-1 border-t border-[#D6CFC2] dark:border-zinc-800 flex justify-end">
            <button
              type="button"
              onClick={onOpenCircle}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#78530D] dark:text-[#E5C158] hover:underline cursor-pointer"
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
