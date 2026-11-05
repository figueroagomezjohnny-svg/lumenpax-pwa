"use client";

import React, { useState, useEffect } from "react";
import { Handshake, Mail, Check, Copy, Building2, GraduationCap, Church, Users, Sparkles } from "lucide-react";
import { getPublicSponsorshipInstitutionsAction, type InstitutionalCrmRecord } from "@/app/[locale]/admin/actions";

interface MecenazgoInstitucionalSectionProps {
  locale?: string;
}

const CATEGORIES = [
  {
    id: "seminario",
    label: "Apadrinar un Seminario (Formación de futuros sacerdotes)",
    icon: Church,
  },
  {
    id: "colegio",
    label: "Apadrinar un Colegio o Escuela Católica",
    icon: GraduationCap,
  },
  {
    id: "pastoral",
    label: "Apadrinar una Pastoral Universitaria o Grupo Juvenil",
    icon: Users,
  },
  {
    id: "inscribir",
    label: "Inscribir a nuestra Institución para recibir u organizar Mecenazgo",
    icon: Building2,
  },
];

const VERIFIED_INSTITUTIONS = [
  { id: "sem-sj", name: "Seminario Conciliar San José", diocese: "Diócesis Primada", country: "Hispanoamérica" },
  { id: "col-sc", name: "Colegio Arquidiocesano Sagrado Corazón", diocese: "Arquidiócesis Metropolitana", country: "Iberoamérica" },
  { id: "pas-st", name: "Pastoral Universitaria Santo Tomás de Aquino", diocese: "Campus Católico", country: "Internacional" },
  { id: "mis-jp2", name: "Misión Parroquial San Juan Pablo II", diocese: "Vicaría de Misión", country: "Comunidad Rural" },
  { id: "custom", name: "Escribir otra institución o diócesis...", diocese: "", country: "" },
];

