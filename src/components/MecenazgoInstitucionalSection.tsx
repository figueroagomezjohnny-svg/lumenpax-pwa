"use client";

import React, { useState } from "react";
import { Handshake, Mail, Check, Copy, Building2, GraduationCap, Church, Users } from "lucide-react";

interface MecenazgoInstitucionalSectionProps {
  locale?: string;
}

const CATEGORIES = [
  {
    id: "seminario",
    label: "Apadrinar un Seminario (Formación de futuros sacerdotes)",
    description: "Apoya la formación espiritual, teológica y humana de futuros sacerdotes en seminarios diocesanos y religiosos mediante el acceso universal y formativo de LumenPax.",
    icon: Church,
  },
  {
    id: "colegio",
    label: "Apadrinar un Colegio o Escuela Católica",
    description: "Dota a estudiantes, docentes y familias de una escuela católica de un santuario formativo diario para cultivar la oración, la catequesis y la devoción eucarística y mariana.",
    icon: GraduationCap,
  },
  {
    id: "pastoral",
    label: "Apadrinar una Pastoral Universitaria o Grupo Juvenil",
    description: "Fortalece la misión evangelizadora de jóvenes universitarios, grupos juveniles y movimientos de apostolado con herramientas litúrgicas contemporáneas y comunitarias.",
    icon: Users,
  },
  {
    id: "inscribir",
    label: "Inscribir a nuestra Institución para recibir u organizar Mecenazgo",
    description: "Postula a tu seminario, parroquia, colegio o diócesis para recibir patrocinio fraterno o para coordinar una alianza pastoral directa con la obra de LumenPax.",
    icon: Building2,
  },
];

export default function MecenazgoInstitucionalSection({
  locale = "es",
}: MecenazgoInstitucionalSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES[0].id);
  const [copied, setCopied] = useState<boolean>(false);

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory) || CATEGORIES[0];

  const emailSubject = `Solicitud de Mecenazgo Institucional — ${activeCategoryObj.label}`;
  const emailBody = `Paz y bien, equipo de Alianzas LumenPax:

Deseo solicitar información y postular mecenazgo institucional para la obra de LumenPax.

• Modalidad de interés: ${activeCategoryObj.label}
• Idioma de correspondencia: ${locale}

Quedo a la espera de los lineamientos formativos y las vías de implementación fraterna.`;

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
        <span className="text-xs uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/35 inline-flex items-center gap-1.5 leading-none">
          <Handshake size={14} className="text-[#D4AF37]" />
          Alianzas Eclesiales y Formativas
        </span>
        <span className="text-xs font-serif italic text-zinc-500 dark:text-zinc-400">
          Seminarios • Colegios • Pastorales
        </span>
      </div>

      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#18181B] dark:text-[#F4F4F5] mb-2 flex items-center gap-2">
          <span>Mecenazgo y Apadrinamiento de Instituciones Católicas</span>
        </h2>
        <p className="text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed font-serif">
          El Mecenazgo es una vía directa mediante la cual bienhechores, familias, empresas o fundaciones pueden apadrinar la presencia e implementación formativa de LumenPax en Seminarios, Universidades Católicas, Colegios, Parroquias y Movimientos Juveniles.
        </p>
      </div>

      {/* SELECTOR INTERACTIVO DE CATEGORÍA DE APADRINAMIENTO */}
      <div className="p-5 sm:p-6 rounded-xl bg-white/70 dark:bg-[#121214]/70 border border-[#D6CFC2] dark:border-[#27272A] space-y-5">
        <div className="space-y-2">
          <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block">
            Modalidad de Apadrinamiento o Inscripción
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#D4AF37]/20 border-[#D4AF37] text-zinc-950 dark:text-zinc-50 shadow-xs"
                      : "bg-white/50 dark:bg-[#18181B]/50 border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#D4AF37]/50"
                  }`}
                >
                  <Icon
                    size={20}
                    className={`shrink-0 mt-0.5 ${
                      isSelected ? "text-[#78540B] dark:text-[#D4AF37]" : "text-zinc-400"
                    }`}
                  />
                  <div className="space-y-1">
                    <span className="text-xs sm:text-sm font-semibold leading-snug block">
                      {cat.label}
                    </span>
                    <span className="text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed block font-sans">
                      {cat.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Botones de Acción sin corchetes */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={mailtoUrl}
            className="flex-1 py-3.5 px-5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 cursor-pointer text-center"
          >
            <Mail size={16} />
            <span>Solicitar Información o Postular Mecenazgo</span>
          </a>

          <button
            type="button"
            onClick={handleCopyRequest}
            className="py-3 px-4 rounded-xl border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50 bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-all text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            <span>{copied ? "Solicitud Copiada" : "Copiar Correo de Solicitud"}</span>
          </button>
        </div>

        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans text-center">
          Atención directa con nuestro equipo eclesial a través de{" "}
          <strong className="text-[#78540B] dark:text-[#D4AF37]">alianzas@lumenpax.com</strong>.
        </p>
      </div>
    </section>
  );
}
