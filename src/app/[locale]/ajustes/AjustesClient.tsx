"use client";

import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  Shield,
  QrCode,
  Check,
  KeyRound,
  Flame,
  Sparkles,
  Mail,
  Copy,
  CheckCircle2,
  RefreshCw,
  Share2,
  Church,
  Users,
  Handshake,
  HeartHandshake,
  Globe2,
  ExternalLink,
  Download,
  HelpCircle
} from "lucide-react";
import ShareButton from "@/components/ShareButton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import LiturgicalQrCode from "@/components/LiturgicalQrCode";
import SanctuaryGuideModal from "@/components/SanctuaryGuideModal";
import LiturgicalQrModal from "@/components/LiturgicalQrModal";
import DailyStatusModal from "@/components/DailyStatusModal";
import { getCustodyTexts, type CustodyTexts } from "@/lib/custody-i18n";
import { saveSanctuaryOffline, checkSanctuaryOffline } from "@/lib/offlineCache";
import { saveKeyToDeviceKeychain, applyRestoredPreferences, getClientUserToken } from "@/lib/altarSync";
import { checkAdminSessionAction, logoutAdminAction } from "../admin/actions";

interface AjustesClientProps {
  locale: string;
  dict?: Record<string, Record<string, string>>;
  country?: string;
  isCrisisCountry?: boolean;
}

const HOW_IT_WORKS_LABELS: Record<string, string> = {
  es: "Cómo funciona LumenPax",
  en: "How LumenPax works",
  pt: "Como funciona o LumenPax",
  it: "Come funziona LumenPax",
  fr: "Comment fonctionne LumenPax",
  pl: "Jak działa LumenPax",
  de: "Wie LumenPax funktioniert",
  tl: "Paano gumagana ang LumenPax",
};

const RENEWAL_ALERT_LABELS: Record<string, { message: string; button: string }> = {
  es: {
    message: "🕯️ El ciclo mensual de tu Custodia está próximo a renovarse. Renueva tu compromiso para mantener encendidas tus 15 llaves familiares y tu lámpara continua.",
    button: "Renovar Custodia",
  },
  en: {
    message: "🕯️ Your monthly Custody cycle is approaching renewal. Renew your commitment to keep your 15 family keys and perpetual lamp burning.",
    button: "Renew Custody",
  },
  pt: {
    message: "🕯️ O ciclo mensal da sua Custódia está próximo da renovação. Renove seu compromisso para manter acesas suas 15 chaves familiares e sua lâmpada contínua.",
    button: "Renovar Custódia",
  },
  it: {
    message: "🕯️ Il ciclo mensile della tua Custodia è prossimo al rinnovo. Rinnova il tuo impegno per mantenere accese le tue 15 chiavi familiari e la lampada continua.",
    button: "Rinnova Custodia",
  },
  fr: {
    message: "🕯️ Le cycle mensuel de votre Garde est proche du renouvellement. Renouvelez votre engagement pour garder allumées vos 15 clés familiales et votre lampe perpétuelle.",
    button: "Renouveler la Garde",
  },
  pl: {
    message: "🕯️ Miesięczny cykl Twojej Opieki zbliża się do odnowienia. Odnów swoje zobowiązanie, aby zachować zapalone 15 kluczy rodzinnych i wieczną lampkę.",
    button: "Odnów Opiekę",
  },
  de: {
    message: "🕯️ Der monatliche Zyklus deiner Kustodie steht kurz vor der Erneuerung. Erneuere dein Gelübde, um deine 15 Familienschlüssel und die ewige Lampe brennend zu halten.",
    button: "Kustodie erneuern",
  },
  tl: {
    message: "🕯️ Ang buwanang ikot ng iyong Pag-iingat ay malapit nang mag-renew. I-renew ang iyong pangako upang mapanatiling nakasindi ang iyong 15 susi ng pamilya at ang iyong patuloy na ilawan.",
    button: "I-renew ang Pag-iingat",
  },
};

type CustodyRole = "custodio" | "parish" | "pastoral" | "invitado";

interface KeyStatusResponse {
  ok: boolean;
  key: string;
  role: CustodyRole;
  max_keys: number;
  redeemed_keys?: number;
  valid_until?: string | null;
  is_renewal_window?: boolean;
  is_grace_period?: boolean;
  hours_until_expiration?: number | null;
  reclaimed_keys_notice?: number;
  pool_usage?: {
    family_fixed: number;
    provisional_45d: number;
  };
}