export default function MecenazgoInstitucionalSection({
  locale = "es",
}: MecenazgoInstitucionalSectionProps) {
  const [institutionsList, setInstitutionsList] = useState(VERIFIED_INSTITUTIONS);
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES[0].id);
  const [selectedInstitutionId, setSelectedInstitutionId] = useState<string>(VERIFIED_INSTITUTIONS[0].id);
  const [customName, setCustomName] = useState<string>("");
  const [customDiocese, setCustomDiocese] = useState<string>("");
  const [customCountry, setCustomCountry] = useState<string>("");
  const [contactName, setContactName] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;
    getPublicSponsorshipInstitutionsAction()
      .then((res) => {
        if (!mounted || !res.success || !res.data || res.data.length === 0) return;
        const dynamicItems = res.data.map((lead: InstitutionalCrmRecord) => ({
          id: lead.id,
          name: lead.institution_name,
          diocese: lead.contact_role || "Sede Institucional",
          country: `${lead.country_code} · ${lead.institution_type.toUpperCase()}`
        }));
        setInstitutionsList([
          ...dynamicItems,
          ...VERIFIED_INSTITUTIONS.filter(v => v.id === "custom")
        ]);
        if (dynamicItems.length > 0) {
          setSelectedInstitutionId(dynamicItems[0].id);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const activeCategoryObj = CATEGORIES.find(c => c.id === selectedCategory) || CATEGORIES[0];
  const isCustomInstitution = selectedInstitutionId === "custom";
  const verifiedObj = institutionsList.find(i => i.id === selectedInstitutionId);

  const institutionDisplayName = isCustomInstitution
    ? (customName.trim() || "[Nombre de la Institución]")
    : (verifiedObj?.name || "");

  const dioceseDisplayName = isCustomInstitution
    ? (customDiocese.trim() || "[Diócesis]")
    : (verifiedObj?.diocese || "");

  const countryDisplayName = isCustomInstitution
    ? (customCountry.trim() || "[País]")
    : (verifiedObj?.country || "");

  const emailSubject = `Solicitud de Mecenazgo Institucional — ${activeCategoryObj.label}`;
  const emailBody = `Paz y bien, equipo de Alianzas LumenPax:

Deseo solicitar información y postular mecenazgo institucional para la obra de LumenPax.

• Modalidad: ${activeCategoryObj.label}
• Institución: ${institutionDisplayName}
• Diócesis / Jurisdicción: ${dioceseDisplayName}
• País: ${countryDisplayName}
• Contacto / Solicitante: ${contactName.trim() || "[Nombre de contacto o entidad bienhechora]"}
• Idioma de correspondencia: ${locale}

Quedo a la espera de los lineamientos formativos y las vías de implementación fraterna.`;

  const mailtoUrl = `mailto:alianzas@lumenpax.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const handleCopyRequest = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`Para: alianzas@lumenpax.com\nAsunto: ${emailSubject}\n\n${emailBody}`)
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

      {/* SELECTOR INTERACTIVO DE APADRINAMIENTO */}
      <div className="p-5 sm:p-6 rounded-xl bg-white/70 dark:bg-[#121214]/70 border border-[#D6CFC2] dark:border-[#27272A] space-y-5">
        {/* A. Selector de Categoría */}
        <div className="space-y-2">
          <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block">
            1. Categoría de Apadrinamiento o Inscripción
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#D4AF37]/20 border-[#D4AF37] text-zinc-950 dark:text-zinc-50 shadow-xs"
                      : "bg-white/50 dark:bg-[#18181B]/50 border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#D4AF37]/50"
                  }`}
                >
                  <Icon size={18} className={`shrink-0 mt-0.5 ${isSelected ? "text-[#78540B] dark:text-[#D4AF37]" : "text-zinc-400"}`} />
                  <span className="text-xs sm:text-sm font-medium leading-snug">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* B. Selector de Institución */}
        <div className="space-y-3">
          <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block">
            2. Institución Específica a Apadrinar
          </label>
          <select
            value={selectedInstitutionId}
            onChange={(e) => setSelectedInstitutionId(e.target.value)}
            className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm text-zinc-900 dark:text-zinc-100 font-sans focus:outline-none focus:border-[#D4AF37] cursor-pointer"
          >
            {institutionsList.map((inst) => (
              <option key={inst.id} value={inst.id}>
                {inst.name} {inst.diocese ? `(${inst.diocese} — ${inst.country})` : ""}
              </option>
            ))}
          </select>

          {/* Formulario desplegable si es institución personalizada */}
          {isCustomInstitution && (
            <div className="p-4 rounded-xl bg-black/5 dark:bg-black/30 border border-black/5 dark:border-white/5 space-y-3 animate-in fade-in duration-200">
              <div>
                <label className="text-xs text-zinc-600 dark:text-zinc-400 font-medium block mb-1">
                  Nombre de la Institución
                </label>
                <input
                  type="text"
                  placeholder="Ej. Seminario Mayor Nuestra Señora de Guadalupe"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full py-2 px-3 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-zinc-600 dark:text-zinc-400 font-medium block mb-1">
                    Diócesis o Arquidiócesis
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Arquidiócesis de Guadalajara"
                    value={customDiocese}
                    onChange={(e) => setCustomDiocese(e.target.value)}
                    className="w-full py-2 px-3 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-600 dark:text-zinc-400 font-medium block mb-1">
                    País
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. México"
                    value={customCountry}
                    onChange={(e) => setCustomCountry(e.target.value)}
                    className="w-full py-2 px-3 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="text-xs text-zinc-600 dark:text-zinc-400 font-medium block mb-1">
              Tu Nombre / Entidad Padrino (Opcional)
            </label>
            <input
              type="text"
              placeholder="Ej. Familia Rodríguez / Fundación Santo Toribio / P. Carlos"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className="w-full py-2 px-3 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* C. Botón activo: Solicitar Información o Postular Mecenazgo */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={mailtoUrl}
            className="flex-1 py-3.5 px-5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 cursor-pointer text-center"
          >
            <Mail size={16} />
            <span>[ Solicitar Información o Postular Mecenazgo ]</span>
          </a>

          <button
            type="button"
            onClick={handleCopyRequest}
            className="py-3 px-4 rounded-xl border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50 bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-all text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            <span>{copied ? "Solicitud Copiada" : "Copiar Texto"}</span>
          </button>
        </div>

        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans text-center">
          Atención directa con nuestro equipo eclesial a través de <strong className="text-[#78540B] dark:text-[#D4AF37]">alianzas@lumenpax.com</strong>.
        </p>
      </div>
    </section>
  );
}
