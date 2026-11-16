"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Handshake,
  Search,
  ExternalLink,
  Plus,
  Mail,
  Copy,
  Check,
  Building2,
  Church,
  Eye,
  EyeOff,
  Clock,
  Sparkles,
  Download,
  SendHorizontal,
  Printer,
  Share2,
  Trash2,
} from "lucide-react";
import LiturgicalQrCode from "@/components/LiturgicalQrCode";
import {
  getInstitutionalCrmAction,
  createInstitutionalLeadAction,
  updateInstitutionalLeadAction,
  deleteInstitutionalLeadAction,
  logInstitutionContactedAction,
  type InstitutionalCrmRecord
} from "@/app/[locale]/admin/actions";
import { SUPPORTED_LOCALES, LOCALE_NAMES, LOCALE_FLAGS, type SupportedLocale } from "@/i18n";
import {
  type EmailMode,
  type Modo1TemplateId,
  type Modo2ResponseStrategy,
  generateCorrespondenceEmail
} from "@/components/admin/emailTemplates15";
import InstitutionalSignatureGenerator from "./InstitutionalSignatureGenerator";

// Búsquedas pre-traducidas en 15 idiomas para prospección institucional
const SEARCH_QUERIES_BY_LANG: Record<string, {
  seminary: string;
  university: string;
  school: string;
  diocese: string;
  movement: string;
}> = {
  es: {
    seminary: "Seminarios mayores católicos",
    university: "Universidades católicas",
    school: "Colegios católicos",
    diocese: "Diócesis y cancillerías católicas",
    movement: "Pastoral juvenil católica y movimientos"
  },
  en: {
    seminary: "Catholic major seminaries",
    university: "Catholic universities and colleges",
    school: "Catholic high schools",
    diocese: "Catholic dioceses and chanceries",
    movement: "Catholic youth ministry and movements"
  },
  pt: {
    seminary: "Seminários maiores católicos",
    university: "Universidades católicas",
    school: "Colégios católicos",
    diocese: "Dioceses católicas",
    movement: "Pastoral juvenil católica"
  },
  it: {
    seminary: "Seminari maggiori cattolici",
    university: "Università cattoliche",
    school: "Istituti scolastici cattolici",
    diocese: "Diocesi cattoliche e cancellerie",
    movement: "Pastorale giovanile cattolica"
  },
  fr: {
    seminary: "Grands séminaires catholiques",
    university: "Universités catholiques",
    school: "Établissements scolaires catholiques",
    diocese: "Diocèses catholiques",
    movement: "Pastorale des jeunes catholiques"
  },
  pl: {
    seminary: "Wyższe seminaria duchowne",
    university: "Katolickie uniwersytety",
    school: "Szkoły katolickie",
    diocese: "Diecezje katolickie",
    movement: "Duszpasterstwo młodzieży katolickiej"
  },
  de: {
    seminary: "Katholische Priesterseminare",
    university: "Katholische Universitäten",
    school: "Katholische Gymnasien und Schulen",
    diocese: "Katholische Bistümer und Diözesen",
    movement: "Katholische Jugendseelsorge"
  },
  tl: {
    seminary: "Seminaryo Katoliko para sa mga Pari",
    university: "Pamantasang Katoliko",
    school: "Paaralang Katoliko",
    diocese: "Diyosesis ng Simbahang Katolika",
    movement: "Pastoral ng Kabataang Katoliko"
  },
  ml: {
    seminary: "കത്തോലിക്കാ മേജർ സെമിനാരികൾ",
    university: "കത്തോലിക്കാ സർവ്വകലാശാലകൾ",
    school: "കത്തോലിക്കാ വിദ്യാലയങ്ങൾ",
    diocese: "കത്തോലിക്കാ രൂപതകൾ",
    movement: "കത്തോലിക്കാ യുവജന കൂട്ടായ്മകൾ"
  },
  id: {
    seminary: "Seminari Tinggi Katolik calon imam",
    university: "Universitas Katolik",
    school: "Sekolah Menengah Katolik",
    diocese: "Keuskupan Katolik di Indonesia",
    movement: "Pastoral Kaum Muda Katolik (OMK)"
  },
  vi: {
    seminary: "Đại Chủng Viện đào tạo linh mục Công Giáo",
    university: "Đại Học Công Giáo",
    school: "Trường Học Công Giáo",
    diocese: "Tòa Giám Mục và Giáo Phận Công Giáo",
    movement: "Mục Vụ Giới Trẻ Công Giáo"
  },
  ko: {
    seminary: "가톨릭 대신학교 성직자 양성",
    university: "가톨릭 대학교",
    school: "가톨릭 고등학교 및 사립학교",
    diocese: "한국 천주교 교구청",
    movement: "가톨릭 청년사목 및 청소년사목"
  },
  sw: {
    seminary: "Seminari Kuu za Kikatoliki za Malezi ya Mapadre",
    university: "Vyuo Vikuu vya Kikatoliki",
    school: "Shule za Sekondari za Kikatoliki",
    diocese: "Majimbo ya Kanisa Katoliki",
    movement: "Utume wa Vijana Wakatoliki (VIWAWA)"
  },
  hr: {
    seminary: "Katolička bogoslovna sjemeništa",
    university: "Katolička sveučilišta i fakulteti",
    school: "Katoličke klasične gimnazije",
    diocese: "Katoličke biskupije i nadbiskupije",
    movement: "Pastoral mladih Katoličke Crkve"
  },
  ht: {
    seminary: "Gran Semenè Katolik pou fòmasyon pè",
    university: "Inivèsite Katolik Dayiti",
    school: "Lekòl ak Kolèj Katolik",
    diocese: "Evèche ak Diyosèz Katolik",
    movement: "Pastoral Jenès Katolik"
  }
};

