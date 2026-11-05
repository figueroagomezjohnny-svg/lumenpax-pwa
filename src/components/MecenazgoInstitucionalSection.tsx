"use client";

import React, { useState, useEffect } from "react";
import { Handshake, Mail, Check, Copy, Building2, GraduationCap, Church, Users, HeartHandshake } from "lucide-react";
import { getPublicSponsorshipInstitutionsAction, type InstitutionalCrmRecord } from "@/app/[locale]/admin/actions";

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

// 4 Opciones base por defecto mientras la tabla se va poblando desde /admin
const DEFAULT_PUBLIC_INSTITUTIONS: InstitutionalCrmRecord[] = [
  {
    id: "base-sem-bogota",
    institution_name: "Seminario Mayor San José de Bogotá",
    institution_type: "seminary",
    country_code: "CO",
    language_code: "es",
    contact_role: "Rectoría / Formación Espiritual",
    contact_name: "Mons. Carlos H. Gómez",
    contact_email: "rectoria@seminariobogota.org",
    website_url: "https://seminariobogota.org",
    status: "seeking_sponsor",
    is_public_for_sponsorship: true,
    notes: "Disponible para apadrinamiento pastoral. 45 seminaristas en formación sacerdotal.",
    created_at: new Date().toISOString()
  },
  {
    id: "base-univ-pucp",
    institution_name: "Pontificia Universidad Católica del Perú (PUCP)",
    institution_type: "university",
    country_code: "PE",
    language_code: "es",
    contact_role: "Dirección de Pastoral Universitaria",
    contact_name: "Pbro. Martín Ramos",
    contact_email: "pastoral@pucp.edu.pe",
    website_url: "https://www.pucp.edu.pe",
    status: "seeking_sponsor",
    is_public_for_sponsorship: true,
    notes: "Capellanía estudiantil y formación de jóvenes en comunidad universitaria.",
    created_at: new Date().toISOString()
  },
  {
    id: "base-sem-kottayam",
    institution_name: "St. Thomas Syro-Malabar Major Seminary (Kottayam)",
    institution_type: "seminary",
    country_code: "IN",
    language_code: "ml",
    contact_role: "Spiritual Director",
    contact_name: "Fr. George K.",
    contact_email: "vocation@stthomasseminary.in",
    website_url: "https://stthomasseminary.in",
    status: "seeking_sponsor",
    is_public_for_sponsorship: true,
    notes: "Comunidad de rito litúrgico Siro-Malabar en Kerala. Búsqueda de mecenas para ayudas de oración digital en Malayalam.",
    created_at: new Date().toISOString()
  },
  {
    id: "base-col-haiti",
    institution_name: "Collège Saint-Ignace de Loyola (Port-au-Prince)",
    institution_type: "school",
    country_code: "HT",
    language_code: "ht",
    contact_role: "Direction Pastorale et Éducative",
    contact_name: "P. Jean-Baptiste Pierre, S.J.",
    contact_email: "direction@saintignace-haiti.edu",
    website_url: "https://saintignace-haiti.edu",
    status: "seeking_sponsor",
    is_public_for_sponsorship: true,
    notes: "Comunidad educativa en zona vulnerable. Requiere apadrinamiento formativo para 400 alumnos y docentes.",
    created_at: new Date().toISOString()
  }
];

