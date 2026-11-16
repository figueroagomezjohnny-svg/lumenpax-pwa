"use client";

import { useState, useRef, useEffect, type ReactNode, type MouseEvent } from "react";
import { Share2, Check } from "lucide-react";
import { useLocaleDict } from "@/components/DictionaryProvider";

export interface ShareButtonProps {
  title: string;
  text: string;
  url: string;
  fallbackMessage?: string;
  className?: string;
  children?: ReactNode;
  disabled?: boolean;
  onShareStart?: () => Promise<{ title?: string; text?: string; url: string } | null | void>;
  onSuccess?: () => void;
}

const DEFAULT_BUTTON_CLASSES =
  "flex items-center gap-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 hover:text-[#78530D] dark:hover:text-[#E5C158] border border-black/10 dark:border-zinc-700/60 hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 px-3 py-1.5 rounded-xl transition-all duration-200 font-medium min-h-[40px] hover:bg-[#D4AF37]/10 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158]";

export default function ShareButton({
  title,
  text,
  url,
  fallbackMessage,
  className,
  children,
  disabled = false,
  onShareStart,
  onSuccess,
}: ShareButtonProps) {
  const { dict } = useLocaleDict();
  const shareDict = dict.Share || {};
  const resolvedFallbackMessage =
    fallbackMessage ||
    shareDict.default_fallback_message ||
    "Únete a nuestra oración en LumenPax — El Santuario Digital Católico.";
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setToastMessage(msg);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
      toastTimeoutRef.current = null;
    }, 3000);
  };

  const copyToClipboardFallback = async (finalUrl: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(finalUrl);
      showToast(resolvedFallbackMessage);
      onSuccess?.();
    }
  };

  const handleShare = async (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (disabled || isProcessing) return;

    let targetTitle = title;
    let targetText = text;
    let targetUrl = url;

    setIsProcessing(true);

    try {
      if (onShareStart) {
        const dynamicData = await onShareStart();
        if (dynamicData) {
          if (dynamicData.title) targetTitle = dynamicData.title;
          if (dynamicData.text) targetText = dynamicData.text;
          if (dynamicData.url) targetUrl = dynamicData.url;
        }
      }

      // Asegurar URL absoluta
      const origin = typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org";
      const finalUrl = targetUrl.startsWith("http")
        ? targetUrl
        : `${origin}${targetUrl.startsWith("/") ? "" : "/"}${targetUrl}`;

      // 1. Intentar Web Share API nativo si está disponible
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        try {
          await navigator.share({
            title: targetTitle,
            text: targetText,
            url: finalUrl,
          });
          onSuccess?.();
          return;
        } catch (err: unknown) {
          // Si el usuario cancela la ventana nativa (AbortError), retornar sin forzar portapapeles
          if ((err as DOMException)?.name === "AbortError") {
            return;
          }
        }
      }

      // 2. Fallback: Copiar al portapapeles y notificar
      await copyToClipboardFallback(finalUrl);
    } catch {
      // Ignorar fallas silenciosamente para evitar alertar falsamente al usuario
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleShare}
        disabled={disabled || isProcessing}
        title={title}
        aria-label={title}
        className={className || DEFAULT_BUTTON_CLASSES}
      >
        {children || (
          <>
            <Share2 size={15} aria-hidden="true" className="text-[#3F3F46] dark:text-[#E4E4E7] group-hover:text-[#78530D] dark:group-hover:text-[#D4AF37] transition-colors shrink-0" />
            <span className="tracking-wide">{shareDict.share_cause || "Compartir Causa"}</span>
          </>
        )}
      </button>

      {/* Toast sobrio flotante para confirmación en escritorio */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[160] flex items-center gap-2 bg-[#18181B] border border-[#D4AF37]/50 text-[#F4F4F5] px-4 py-2.5 rounded-xl shadow-[0_4px_25px_rgba(0,0,0,0.6)] animate-in fade-in slide-in-from-bottom-2 duration-200 text-xs font-serif pointer-events-none max-w-[90vw]"
        >
          <Check size={16} aria-hidden="true" className="text-[#D4AF37] shrink-0" />
          <span className="break-words">{toastMessage}</span>
        </div>
      )}
    </>
  );
}
