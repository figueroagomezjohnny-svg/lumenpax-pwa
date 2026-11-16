"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { QrCode as QrIcon, Check, Copy } from "lucide-react";

interface LiturgicalQrCodeProps {
  value: string;
  label?: string;
}

export default function LiturgicalQrCode({
  value,
  label = "Escanear para transferir llave"
}: LiturgicalQrCodeProps) {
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
            <span className="text-xs uppercase tracking-wider font-semibold">Generando QR...</span>
          </div>
        )}
      </div>

      <div className="text-center space-y-1 w-full min-w-0">
        <p className="text-xs text-[#111113] dark:text-[#F4F4F5] font-sans flex items-center justify-center gap-1.5 font-medium">
          <QrIcon size={13} className="text-[#78530D] dark:text-[#E5C158] shrink-0" aria-hidden="true" />
          <span className="break-words">{label}</span>
        </p>

        <button
          type="button"
          onClick={handleCopyValue}
          className="text-xs font-mono text-[#78530D] dark:text-[#E5C158] hover:underline flex items-center justify-center gap-1 mx-auto cursor-pointer font-bold max-w-full break-all"
        >
          {copied ? <Check size={12} className="shrink-0" aria-hidden="true" /> : <Copy size={12} className="shrink-0" aria-hidden="true" />}
          <span className="break-all">{copied ? "Llave copiada" : value}</span>
        </button>
      </div>
    </div>
  );
}
