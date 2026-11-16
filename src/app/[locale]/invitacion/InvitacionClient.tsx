"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Flame, RefreshCw, AlertCircle } from "lucide-react";
import { getClientUserToken } from "@/lib/altarSync";
import { safeSetItem } from "@/lib/safeStorage";

export default function InvitacionClient({
  locale,
  invitationKey,
  targetHref,
  dict = {},
}: {
  locale: string;
  invitationKey: string;
  targetHref?: string;
  dict?: Record<string, string>;
}) {
  const router = useRouter();
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const destinationHref = targetHref || `/${locale}`;

  const isValidFormat =
    (invitationKey.startsWith("LP-") ||
      invitationKey.startsWith("LOTE-") ||
      invitationKey.startsWith("PARROQ-LOTE-")) &&
    invitationKey.length >= 6;

  const handleAccept = async () => {
    setIsRedeeming(true);
    setError(null);
    try {
      const res = await fetch("/api/keys/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: invitationKey, user_token: getClientUserToken() }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || dict.invalid_or_expired || "Invalid key.");

      // Acceso fraterno ilimitado para custodiar y compartir el santuario
      try {
        safeSetItem("lumenpax_custodio_key", invitationKey);
        safeSetItem("lumenpax_is_custodio", "true");
        safeSetItem("lumenpax_custody_role", "invitado");
        safeSetItem("lumenpax_max_keys", "999999");
      } catch {
        // Almacenamiento no disponible en navegación privada estricta
      }

      router.push(destinationHref);
    } catch (err) {
      setError(err instanceof Error ? err.message : (dict.invalid_or_expired || "Error redeeming key."));
      setIsRedeeming(false);
    }
  };

  return (
    <main className="min-h-[100dvh] bg-background text-text-main flex items-center justify-center px-5 py-12 font-sans transition-colors duration-300 overflow-x-hidden">
      <div className="w-full max-w-md bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] rounded-3xl p-8 sm:p-10 text-center shadow-xl dark:shadow-2xl relative overflow-hidden transition-colors">
        <div
          aria-hidden
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-[#D4AF37]/15 dark:bg-[#D4AF37]/10 blur-3xl pointer-events-none"
        />

        <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#EAE4D7] dark:bg-[#27272A] border border-[#78530D]/40 dark:border-[#D4AF37]/40 mb-6 shadow-sm">
          <Flame size={36} className="text-[#78530D] dark:text-[#D4AF37] animate-pulse" />
        </div>

        <span className="block text-sm uppercase tracking-[0.22em] font-bold text-[#78530D] dark:text-[#E5C158] mb-3">
          LumenPax · {dict.badge || "Invitación Fraterna"}
        </span>

        <h1 className="font-serif text-2xl sm:text-3xl font-bold leading-snug text-[#111113] dark:text-[#F4F4F5] mb-3 break-words">
          {dict.hero_title || "Has recibido una Invitación Fraterna para unirte a este santuario de oración diaria."}
        </h1>
        {dict.hero_subtitle && (
          <p className="text-sm text-[#3F3F46] dark:text-[#D4D4D8] mb-6 leading-relaxed">
            {dict.hero_subtitle}
          </p>
        )}

        {isValidFormat ? (
          <>
            <p className="font-mono text-sm tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] bg-[#EAE4D7] dark:bg-[#27272A]/60 border border-[#D8D0C0] dark:border-[#3F3F46] rounded-xl py-2.5 px-4 mb-6 inline-block font-bold break-all">
              {invitationKey}
            </p>

            {dict.no_account_note && (
              <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] mb-5 leading-relaxed">
                {dict.no_account_note}
              </p>
            )}

            <button
              type="button"
              onClick={handleAccept}
              disabled={isRedeeming}
              className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-4 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-60 cursor-pointer inline-flex items-center justify-center text-center gap-2 shadow-[0_4px_24px_rgba(212,175,55,0.25)]"
            >
              {isRedeeming ? <RefreshCw size={16} aria-hidden="true" className="animate-spin shrink-0" /> : <Flame size={16} aria-hidden="true" className="shrink-0" />}
              <span>{isRedeeming ? (dict.redeeming || "Activando...") : (dict.accept_btn || "Aceptar Llave y Entrar al Altar")}</span>
            </button>
          </>
        ) : (
          <p className="text-base text-[#3F3F46] dark:text-[#E4E4E7] mb-6 leading-relaxed break-words">
            {dict.invalid_or_expired || "Invitación no válida o expirada."}
          </p>
        )}

        {error && (
          <div role="alert" className="mt-5 p-4 rounded-xl bg-red-500/10 dark:bg-[#27272A] border border-red-500/30 dark:border-[#D4AF37]/40 text-red-700 dark:text-[#F4F4F5] text-sm leading-relaxed flex items-start gap-2.5 text-left break-words">
            <AlertCircle size={16} aria-hidden="true" className="text-red-700 dark:text-[#E5C158] shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <Link
          href={destinationHref}
          className="inline-block mt-8 text-sm text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] underline underline-offset-4 transition-colors"
        >
          {dict.enter_sanctuary_btn || "Entrar al Santuario"}
        </Link>
      </div>
    </main>
  );
}
