"use client";

import React, { useState } from "react";
import { Church, Mail, Copy, Check, ShieldCheck } from "lucide-react";

interface ParishPastoralKitSectionProps {
  locale?: string;
}

export default function ParishPastoralKitSection({
  locale = "es",
}: ParishPastoralKitSectionProps) {
  const [parishName, setParishName] = useState<string>("");
  const [priestName, setPriestName] = useState<string>("");
  const [contactInfo, setContactInfo] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const cleanParish = parishName.trim() || "[Nombre de la Parroquia / Diócesis]";
  const cleanPriest = priestName.trim() || "[Nombre del Sacerdote / Párroco]";
  const cleanContact = contactInfo.trim() || "[Correo Parroquial o Teléfono Oficial]";

  const emailSubject = `Solicitud de Acreditación Pastoral y Kit Sacerdotal — ${parishName.trim() || "Parroquia"}`;
  const emailBody = `Paz y bien, equipo pastoral de LumenPax:

Deseo solicitar la acreditación oficial y el Kit Pastoral Sacerdotal con Código QR personalizado para nuestra comunidad parroquial o diocesana.

• Sacerdote / Párroco solicitante: ${cleanPriest}
• Parroquia o Diócesis: ${cleanParish}
• Contacto oficial de verificación: ${cleanContact}
• Idioma de correspondencia: ${locale}

Quedamos a la espera de la confirmación eclesial y de la emisión de nuestro afiche sagrado imprimible para la cartelera del templo.`;

  const mailtoUrl = `mailto:alianzas@lumenpax.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const handleCopyRequest = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(`Para: alianzas@lumenpax.com\nAsunto: ${emailSubject}\n\n${emailBody}`)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        })
        .catch(() => {});
    }
  };

  return (
    <section className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37] rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-90" />

      {/* Cabecera */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
            <Church size={22} className="text-[#D4AF37]" />
          </div>
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-0.5 rounded-full border border-[#D4AF37]/30 inline-block">
              100% Gratuito y Libre
            </span>
          </div>
        </div>
        <span className="text-xs font-serif italic text-zinc-500 dark:text-zinc-400">
          Ministerio Sacerdotal y Diocesano
        </span>
      </div>

      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#18181B] dark:text-[#F4F4F5] mb-2">
          Acreditación y Kit Pastoral para Sacerdotes y Diócesis
        </h2>
        <p className="text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed font-serif">
          LumenPax pone a disposición de obispos, sacerdotes y párrocos un Kit Pastoral consagrado: afiches sagrados imprimibles en alta resolución con Código QR personalizado para carteleras de templos y enlaces de acogida fraterna para boletines y grupos parroquiales.
        </p>
      </div>

      {/* AVISO DE VALIDACIÓN Y SALVAGUARDA SACERDOTAL */}
      <div className="p-4 rounded-xl bg-white/70 dark:bg-[#202024]/70 border border-[#D4AF37]/35 flex items-start gap-3">
        <ShieldCheck size={20} className="text-[#D4AF37] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#D4D4D8] leading-relaxed font-sans">
          <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Proceso de Validación Eclesial:</strong> Para salvaguardar la santidad del orden sacerdotal y evitar que personas no autorizadas se hagan pasar por sacerdotes o generen carteleras en nombre de una diócesis, la emisión de las credenciales y afiches oficiales pasa por una breve verificación canónica con nuestro equipo de secretaría pastoral.
        </p>
      </div>

      {/* FORMULARIO DE SOLICITUD DE ACREDITACIÓN */}
      <div className="p-5 sm:p-6 rounded-xl bg-white/70 dark:bg-[#121214]/70 border border-[#D6CFC2] dark:border-[#27272A] space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block mb-1.5">
              Nombre de la Parroquia o Diócesis
            </label>
            <input
              type="text"
              placeholder="Ej. Parroquia San José (Diócesis de...)"
              value={parishName}
              onChange={(e) => setParishName(e.target.value)}
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm text-zinc-900 dark:text-zinc-100 font-sans focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block mb-1.5">
              Nombre del Sacerdote / Párroco
            </label>
            <input
              type="text"
              placeholder="Ej. Pbro. Miguel Rodríguez"
              value={priestName}
              onChange={(e) => setPriestName(e.target.value)}
              className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm text-zinc-900 dark:text-zinc-100 font-sans focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        <div>
          <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block mb-1.5">
            Correo Electrónico Parroquial Oficial o Teléfono de Contacto
          </label>
          <input
            type="text"
            placeholder="Ej. parroquia.sanjose@diocesis.org / +34 912 345 678"
            value={contactInfo}
            onChange={(e) => setContactInfo(e.target.value)}
            className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm text-zinc-900 dark:text-zinc-100 font-sans focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        {/* Botones de Acción sin corchetes */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={mailtoUrl}
            className="flex-1 py-3.5 px-5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 cursor-pointer text-center"
          >
            <Mail size={16} />
            <span>Solicitar Acreditación y Kit Pastoral</span>
          </a>

          <button
            type="button"
            onClick={handleCopyRequest}
            className="py-3 px-4 rounded-xl border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50 bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-all text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            <span>{copied ? "Solicitud Copiada" : "Copiar Solicitud"}</span>
          </button>
        </div>

        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans text-center">
          Atención y validación pastoral directa con nuestro equipo eclesial a través de{" "}
          <strong className="text-[#78540B] dark:text-[#D4AF37]">alianzas@lumenpax.com</strong>.
        </p>
      </div>
    </section>
  );
}
