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
    <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#EAE4D7] dark:bg-[#121214] border border-[#D4AF37]/35 shadow-inner space-y-3">
      {/* Contenedor blanco nítido para máximo contraste de escaneo en cámaras de smartphones */}
      <div className="p-3 bg-white rounded-xl shadow-lg border border-[#D4AF37]/50 flex items-center justify-center">
        {svgContent ? (
          <div
            className="w-40 h-40 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <div className="w-40 h-40 flex flex-col items-center justify-center text-[#3F3F46] gap-1.5">
            <QrIcon size={28} className="text-[#78530D] animate-pulse" />
            <span className="text-xs uppercase tracking-wider font-semibold">Generando QR...</span>
          </div>
        )}
      </div>

      <div className="text-center space-y-1">
        <p className="text-xs text-[#111113] dark:text-[#E4E4E7] font-sans flex items-center justify-center gap-1.5 font-medium">
          <QrIcon size={13} className="text-[#78530D] dark:text-[#E5C158]" />
          <span>{label}</span>
        </p>

        <button
          type="button"
          onClick={handleCopyValue}
          className="text-xs font-mono text-[#78530D] dark:text-[#E5C158] hover:underline flex items-center justify-center gap-1 mx-auto cursor-pointer font-bold"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? "Llave copiada" : value}</span>
        </button>
      </div>
    </div>
  );
}