function getFlagEmoji(countryCode: string): string {
  if (!countryCode || countryCode.length !== 2) return "🌐";
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

function getInstitutionTypeLabel(type: string): string {
  switch (type) {
    case "seminary":
      return "Seminario Mayor / Menor";
    case "university":
      return "Universidad Católica";
    case "school":
      return "Colegio / Escuela Católica";
    case "diocese":
      return "Diócesis / Parroquia";
    case "movement":
      return "Movimiento Apostólico";
    default:
      return "Institución Católica";
  }
}

export default function MecenazgoInstitucionalSection({
  locale = "es",
}: MecenazgoInstitucionalSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES[0].id);
  const [publicInstitutions, setPublicInstitutions] = useState<InstitutionalCrmRecord[]>(DEFAULT_PUBLIC_INSTITUTIONS);
  const [selectedInstitutionId, setSelectedInstitutionId] = useState<string>("general");
  const [copied, setCopied] = useState<boolean>(false);

  // Cargar instituciones públicas para apadrinar desde Server Action
  useEffect(() => {
    let isMounted = true;
    getPublicSponsorshipInstitutionsAction()
      .then((res) => {
        if (isMounted && res.success && res.data && res.data.length > 0) {
          const ids = new Set(res.data.map((d) => d.id));
          const merged = [...res.data];
          for (const def of DEFAULT_PUBLIC_INSTITUTIONS) {
            if (!ids.has(def.id) && !merged.some((m) => m.institution_name === def.institution_name)) {
              merged.push(def);
            }
          }
          setPublicInstitutions(merged);
        }
      })
      .catch(() => {
        // En caso de fallo o desconexión, se mantienen las 4 opciones base
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const selectedInstObj = publicInstitutions.find((i) => i.id === selectedInstitutionId);
  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory) || CATEGORIES[0];
  const isSpecificInstitution = Boolean(selectedInstObj && selectedInstitutionId !== "general");

  const emailSubject = isSpecificInstitution
    ? `Solicitud de Apadrinamiento — ${selectedInstObj?.institution_name} (${selectedInstObj?.country_code})`
    : `Solicitud de Mecenazgo Institucional — ${activeCategoryObj.label}`;

  const emailBody = isSpecificInstitution
    ? `Paz y bien, equipo de Alianzas y Mecenazgo LumenPax:

Deseo postularme como bienhechor / mecenas para apadrinar la siguiente institución católica:

• Institución: ${selectedInstObj?.institution_name}
• Tipo: ${getInstitutionTypeLabel(selectedInstObj?.institution_type || "")}
• País: ${selectedInstObj?.country_code} ${getFlagEmoji(selectedInstObj?.country_code || "")}
• Idioma de correspondencia: ${selectedInstObj?.language_code?.toUpperCase() || locale.toUpperCase()}
${selectedInstObj?.notes ? `• Propósito pastoral: ${selectedInstObj.notes}\n` : ""}
Quedo a la espera de las vías de formalización y asignación fraterna para activar este patrocinio en su comunidad.`
    : `Paz y bien, equipo de Alianzas LumenPax:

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

      {/* SELECTOR PÚBLICO: ELEGIR INSTITUCIÓN A APADRINAR */}
      <div className="p-5 sm:p-6 rounded-xl bg-white/70 dark:bg-[#121214]/70 border border-[#D6CFC2] dark:border-[#27272A] space-y-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-1">
            <label className="text-xs uppercase font-bold tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
              <HeartHandshake size={14} className="text-[#D4AF37]" />
              Elegir Institución a Apadrinar (Vitrina Oficial)
            </label>
            <span className="text-[11px] text-[#78540B] dark:text-[#D4AF37] font-medium">
              {publicInstitutions.length} instituciones postuladas en vitrina
            </span>
          </div>

          <select
            value={selectedInstitutionId}
            onChange={(e) => setSelectedInstitutionId(e.target.value)}
            className="w-full bg-white dark:bg-[#18181B] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 font-medium outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all cursor-pointer shadow-xs"
          >
            <option value="general">
              ✦ Modalidad General (Elegir por tipo de obra o postular nueva institución)
            </option>
            {publicInstitutions.map((inst) => (
              <option key={inst.id} value={inst.id}>
                {getFlagEmoji(inst.country_code)} {inst.institution_name} ({getInstitutionTypeLabel(inst.institution_type)} · {inst.country_code})
              </option>
            ))}
          </select>
        </div>

        {/* Tarjeta de Detalle si se selecciona una institución específica */}
        {isSpecificInstitution && selectedInstObj && (
          <div className="p-4 rounded-xl bg-[#D4AF37]/10 dark:bg-[#D4AF37]/5 border border-[#D4AF37]/35 space-y-2 animate-in fade-in duration-200">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{getFlagEmoji(selectedInstObj.country_code)}</span>
                <span className="font-serif font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
                  {selectedInstObj.institution_name}
                </span>
              </div>
              <span className="text-[11px] font-mono font-semibold bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37] px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
                {getInstitutionTypeLabel(selectedInstObj.institution_type)}
              </span>
            </div>

            {selectedInstObj.notes && (
              <p className="text-xs text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed">
                <strong className="text-zinc-900 dark:text-zinc-100">Propósito pastoral: </strong>
                {selectedInstObj.notes}
              </p>
            )}

            <div className="flex items-center gap-4 text-[11px] text-zinc-500 dark:text-zinc-400 font-sans pt-1">
              <span>País: <strong className="text-zinc-700 dark:text-zinc-300">{selectedInstObj.country_code}</strong></span>
              <span>Idioma oficial: <strong className="text-zinc-700 dark:text-zinc-300 uppercase">{selectedInstObj.language_code}</strong></span>
              {selectedInstObj.contact_role && (
                <span>Contacto: <strong className="text-zinc-700 dark:text-zinc-300">{selectedInstObj.contact_role}</strong></span>
              )}
            </div>
          </div>
        )}

        {/* Selector de Categoría (si está en modalidad general) */}
        {!isSpecificInstitution && (
          <div className="space-y-2 pt-1">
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
        )}

        {/* Botones de Acción */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={mailtoUrl}
            className="flex-1 py-3.5 px-5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 cursor-pointer text-center"
          >
            <Mail size={16} />
            <span>
              {isSpecificInstitution
                ? `Apadrinar a ${selectedInstObj?.institution_name}`
                : "Solicitar Información o Postular Mecenazgo"}
            </span>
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