// Tarjeta de Beneficios Pastorales Destacados de la Custodia de Fraternidad
function CustodyBenefitsCard({ t, onOpenStatusModal }: { t: CustodyTexts; onOpenStatusModal?: () => void }) {
  const p = t.variantA.pastoralBenefits || t.pastoralBenefits;
  return (
    <div className="rounded-xl bg-white/75 dark:bg-[#202024]/75 border border-[#D4AF37]/35 p-5 mb-6 space-y-4 shadow-xs">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h4 className="text-xs uppercase tracking-widest font-bold text-[#78540B] dark:text-[#D4AF37] flex items-center gap-1.5">
          <CheckCircle2 size={15} className="text-[#D4AF37]" />
          <span>{t.variantA.benefitsHeader}</span>
        </h4>
        <span className="text-[10px] uppercase font-mono font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
          15 Llaves · $10 USD / mes
        </span>
      </div>

      {/* Los 4 Beneficios Pastorales Principales */}
      <ul className="space-y-3 text-xs text-[#1C1917] dark:text-[#F4F4F5]">
        <li className="flex items-start gap-2.5">
          <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0 mt-0.5 border border-[#D4AF37]/40">
            <Check size={12} className="text-[#78540B] dark:text-[#D4AF37]" strokeWidth={3} />
          </div>
          <span className="leading-relaxed font-medium">{p.keys15}</span>
        </li>
        <li className="flex items-start gap-2.5">
          <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0 mt-0.5 border border-[#D4AF37]/40">
            <Check size={12} className="text-[#78540B] dark:text-[#D4AF37]" strokeWidth={3} />
          </div>
          <span className="leading-relaxed font-medium">{p.votiveLamp}</span>
        </li>
        <li className="flex items-start gap-2.5">
          <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0 mt-0.5 border border-[#D4AF37]/40">
            <Check size={12} className="text-[#78540B] dark:text-[#D4AF37]" strokeWidth={3} />
          </div>
          <span className="leading-relaxed font-medium">{p.sacredArt}</span>
        </li>
        <li className="flex items-start gap-2.5">
          <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0 mt-0.5 border border-[#D4AF37]/40">
            <Check size={12} className="text-[#78540B] dark:text-[#D4AF37]" strokeWidth={3} />
          </div>
          <span className="leading-relaxed font-medium">{p.fraternalFund}</span>
        </li>
        <li className="flex items-start gap-2.5">
          <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0 mt-0.5 border border-[#D4AF37]/40">
            <Check size={12} className="text-[#78540B] dark:text-[#D4AF37]" strokeWidth={3} />
          </div>
          <span className="leading-relaxed font-medium">{t.offlineSanctuary.benefit}</span>
        </li>
      </ul>

      {/* Privilegios devocionales complementarios */}
      <div className="pt-3 border-t border-black/5 dark:border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[#57534E] dark:text-[#A1A1AA]">
        <div className="flex items-center gap-1.5">
          <Sparkles size={12} className="text-[#D4AF37] shrink-0" />
          <span>{t.variantA.audio}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Sparkles size={12} className="text-[#D4AF37] shrink-0" />
          <span>{t.variantA.devotional}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Sparkles size={12} className="text-[#D4AF37] shrink-0" />
          <span>{t.variantA.closedCircles}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Sparkles size={12} className="text-[#D4AF37] shrink-0" />
          <span>{t.variantA.intentions}</span>
        </div>
      </div>

      {onOpenStatusModal && (
        <div className="pt-2">
          <button
            type="button"
            onClick={onOpenStatusModal}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-[#D4AF37] bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78540B] dark:text-[#D4AF37] font-serif text-xs font-bold uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-xs"
            title="Crear estados verticales 9:16 para WhatsApp y descargar fondos litúrgicos (Beneficio abierto por Edición Fundacional)"
          >
            <Sparkles size={14} className="text-[#D4AF37]" />
            <span>[ 🎨 Crear Estado Litúrgico y Descargar Fondos ]</span>
          </button>
        </div>
      )}
    </div>
  );
}

// Fila elegante de "Santuario sin Conexión (Offline)" para Custodios y poseedores de llaves
function OfflineSanctuaryRow({ t, locale }: { t: CustodyTexts; locale: string }) {
  const [isReady, setIsReady] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    checkSanctuaryOffline(locale).then((ready) => setIsReady(ready));
  }, [locale]);

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    setProgress(0);
    try {
      const res = await saveSanctuaryOffline(locale, (pct) => setProgress(pct));
      if (res && res.success) {
        setIsReady(true);
      }
    } catch (e) {
      console.error("[OfflineSanctuary]", e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-white/80 dark:bg-[#202024]/80 border border-[#D4AF37]/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-xs transition-colors">
      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
          <Download size={20} className="text-[#D4AF37]" />
        </div>
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-serif font-bold text-sm sm:text-base text-[#1C1917] dark:text-[#F4F4F5]">
              {t.offlineSanctuary.title}
            </span>
            {isReady && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-sans animate-in fade-in">
                <Check size={11} strokeWidth={3} />
                <span>{t.offlineSanctuary.savedBadge}</span>
              </span>
            )}
          </div>
          <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed font-sans">
            {t.offlineSanctuary.desc}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
        {isSaving ? (
          <div className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl border border-[#D4AF37] bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] text-xs font-semibold">
            <RefreshCw size={14} className="animate-spin text-[#D4AF37]" />
            <span>{t.offlineSanctuary.saving} {progress}%</span>
          </div>
        ) : isReady ? (
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 py-2.5 px-4 rounded-xl border border-[#D4AF37] bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] text-xs font-bold font-sans">
              <Check size={14} className="text-[#D4AF37]" strokeWidth={3} />
              <span>{t.offlineSanctuary.savedBadge}</span>
            </div>
            <button
              type="button"
              onClick={handleSave}
              title={t.offlineSanctuary.updateBtn}
              className="py-2.5 px-3 rounded-xl border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50 text-xs text-[#78540B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all cursor-pointer font-medium active:scale-95 flex items-center gap-1"
            >
              <RefreshCw size={12} />
              <span className="hidden sm:inline">{t.offlineSanctuary.updateBtn}</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-auto py-2.5 px-4 rounded-xl border border-[#D4AF37] bg-transparent hover:bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] font-bold text-xs uppercase tracking-wider transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2 shadow-xs"
          >
            <Download size={14} className="text-[#D4AF37]" />
            <span>{t.offlineSanctuary.btnSave}</span>
          </button>
        )}
      </div>
    </div>
  );
}

// Componente VARIANTE A (Edición Fundacional de Acceso Libre hasta Diciembre)
function VariantASection({
  t,
  onOpenStatusModal,
}: {
  t: CustodyTexts;
  onComprometer?: () => void;
  isCheckingOut?: boolean;
  checkoutError?: string | null;
  onOpenStatusModal?: () => void;
}) {
  return (
    <div className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full shadow-lg relative overflow-hidden transition-colors">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-80" />

      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/35 inline-flex items-center justify-center text-center leading-none">
            Edición Fundacional de Acceso Libre
          </span>
          <Sparkles size={18} className="text-[#D4AF37]" />
        </div>

        <h3 className="font-serif text-2xl font-bold text-[#18181B] dark:text-[#F4F4F5] mb-2 flex items-center gap-2">
          <span>Edición Fundacional de Acceso Libre</span>
        </h3>

        <p className="text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed mb-6 font-serif">
          Para acompañar tu vida de oración en este tiempo de gracia, todas las herramientas contemplativas de LumenPax (Audio Coral en segundo plano, Cirio Perpetuo y Descargables Sacros) están completamente abiertas y gratuitas para ti hasta el 31 de diciembre. A partir de enero, podrás optar por sostener esta obra como Custodio.
        </p>

        {/* Lista completa de los beneficios activos gratuitamente hasta diciembre */}
        <CustodyBenefitsCard t={t} onOpenStatusModal={onOpenStatusModal} />

        {/* Aviso sereno en lugar de pasarela de pago individual */}
        <div className="p-5 sm:p-6 rounded-2xl border-2 border-[#D4AF37] bg-[#EAE4D7] dark:bg-[#202024] flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative shadow-md">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[#78540B] dark:text-[#D4AF37] font-serif font-bold text-lg">
              <CheckCircle2 size={18} className="text-[#D4AF37] shrink-0" />
              <span>Beneficios de Custodio activos gratuitamente por apertura hasta diciembre</span>
            </div>
            <p className="text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed">
              Las pasarelas de aporte individual permanecerán ocultas durante esta etapa fundacional. Tu santuario goza hoy de todos los privilegios contemplativos sin costo alguno.
            </p>
          </div>
          <span className="shrink-0 inline-flex items-center gap-1.5 bg-[#D4AF37] text-[#121214] font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider shadow-sm">
            <Check size={15} strokeWidth={3} />
            <span>Activo hasta Dic 31</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function VariantBSection({
  t,
}: {
  t: CustodyTexts;
  onComprometer?: () => void;
  isCheckingOut?: boolean;
  checkoutError?: string | null;
}) {
  return (
    <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-90" />

      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/35 flex items-center gap-1.5">
          <HeartHandshake size={14} className="text-[#D4AF37]" />
          {t.variantB.badge}
        </span>
        <span className="text-sm text-[#27272A] dark:text-[#D4D4D8] font-serif italic">
          Edición Fundacional de Acceso Libre
        </span>
      </div>

      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#18181B] dark:text-[#F4F4F5] mb-2 flex items-center gap-2.5">
          <span>{t.variantB.title}</span>
        </h2>
        <p className="text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed">
          {t.variantB.description}
        </p>
      </div>

      <div className="rounded-xl bg-white/80 dark:bg-[#202024]/70 border border-[#D4AF37]/40 p-5 sm:p-6 space-y-2">
        <div className="flex items-center gap-2 text-[#78540B] dark:text-[#D4AF37] font-serif font-bold text-base">
          <Sparkles size={16} className="text-[#D4AF37]" />
          <span>Santuario Abierto hasta el 31 de Diciembre</span>
        </div>
        <p className="text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed">
          Todas las herramientas contemplativas (Audio Coral en segundo plano, Cirio Perpetuo y Descargables Sacros) están completamente abiertas y gratuitas.
        </p>
      </div>
    </section>
  );
}

export default function AjustesClient({ locale, dict, country, isCrisisCountry = false }: AjustesClientProps) {
  const t = getCustodyTexts(locale);
  const cDict = dict?.Custody || {};

  // Estado para la llave de recuperación anónima
  const [keyInput, setKeyInput] = useState("");
  const [activeCustodioKey, setActiveCustodioKey] = useState<string | null>(null);
  const [keyValidationStatus, setKeyValidationStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [showQrCode, setShowQrCode] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);

  // Estado para alternar formulario de restauración cuando ya se tiene una llave activa
  const [showAlternativeKeyForm, setShowAlternativeKeyForm] = useState(false);

  // Estado para el modal de custodia
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState<"custodio" | null>(null);

  // Rol de custodia y cupos de llaves de acompañamiento
  const [custodyRole, setCustodyRole] = useState<CustodyRole | null>(null);
  const [maxKeys, setMaxKeys] = useState(0);
  const [redeemedKeys, setRedeemedKeys] = useState(0);
  const [reclaimedKeysNotice, setReclaimedKeysNotice] = useState<number>(0);
  const [poolUsage, setPoolUsage] = useState<{ family_fixed: number; provisional_45d: number }>({
    family_fixed: 0,
    provisional_45d: 0,
  });
  const [isValidating, setIsValidating] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Estado para ofrenda al Fondo Fraterno / Mecenazgo Misionero
  const [donateKeysCount, setDonateKeysCount] = useState(1);
  const [isDonating, setIsDonating] = useState(false);
  const [donateFeedback, setDonateFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Estados de Respaldo Anónimo, Vínculo Familiar y Llavero
  const [userRestorationKey, setUserRestorationKey] = useState<string | null>(null);
  const [restoreAsParent, setRestoreAsParent] = useState(false);
  const [keychainSavedToast, setKeychainSavedToast] = useState(false);

  // Estado del Búnker Fantasma para el Equipo de LumenPax
  const [isTeamDevice, setIsTeamDevice] = useState(false);

  // Estados para automatización de pagos (Checkout Bridge)
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  // Estados para ventana de renovación de custodio (72 horas antes + 3 días de gracia)
  const [validUntil, setValidUntil] = useState<string | null>(null);
  const [isRenewalWindow, setIsRenewalWindow] = useState(false);
  const [isGracePeriod, setIsGracePeriod] = useState(false);

  // Modal Guía del Santuario y Modal Litúrgico QR
  const [sanctuaryGuideOpen, setSanctuaryGuideOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [qrModalData, setQrModalData] = useState<{
    isOpen: boolean;
    title: string;
    subtitle?: string;
    url: string;
  }>({
    isOpen: false,
    title: "",
    url: "",
  });

  const applyKeyData = (data: KeyStatusResponse) => {
    setActiveCustodioKey(data.key);
    setCustodyRole(data.role);
    setMaxKeys(data.max_keys);
    setRedeemedKeys(data.redeemed_keys ?? 0);
    if (typeof data.reclaimed_keys_notice === "number") setReclaimedKeysNotice(data.reclaimed_keys_notice);
    if (data.pool_usage) setPoolUsage(data.pool_usage);
    if (data.valid_until !== undefined) setValidUntil(data.valid_until);
    if (data.is_renewal_window !== undefined) setIsRenewalWindow(Boolean(data.is_renewal_window));
    if (data.is_grace_period !== undefined) setIsGracePeriod(Boolean(data.is_grace_period));
    try {
      localStorage.setItem("lumenpax_custodio_key", data.key);
      localStorage.setItem("lumenpax_is_custodio", "true");
      localStorage.setItem("lumenpax_custody_role", data.role);
      localStorage.setItem("lumenpax_max_keys", String(data.max_keys));
      if (data.valid_until) {
        localStorage.setItem("lumenpax_valid_until", data.valid_until);
      }
    } catch {}
  };

  const fetchKeyStatus = async (key: string): Promise<KeyStatusResponse> => {
    const res = await fetch("/api/keys/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || "No se pudo validar la llave.");
    return data as KeyStatusResponse;
  };

  // Leer llave de custodia activa al montar sin bloquear render inicial
  useEffect(() => {
    const id = setTimeout(() => {
      try {
        // 1. Verificación de dispositivo del equipo de LumenPax
        const isTeam = localStorage.getItem("lumenpax_team_device") === "true";
        if (isTeam) {
          setIsTeamDevice(true);
        } else {
          checkAdminSessionAction().then((res) => {
            if (res.is_team_device) {
              setIsTeamDevice(true);
              try { localStorage.setItem("lumenpax_team_device", "true"); } catch {}
            }
          }).catch(() => {});
        }

        // 2. Sincronización automática de pago confirmado (Webhook -> Frontend)
        const urlParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
        const isPaymentSuccess = urlParams?.get("payment") === "success";
        const tokenInQuery = urlParams?.get("token");
        const effectiveUserToken = tokenInQuery || getClientUserToken();

        if (isPaymentSuccess) {
          // Consultar estado por user_token de forma automática (resuelve la llave activada por el Webhook)
          fetch("/api/keys/status", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user_token: effectiveUserToken }),
          })
            .then((res) => res.json())
            .then((data) => {
              if (data.ok && data.key) {
                applyKeyData(data);
                setDialogType("custodio");
                setDialogOpen(true);
                setStatusMessage("✓ Pago confirmado. Tu compromiso de Custodio con 15 llaves ha sido activado automáticamente.");
              }
            })
            .catch(() => {});
        }

        const savedAnon = localStorage.getItem("lumenpax_restoration_key");
        if (savedAnon) setUserRestorationKey(savedAnon);

        const savedKey = localStorage.getItem("lumenpax_custodio_key");
        if (!savedKey) {
          if (isCrisisCountry && country) {
            fetch("/api/custodians/claim-missionary", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ country, user_token: effectiveUserToken }),
            })
              .then((res) => res.json())
              .then((data) => {
                if (data.ok && data.granted && data.key) {
                  applyKeyData({ ok: true, key: data.key, role: "custodio", max_keys: 0 });
                }
              })
              .catch(() => {});
          }
          return;
        }
        const savedRole = localStorage.getItem("lumenpax_custody_role") as CustodyRole | null;
        const savedMax = Number(localStorage.getItem("lumenpax_max_keys") || "0");
        const savedValidUntil = localStorage.getItem("lumenpax_valid_until");
        if (savedValidUntil) {
          setValidUntil(savedValidUntil);
          const expTime = new Date(savedValidUntil).getTime();
          const now = Date.now();
          const diffMs = expTime - now;
          const diffHours = diffMs / (1000 * 60 * 60);
          if (diffHours <= 72 && diffHours >= -72) {
            setIsRenewalWindow(true);
            if (diffHours < 0) setIsGracePeriod(true);
          }
        }
        setActiveCustodioKey(savedKey);
        if (savedRole) setCustodyRole(savedRole);
        setMaxKeys(savedMax);
        // Sincronizar cupos reales con el servidor (silencioso si falla)
        fetchKeyStatus(savedKey).then(applyKeyData).catch(() => {});
      } catch (e) {
        console.error(e);
      }
    }, 0);
    return () => clearTimeout(id);
  }, [country, isCrisisCountry]);

  const handleLogoutTeam = async () => {
    try {
      await logoutAdminAction();
    } catch {}
    setIsTeamDevice(false);
    try {
      localStorage.removeItem("lumenpax_team_device");
    } catch {}
    setStatusMessage("Sesión de equipo finalizada.");
  };

  const handleSaveKeychain = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    const keyToSave = activeCustodioKey || userRestorationKey;
    if (!keyToSave) return;
    await saveKeyToDeviceKeychain(keyToSave);
    setKeychainSavedToast(true);
    setTimeout(() => setKeychainSavedToast(false), 3000);
  };

  // Validación / restauración de llave (LUMEN-, PARROQ-, LP- o Llave Maestra de Equipo)
  const handleValidateKey = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const rawKey = keyInput.trim();

    if (!rawKey) {
      setKeyValidationStatus("error");
      setStatusMessage("Por favor ingresa tu llave de recuperación de custodio.");
      return;
    }

    if (rawKey.length < 5) {
      setKeyValidationStatus("error");
      setStatusMessage("La llave ingresada debe contener al menos 5 caracteres (ej. LUMEN-7742, PARROQ-SANPEDRO o LP-XXXX).");
      return;
    }

    setIsValidating(true);
    try {
      const res = await fetch("/api/keys/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: rawKey,
          restore_as_parent: restoreAsParent,
          user_token: getClientUserToken(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "No se pudo restaurar la llave.");

      // Si es un acceso del equipo de LumenPax (Búnker Fantasma)
      if (data.is_team_device) {
        setIsTeamDevice(true);
        try {
          localStorage.setItem("lumenpax_team_device", "true");
        } catch {}
        setKeyValidationStatus("success");
        setStatusMessage("🛡️ Acceso de equipo LumenPax verificado. Centro de Mando activado.");
        setKeyInput("");
        setRestoreAsParent(false);
        setShowAlternativeKeyForm(false);
        return;
      }

      // Aplicar preferencias litúrgicas respaldadas en el Altar y Devocionario
      if (data.preferences && Object.keys(data.preferences).length > 0) {
        applyRestoredPreferences(data.preferences);
      }

      if (data.user_token) {
        try {
          localStorage.setItem("lumenpax_user_token", data.user_token);
        } catch {}
      }

      applyKeyData(data);
      setKeyValidationStatus("success");
      setStatusMessage(
        data.restored_as_titular
          ? (cDict.restore_success_titular || "✓ Altar y privilegios del titular restaurados con éxito a través del vínculo familiar.")
          : (data.role === "parish" || data.role === "pastoral")
          ? "✓ Llave Parroquial validada. Tu ministerio sacerdotal dispone de 50 llaves parroquiales para acompañar a tu comunidad."
          : data.role === "invitado"
          ? "✓ Llave de Acompañamiento restaurada con éxito. Los privilegios de custodia están activos en este altar."
          : "✓ Llave de Custodio validada con éxito. Los privilegios anónimos y tus oraciones han sido restaurados."
      );
      setKeyInput("");
      setRestoreAsParent(false);
      setShowAlternativeKeyForm(false);
    } catch (err) {
      setKeyValidationStatus("error");
      setStatusMessage(err instanceof Error ? err.message : "No se pudo validar la llave.");
    } finally {
      setIsValidating(false);
    }
  };

  const handleRemoveKey = () => {
    try {
      localStorage.removeItem("lumenpax_custodio_key");
      localStorage.removeItem("lumenpax_is_custodio");
      localStorage.removeItem("lumenpax_custody_role");
      localStorage.removeItem("lumenpax_max_keys");
      setActiveCustodioKey(null);
      setCustodyRole(null);
      setMaxKeys(0);
      setRedeemedKeys(0);
      setKeyValidationStatus("idle");
      setStatusMessage("");
      setShowQrCode(false);
    } catch (e) {
      console.error(e);
    }
  };

  // Iniciar flujo de compromiso de custodio automatizado vía pasarela de pago ($10 USD = 15 llaves)
  const handleComprometermeCustodio = async (keysCount: number = 15) => {
    void keysCount;
    setIsCheckingOut(true);
    setCheckoutError(null);
    try {
      const userToken = getClientUserToken();
      const res = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_token: userToken,
          locale,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "No se pudo conectar con la pasarela de pago.");
      }

      if (data.checkout_url) {
        // Redirigir a la pasarela de pago para activación automática vía Webhook
        window.location.href = data.checkout_url;
      } else {
        throw new Error("No se recibió la URL de la pasarela.");
      }
    } catch (err) {
      console.error("[handleComprometermeCustodio]", err);
      setCheckoutError(err instanceof Error ? err.message : "Error al conectar con la pasarela de sostenimiento.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  // Compartir una llave de acompañamiento (invitación LP-) exclusiva para custodios
  const handlePrepareShareKey = async (
    pool?: "family_fixed" | "provisional_45d"
  ): Promise<{ title: string; text: string; url: string } | null> => {
    if (!activeCustodioKey) return null;
    setIsSharing(true);
    setShareFeedback(null);
    try {
      const res = await fetch("/api/keys/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ owner_key: activeCustodioKey, pool }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "No se pudo generar la llave.");

      const origin = typeof window !== "undefined" ? window.location.origin : "https://lumenpax.com";
      const url = `${origin}/${locale}/invitacion?key=${data.key}`;
      const poolSuffix = pool === "family_fixed" ? " (Familiar)" : pool === "provisional_45d" ? " (45 Días)" : "";
      const text = "Te comparto una llave de custodia para acompañar este altar en oración:";
      const title = `LumenPax · Llave de Custodia${poolSuffix}`;

      // Actualizar cupos en pantalla
      fetchKeyStatus(activeCustodioKey).then(applyKeyData).catch(() => {});
      setShareFeedback({ type: "success", text: `Llave generada (${data.key}). Enlace listo para compartir.` });

      return { title, text, url };
    } catch (err) {
      setShareFeedback({ type: "error", text: err instanceof Error ? err.message : "No se pudo compartir la llave." });
      return null;
    } finally {
      setIsSharing(false);
    }
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2500);
  };

  // Ofrendar llaves de acompañamiento al Fondo Fraterno / Mecenazgo Misionero
  const handleDonateToMissionary = async () => {
    if (!activeCustodioKey) return;
    const available = Math.max(0, maxKeys - redeemedKeys);
    if (donateKeysCount <= 0 || donateKeysCount > available) {
      setDonateFeedback({
        type: "error",
        text: `Por favor ingresa una cantidad entre 1 y ${available} llave(s).`,
      });
      return;
    }

    setIsDonating(true);
    setDonateFeedback(null);
    try {
      const userToken = typeof window !== "undefined" ? localStorage.getItem("lumenpax_user_token") || "" : "";
      const res = await fetch("/api/custodians/donate-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          owner_key: activeCustodioKey,
          user_token: userToken,
          keys_count: donateKeysCount,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "No se pudo realizar la ofrenda fraterna.");
      }

      setDonateFeedback({
        type: "success",
        text: t.donorPanel.donateSuccess(donateKeysCount),
      });

      // Actualizar estado local inmediatamente
      setRedeemedKeys((prev) => prev + donateKeysCount);
      setDonateKeysCount(1);

      // Re-sincronizar con el servidor
      fetchKeyStatus(activeCustodioKey).then(applyKeyData).catch(() => {});
    } catch (err) {
      setDonateFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Error al ofrendar las llaves.",
      });
    } finally {
      setIsDonating(false);
    }
  };

  // Determinar si el usuario actual es un Custodio activo (o Pastor / Invitado)
  const isCustodioActive = Boolean(activeCustodioKey);
  const availableKeys = Math.max(0, maxKeys - redeemedKeys);
  const fixedAvailable = Math.max(0, 5 - (poolUsage.family_fixed || 0));
  const provisionalAvailable = Math.max(0, 10 - (poolUsage.provisional_45d || 0));

  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-background text-text-main pb-28 font-sans transition-colors duration-300 selection:bg-[#D4AF37]/30 selection:text-text-main">
      {/* Barra Superior Litúrgica Adaptativa */}
      <nav className="sticky top-0 z-30 bg-background/90 dark:bg-[#121214]/90 backdrop-blur-md border-b border-[#E5DFD3] dark:border-[#27272A] px-3 sm:px-4 py-2.5 sm:py-3 transition-colors">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-1 sm:gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-[#A1A1AA] hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-colors py-1 px-2 rounded-xl hover:bg-black/5 dark:hover:bg-[#27272A]/50 active:scale-95 shrink-0"
          >
            <ChevronLeft size={18} className="text-[#D4AF37] shrink-0" />
            <span className="hidden xs:inline">{cDict.back_to_altar || "Volver al Altar"}</span>
            <span className="xs:hidden">Altar</span>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSanctuaryGuideOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-[#A1A1AA] hover:text-[#78540B] dark:hover:text-[#D4AF37] px-2 sm:px-2.5 py-1 rounded-xl hover:bg-black/5 dark:hover:bg-[#27272A]/50 transition-colors cursor-pointer active:scale-95"
              title={HOW_IT_WORKS_LABELS[locale] || HOW_IT_WORKS_LABELS.es}
            >
              <HelpCircle size={15} className="text-[#D4AF37]" />
              <span className="hidden sm:inline">{HOW_IT_WORKS_LABELS[locale] || HOW_IT_WORKS_LABELS.es}</span>
            </button>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-wider md:tracking-widest font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-[#D4AF37]/30 inline-flex items-center justify-center text-center leading-none shadow-2xs shrink-0 whitespace-nowrap">
              <span className="hidden md:inline">{cDict.title || "Custodia & Sostenimiento"}</span>
              <span className="md:hidden">Custodia</span>
            </span>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 flex flex-col gap-8 sm:gap-10">
        {/* TARJETA FANTASMA — CENTRO DE MANDO EQUIPO LUMENPAX */}
        {isTeamDevice && (
          <div className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37] rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden transition-all animate-in fade-in slide-in-from-top-4">
            <div className="absolute top-0 right-0 w-44 h-44 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] text-2xl shrink-0 shadow-inner">
                  🛡️
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F4F4F5] flex items-center gap-2">
                    <span>🛡️ Centro de Mando — Equipo LumenPax</span>
                    <span className="text-[10px] font-sans font-bold bg-[#D4AF37] text-black px-2 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center justify-center text-center leading-none">
                      Equipo
                    </span>
                  </h2>
                  <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] mt-0.5">
                    Acceso búnker verificado: Difusión en 6 idiomas, moderación y telemetría litúrgica.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                <Link
                  href={`/${locale}/admin`}
                  className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-md active:scale-95"
                >
                  <span>Ir al Centro de Mando</span>
                  <ExternalLink size={14} />
                </Link>
                <button
                  type="button"
                  onClick={handleLogoutTeam}
                  className="bg-[#EAE4D7] dark:bg-zinc-800 hover:bg-[#DDD6C8] dark:hover:bg-zinc-700 text-[#1C1917] dark:text-zinc-300 font-medium px-3.5 py-2.5 rounded-xl text-xs transition-colors cursor-pointer active:scale-95"
                >
                  Cerrar sesión de equipo
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Encabezado General */}
        <header className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D4AF37]/40 mb-2 shadow-inner">
            <Shield size={22} className="text-[#D4AF37]" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917] dark:text-[#F4F4F5]">
            {cDict.sanctuary_stewardship || "Santuario & Sostenimiento"}
          </h1>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] font-serif italic max-w-md mx-auto">
            {cDict.sanctuary_subtitle || "Preservando un espacio sagrado de comunión y oración sin publicidad ni algoritmos."}
          </p>
        </header>

        {/* 1. SECCIÓN DE MISIÓN Y PRIVACIDAD (TRANSPARENCIA) */}
        <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden transition-colors">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5]">
              {cDict.mission_title || "La Misión de LumenPax"}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A1A1AA] leading-relaxed font-sans mb-6">
            {cDict.mission_desc || "Este altar digital nace para unir en oración a los católicos del mundo. Es un espacio libre de publicidad, algoritmos y recolección de datos personales. El anonimato de tus intenciones está protegido por diseño."}
          </p>

          <div className="pt-4 border-t border-[#E5DFD3] dark:border-[#27272A] flex items-center justify-between flex-wrap gap-3">
            <span className="text-xs text-zinc-500 dark:text-zinc-400 font-serif italic">
              {cDict.custody_fraternity || "✦ Custodia y fraternidad comunitaria"}
            </span>
            <a
              href="mailto:buzon@lumenpax.com"
              className="text-xs text-[#57534E] dark:text-[#A1A1AA] hover:text-[#78540B] dark:hover:text-[#D4AF37] underline underline-offset-4 transition-colors inline-flex items-center gap-1.5 font-medium"
            >
              <Mail size={13} className="text-[#D4AF37]" />
              <span>{cDict.custodian_suggestions || "Sugerencias a los custodios"}</span>
            </a>
          </div>
        </section>

        {/* 2. ESTADO DE CUSTODIO VS COMPROMISO INICIAL */}
        {isCustodioActive ? (
          <div className="space-y-8">
            {/* Aviso Fraterno de Renovación Próxima para Custodios (72h antes o dentro de 3 días de gracia) */}
            {maxKeys === 15 && isRenewalWindow && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#D4AF37]/15 border-2 border-[#D4AF37] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md animate-in fade-in">
                <div className="flex items-start gap-3.5">
                  <span className="text-2xl shrink-0 mt-0.5">🕯️</span>
                  <div className="space-y-1">
                    <p className="text-xs sm:text-sm font-serif font-bold text-[#78540B] dark:text-[#D4AF37] leading-relaxed">
                      {RENEWAL_ALERT_LABELS[locale]?.message || RENEWAL_ALERT_LABELS.es.message}
                    </p>
                    {validUntil && (
                      <p className="text-[11px] text-[#57534E] dark:text-[#A1A1AA] font-mono">
                        {isGracePeriod ? "Período de gracia activo · " : "Vence: "}
                        {new Date(validUntil).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleComprometermeCustodio(15)}
                  disabled={isCheckingOut}
                  className="w-full sm:w-auto shrink-0 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
                >
                  {isCheckingOut ? <RefreshCw size={14} className="animate-spin" /> : <Flame size={14} />}
                  <span>{RENEWAL_ALERT_LABELS[locale]?.button || RENEWAL_ALERT_LABELS.es.button}</span>
                </button>
              </div>
            )}

            {/* Tarjeta de Llave Activa Vinculada y Privilegios Litúrgicos */}
            <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-90" />

              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/35 flex items-center gap-1.5">
                  <Flame size={12} className="text-[#D4AF37]" />
                  {custodyRole === "parish" || custodyRole === "pastoral"
                    ? (cDict.pastoral_parish_ministry || "Ministerio Sacerdotal Parroquial")
                    : maxKeys === 0
                    ? (cDict.sustained_altar_fund || "Altar Sostenido · Fondo Fraterno")
                    : (cDict.silent_custody_active || "Custodia Silenciosa Activa")}
                </span>

                <span className="text-xs text-zinc-500 dark:text-zinc-400 font-serif italic">
                  {cDict.anonymous_protected || "100% Anónimo & Protegido"}
                </span>
              </div>

              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] dark:text-[#F4F4F5] mb-2 flex items-center gap-2.5">
                  <span>{cDict.active_altar_title || "Tu Altar está en Comunión Sagrada"}</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                  {custodyRole === "parish" || custodyRole === "pastoral"
                    ? (cDict.pastoral_altar_desc || "Este altar ejerce ministerio sacerdotal y parroquial y puede compartir llaves solemnes con sus fieles.")
                    : maxKeys === 0
                    ? (cDict.altar_sustained_desc || "Gozas de la comunión fraterna sostenida por un custodio. Todos los beneficios litúrgicos están encendidos en tu altar.")
                    : (cDict.custody_desc || "Gracias a tu fidelidad, este santuario permanece encendido y tus oraciones se custodian de forma perpetua.")}
                </p>
              </div>

              {/* Formulario semántico compatible con iCloud Keychain y Google Password Manager */}
              <form id="lumenpax-keychain-form" onSubmit={handleSaveKeychain} className="p-4 sm:p-5 rounded-xl bg-white/80 dark:bg-[#27272A]/70 border border-[#D4AF37]/40 flex flex-col gap-3">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] block">
                      ✦ {cDict.linked_custodian_key || "Llave de Custodio Vinculada"}
                    </span>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        name="lumenpax_key"
                        autoComplete="username"
                        value={activeCustodioKey || ""}
                        readOnly
                        aria-label="Llave de custodio"
                        className="font-mono text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F4F4F5] bg-transparent outline-none border-none p-0 cursor-default select-all"
                      />
                      <input
                        type="password"
                        name="password"
                        autoComplete="current-password"
                        value={activeCustodioKey || ""}
                        readOnly
                        className="sr-only"
                        aria-hidden="true"
                        tabIndex={-1}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyText(activeCustodioKey || "")}
                      className="px-3 py-2 rounded-lg bg-[#EAE4D7] dark:bg-black/40 hover:bg-[#ded6c7] dark:hover:bg-black/60 border border-black/5 dark:border-white/10 text-[#78540B] dark:text-[#D4AF37] transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold active:scale-95"
                    >
                      {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedKey ? (cDict.copied || "Copiada") : (cDict.copy || "Copiar")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowQrCode((prev) => !prev)}
                      className="px-3 py-2 rounded-lg bg-[#EAE4D7] dark:bg-black/40 hover:bg-[#ded6c7] dark:hover:bg-black/60 border border-black/5 dark:border-white/10 text-[#78540B] dark:text-[#D4AF37] transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold active:scale-95"
                    >
                      <QrCode size={14} />
                      <span>{showQrCode ? (cDict.hide_qr || "Ocultar QR") : (cDict.show_qr || "Ver QR")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleRemoveKey}
                      className="px-2.5 py-2 text-xs text-zinc-500 hover:text-red-600 dark:hover:text-red-400 transition-colors underline underline-offset-2 cursor-pointer"
                      title={cDict.unlink_title || "Desvincular esta llave de este dispositivo"}
                    >
                      {cDict.unlink || "Desvincular"}
                    </button>
                  </div>
                </div>

                {/* Botón para guardar en el llavero de iOS / Android */}
                <div className="pt-2 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto py-2.5 px-3.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#D4AF37]/15 border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50 text-xs font-serif font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xs active:scale-98"
                  >
                    <Shield size={14} className="text-[#D4AF37]" />
                    <span>{cDict.keychain_save_btn || "[ Guardar llave en el llavero de mi teléfono ]"}</span>
                  </button>

                  {keychainSavedToast && (
                    <span className="text-xs font-serif text-emerald-700 dark:text-emerald-400 flex items-center gap-1 animate-in fade-in">
                      <Check size={13} />
                      <span>{cDict.keychain_saved_toast || "Llave guardada en el llavero seguro de tu dispositivo"}</span>
                    </span>
                  )}
                </div>
              </form>

              {/* Código de vínculo familiar de emergencia (para usuarios con llave compartida) */}
              {maxKeys === 0 && (
                <div className="p-3.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/35 text-xs font-serif text-zinc-800 dark:text-zinc-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in">
                  <div className="space-y-0.5 min-w-0">
                    <span className="font-bold text-[#78540B] dark:text-[#D4AF37] block">
                      {cDict.family_link_code_label || "Código de vínculo familiar:"} <span className="font-mono text-sm">{activeCustodioKey}</span>
                    </span>
                    <span className="text-[11px] text-zinc-600 dark:text-zinc-400 block leading-relaxed">
                      ({cDict.family_link_code_desc || "Útil si tu familiar custodio necesita recuperar su altar en un teléfono nuevo"})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyText(activeCustodioKey || "")}
                    className="px-3 py-1.5 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-[#D4AF37]/20 border border-black/10 dark:border-white/10 text-xs font-semibold text-[#78540B] dark:text-[#D4AF37] transition-all flex items-center gap-1.5 shrink-0 cursor-pointer self-end sm:self-center"
                  >
                    {copiedKey ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedKey ? (cDict.copied || "Copiada") : (cDict.copy || "Copiar")}</span>
                  </button>
                </div>
              )}

              {showQrCode && (
                <div className="pt-1">
                  <LiturgicalQrCode
                    value={activeCustodioKey || ""}
                    label={cDict.scan_qr_desc || "Escanea desde otro dispositivo para restaurar tus privilegios anónimos"}
                  />
                </div>
              )}

              {/* Privilegios Silenciosos Confirmados */}
              <div className="rounded-xl bg-[#EAE4D7]/70 dark:bg-black/30 border border-[#E5DFD3] dark:border-[#27272A] p-4.5 space-y-3">
                <h4 className="text-xs uppercase tracking-widest font-bold text-[#78540B] dark:text-[#D4AF37] flex items-center gap-1.5">
                  <CheckCircle2 size={14} />
                  <span>{cDict.active_privileges_header || "Privilegios Activos en tu Altar:"}</span>
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1C1917] dark:text-[#F4F4F5]">
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_candle || "Lámpara Votiva continua sin caducidad"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_intentions || "Hasta 3 intenciones activas simultáneas"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_audio || "Acompañamiento coral del Rosario"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_downloads || "Descargas litúrgicas diarias para estados"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_heritage || "Acervo sacro en alta resolución"}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{cDict.privilege_monastic || "Modo Monástico de recogimiento nocturno"}</span>
                  </li>
                  <li className="flex items-center gap-2 sm:col-span-2">
                    <Check size={13} className="text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span className="font-medium text-[#78540B] dark:text-[#D4AF37]">{t.offlineSanctuary.benefit}</span>
                  </li>
                </ul>

                <div className="pt-2 border-t border-black/5 dark:border-white/5">
                  <button
                    type="button"
                    onClick={() => setStatusModalOpen(true)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-[#D4AF37] bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78540B] dark:text-[#D4AF37] font-serif text-xs font-bold uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-xs"
                    title="Crear estados verticales 9:16 para WhatsApp y descargar fondos litúrgicos"
                  >
                    <Sparkles size={14} className="text-[#D4AF37]" />
                    <span>[ 🎨 Crear Estado Litúrgico y Descargar Fondos ]</span>
                  </button>
                </div>
              </div>

              {/* Interruptor "Santuario sin Conexión (Offline)" para Custodios y Llaves */}
              <OfflineSanctuaryRow t={t} locale={locale} />
            </section>

            {/* VARIANTE C: Sacerdote / Ministerio Sacerdotal & Parroquias (role === 'parish') */}
            {(custodyRole === "parish" || custodyRole === "pastoral") && (
              <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#EAE4D7] dark:bg-[#27272A] border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                      <Church size={16} className="text-[#D4AF37]" />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                        {t.variantC.panelTitle(availableKeys, maxKeys)}
                      </h2>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37]">
                        {t.variantC.badge}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-mono font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30">
                    {t.variantC.availableBadge(availableKeys, maxKeys)}
                  </span>
                </div>

                {reclaimedKeysNotice > 0 && (
                  <div className="p-4 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/50 text-[#78540B] dark:text-[#EAE4D7] text-xs leading-relaxed space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-[#1C1917] dark:text-[#F4F4F5]">
                      <Sparkles size={14} className="text-[#D4AF37]" />
                      <span>{t.variantC.pastoralRecycleNotice(reclaimedKeysNotice)}</span>
                    </div>
                  </div>
                )}

                <div className="rounded-xl bg-white/70 dark:bg-[#27272A]/50 border border-[#E5DFD3] dark:border-[#27272A] p-4.5 space-y-3.5">
                  <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                    {t.variantC.panelClarification}
                  </p>

                  <div className="flex justify-between items-center text-xs font-medium text-[#1C1917] dark:text-[#F4F4F5]">
                    <span>{t.variantC.quotaLabel}</span>
                    <span className="text-zinc-500 font-mono">
                      {t.variantC.quotaStats(redeemedKeys, maxKeys)}
                    </span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden">
                    <div
                      className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                      style={{ width: `${maxKeys > 0 ? (availableKeys / maxKeys) * 100 : 0}%` }}
                    />
                  </div>

                  <div className="flex items-stretch gap-2">
                    <ShareButton
                      title={t.shareTitle}
                      text={t.shareMessage}
                      url={`${typeof window !== "undefined" ? window.location.origin : "https://lumenpax.com"}/${locale}/invitacion?key=${activeCustodioKey || ""}`}
                      onShareStart={() => handlePrepareShareKey()}
                      fallbackMessage={t.shareFallbackCopied}
                      disabled={isSharing || availableKeys <= 0}
                      className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                    >
                      {isSharing ? <RefreshCw size={16} className="animate-spin" /> : <Share2 size={16} />}
                      <span>
                        {availableKeys > 0
                          ? t.variantC.btnShareAvailable
                          : t.variantC.btnShareEmpty}
                      </span>
                    </ShareButton>
                    <button
                      type="button"
                      onClick={() => {
                        const origin = typeof window !== "undefined" ? window.location.origin : "https://lumenpax.com";
                        const inviteUrl = `${origin}/${locale}/invitacion?key=${activeCustodioKey || ""}`;
                        setQrModalData({
                          isOpen: true,
                          title: "Llave Pastoral Parroquial",
                          subtitle: "Escanea para recibir una llave de sostenimiento comunitario de LumenPax",
                          url: inviteUrl,
                        });
                      }}
                      disabled={availableKeys <= 0}
                      title="Código QR"
                      className="px-3.5 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78540B] dark:text-[#D4AF37] font-bold text-xs uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <QrCode size={18} className="text-[#D4AF37]" />
                      <span className="hidden sm:inline">QR</span>
                    </button>
                  </div>

                  {shareFeedback && (
                    <div
                      className={`p-3.5 rounded-xl text-xs leading-relaxed ${
                        shareFeedback.type === "success"
                          ? "bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#78540B] dark:text-[#D4AF37]"
                          : "bg-red-500/15 border border-red-500/40 text-red-700 dark:text-red-300"
                      }`}
                    >
                      {shareFeedback.text}
                    </div>
                  )}
                </div>

                {/* Nota de reciclaje pastoral fraterno por inactividad */}
                <div className="rounded-xl bg-[#EAE4D7]/50 dark:bg-[#202024]/70 border border-[#D4AF37]/30 p-4 space-y-2">
                  <div className="flex items-start gap-2.5 text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                    <RefreshCw size={14} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{t.variantC.pastoralInactivityNote}</span>
                  </div>
                </div>

                {/* Nota sobria sobre llaves familiares personales */}
                <div className="rounded-xl bg-[#EAE4D7]/60 dark:bg-[#202024] border border-[#D4AF37]/30 p-5 space-y-4">
                  <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                    {t.variantC.personalNote}
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      disabled={isCheckingOut}
                      onClick={() => handleComprometermeCustodio(15)}
                      className="bg-transparent hover:bg-[#D4AF37]/15 border border-[#D4AF37]/50 text-[#78540B] dark:text-[#D4AF37] font-bold py-3 px-5 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 shadow-xs"
                    >
                      {isCheckingOut ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
                      <span>{isCheckingOut ? t.connecting : t.variantC.btnUpgrade}</span>
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* VARIANTE B: Usuario en País con Opciones Libres (Fondo Fraterno) o Invitado por Llave (max_keys === 0) */}
            {custodyRole !== "parish" && custodyRole !== "pastoral" && maxKeys === 0 && (
              <VariantBSection
                t={t}
                onComprometer={() => handleComprometermeCustodio(15)}
                isCheckingOut={isCheckingOut}
                checkoutError={checkoutError}
              />
            )}

            {/* PANEL DE CUSTODIO DONANTE ACTIVO (role === 'custodio' y max_keys > 0) */}
            {custodyRole !== "parish" && custodyRole !== "pastoral" && maxKeys > 0 && (
              <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-90" />

                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#EAE4D7] dark:bg-[#27272A] border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                      <Users size={16} className="text-[#D4AF37]" />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                        {t.donorPanel.availableHeader(availableKeys, maxKeys)}
                      </h2>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37]">
                        {t.donorPanel.badge}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-mono font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30">
                    {t.donorPanel.availableBadge(availableKeys, maxKeys)}
                  </span>
                </div>

                <div className="rounded-xl bg-white/70 dark:bg-[#27272A]/50 border border-[#E5DFD3] dark:border-[#27272A] p-4.5 space-y-3.5">
                  <div className="flex justify-between items-center text-xs font-medium text-[#1C1917] dark:text-[#F4F4F5]">
                    <span>{t.donorPanel.quotaLabel}</span>
                    <span className="text-zinc-500 font-mono">
                      {t.donorPanel.quotaStats(redeemedKeys, maxKeys)}
                    </span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden">
                    <div
                      className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                      style={{ width: `${maxKeys > 0 ? (availableKeys / maxKeys) * 100 : 0}%` }}
                    />
                  </div>

                  <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                    {t.donorPanel.directUseReminder}
                  </p>
                </div>

                {/* Sub-tarjetas de los dos grupos: 5 Fijas Familiares y 10 Rotativas de 45 Días */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Sub-tarjeta 1: 5 Llaves Familiares Fijas */}
                  <div className="rounded-xl bg-white/70 dark:bg-[#27272A]/50 border border-[#E5DFD3] dark:border-[#27272A] p-4.5 space-y-3.5 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#78540B] dark:text-[#D4AF37] flex items-center gap-1.5">
                          <Users size={14} className="text-[#D4AF37]" />
                          <span>{t.donorPanel.familyFixedTitle}</span>
                        </span>
                        <span className="text-[11px] font-mono font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-2 py-0.5 rounded-full border border-[#D4AF37]/30">
                          {fixedAvailable} / 5
                        </span>
                      </div>
                      <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                        {t.donorPanel.familyFixedDesc}
                      </p>
                      <div className="h-1.5 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden">
                        <div
                          className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                          style={{ width: `${(fixedAvailable / 5) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-stretch gap-2 pt-2">
                      <ShareButton
                        title={t.shareTitle}
                        text={t.shareMessage}
                        url={`${typeof window !== "undefined" ? window.location.origin : "https://lumenpax.com"}/${locale}/invitacion?key=${activeCustodioKey || ""}`}
                        onShareStart={() => handlePrepareShareKey("family_fixed")}
                        fallbackMessage={t.shareFallbackCopied}
                        disabled={isSharing || fixedAvailable <= 0}
                        className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                      >
                        {isSharing ? <RefreshCw size={14} className="animate-spin" /> : <Share2 size={14} />}
                        <span className="truncate">{t.donorPanel.familyFixedShare}</span>
                      </ShareButton>
                      <button
                        type="button"
                        onClick={() => {
                          const origin = typeof window !== "undefined" ? window.location.origin : "https://lumenpax.com";
                          const inviteUrl = `${origin}/${locale}/invitacion?key=${activeCustodioKey || ""}`;
                          setQrModalData({
                            isOpen: true,
                            title: t.donorPanel.familyFixedTitle,
                            subtitle: "Llave de sostenimiento familiar fijo para el hogar",
                            url: inviteUrl,
                          });
                        }}
                        disabled={fixedAvailable <= 0}
                        title="Código QR"
                        className="px-3 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78540B] dark:text-[#D4AF37] font-bold text-xs uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1 shrink-0 cursor-pointer"
                      >
                        <QrCode size={16} className="text-[#D4AF37]" />
                      </button>
                    </div>
                  </div>

                  {/* Sub-tarjeta 2: 10 Llaves de Acompañamiento 45 Días */}
                  <div className="rounded-xl bg-white/70 dark:bg-[#27272A]/50 border border-[#E5DFD3] dark:border-[#27272A] p-4.5 space-y-3.5 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#78540B] dark:text-[#D4AF37] flex items-center gap-1.5">
                          <HeartHandshake size={14} className="text-[#D4AF37]" />
                          <span>{t.donorPanel.provisionalTitle}</span>
                        </span>
                        <span className="text-[11px] font-mono font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-2 py-0.5 rounded-full border border-[#D4AF37]/30">
                          {provisionalAvailable} / 10
                        </span>
                      </div>
                      <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                        {t.donorPanel.provisionalDesc}
                      </p>
                      <div className="h-1.5 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden">
                        <div
                          className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                          style={{ width: `${(provisionalAvailable / 10) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-stretch gap-2 pt-2">
                      <ShareButton
                        title={t.shareTitle}
                        text={t.shareMessage}
                        url={`${typeof window !== "undefined" ? window.location.origin : "https://lumenpax.com"}/${locale}/invitacion?key=${activeCustodioKey || ""}`}
                        onShareStart={() => handlePrepareShareKey("provisional_45d")}
                        fallbackMessage={t.shareFallbackCopied}
                        disabled={isSharing || provisionalAvailable <= 0}
                        className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                      >
                        {isSharing ? <RefreshCw size={14} className="animate-spin" /> : <Share2 size={14} />}
                        <span className="truncate">{t.donorPanel.provisionalShare}</span>
                      </ShareButton>
                      <button
                        type="button"
                        onClick={() => {
                          const origin = typeof window !== "undefined" ? window.location.origin : "https://lumenpax.com";
                          const inviteUrl = `${origin}/${locale}/invitacion?key=${activeCustodioKey || ""}`;
                          setQrModalData({
                            isOpen: true,
                            title: t.donorPanel.provisionalTitle,
                            subtitle: "Llave de acompañamiento fraternal por 45 días",
                            url: inviteUrl,
                          });
                        }}
                        disabled={provisionalAvailable <= 0}
                        title="Código QR"
                        className="px-3 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78540B] dark:text-[#D4AF37] font-bold text-xs uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1 shrink-0 cursor-pointer"
                      >
                        <QrCode size={16} className="text-[#D4AF37]" />
                      </button>
                    </div>
                  </div>
                </div>

                {shareFeedback && (
                  <div
                    className={`p-3.5 rounded-xl text-xs leading-relaxed ${
                      shareFeedback.type === "success"
                        ? "bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#78540B] dark:text-[#D4AF37]"
                        : "bg-red-500/15 border border-red-500/40 text-red-700 dark:text-red-300"
                    }`}
                  >
                    {shareFeedback.text}
                  </div>
                )}

                {/* Sub-sección Mecenazgo Misionero & Fondo Fraterno */}
                <div className="rounded-xl bg-[#EAE4D7]/60 dark:bg-[#202024] border border-[#D4AF37]/40 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                      <Globe2 size={16} className="text-[#78540B] dark:text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                        {t.donorPanel.missionaryTitle}
                      </h3>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37]">
                        {t.donorPanel.missionarySubtitle}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                    {t.donorPanel.missionaryDesc}
                  </p>

                  <div className="p-4 sm:p-5 rounded-xl bg-white/80 dark:bg-[#18181B]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-3.5">
                    {/* Explicación en el selector numérico de donación de llaves */}
                    <div className="flex items-start gap-2.5 text-xs text-[#57534E] dark:text-[#EAE4D7] leading-relaxed font-serif italic bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 p-3 rounded-lg border border-[#D4AF37]/30">
                      <Sparkles size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{t.donorPanel.missionaryReflection}</span>
                    </div>

                    <label className="block text-xs font-semibold text-[#1C1917] dark:text-[#F4F4F5]">
                      {t.donorPanel.donateLabel}
                    </label>

                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min={1}
                        max={Math.max(1, availableKeys)}
                        value={donateKeysCount}
                        onChange={(e) => setDonateKeysCount(Math.max(1, Math.min(availableKeys, parseInt(e.target.value) || 1)))}
                        disabled={availableKeys <= 0 || isDonating}
                        className="w-24 bg-white dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] rounded-lg px-3 py-2 text-sm font-mono text-[#1C1917] dark:text-[#F4F4F5] text-center focus:outline-none focus:border-[#D4AF37] disabled:opacity-50"
                      />
                      <span className="text-xs text-zinc-500 font-sans">
                        {t.donorPanel.availableOf(availableKeys)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleDonateToMissionary}
                      disabled={isDonating || availableKeys <= 0}
                      className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-3 px-4 rounded-lg text-xs uppercase tracking-wider transition-all active:scale-98 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-sm flex items-center justify-center gap-2"
                    >
                      {isDonating ? <RefreshCw size={14} className="animate-spin" /> : <Flame size={14} />}
                      <span>{isDonating ? t.donorPanel.donating : t.donorPanel.btnDonate}</span>
                    </button>

                    {donateFeedback && (
                      <div
                        className={`p-3 rounded-lg text-xs leading-relaxed ${
                          donateFeedback.type === "success"
                            ? "bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#78540B] dark:text-[#D4AF37]"
                            : "bg-red-500/15 border border-red-500/40 text-red-700 dark:text-red-300"
                        }`}
                      >
                        {donateFeedback.text}
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}
          </div>
        ) : (
          /* VARIANTE A: NO ES CUSTODIO (EN PAÍSES REGULARES) */
          <section className="space-y-5">
            {/* Tarjeta de Respaldo Anónimo para usuario gratuito */}
            {userRestorationKey && !isCustodioActive && (
              <div className="p-4 sm:p-5 rounded-2xl bg-white/70 dark:bg-[#1f1f23] border border-[#D4AF37]/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-xs animate-in fade-in">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] block">
                    ✦ {cDict.anonymous_backup_key_label || "Llave de Respaldo Anónimo del Altar"}
                  </span>
                  <span className="font-mono text-base font-bold text-zinc-900 dark:text-zinc-100">
                    {userRestorationKey}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveKeychain}
                    className="py-2 px-3.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#D4AF37]/15 border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50 text-xs font-serif font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Shield size={14} className="text-[#D4AF37]" />
                    <span>{cDict.keychain_save_btn || "Guardar en Llavero"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyText(userRestorationKey)}
                    className="py-2 px-3 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#D4AF37]/15 border border-black/10 dark:border-white/10 text-xs font-semibold text-[#78540B] dark:text-[#D4AF37] transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedKey ? (cDict.copied || "Copiada") : (cDict.copy || "Copiar")}</span>
                  </button>
                </div>
              </div>
            )}
            {isCrisisCountry || (isCustodioActive && maxKeys === 0) ? (
              <VariantBSection
                t={t}
                onComprometer={() => handleComprometermeCustodio(15)}
                isCheckingOut={isCheckingOut}
                checkoutError={checkoutError}
              />
            ) : (
              <VariantASection
                t={t}
                onComprometer={handleComprometermeCustodio}
                isCheckingOut={isCheckingOut}
                checkoutError={checkoutError}
                onOpenStatusModal={() => setStatusModalOpen(true)}
              />
            )}
          </section>
        )}

        {/* 4. SECCIÓN DE RESTAURACIÓN DE LLAVE */}
        {/* Si no es custodio activo, se muestra siempre para poder restaurar un dispositivo nuevo */}
        {/* Si ya es custodio activo, se ofrece como opción alternativa discreta */}
        {!isCustodioActive || showAlternativeKeyForm ? (
          <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] rounded-2xl p-6 sm:p-8 shadow-sm space-y-4 transition-colors">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#EAE4D7] dark:bg-[#27272A] border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                  <KeyRound size={16} className="text-[#D4AF37]" />
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                  {cDict.restore_title || "Restaurar mi Altar y Beneficios"}
                </h2>
              </div>

              {isCustodioActive && (
                <button
                  type="button"
                  onClick={() => setShowAlternativeKeyForm(false)}
                  className="text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 underline cursor-pointer"
                >
                  {cDict.cancel || "Cancelar"}
                </button>
              )}
            </div>

            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] leading-relaxed font-sans">
              {cDict.restore_desc || "Si ya eres Custodio o recibiste una llave de acompañamiento y cambiaste de dispositivo, ingresa tu llave para restaurar tus privilegios de forma 100% anónima."}
            </p>

            {/* Formulario de Validación y Restauración */}
            <form onSubmit={handleValidateKey} className="flex flex-col gap-2.5 pt-1">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  name="lumenpax_key"
                  autoComplete="username"
                  value={keyInput}
                  onChange={(e) => {
                    setKeyInput(e.target.value);
                    if (keyValidationStatus !== "idle") setKeyValidationStatus("idle");
                  }}
                  placeholder="LUMEN-XXXX, PARROQ-XXXX o LP-XXXX"
                  aria-label="Llave de recuperación de custodio"
                  className="flex-1 bg-white/80 dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] focus:border-[#D4AF37] rounded-xl px-4 py-3 text-sm font-mono uppercase tracking-wider text-[#1C1917] dark:text-[#F4F4F5] placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none transition-colors"
                />
                <input
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  value={keyInput}
                  readOnly
                  className="sr-only"
                  aria-hidden="true"
                  tabIndex={-1}
                />
                <button
                  type="submit"
                  disabled={isValidating}
                  className="bg-[#EAE4D7] dark:bg-transparent hover:bg-[#ded6c7] dark:hover:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] hover:border-[#D4AF37]/50 text-[#1C1917] dark:text-[#F4F4F5] font-semibold px-5 py-3 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <RefreshCw size={14} className={`text-[#D4AF37] ${isValidating ? "animate-spin" : ""}`} />
                  <span>{isValidating ? (cDict.validating || "Validando...") : (cDict.validate_key || "Validar Llave")}</span>
                </button>
              </div>

              {/* Opción de rescate familiar si la llave es LP- */}
              {keyInput.trim().toUpperCase().startsWith("LP-") && (
                <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-[#D4AF37]/35 text-xs font-serif text-zinc-800 dark:text-zinc-200 cursor-pointer animate-in fade-in">
                  <input
                    type="checkbox"
                    checked={restoreAsParent}
                    onChange={(e) => setRestoreAsParent(e.target.checked)}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                  <span>
                    {cDict.restore_as_parent_checkbox || "Restaurar como titular a través de un familiar (si perdiste tu teléfono)"}
                  </span>
                </label>
              )}
            </form>

            {/* Mensajes de Feedback */}
            {statusMessage && (
              <div
                className={`p-3.5 rounded-xl text-xs leading-relaxed transition-all ${
                  keyValidationStatus === "success"
                    ? "bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#78540B] dark:text-[#D4AF37]"
                    : "bg-red-500/15 border border-red-500/40 text-red-700 dark:text-red-300"
                }`}
              >
                {statusMessage}
              </div>
            )}
          </section>
        ) : (
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setShowAlternativeKeyForm(true)}
              className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-colors underline underline-offset-4 cursor-pointer inline-flex items-center gap-1.5"
            >
              <KeyRound size={13} />
              <span>{cDict.restore_alt_prompt || "¿Deseas restaurar otra llave o ingresar una Llave Parroquial?"}</span>
            </button>
          </div>
        )}

        {/* 5. TARJETAS ESTRATÉGICAS DESTACADAS: MINISTERIO PASTORAL Y ALIANZAS INSTITUCIONALES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* a) Ministerio Pastoral (Sacerdotes y Diáconos) */}
          <section className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-4 shadow-lg relative overflow-hidden transition-colors">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                  <Church size={20} className="text-[#D4AF37]" />
                </div>
                <span className="text-xs uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30">
                  50 Llaves Pastorales Gratuitas
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#18181B] dark:text-[#F4F4F5]">
                Ministerio Pastoral (Sacerdotes y Diáconos)
              </h2>
              <p className="text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed">
                Trato preferencial con solicitud directa de 50 Llaves Pastorales gratuitas para sus parroquias, grupos de oración y enfermos, otorgando acceso completo y perpetuo a todas las herramientas del santuario.
              </p>
            </div>
            <a
              href="mailto:buzon@lumenpax.com?subject=Solicitud%20de%2050%20Llaves%20Pastorales%20%E2%80%94%20LumenPax&body=Paz%20y%20bien.%20Soy%20el%20Padre/Di%C3%A1cono%20[Nombre],%20en%20la%20Parroquia%20[Nombre%20del%20templo]%20en%20[Ciudad,%20Pa%C3%ADs].%20Solicito%20las%2050%20Llaves%20Pastorales%20gratuitas%20para%20acompa%C3%B1ar%20a%20mi%20parroquia%20y%20enfermos."
              className="inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] px-5 py-3.5 rounded-xl transition-all shadow-md active:scale-95"
            >
              <Mail size={16} />
              <span>Solicitar 50 Llaves Pastorales</span>
            </a>
          </section>

          {/* b) Alianzas Institucionales (Colegios, Universidades y Diócesis) */}
          <section className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-4 shadow-lg relative overflow-hidden transition-colors">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                  <Handshake size={20} className="text-[#D4AF37]" />
                </div>
                <span className="text-xs uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30">
                  Pastoral Educativa & Diocesana
                </span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#18181B] dark:text-[#F4F4F5]">
                Alianzas Institucionales (Colegios, Universidades y Diócesis)
              </h3>
              <p className="text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed">
                Canal directo de convenio eclesial y educativo para apadrinar el programa de Custodios y dotar de herramientas espirituales (incluyendo el nuevo módulo de Pastoral Juvenil y Estudiantil) a toda su comunidad estudiantil.
              </p>
            </div>
            <a
              href="mailto:buzon@lumenpax.com?subject=Convenio%20de%20Alianza%20Institucional%20-%20LumenPax&body=Paz%20y%20bien.%20Represento%20a%20[Colegio%20/%20Universidad%20/%20Di%C3%B3cesis]%20en%20[Ciudad,%20Pa%C3%ADs]%20y%20deseamos%20establecer%20una%20Alianza%20Institucional%20con%20LumenPax."
              className="inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] px-5 py-3.5 rounded-xl transition-all shadow-md active:scale-95"
            >
              <Mail size={16} />
              <span>Establecer Convenio Institucional</span>
            </a>
          </section>
        </div>

        {/* 7. TÉRMINOS LEGALES Y CONDICIONES (DISCLAIMER AL PIE) */}
        <footer className="pt-6 border-t border-[#E5DFD3] dark:border-[#27272A] text-center space-y-2">
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans max-w-xl mx-auto">
            {cDict.legal_disclaimer || "LumenPax es una plataforma devocional independiente. El compromiso de custodia es un acompañamiento voluntario que sostiene la infraestructura de este santuario digital."}
          </p>
          <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] font-sans max-w-xl mx-auto leading-relaxed">
            <span>{cDict.legal_notice_prefix || "Al utilizar LumenPax o asumir un compromiso de Custodia, aceptas nuestros"}{" "}</span>
            <Link
              href={`/${locale}/legales#terminos`}
              className="text-[#1C1917] dark:text-[#F4F4F5] hover:text-[#78540B] dark:hover:text-[#D4AF37] underline underline-offset-4 transition-colors font-medium"
            >
              [ {cDict.legal_terms_link || "Términos de Servicio"} ]
            </Link>{" "}
            <span>{cDict.legal_and || "y"}{" "}</span>
            <Link
              href={`/${locale}/legales#privacidad`}
              className="text-[#1C1917] dark:text-[#F4F4F5] hover:text-[#78540B] dark:hover:text-[#D4AF37] underline underline-offset-4 transition-colors font-medium"
            >
              [ {cDict.legal_privacy_link || "Políticas de Privacidad"} ]
            </Link>{" "}
            <span className="opacity-60">•</span>{" "}
            <Link
              href={`/${locale}/legales#sostenimiento`}
              className="text-[#1C1917] dark:text-[#F4F4F5] hover:text-[#78540B] dark:hover:text-[#D4AF37] underline underline-offset-4 transition-colors font-medium"
            >
              [ {cDict.legal_stewardship_link || "Aviso Legal & Sostenimiento"} ]
            </Link>
          </p>
        </footer>
      </div>

      {/* Modal Dialog Litúrgico para Custodia Nueva */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md bg-[#FDFBF7] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] text-[#1C1917] dark:text-[#F4F4F5] p-6 sm:p-7 rounded-2xl shadow-2xl">
          <DialogHeader className="text-left space-y-1">
            <DialogTitle className="font-serif text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] flex items-center gap-2">
              {dialogType === "custodio" && (
                <>
                  <Flame className="text-[#D4AF37]" size={22} />
                  <span>{cDict.dialog_custody_title || "Compromiso de Custodia"}</span>
                </>
              )}
            </DialogTitle>

            <DialogDescription className="text-xs text-[#57534E] dark:text-[#A1A1AA] font-sans">
              {cDict.dialog_custody_desc || "Tu compromiso permite mantener encendida la luz de este santuario digital."}
            </DialogDescription>
          </DialogHeader>

          <div className="py-3 space-y-4 font-sans text-sm">
            {dialogType === "custodio" && (
              <div className="space-y-4">
                <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                  {cDict.dialog_unique_key_intro || "Se ha generado y vinculado tu Llave de Custodio Única. Guárdala en un lugar seguro para restaurar tus privilegios en cualquier dispositivo de forma 100% anónima:"}
                </p>

                <div className="p-4 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D4AF37]/40 flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37]">
                      {cDict.dialog_anonymous_key_label || "Tu Llave Anónima"}
                    </span>
                    <span className="font-mono text-base font-bold text-[#1C1917] dark:text-[#F4F4F5] block">
                      {activeCustodioKey || "LUMEN-CUSTODIO"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyText(activeCustodioKey || "LUMEN-CUSTODIO")}
                    className="p-2.5 rounded-lg bg-black/5 dark:bg-black/40 hover:bg-black/10 dark:hover:bg-black/60 border border-black/10 dark:border-white/5 text-[#78540B] dark:text-[#D4AF37] transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                  >
                    {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedKey ? (cDict.copied || "Copiada") : (cDict.copy || "Copiar")}</span>
                  </button>
                </div>

                <LiturgicalQrCode
                  value={activeCustodioKey || "LUMEN-CUSTODIO"}
                  label={cDict.dialog_qr_label || "Escanea para respaldar o transferir tu llave"}
                />

                <div className="p-3.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-xs text-zinc-800 dark:text-zinc-200 space-y-1.5">
                  <p className="font-semibold text-[#78540B] dark:text-[#D4AF37] flex items-center gap-1.5">
                    <CheckCircle2 size={14} />
                    <span>{cDict.dialog_privileges_active || "Privilegios Silenciosos activados en este altar:"}</span>
                  </p>
                  <ul className="text-[11px] text-[#57534E] dark:text-[#A1A1AA] list-disc list-inside space-y-0.5 pl-1">
                    <li>{cDict.privilege_candle || "Cirio encendido continuo sin caducidad de 7 días"}</li>
                    <li>{cDict.privilege_intentions || "Hasta 3 intenciones activas en oración simultánea"}</li>
                    <li>{cDict.benefit_family_keys || "15 Llaves de acompañamiento para familiares"}</li>
                    <li>{cDict.privilege_downloads || "Material descargable diario para estados"}</li>
                    <li>{cDict.privilege_heritage || "Acervo sacro en alta resolución"}</li>
                    <li>{cDict.privilege_monastic || "Modo Monástico nocturno"}</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setDialogOpen(false)}
              className="w-full bg-[#EAE4D7] dark:bg-[#27272A] hover:bg-[#ded6c7] dark:hover:bg-[#323238] text-zinc-900 dark:text-zinc-200 font-semibold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              {cDict.close || "Cerrar"}
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* MODAL / GUÍA DEL SANTUARIO Y BENEFICIOS */}
      <SanctuaryGuideModal
        isOpen={sanctuaryGuideOpen}
        onClose={() => setSanctuaryGuideOpen(false)}
        locale={locale}
      />

      {/* MODAL LITÚRGICO DE CÓDIGO QR PARA PARROQUIAS Y GRUPOS */}
      <LiturgicalQrModal
        isOpen={qrModalData.isOpen}
        onClose={() => setQrModalData((prev) => ({ ...prev, isOpen: false }))}
        title={qrModalData.title}
        subtitle={qrModalData.subtitle}
        url={qrModalData.url}
      />

      {/* MODAL DE ESTADO LITÚRGICO E HISTORIAS 9:16 (BENEFICIO DE CUSTODIOS) */}
      <DailyStatusModal
        isOpen={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        locale={locale}
        dict={dict}
      />
    </main>
  );
}
