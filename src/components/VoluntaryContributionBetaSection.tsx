"use client";

import React, { useState } from "react";
import { Info, HeartHandshake, Globe2, Sparkles, ShieldCheck } from "lucide-react";

interface VoluntaryContributionBetaSectionProps {
  country?: string;
  locale?: string;
}

const COUNTRY_CURRENCIES: { code: string; label: string; currency: string; symbol: string }[] = [
  { code: "ES", label: "España", currency: "EUR", symbol: "€" },
  { code: "US", label: "Estados Unidos / Internacional", currency: "USD", symbol: "$" },
  { code: "MX", label: "México", currency: "MXN", symbol: "$" },
  { code: "CO", label: "Colombia", currency: "COP", symbol: "$" },
  { code: "AR", label: "Argentina", currency: "ARS", symbol: "$" },
  { code: "CL", label: "Chile", currency: "CLP", symbol: "$" },
  { code: "PE", label: "Perú", currency: "PEN", symbol: "S/" },
  { code: "BR", label: "Brasil", currency: "BRL", symbol: "R$" },
  { code: "IT", label: "Italia", currency: "EUR", symbol: "€" },
  { code: "FR", label: "Francia", currency: "EUR", symbol: "€" },
  { code: "PL", label: "Polonia", currency: "PLN", symbol: "zł" },
  { code: "DE", label: "Alemania", currency: "EUR", symbol: "€" },
  { code: "VE", label: "Venezuela", currency: "USD", symbol: "$" },
  { code: "OTHER", label: "Otro País (Internacional)", currency: "USD", symbol: "$" },
];