export default function EstacionMecenazgoCrm() {
  const [leads, setLeads] = useState<InstitutionalCrmRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<InstitutionalCrmRecord | null>(null);

  // Sub-Módulo A: Búsqueda Asistida
  const [searchCountry, setSearchCountry] = useState("PE");
  const [searchLang, setSearchLang] = useState<SupportedLocale>("es");
  const [searchType, setSearchType] = useState<"seminary" | "university" | "school" | "diocese" | "movement">("seminary");

  // Formulario de Registro Rápido
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [formName, setFormName] = useState("");
  const [formType, setFormType] = useState<"seminary" | "university" | "school" | "diocese" | "movement">("seminary");
  const [formCountry, setFormCountry] = useState("PE");
  const [formLang, setFormLang] = useState<SupportedLocale>("es");
  const [formContactRole, setFormContactRole] = useState("");
  const [formContactName, setFormContactName] = useState("");
  const [formContactEmail, setFormContactEmail] = useState("");
  const [formWebsite, setFormWebsite] = useState("");
  const [formNotes, setFormNotes] = useState("");
  const [savingLead, setSavingLead] = useState(false);

  // Sub-Módulo C: Motor de Correspondencia en 15 Idiomas (Modo 1 y Modo 2)
  const [emailMode, setEmailMode] = useState<EmailMode>("modo1_prospeccion");
  const [modo1Template, setModo1Template] = useState<Modo1TemplateId>("seminary");
  const [modo2Strategy, setModo2Strategy] = useState<Modo2ResponseStrategy>("demo");
  const [incomingEmailText, setIncomingEmailText] = useState("");
  const [customNoteText, setCustomNoteText] = useState("");
  const [emailLang, setEmailLang] = useState<SupportedLocale>("es");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [useManualRecipient, setUseManualRecipient] = useState(false);
  const [manualInstitution, setManualInstitution] = useState("");
  const [manualContactName, setManualContactName] = useState("");
  const [manualEmail, setManualEmail] = useState("");
  const [contactLoggedToast, setContactLoggedToast] = useState(false);

  // Sub-Módulo D: Emisor y Generador Oficial de Kit Pastoral Sacerdotal
  const [pastoralParishName, setPastoralParishName] = useState("Parroquia San José");
  const [pastoralPriestName, setPastoralPriestName] = useState("Pbro. Miguel");
  const [pastoralLang, setPastoralLang] = useState<SupportedLocale>("es");
  const [adminCopiedLink, setAdminCopiedLink] = useState(false);
  const [showAdminPosterModal, setShowAdminPosterModal] = useState(false);

  const adminOrigin = typeof window !== "undefined" && window.location.origin ? window.location.origin : "https://www.lumenpax.org";
  const cleanAdminParish = pastoralParishName.trim() || "Nuestra Parroquia";
  const cleanAdminPriest = pastoralPriestName.trim() || "Pbro.";
  const adminPastoralInviteUrl = `${adminOrigin}/${pastoralLang}?origen=parroquia&parroquia=${encodeURIComponent(cleanAdminParish)}&sacerdote=${encodeURIComponent(cleanAdminPriest)}`;

  const adminWhatsappMessage = `Paz y bien, hermanos. Desde nuestra comunidad de ${cleanAdminParish}, ${cleanAdminPriest ? `junto a ${cleanAdminPriest}, ` : ""}los invitamos a unirse a LumenPax, nuestro santuario de oración diaria católica. Pueden ingresar libremente y orar en comunión desde este enlace: ${adminPastoralInviteUrl}`;

  const handleCopyAdminPastoralLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(adminPastoralInviteUrl).then(() => {
        setAdminCopiedLink(true);
        setTimeout(() => setAdminCopiedLink(false), 2500);
      }).catch(() => {});
    }
  };

  const handleShareAdminPastoralWa = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "LumenPax · Invitación Parroquial",
          text: adminWhatsappMessage,
          url: adminPastoralInviteUrl,
        });
        return;
      } catch (err: unknown) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    const waUrl = `https://wa.me/?text=${encodeURIComponent(adminWhatsappMessage)}`;
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  // Cargar registros al montar
  const loadLeads = () => {
    setLoading(true);
    getInstitutionalCrmAction()
      .then((res) => {
        if (res.success && res.data) {
          setLeads(res.data);
          if (res.data.length > 0) {
            if (!selectedLead || !res.data.some(l => l.id === selectedLead.id)) {
              setSelectedLead(res.data[0]);
            }
          } else {
            setSelectedLead(null);
          }
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadLeads();
  }, []);

  // Eliminar Institución del Pipeline
  const handleDeleteLead = async (id: string) => {
    if (!confirm("¿Eliminar esta institución del pipeline?")) return;
    await deleteInstitutionalLeadAction(id);
    setLeads(prev => prev.filter(l => l.id !== id));
    if (selectedLead?.id === id) {
      setSelectedLead(null);
    }
  };

  // Construir consulta pre-traducida para Google
  const activeSearchQuery = useMemo(() => {
    const dict = SEARCH_QUERIES_BY_LANG[searchLang] || SEARCH_QUERIES_BY_LANG.es;
    return `${dict[searchType]} ${searchCountry}`;
  }, [searchLang, searchType, searchCountry]);

  const handleOpenGoogleSearch = () => {
    const url = `https://www.google.com/search?q=${encodeURIComponent(activeSearchQuery)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Crear Lead
  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    setSavingLead(true);
    try {
      const res = await createInstitutionalLeadAction({
        institution_name: formName.trim(),
        institution_type: formType,
        country_code: formCountry,
        language_code: formLang,
        contact_role: formContactRole.trim() || undefined,
        contact_name: formContactName.trim() || undefined,
        contact_email: formContactEmail.trim() || undefined,
        website_url: formWebsite.trim() || undefined,
        notes: formNotes.trim() || undefined
      });
      if (res.success) {
        setIsRegisterOpen(false);
        setFormName("");
        setFormContactEmail("");
        setFormNotes("");
        loadLeads();
      }
    } finally {
      setSavingLead(false);
    }
  };

  // Cambiar Estado con 1 Clic
  const handleStatusChange = async (id: string, newStatus: InstitutionalCrmRecord["status"]) => {
    await updateInstitutionalLeadAction(id, { status: newStatus });
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
    if (selectedLead?.id === id) {
      setSelectedLead(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  // Alternar Visibilidad Pública (Vitrina de Mecenazgo)
  const handleTogglePublic = async (lead: InstitutionalCrmRecord) => {
    const nextVal = !lead.is_public_for_sponsorship;
    await updateInstitutionalLeadAction(lead.id, { is_public_for_sponsorship: nextVal });
    setLeads(prev => prev.map(l => l.id === lead.id ? { ...l, is_public_for_sponsorship: nextVal } : l));
    if (selectedLead?.id === lead.id) {
      setSelectedLead(prev => prev ? { ...prev, is_public_for_sponsorship: nextVal } : null);
    }
  };

  // Registrar Envío de Correo
  const handleLogContact = async (leadId?: string) => {
    if (!leadId) return;
    await logInstitutionContactedAction(leadId);
    setContactLoggedToast(true);
    setTimeout(() => setContactLoggedToast(false), 3000);
    loadLeads();
  };

  // Destinatarios y generación inteligente de correspondencia bilingüe en 15 idiomas
  const activeInstitutionName = useManualRecipient
    ? manualInstitution.trim() || undefined
    : selectedLead?.institution_name;

  const activeContactName = useManualRecipient
    ? manualContactName.trim() || undefined
    : selectedLead?.contact_name || undefined;

  const activeContactEmail = useManualRecipient
    ? manualEmail.trim() || undefined
    : selectedLead?.contact_email || undefined;

  const activeEmailContent = useMemo(() => {
    return generateCorrespondenceEmail({
      mode: emailMode,
      templateId: modo1Template,
      strategy: modo2Strategy,
      lang: emailLang,
      institutionName: activeInstitutionName,
      contactName: activeContactName,
      customNote: customNoteText,
      incomingEmail: incomingEmailText,
    });
  }, [
    emailMode,
    modo1Template,
    modo2Strategy,
    emailLang,
    activeInstitutionName,
    activeContactName,
    customNoteText,
    incomingEmailText,
  ]);

  // Copiar Correo
  const handleCopyEmail = (key: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2000);
      });
    }
  };

  const handleCopyFullEmail = () => {
    const full = `Asunto: ${activeEmailContent.subject}\n\n${activeEmailContent.body}`;
    handleCopyEmail("full", full);
  };

  // Exportar CSV
  const handleExportCsv = () => {
    const headers = ["ID", "Institucion", "Tipo", "Pais", "Idioma", "Rol", "Contacto", "Email", "Web", "Estado", "Padrino", "Publico", "Notas"];
    const rows = leads.map(l => [
      l.id,
      `"${l.institution_name.replace(/"/g, '""')}"`,
      l.institution_type,
      l.country_code,
      l.language_code,
      `"${(l.contact_role || "").replace(/"/g, '""')}"`,
      `"${(l.contact_name || "").replace(/"/g, '""')}"`,
      l.contact_email || "",
      l.website_url || "",
      l.status,
      `"${(l.sponsor_name || "").replace(/"/g, '""')}"`,
      l.is_public_for_sponsorship ? "SI" : "NO",
      `"${(l.notes || "").replace(/"/g, '""')}"`
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `lumenpax_mecenazgo_crm_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Cabecera de la Estación 5 */}
      <div className="bg-[#18181B] border border-[#D4AF37]/35 rounded-2xl p-6 sm:p-7 shadow-lg relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">🏛️</span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#D4AF37]">
                Estación 5: Prospección Institucional, Mecenazgo y Secretaría (15 Idiomas)
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl font-sans">
              Búsqueda asistida en 15 lenguas católicas, pipeline CRM de apadrinamiento pastoral y motor de correspondencia bilingüe con visor espejo.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setIsRegisterOpen(true)}
              className="py-2.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <Plus size={15} strokeWidth={2.5} />
              <span>Registrar Institución</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="py-2.5 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold transition-all flex items-center gap-1.5 border border-zinc-700 cursor-pointer"
              title="Descargar base de datos CRM en formato CSV"
            >
              <Download size={14} />
              <span>CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SUB-MÓDULO A: BÚSQUEDA ASISTIDA POR PAÍS E IDIOMA                          */}
      {/* ========================================================================= */}
      <section className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Search size={18} className="text-[#D4AF37]" />
          <h3 className="font-serif text-lg font-bold text-zinc-100">
            Sub-Módulo A: Búsqueda Asistida por País e Idioma
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#E4E4E7] uppercase tracking-wider mb-1">
              País Objetivo (Código ISO)
            </label>
            <input
              type="text"
              value={searchCountry}
              onChange={(e) => setSearchCountry(e.target.value.toUpperCase())}
              placeholder="Ej. PE, CO, IN, ID, VN, US, IT..."
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-100 uppercase font-mono outline-none focus:border-[#D4AF37]"
              maxLength={4}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#E4E4E7] uppercase tracking-wider mb-1">
              Idioma de Búsqueda (15 Idiomas)
            </label>
            <select
              value={searchLang}
              onChange={(e) => setSearchLang(e.target.value as SupportedLocale)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
            >
              {SUPPORTED_LOCALES.map((l) => (
                <option key={l} value={l}>
                  {LOCALE_FLAGS[l]} {l.toUpperCase()} — {LOCALE_NAMES[l]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#E4E4E7] uppercase tracking-wider mb-1">
              Tipo de Institución
            </label>
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value as InstitutionalCrmRecord["institution_type"])}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
            >
              <option value="seminary">Seminarios Mayores (Sacerdocio)</option>
              <option value="university">Universidades Católicas</option>
              <option value="school">Colegios Católicos</option>
              <option value="diocese">Diócesis y Curias</option>
              <option value="movement">Pastoral Juvenil y Movimientos</option>
            </select>
          </div>
        </div>

        {/* Ecuación de Búsqueda Generada y Botón de Ejecución */}
        <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-700/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <span className="text-xs uppercase font-bold text-[#E5C158] tracking-wider block">
              Consulta de Prospección Nativa Generada:
            </span>
            <p className="font-mono text-xs text-zinc-200 truncate">
              &ldquo;{activeSearchQuery}&rdquo;
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenGoogleSearch}
            className="py-2 px-4 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shrink-0 cursor-pointer"
          >
            <span>Buscar en Google</span>
            <ExternalLink size={13} />
          </button>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SUB-MÓDULO B: PIPELINE CRM DE MECENAZGO INSTITUCIONAL                      */}
      {/* ========================================================================= */}
      <section className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Handshake size={18} className="text-[#D4AF37]" />
            <h3 className="font-serif text-lg font-bold text-zinc-100">
              Sub-Módulo B: Pipeline CRM de Instituciones ({leads.length})
            </h3>
          </div>
          <span className="text-xs text-[#E4E4E7] font-sans">
            Haz clic en una institución para cargar su correspondencia bilingüe
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-900 text-[#E4E4E7] uppercase tracking-wider font-semibold border-b border-zinc-800">
              <tr>
                <th className="p-3">Institución & Tipo</th>
                <th className="p-3">País/Idioma</th>
                <th className="p-3">Contacto / Correo</th>
                <th className="p-3">Estado Pipeline</th>
                <th className="p-3">Vitrina Pública</th>
                <th className="p-3">Padrino / Bienhechor</th>
                <th className="p-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 bg-zinc-950/40">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-[#E4E4E7] font-sans">
                    No hay instituciones en el pipeline actualmente. Utiliza &ldquo;+ Registrar Institución&rdquo; para agregar una nueva.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => {
                  const isSelected = selectedLead?.id === lead.id;
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => {
                        setSelectedLead(lead);
                        if (lead.language_code && (SUPPORTED_LOCALES as readonly string[]).includes(lead.language_code)) {
                          setEmailLang(lead.language_code as SupportedLocale);
                        }
                      }}
                      className={`hover:bg-zinc-800/50 cursor-pointer transition-colors ${
                        isSelected ? "bg-[#D4AF37]/10 border-l-2 border-[#D4AF37]" : ""
                      }`}
                    >
                      <td className="p-3 min-w-[200px]">
                        <span className="font-serif font-bold text-zinc-100 block">
                          {lead.institution_name}
                        </span>
                        <span className="text-xs text-[#E4E4E7] uppercase tracking-wider">
                          {lead.institution_type}
                        </span>
                      </td>

                      <td className="p-3 whitespace-nowrap">
                        <span className="font-mono text-[#F4F4F5] font-bold">
                          {lead.country_code}
                        </span>{" "}
                        <span className="text-xs text-[#E4E4E7] uppercase">
                          ({lead.language_code})
                        </span>
                      </td>

                      <td className="p-3 min-w-[180px]">
                        <span className="text-[#F4F4F5] block font-medium">
                          {lead.contact_name || lead.contact_role || "Sin contacto directo"}
                        </span>
                        {lead.contact_email ? (
                          <a
                            href={`mailto:${lead.contact_email}`}
                            onClick={(e) => e.stopPropagation()}
                            className="text-[#E5C158] hover:underline text-xs truncate block"
                          >
                            {lead.contact_email}
                          </a>
                        ) : (
                          <span className="text-[#E4E4E7] text-xs">Sin correo</span>
                        )}
                      </td>

                      <td className="p-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={lead.status}
                          onChange={(e) => handleStatusChange(lead.id, e.target.value as InstitutionalCrmRecord["status"])}
                          className="bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-1 text-xs text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                        >
                          <option value="lead">1. Por Contactar</option>
                          <option value="contacted">2. 1er Correo Enviado</option>
                          <option value="in_conversation">3. En Conversación</option>
                          <option value="seeking_sponsor">4. En Vitrina (Busca Padrino)</option>
                          <option value="active_sponsored">5. Mecenazgo Activo</option>
                        </select>
                      </td>

                      <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => handleTogglePublic(lead)}
                          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                            lead.is_public_for_sponsorship
                              ? "bg-[#D4AF37]/20 border-[#D4AF37] text-[#E5C158]"
                              : "bg-zinc-900 border-zinc-700 text-[#E4E4E7] hover:text-white"
                          }`}
                          title={lead.is_public_for_sponsorship ? "Visible en vitrina pública de apadrinamiento" : "Oculto de vitrina pública"}
                        >
                          {lead.is_public_for_sponsorship ? <Eye size={14} /> : <EyeOff size={14} />}
                        </button>
                      </td>

                      <td className="p-3 min-w-[150px]">
                        {lead.sponsor_name ? (
                          <span className="text-emerald-400 font-semibold block text-xs">
                            ✓ {lead.sponsor_name}
                          </span>
                        ) : (
                          <span className="text-[#E4E4E7] text-xs">Sin padrino</span>
                        )}
                      </td>

                      <td className="p-3 text-right whitespace-nowrap space-x-1.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => handleLogContact(lead.id)}
                          className="py-1 px-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-[#F4F4F5] text-xs font-semibold border border-zinc-700 transition-colors inline-flex items-center gap-1 cursor-pointer"
                          title="Registrar que se envió correo hoy"
                        >
                          <Clock size={12} className="text-[#D4AF37]" />
                          <span>Log Envío</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteLead(lead.id)}
                          className="py-1 px-2 rounded-lg bg-zinc-800 hover:bg-red-950/40 text-[#E4E4E7] hover:text-red-300 text-xs font-semibold border border-zinc-700 hover:border-red-800/60 transition-colors inline-flex items-center gap-1 cursor-pointer"
                          title="Eliminar institución"
                        >
                          <Trash2 size={12} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* SUB-MÓDULO C: GENERADOR Y CONTESTADOR DE CORREOS OFICIALES EN 15 IDIOMAS   */}
      {/* (Con Vista Espejo en Español)                                             */}
      {/* ========================================================================= */}
      <section className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 space-y-6">
        {/* Cabecera y Selector de Modo */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Mail size={20} className="text-[#D4AF37]" />
              <h3 className="font-serif text-lg font-bold text-zinc-100">
                Sub-Módulo C: Generador y Contestador de Correos Oficiales (15 Idiomas)
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#E4E4E7] font-sans leading-relaxed">
              Redacción con protocolo eclesiástico exacto en cualquiera de los 15 idiomas y vista espejo en español para control administrativo.
            </p>
          </div>

          {/* Toggle de Modo 1 vs Modo 2 */}
          <div className="flex items-center gap-2 bg-zinc-900 p-1.5 rounded-xl border border-zinc-800">
            <button
              type="button"
              onClick={() => setEmailMode("modo1_prospeccion")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                emailMode === "modo1_prospeccion"
                  ? "bg-[#D4AF37] text-[#111113] shadow-xs"
                  : "text-[#E4E4E7] hover:text-white"
              }`}
            >
              <SendHorizontal size={13} />
              <span>Modo 1: Prospección</span>
            </button>
            <button
              type="button"
              onClick={() => setEmailMode("modo2_contestador")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                emailMode === "modo2_contestador"
                  ? "bg-[#D4AF37] text-[#111113] shadow-xs"
                  : "text-[#E4E4E7] hover:text-white"
              }`}
            >
              <Sparkles size={13} />
              <span>Modo 2: Contestador & Seguimiento</span>
            </button>
          </div>
        </div>

        {/* Barra de Control: Plantilla / Estrategia + Idioma Destino */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
          {/* Si está en Modo 1: Selector de Plantilla A, B, C, D */}
          {emailMode === "modo1_prospeccion" ? (
            <div className="space-y-1">
              <label className="text-xs uppercase font-bold text-[#E4E4E7]">
                Plantilla Oficial (Modo 1)
              </label>
              <select
                value={modo1Template}
                onChange={(e) => setModo1Template(e.target.value as Modo1TemplateId)}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-100 font-medium outline-none focus:border-[#D4AF37]"
              >
                <option value="seminary">Plantilla A: Seminarios Mayores (Modo Seminarium)</option>
                <option value="university_school">Plantilla B: Universidades y Colegios (Capilla Campus)</option>
                <option value="sponsor_proposal">Plantilla C: Propuesta a Mecenas y Bienhechores</option>
                <option value="diocese_kit">Plantilla D: Kit Pastoral QR a Sacerdotes y Diócesis</option>
              </select>
            </div>
          ) : (
            /* Si está en Modo 2: Selector de Respuesta Estratégica */
            <div className="space-y-1">
              <label className="text-xs uppercase font-bold text-[#E4E4E7]">
                Respuesta Estratégica (Modo 2)
              </label>
              <select
                value={modo2Strategy}
                onChange={(e) => setModo2Strategy(e.target.value as Modo2ResponseStrategy)}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-100 font-medium outline-none focus:border-[#D4AF37]"
              >
                <option value="demo">1. Agradecer interés y agendar demostración</option>
                <option value="confirm_mecenazgo">2. Confirmar alta en el programa de Mecenazgo</option>
                <option value="privacy_beta">3. Resolver dudas sobre privacidad Zero-Knowledge y Sostenimiento</option>
                <option value="parish_kit">4. Enviar Kit QR Parroquial y carteleras</option>
              </select>
            </div>
          )}

          {/* Selector de Idioma Destino (15 Idiomas) */}
          <div className="space-y-1">
            <label className="text-xs uppercase font-bold text-[#E4E4E7]">
              Idioma Destino (15 Idiomas Vivos)
            </label>
            <select
              value={emailLang}
              onChange={(e) => setEmailLang(e.target.value as SupportedLocale)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-100 font-medium outline-none focus:border-[#D4AF37]"
            >
              {SUPPORTED_LOCALES.map((l) => (
                <option key={l} value={l}>
                  {LOCALE_FLAGS[l]} {l.toUpperCase()} — {LOCALE_NAMES[l]}
                </option>
              ))}
            </select>
          </div>

          {/* Toggle de Destinatario (CRM vs Manual) */}
          <div className="space-y-1">
            <label className="text-xs uppercase font-bold text-[#E4E4E7]">
              Destinatario
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUseManualRecipient(!useManualRecipient)}
                className={`w-full py-2 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
                  useManualRecipient
                    ? "bg-[#D4AF37]/20 border-[#D4AF37] text-zinc-100"
                    : "bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500"
                }`}
              >
                <span className="truncate">
                  {useManualRecipient
                    ? "Manual: Escribir datos"
                    : selectedLead ? `CRM: ${selectedLead.institution_name}` : "Ninguno en CRM"}
                </span>
                <span className="text-xs text-[#E5C158] underline shrink-0 ml-1">
                  {useManualRecipient ? "Usar CRM" : "Editar"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Campos Manuales si está activado el modo manual */}
        {useManualRecipient && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-zinc-950/60 rounded-xl border border-zinc-800 text-xs animate-in fade-in">
            <input
              type="text"
              placeholder="Nombre de la Institución"
              value={manualInstitution}
              onChange={(e) => setManualInstitution(e.target.value)}
              className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-zinc-200 outline-none focus:border-[#D4AF37]"
            />
            <input
              type="text"
              placeholder="Persona / Cargo de Contacto"
              value={manualContactName}
              onChange={(e) => setManualContactName(e.target.value)}
              className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-zinc-200 outline-none focus:border-[#D4AF37]"
            />
            <input
              type="email"
              placeholder="Correo electrónico destino"
              value={manualEmail}
              onChange={(e) => setManualEmail(e.target.value)}
              className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-zinc-200 outline-none focus:border-[#D4AF37]"
            />
          </div>
        )}

        {/* Campos adicionales de Modo 2: Correo Recibido + Nota Personalizada */}
        {emailMode === "modo2_contestador" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 bg-zinc-900/40 p-4 rounded-xl border border-zinc-800">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#F4F4F5] flex items-center justify-between">
                <span>Pegar Correo Recibido de la Institución:</span>
                <span className="text-xs text-[#E4E4E7] font-normal">Se citará automáticamente</span>
              </label>
              <textarea
                rows={3}
                placeholder="Pega aquí el correo recibido para responder en contexto..."
                value={incomingEmailText}
                onChange={(e) => setIncomingEmailText(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-2.5 text-xs text-[#F4F4F5] placeholder:text-zinc-500 outline-none focus:border-[#D4AF37] font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#F4F4F5] flex items-center justify-between">
                <span>Nota o Indicación Adicional Personalizada:</span>
                <span className="text-xs text-[#E4E4E7] font-normal">Opcional</span>
              </label>
              <textarea
                rows={3}
                placeholder="Ejemplo: Quedamos a su disposición el martes a las 10:00 AM para la demostración..."
                value={customNoteText}
                onChange={(e) => setCustomNoteText(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-2.5 text-xs text-[#F4F4F5] placeholder:text-zinc-500 outline-none focus:border-[#D4AF37] font-sans"
              />
            </div>
          </div>
        )}

        {/* Barra de Acciones de Correo */}
        <div className="flex items-center justify-between gap-3 flex-wrap bg-zinc-900/90 p-3.5 rounded-xl border border-zinc-800">
          <div className="text-xs text-[#E4E4E7] min-w-0 flex items-center gap-2">
            <span className="text-[#E4E4E7]">Destinatario:</span>
            <span className="font-bold text-[#F4F4F5] truncate">
              {activeInstitutionName || "Ninguno especificado"}
            </span>
            {activeContactEmail && (
              <span className="text-[#E5C158] font-mono text-xs">({activeContactEmail})</span>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleCopyFullEmail}
              className="py-2 px-3.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 border border-zinc-700 transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs"
            >
              {copiedKey === "full" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copiedKey === "full" ? "Correo Copiado" : "Copiar Correo"}</span>
            </button>

            {activeContactEmail && (
              <a
                href={`mailto:${activeContactEmail}?subject=${encodeURIComponent(activeEmailContent.subject)}&body=${encodeURIComponent(activeEmailContent.body)}`}
                className="py-2 px-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-black text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-md active:scale-98"
              >
                <SendHorizontal size={14} strokeWidth={2.5} />
                <span>Abrir en Cliente de Correo (mailto:)</span>
              </a>
            )}

            {selectedLead && !useManualRecipient && (
              <button
                type="button"
                onClick={() => handleLogContact(selectedLead.id)}
                className="py-2 px-3.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Check size={14} />
                <span>
                  {contactLoggedToast ? "¡Contacto Registrado!" : "Registrar Envío y Actualizar Fecha en CRM"}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* VISOR ESPEJO DUAL (15 Idiomas + Espejo Español) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Panel Izquierdo: Idioma Destino Seleccionado */}
          <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 flex flex-col space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="text-xs uppercase font-bold text-[#E5C158] tracking-wider flex items-center gap-1.5">
                <span>{LOCALE_FLAGS[emailLang]}</span>
                <span>Texto Oficial ({LOCALE_NAMES[emailLang]})</span>
              </span>
              <span className="text-xs text-[#E4E4E7] font-mono bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                Para Enviar
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase font-semibold text-[#E4E4E7] block">Asunto:</span>
              <p className="font-serif font-bold text-sm text-[#F4F4F5]">
                {activeEmailContent.subject}
              </p>
            </div>

            <div className="pt-2 border-t border-zinc-800/80">
              <span className="text-xs uppercase font-semibold text-[#E4E4E7] block mb-1">Cuerpo del Correo:</span>
              <pre className="font-sans text-xs sm:text-sm text-[#F4F4F5] whitespace-pre-wrap leading-relaxed max-h-[420px] overflow-y-auto">
                {activeEmailContent.body}
              </pre>
            </div>
          </div>

          {/* Panel Derecho: Espejo Fiel en Español */}
          <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 flex flex-col space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="text-xs uppercase font-bold text-[#F4F4F5] tracking-wider flex items-center gap-1.5">
                <span>🇪🇸</span>
                <span>Vista Espejo en Español</span>
              </span>
              <span className="text-xs text-emerald-300 font-mono bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-800/40">
                Control Administrativo
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase font-semibold text-[#E4E4E7] block">Asunto en Español:</span>
              <p className="font-serif font-bold text-sm text-[#F4F4F5]">
                {activeEmailContent.subjectEs}
              </p>
            </div>

            <div className="pt-2 border-t border-zinc-800/80">
              <span className="text-xs uppercase font-semibold text-[#E4E4E7] block mb-1">Cuerpo Espejo en Español:</span>
              <pre className="font-sans text-xs sm:text-sm text-[#E4E4E7] whitespace-pre-wrap leading-relaxed max-h-[420px] overflow-y-auto">
                {activeEmailContent.bodyEs}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* GENERADOR DE FIRMA INSTITUCIONAL HTML ("SELLO DE VIGILIA EN VIVO") */}
      <InstitutionalSignatureGenerator />

      {/* SUB-MÓDULO D: EMISOR Y GENERADOR OFICIAL DE KIT PASTORAL          */}
      {/* (Cartelera Imprimible con QR Sagrado y Enlace Parroquial)        */}
      {/* ================================================================= */}
      <section className="bg-[#18181B] border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Church size={18} className="text-[#D4AF37]" />
            <h3 className="font-serif text-lg font-bold text-zinc-100">
              Sub-Módulo D: Emisión y Generador Oficial de Kit Pastoral Sacerdotal (Con Validación Previa de Autenticidad)
            </h3>
          </div>
          <span className="text-xs bg-[#D4AF37]/15 text-[#E5C158] border border-[#D4AF37]/30 px-2.5 py-0.5 rounded-full font-mono">
            Exclusivo Administración
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed font-sans">
          Herramienta administrativa protegida para emitir afiches imprimibles con Código QR consagrado y enlaces pastorales a párrocos y diócesis acreditados previamente, impidiendo la suplantación pública de identidad sacerdotal.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-xs uppercase font-bold text-[#E4E4E7] block mb-1">Parroquia o Diócesis Verificada</label>
            <input
              type="text"
              value={pastoralParishName}
              onChange={(e) => setPastoralParishName(e.target.value)}
              placeholder="Ej. Parroquia San José"
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
            />
          </div>
          <div>
            <label className="text-xs uppercase font-bold text-[#E4E4E7] block mb-1">Sacerdote / Párroco Acreditado</label>
            <input
              type="text"
              value={pastoralPriestName}
              onChange={(e) => setPastoralPriestName(e.target.value)}
              placeholder="Ej. Pbro. Miguel Rodríguez"
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
            />
          </div>
          <div>
            <label className="text-xs uppercase font-bold text-[#E4E4E7] block mb-1">Idioma del Kit</label>
            <select
              value={pastoralLang}
              onChange={(e) => setPastoralLang(e.target.value as SupportedLocale)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
            >
              {SUPPORTED_LOCALES.map((l) => (
                <option key={l} value={l}>{l.toUpperCase()}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Enlace y Acciones */}
        <div className="p-3.5 bg-zinc-950/80 border border-zinc-800 rounded-xl space-y-2.5">
          <span className="text-xs uppercase font-bold text-[#E5C158] block">Enlace Pastoral Consecrado:</span>
          <div className="font-mono text-xs text-zinc-300 truncate select-all bg-zinc-900 p-2 rounded-lg border border-zinc-800">{adminPastoralInviteUrl}</div>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={handleCopyAdminPastoralLink}
              className="py-2 px-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {adminCopiedLink ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
              <span>{adminCopiedLink ? "Copiado" : "Copiar Enlace"}</span>
            </button>
            <button
              type="button"
              onClick={handleShareAdminPastoralWa}
              className="py-2 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-xs font-semibold text-white transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 size={13} />
              <span>Compartir Invitación</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAdminPosterModal(true)}
              className="py-2 px-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#ebd074] text-xs font-bold text-black transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Printer size={13} />
              <span>Ver e Imprimir Cartelera QR Sagrada</span>
            </button>
          </div>
        </div>
      </section>

      {/* MODAL: CARTELERA IMPRIMIBLE ADMINISTRATIVA CON QR */}
      {showAdminPosterModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm animate-in fade-in overflow-y-auto">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="LumenPax Afiche Oficial"
            className="relative w-full max-w-xl bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col space-y-4 my-auto"
          >
            <div className="flex items-center justify-between gap-3 w-full mb-4 border-b border-[#D6CFC2] dark:border-zinc-800 pb-3">
              <span className="text-xs uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158]">LumenPax • Afiche Oficial</span>
              <button
                type="button"
                onClick={() => setShowAdminPosterModal(false)}
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] text-[#111113] dark:text-[#F4F4F5] font-bold text-sm cursor-pointer transition-colors"
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>

            <div className="text-center space-y-2 pt-2">
              <h2 className="font-serif text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">{cleanAdminParish}</h2>
              {cleanAdminPriest && (
                <p className="font-serif text-sm text-[#78530D] dark:text-[#E5C158] font-semibold">{cleanAdminPriest}</p>
              )}
              <p className="font-serif text-xs text-[#4A463F] dark:text-[#D4D4D8] italic">
                &quot;Unidos en oración y comunión diaria con toda la Iglesia Universal&quot;
              </p>
            </div>

            <div className="flex justify-center p-4 bg-white rounded-2xl border border-[#D6CFC2] shadow-inner max-w-xs mx-auto">
              <LiturgicalQrCode value={adminPastoralInviteUrl} label="Escanear con tu móvil para ingresar al santuario" />
            </div>

            <p className="text-xs text-[#4A463F] dark:text-[#D4D4D8] font-sans text-center">
              Fija este afiche en la cartelera o entrada del templo parroquial para que los fieles ingresen directamente en comunidad.
            </p>

            <div className="pt-2 flex justify-end gap-2 border-t border-[#D6CFC2] dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setShowAdminPosterModal(false)}
                className="py-2 px-4 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 text-xs font-semibold cursor-pointer transition-colors"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") window.print();
                }}
                className="py-2 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-xs font-semibold text-[#111113] flex items-center gap-1.5 cursor-pointer shadow-md transition-colors"
              >
                <Printer size={14} aria-hidden="true" />
                <span>Imprimir Cartelera</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: REGISTRO RÁPIDO DE INSTITUCIÓN */}
      {isRegisterOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="crm-register-title"
            className="bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-2xl p-6 w-full max-w-lg space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-3 w-full mb-4 border-b border-[#D6CFC2] dark:border-zinc-800 pb-3">
              <h3 id="crm-register-title" className="font-serif text-lg font-bold text-[#111113] dark:text-[#F4F4F5] flex items-center gap-2 min-w-0">
                <Building2 size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span>Registrar Nueva Institución en CRM</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsRegisterOpen(false)}
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] text-[#111113] dark:text-[#F4F4F5] text-sm font-bold cursor-pointer transition-colors"
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#4A463F] dark:text-[#D4D4D8] font-semibold mb-1">Nombre de la Institución *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Ej. Seminario Mayor Santo Toribio de Mogrovejo"
                  className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl p-2.5 text-[#111113] dark:text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[#4A463F] dark:text-[#D4D4D8] font-semibold mb-1">Tipo</label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value as InstitutionalCrmRecord["institution_type"])}
                    className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl p-2 text-[#111113] dark:text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                  >
                    <option value="seminary">Seminario</option>
                    <option value="university">Universidad</option>
                    <option value="school">Colegio</option>
                    <option value="diocese">Diócesis</option>
                    <option value="movement">Movimiento</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#4A463F] dark:text-[#D4D4D8] font-semibold mb-1">País ISO</label>
                  <input
                    type="text"
                    required
                    value={formCountry}
                    onChange={(e) => setFormCountry(e.target.value.toUpperCase())}
                    placeholder="PE"
                    className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl p-2 text-[#111113] dark:text-[#F4F4F5] uppercase font-mono outline-none focus:border-[#D4AF37]"
                    maxLength={3}
                  />
                </div>

                <div>
                  <label className="block text-[#4A463F] dark:text-[#D4D4D8] font-semibold mb-1">Idioma</label>
                  <select
                    value={formLang}
                    onChange={(e) => setFormLang(e.target.value as SupportedLocale)}
                    className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl p-2 text-[#111113] dark:text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                  >
                    {SUPPORTED_LOCALES.map((l) => (
                      <option key={l} value={l}>{l.toUpperCase()}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#4A463F] dark:text-[#D4D4D8] font-semibold mb-1">Rol / Cargo</label>
                  <input
                    type="text"
                    value={formContactRole}
                    onChange={(e) => setFormContactRole(e.target.value)}
                    placeholder="Ej. Rector / Canciller"
                    className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl p-2 text-[#111113] dark:text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-[#4A463F] dark:text-[#D4D4D8] font-semibold mb-1">Nombre Contacto</label>
                  <input
                    type="text"
                    value={formContactName}
                    onChange={(e) => setFormContactName(e.target.value)}
                    placeholder="Ej. Pbro. Juan Pérez"
                    className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl p-2 text-[#111113] dark:text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#4A463F] dark:text-[#D4D4D8] font-semibold mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    value={formContactEmail}
                    onChange={(e) => setFormContactEmail(e.target.value)}
                    placeholder="rectoria@seminario.edu"
                    className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl p-2 text-[#111113] dark:text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-[#4A463F] dark:text-[#D4D4D8] font-semibold mb-1">Sitio Web</label>
                  <input
                    type="url"
                    value={formWebsite}
                    onChange={(e) => setFormWebsite(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl p-2 text-[#111113] dark:text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#4A463F] dark:text-[#D4D4D8] font-semibold mb-1">Notas Pastorales</label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="Detalles formativos, número de seminaristas, etc."
                  className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl p-2 text-[#111113] dark:text-[#F4F4F5] outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#D6CFC2] dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsRegisterOpen(false)}
                  className="py-2 px-3.5 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 font-semibold cursor-pointer transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={savingLead}
                  className="py-2 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50 transition-colors"
                >
                  {savingLead ? "Guardando..." : "Guardar Institución"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
