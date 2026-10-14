"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Flame, RefreshCw, AlertCircle } from "lucide-react";

function getOrCreateUserToken(): string {
  let token = localStorage.getItem("lumenpax_user_token");
  if (!token) {
    token =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : "lumenpax_" + Math.random().toString(36).substring(2, 15) + "_" + Date.now().toString(36);
    localStorage.setItem("lumenpax_user_token", token);
  }
  return token;
}

export default function InvitacionClient({
  locale,
  invitationKey,
}: {
  locale: string;
  invitationKey: string;
}) {
  const router = useRouter();
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isValidFormat = invitationKey.startsWith("LP-") && invitationKey.length >= 8;

  const handleAccept = async () => {
    setIsRedeeming(true);
    setError(null);
    try {
      const res = await fetch("/api/keys/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: invitationKey, user_token: getOrCreateUserToken() }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "No se pudo aceptar la llave.");

      // Beneficios de custodia (cirio continuo, arte y temas) sin cupos para compartir
      localStorage.setItem("lumenpax_custodio_key", invitationKey);
      localStorage.setItem("lumenpax_is_custodio", "true");
      localStorage.setItem("lumenpax_custody_role", "invitado");
      localStorage.setItem("lumenpax_max_keys", "0");

      router.push(`/${locale}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo aceptar la llave.");
      setIsRedeeming(false);
    }
  };

  return (
    <main className="min-h-[100dvh] bg-background text-text-main flex items-center justify-center px-5 py-12 font-sans transition-colors duration-300">
      <div className="w-full max-w-md bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] rounded-3xl p-8 sm:p-10 text-center shadow-xl dark:shadow-2xl relative overflow-hidden transition-colors">
        <div
          aria-hidden
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-[#D4AF37]/15 dark:bg-[#D4AF37]/10 blur-3xl pointer-events-none"
        />

        <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#EAE4D7] dark:bg-[#27272A] border border-[#D4AF37]/40 mb-6 shadow-sm">
          <Flame size={36} className="text-amber-500 dark:text-[#D4AF37] animate-pulse" />
        </div>

        <span className="block text-[10px] uppercase tracking-[0.25em] font-bold text-[#78540B] dark:text-[#D4AF37] mb-3">
          LumenPax
        </span>

        <h1 className="font-serif text-2xl sm:text-3xl font-bold leading-snug text-[#1C1917] dark:text-[#F4F4F5] mb-4">
          Has recibido una Llave de Acompañamiento para custodiar este altar.
        </h1>

        {isValidFormat ? (
          <>
            <p className="font-mono text-sm tracking-wider text-zinc-700 dark:text-[#A1A1AA] bg-[#EAE4D7] dark:bg-[#27272A]/60 border border-[#D8D0C0] dark:border-[#27272A] rounded-xl py-2.5 px-4 mb-8 inline-block font-bold">
              {invitationKey}
            </p>

            <button
              type="button"
              onClick={handleAccept}
              disabled={isRedeeming}
              className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-zinc-950 font-bold py-4 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(212,175,55,0.25)]"
            >
              {isRedeeming ? <RefreshCw size={16} className="animate-spin" /> : <Flame size={16} />}
              <span>{isRedeeming ? "Encendiendo..." : "Aceptar y Encender Mi Altar"}</span>
            </button>
          </>
        ) : (
          <p className="text-sm text-zinc-600 dark:text-[#A1A1AA] mb-6">
            El enlace no contiene una llave válida. Pide a quien te la compartió que te envíe el enlace nuevamente.
          </p>
        )}

        {error && (
          <div className="mt-5 p-3.5 rounded-xl bg-red-500/10 dark:bg-[#27272A] border border-red-500/30 dark:border-[#D4AF37]/40 text-red-700 dark:text-[#F4F4F5] text-xs leading-relaxed flex items-start gap-2 text-left">
            <AlertCircle size={15} className="text-red-600 dark:text-[#D4AF37] shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <Link
          href={`/${locale}`}
          className="inline-block mt-8 text-xs text-zinc-500 dark:text-[#A1A1AA] hover:text-[#78540B] dark:hover:text-[#D4AF37] underline underline-offset-4 transition-colors"
        >
          Ir al Altar sin aceptar
        </Link>
      </div>
    </main>
  );
}