export default function VoluntaryContributionBetaSection({
  country = "ES",
}: VoluntaryContributionBetaSectionProps) {
  const [contributionMode, setContributionMode] = useState<"unique" | "recurring">("unique");
  const [recurringFrequency, setRecurringFrequency] = useState<"mensual" | "trimestral" | "semestral" | "anual">("mensual");
  
  const initialCountry = COUNTRY_CURRENCIES.find(c => c.code.toUpperCase() === country.toUpperCase())?.code || "US";
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>(initialCountry);
  const [customAmount, setCustomAmount] = useState<string>("");

  const activeCountry = COUNTRY_CURRENCIES.find(c => c.code === selectedCountryCode) || COUNTRY_CURRENCIES[1];

  return (
    <div className="space-y-6">
      {/* 1. AVISO PROMINENTE DE VERSIÓN BETA FUNDACIONAL */}
      <div className="p-5 sm:p-6 rounded-2xl border-2 border-[#D4AF37] bg-[#FDFBF7] dark:bg-[#18181B] shadow-sm space-y-2.5 transition-colors">
        <div className="flex items-center gap-2.5 text-[#78540B] dark:text-[#D4AF37] font-serif font-bold text-base sm:text-lg">
          <Info size={22} className="text-[#D4AF37] shrink-0" />
          <span className="tracking-wide">AVISO DE VERSIÓN BETA</span>
        </div>
        <p className="text-sm sm:text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed font-serif">
          LumenPax se encuentra actualmente en Versión Beta Fundacional. Durante esta etapa de pruebas y consolidación, todas las herramientas del santuario son de acceso 100% libre y el módulo de recepción de donaciones permanece cerrado temporalmente hasta el lanzamiento de nuestra primera versión estable (Versión 1.0).
        </p>
      </div>

      {/* 2. PRESENTACIÓN DEL MODELO DE APORTES VOLUNTARIOS (VISTA PREVIA BETA) */}
      <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden space-y-6 transition-colors">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-80" />

        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/35 inline-flex items-center gap-1.5 leading-none">
            <HeartHandshake size={14} className="text-[#D4AF37]" />
            Sostenimiento Fraterno
          </span>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            Vista Previa • Versión 1.0
          </span>
        </div>

        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#18181B] dark:text-[#F4F4F5] mb-3">
            Sostenimiento y Aportes Voluntarios
          </h2>
          <p className="text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed font-serif">
            Este santuario es libre y abierto para todos. Si deseas ayudar a sostenerlo, puedes hacer un aporte voluntario —pequeño o grande, según tus posibilidades de hoy— en la frecuencia que te resulte más cómoda. Cada gesto mantiene encendida esta obra en el mundo.
          </p>
        </div>

        {/* Aclaración institucional sobre el Reconocimiento Simbólico */}
        <div className="p-4 sm:p-4.5 rounded-xl bg-white/70 dark:bg-[#202024]/70 border border-[#D4AF37]/30 flex items-start gap-3">
          <Sparkles size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
            <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Sin barreras ni privilegios funcionales:</strong> El aporte voluntario no otorga beneficios funcionales adicionales (todo el mundo recibe las mismas funciones del santuario de forma universal), sino únicamente un <span className="text-[#78540B] dark:text-[#D4AF37] font-semibold">Reconocimiento Simbólico de Custodio</span> (insignia de gratitud en tu altar y memoria litúrgica fraterna).
          </p>
        </div>

        {/* ESTRUCTURA DEL FORMULARIO EN MODO VISTA PREVIA */}
        <div className="p-5 sm:p-6 rounded-xl bg-white/60 dark:bg-[#121214]/60 border border-[#D6CFC2] dark:border-[#27272A] space-y-5">
          {/* A. Selector de Modalidad */}
          <div className="space-y-2">
            <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block">
              Modalidad del Aporte
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-black/5 dark:bg-black/30 rounded-xl border border-black/5 dark:border-white/5">
              <button
                type="button"
                onClick={() => setContributionMode("unique")}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  contributionMode === "unique"
                    ? "bg-[#D4AF37] text-zinc-950 font-bold shadow-sm"
                    : "text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
                }`}
              >
                Aporte Único
              </button>
              <button
                type="button"
                onClick={() => setContributionMode("recurring")}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  contributionMode === "recurring"
                    ? "bg-[#D4AF37] text-zinc-950 font-bold shadow-sm"
                    : "text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
                }`}
              >
                Aporte Recurrente
              </button>
            </div>
          </div>

          {/* Sub-selector de Frecuencia Recurrente */}
          {contributionMode === "recurring" && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-1 duration-200">
              <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block">
                Frecuencia Recurrente
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(["mensual", "trimestral", "semestral", "anual"] as const).map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => setRecurringFrequency(freq)}
                    className={`py-2 px-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all border cursor-pointer ${
                      recurringFrequency === freq
                        ? "bg-[#D4AF37]/20 border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37] font-bold"
                        : "bg-transparent border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:border-black/20 dark:hover:border-white/20"
                    }`}
                  >
                    {freq === "mensual" ? "Mensual" : freq === "trimestral" ? "Trimestral" : freq === "semestral" ? "Semestral" : "Anual"}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* B. Selector de País y Moneda de Referencia */}
          <div className="space-y-2">
            <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
              <Globe2 size={14} className="text-[#D4AF37]" />
              <span>País del Aporte (Moneda y Métodos de Pago)</span>
            </label>
            <select
              value={selectedCountryCode}
              onChange={(e) => setSelectedCountryCode(e.target.value)}
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm text-zinc-900 dark:text-zinc-100 font-sans focus:outline-none focus:border-[#D4AF37] cursor-pointer"
            >
              {COUNTRY_CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label} ({c.currency} — {c.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* C. Campo numérico de Monto Libre (Vacío, sin cifras sugeridas) */}
          <div className="space-y-2">
            <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block">
              Monto Voluntario Libre ({activeCountry.currency})
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base font-bold text-zinc-500 font-mono">
                {activeCountry.symbol}
              </span>
              <input
                type="number"
                min="1"
                step="any"
                placeholder="Ingresa el monto que desees aportar con libertad de espíritu"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm sm:text-base text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans">
              No existen montos mínimos sugeridos ni tarifas. Cada ofrenda es recibida con igual bendición y gratitud litúrgica.
            </p>
          </div>

          {/* D. Botón de acción bloqueado/deshabilitado en estado Beta */}
          <div className="pt-2">
            <button
              type="button"
              disabled
              className="w-full py-3.5 px-4 rounded-xl border border-[#D4AF37]/50 bg-[#EAE4D7] dark:bg-[#27272A] text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm font-serif font-bold uppercase tracking-wider cursor-not-allowed opacity-90 shadow-sm flex items-center justify-center gap-2 text-center"
            >
              <ShieldCheck size={16} className="text-zinc-400 dark:text-zinc-500 shrink-0" />
              <span>[ Recepción de Donaciones Cerrada en Versión Beta — Disponible en Versión 1.0 ]</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
