"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { QrCode as QrIcon, Check, Copy } from "lucide-react";
import { useLocaleDict } from "@/components/DictionaryProvider";
import { resolveDictionaryText } from "@/lib/devotionalTextResolver";

const GENERATING_QR_FALLBACKS: Record<string, string> = {
  es: "Generando QR...",
  en: "Generating QR...",
  pt: "Gerando QR...",
  it: "Generazione QR...",
  fr: "Génération du QR...",
  de: "QR wird erstellt...",
  pl: "Generowanie QR...",
  hr: "Generiranje QR-a...",
  tl: "Ginagawa ang QR...",
  id: "Membuat QR...",
  vi: "Đang tạo mã QR...",
  ko: "QR 생성 중...",
  ml: "QR നിർമ്മിക്കുന്നു...",
  sw: "Inatengeneza QR...",
  ht: "Ap kreye QR...",
  la: "QR generatur...",
};

const DEFAULT_SCAN_LABEL_FALLBACKS: Record<string, string> = {
  es: "Escanear para transferir llave",
  en: "Scan to transfer key",
  pt: "Escanear para transferir chave",
  it: "Scansiona per trasferire la chiave",
  fr: "Scanner pour transférer la clé",
  de: "Scannen zum Übertragen des Schlüssels",
  pl: "Zeskanuj, aby przenieść klucz",
  hr: "Skeniraj za prijenos ključa",
  tl: "I-scan upang ilipat ang susi",
  id: "Pindai untuk memindahkan kunci",
  vi: "Quét để chuyển khóa",
  ko: "키를 전송하려면 스캔하세요",
  ml: "കീ കൈമാറാൻ സ്കാൻ ചെയ്യുക",
  sw: "Changanua ili kuhamisha ufunguo",
  ht: "Eskane pou transfere kle a",
  la: "Inspice ad clavem transferendam",
};

const KEY_COPIED_FALLBACKS: Record<string, string> = {
  es: "Llave copiada",
  en: "Key copied",
  pt: "Chave copiada",
  it: "Chiave copiata",
  fr: "Clé copiée",
  de: "Schlüssel kopiert",
  pl: "Klucz skopiowany",
  hr: "Ključ kopiran",
  tl: "Nakopya ang susi",
  id: "Kunci disalin",
  vi: "Đã sao chép khóa",
  ko: "키가 복사되었습니다",
  ml: "കീ പകർത്തി",
  sw: "Ufunguo umenakiliwa",
  ht: "Kle a kopye",
  la: "Clavis exscripta",
};

interface LiturgicalQrCodeProps {
  value: string;
  label?: string;
  locale?: string;
  dict?: Record<string, Record<string, string>>;
}

export default function LiturgicalQrCode({
  value,
  label,
  locale: propLocale,
  dict: propDict,
}: LiturgicalQrCodeProps) {
  const ctx = useLocaleDict();
  const activeLocale = propLocale || ctx.locale || "es";
  const activeDict = propDict || ctx.dict;
  const resolvedLabel = label || resolveDictionaryText(activeDict?.Custody, "scan_to_transfer", DEFAULT_SCAN_LABEL_FALLBACKS, activeLocale);
  const generatingQrLabel = resolveDictionaryText(activeDict?.QR, "generating_qr", GENERATING_QR_FALLBACKS, activeLocale);
  const keyCopiedLabel = resolveDictionaryText(activeDict?.Custody, "key_copied", KEY_COPIED_FALLBACKS, activeLocale);

  const [svgContent, setSvgContent] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const copyTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    let active = true;
    if (value) {
      QRCode.toString(value, {
        type: "svg",
        margin: 1.5,
        color: {
          dark: "#121214",
          light: "#FFFFFF"
        }
      })
        .then((svg) => {
          if (active) setSvgContent(svg);
        })
        .catch((err) => {
          console.error("[LumenPax QR] Error generando código:", err);
        });
    }
    return () => {
      active = false;
    };
  }, [value]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyValue = () => {
    if (!navigator?.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopied(true);
        if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
        copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {
        // Ignorar fallo de portapapeles sin permisos o denegado
      });
  };

  if (!value) return null;

  return (
    <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 shadow-inner space-y-3 w-full max-w-full">
      {/* Contenedor blanco nítido para máximo contraste de escaneo en cámaras de smartphones */}
      <div className="p-3 bg-white rounded-xl shadow-lg border border-[#D4AF37]/50 flex items-center justify-center">
        {svgContent ? (
          <div
            className="w-40 h-40 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <div className="w-40 h-40 flex flex-col items-center justify-center text-[#3F3F46] gap-1.5">
            <QrIcon size={28} className="text-[#78530D] animate-pulse" aria-hidden="true" />
            <span className="text-xs uppercase tracking-wider font-semibold">{generatingQrLabel}</span>
          </div>
        )}
      </div>

      <div className="text-center space-y-1 w-full min-w-0">
        <p className="text-xs text-[#111113] dark:text-[#F4F4F5] font-sans flex items-center justify-center gap-1.5 font-medium">
          <QrIcon size={13} className="text-[#78530D] dark:text-[#E5C158] shrink-0" aria-hidden="true" />
          <span className="break-words">{resolvedLabel}</span>
        </p>

        <button
          type="button"
          onClick={handleCopyValue}
          className="text-xs font-mono text-[#78530D] dark:text-[#E5C158] hover:underline flex items-center justify-center gap-1 mx-auto cursor-pointer font-bold max-w-full break-all"
        >
          {copied ? <Check size={12} className="shrink-0" aria-hidden="true" /> : <Copy size={12} className="shrink-0" aria-hidden="true" />}
          <span className="break-all">{copied ? keyCopiedLabel : value}</span>
        </button>
      </div>
    </div>
  );
}
