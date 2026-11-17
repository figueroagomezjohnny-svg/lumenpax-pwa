"use client";

import { Suspense, useCallback, useState, useEffect, useRef, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Bug,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Church,
  Copy,
  Download,
  ExternalLink,
  Flame,
  Globe2,
  HeartHandshake,
  HelpCircle,
  KeyRound,
  Languages,
  Lightbulb,
  Mail,
  QrCode,
  RefreshCw,
  Share2,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import ShareButton from "@/components/ShareButton";
import VoluntaryContributionBetaSection from "@/components/VoluntaryContributionBetaSection";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import LiturgicalQrCode from "@/components/LiturgicalQrCode";
import SanctuaryGuideModal from "@/components/SanctuaryGuideModal";
import LiturgicalQrModal from "@/components/LiturgicalQrModal";
import DailyStatusModal from "@/components/DailyStatusModal";
import { SUPPORTED_LOCALES, LOCALE_NAMES, LOCALE_SPANISH_NAMES, type SupportedLocale } from "@/i18n";
import { getCustodyTexts, type CustodyTexts } from "@/lib/custody-i18n";
import { saveSanctuaryOffline, checkSanctuaryOffline } from "@/lib/offlineCache";
import { safeGetItem, safeSetItem, safeRemoveItem } from "@/lib/safeStorage";
import {
  saveKeyToDeviceKeychain,
  restoreAltarPreferences,
  getClientUserToken,
  DEVOTIONAL_STATE_UPDATED_EVENT,
} from "@/lib/altarSync";
import { checkAdminSessionAction, logoutAdminAction } from "../admin/actions";
import { useScrollLock } from "@/lib/scrollLock";
import { useModalBackNavigation } from "@/hooks/useModalBackNavigation";
import { useScrollPreservation } from "@/hooks/useScrollPreservation";

interface AjustesClientProps {
  locale: string;
  dict?: Record<string, Record<string, string>>;
  country?: string;
  isCrisisCountry?: boolean;
}

const CUSTODY_PAYMENTS_ENABLED =
  process.env.NEXT_PUBLIC_CUSTODY_PAYMENTS_ENABLED === "true";

const LIVING_LOCALES: readonly SupportedLocale[] = [
  "es",
  "en",
  "pt",
  "it",
  "fr",
  "pl",
  "de",
  "tl",
  "ko",
  "vi",
  "ml",
  "id",
  "sw",
  "hr",
  "ht",
];

const RENEWAL_ALERT_LABELS: Record<string, string> = {
  es: "Gracias por acompañar y sostener con tu fidelidad este santuario libre y abierto para todos los hermanos del mundo.",
  en: "Thank you for accompanying and sustaining this sanctuary, freely open to brothers and sisters worldwide.",
  pt: "Obrigado por acompanhar e sustentar este santuário livre e aberto para todos os irmãos do mundo.",
  it: "Grazie per accompagnare e sostenere questo santuario libero e aperto a tutti i fratelli del mondo.",
  fr: "Merci d'accompagner et de soutenir ce sanctuaire libre et ouvert à tous nos frères dans le monde.",
  pl: "Dziękujemy za towarzyszenie i podtrzymywanie tego wolnego sanktuarium otwartego dla wszystkich braci na świecie.",
  de: "Danke, dass Sie dieses freie und offene Heiligtum für alle Brüder und Schwestern weltweit mittragen.",
  tl: "Salamat sa pagsama at pagtaguyod sa santuwaryong ito na bukas at libre para sa lahat.",
  ko: "전 세계 모든 형제자매들을 위해 열려 있는 이 성소를 함께 지탱해 주셔서 감사드립니다.",
  vi: "Cảm ơn bạn đã đồng hành và nâng đỡ nguyện đường tự do, mở cửa cho tất cả mọi người trên thế giới.",
  ml: "ലോകമെമ്പാടുമുള്ള സഹോദരങ്ങൾക്കായി തുറന്നിരിക്കുന്ന ഈ പുണ്യസങ്കേതത്തെ പിന്തുണയ്ക്കുന്നതിന് നന്ദി.",
  id: "Terima kasih telah mendampingi dan menopang tempat suci yang terbuka bagi semua saudara di dunia ini.",
  sw: "Asante kwa kuandamana na kutegemeza patakatifu hapa palipo wazi kwa ndugu wote ulimwenguni.",
  hr: "Hvala vam što podržavate ovo svetište otvoreno za sve ljude svijeta.",
  ht: "Mèsi dèske w akonpaye epi soutni sanktyè sa a ki louvri pou tout frè ak sè nan lemonn.",
  la: "Gratias tibi agimus quod hoc sanctuarium omnibus fratribus in mundo patens sustines.",
};

type CustodyRole = "custodio" | "parish" | "invitado";

const normalizeCustodyRole = (role?: string | null): CustodyRole => {
  if (role === "parish" || role === "pastoral") return "parish";
  if (role === "invitado") return "invitado";
  return "custodio";
};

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
    <div className="p-4 sm:p-5 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-xs transition-colors">
      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/35 flex items-center justify-center shrink-0">
          <Download size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
        </div>
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-serif font-bold text-sm sm:text-base text-[#111113] dark:text-[#F4F4F5] break-words">
              {t.offlineSanctuary.title}
            </span>
            {isReady && (
              <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-sans animate-in fade-in lining-nums tabular-nums">
                <Check size={12} strokeWidth={3} />
                <span>{t.offlineSanctuary.savedBadge}</span>
              </span>
            )}
          </div>
          <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed font-sans">
            {t.offlineSanctuary.desc}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
        {isSaving ? (
          <div className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl border border-[#78530D] dark:border-[#D4AF37] bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] text-xs sm:text-sm font-semibold lining-nums tabular-nums">
            <RefreshCw size={14} className="animate-spin text-[#78530D] dark:text-[#D4AF37]" />
            <span>
              {t.offlineSanctuary.saving} {progress}%
            </span>
          </div>
        ) : isReady ? (
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 py-2.5 px-4 rounded-xl border border-[#78530D] dark:border-[#D4AF37] bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] text-xs sm:text-sm font-bold font-sans lining-nums tabular-nums">
              <Check size={14} className="text-[#78530D] dark:text-[#D4AF37]" strokeWidth={3} />
              <span>{t.offlineSanctuary.savedBadge}</span>
            </div>
            <button
              type="button"
              onClick={handleSave}
              title={t.offlineSanctuary.updateBtn}
              className="py-2.5 px-3 rounded-xl border border-black/15 dark:border-white/15 hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 text-xs sm:text-sm text-[#78530D] dark:text-[#E5C158] hover:bg-[#D4AF37]/10 transition-all cursor-pointer font-medium active:scale-95 flex items-center gap-1"
            >
              <RefreshCw size={13} />
              <span className="hidden sm:inline">{t.offlineSanctuary.updateBtn}</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-auto py-2.5 px-4 rounded-xl border border-[#78530D] dark:border-[#D4AF37] bg-transparent hover:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-95 cursor-pointer inline-flex items-center justify-center gap-2 shadow-xs text-center lining-nums tabular-nums"
          >
            <Download size={14} className="text-[#78530D] dark:text-[#D4AF37]" />
            <span>{t.offlineSanctuary.btnSave}</span>
          </button>
        )}
      </div>
    </div>
  );
}

function AjustesUrlWatcher({ onSync }: { onSync: (params: URLSearchParams) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    onSync(new URLSearchParams(searchParams.toString()));
  }, [searchParams, onSync]);
  return null;
}

export default function AjustesClient({
  locale,
  dict,
  country,
  isCrisisCountry = false,
}: AjustesClientProps) {
  const t = getCustodyTexts(locale);
  const cDict = dict?.Custody || {};
  const keyInputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();

  // Estado para la llave de recuperación anónima / canje fraterno / acceso pastoral
  const [keyInput, setKeyInput] = useState("");
  const [activeCustodioKey, setActiveCustodioKey] = useState<string | null>(null);
  const [keyValidationStatus, setKeyValidationStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [showQrCode, setShowQrCode] = useState(false);
  const [showBackupQrCode, setShowBackupQrCode] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [showAlternativeKeyForm, setShowAlternativeKeyForm] = useState(false);

  // Modal de custodia nueva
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

  // Fondo Fraterno / Mecenazgo Misionero
  const [donateKeysCount, setDonateKeysCount] = useState(1);
  const [isDonating, setIsDonating] = useState(false);
  const [donateFeedback, setDonateFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Respaldo Local, Vínculo Familiar y Llavero
  const [userRestorationKey, setUserRestorationKey] = useState<string | null>(null);
  const [restoreAsParent, setRestoreAsParent] = useState(false);
  const [keychainSavedToast, setKeychainSavedToast] = useState(false);

  // Conmutador independiente de Latín Litúrgico (la)
  const [latinLiturgicalMode, setLatinLiturgicalMode] = useState(false);

  // Buzón de Sugerencias & Reportes (acordeón colapsable al pie)
  const [isSuggestionBoxOpen, setIsSuggestionBoxOpen] = useState(false);
  const [reportType, setReportType] = useState<"bug" | "suggestion">("bug");
  const [reportArea, setReportArea] = useState<keyof CustodyTexts["suggestionBox"]["areas"]>("altar");
  const [reportText, setReportText] = useState("");
  const [isEmailCopied, setIsEmailCopied] = useState(false);

  // Búnker Fantasma para el Equipo de LumenPax (ADMIN_MASTER_KEY)
  const [isTeamDevice, setIsTeamDevice] = useState(false);

  // Ventana de renovación de custodio
  const [validUntil, setValidUntil] = useState<string | null>(null);
  const [isRenewalWindow, setIsRenewalWindow] = useState(false);
  const [isGracePeriod, setIsGracePeriod] = useState(false);

  // Modales auxiliares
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

  useModalBackNavigation(
    qrModalData.isOpen,
    () => setQrModalData((prev) => ({ ...prev, isOpen: false })),
    "ajustes-qr-modal"
  );
  useScrollLock(sanctuaryGuideOpen || statusModalOpen || qrModalData.isOpen);
  const { captureScroll, restoreScroll, preserveScrollAcrossTransition } = useScrollPreservation({
    isOverlayOpen: sanctuaryGuideOpen || statusModalOpen || qrModalData.isOpen || dialogOpen,
  });
  const hasHydratedAjustesUrlRef = useRef(false);
  const pushedAjustesModalRef = useRef<string | null>(null);

  const reportAreaItems: { id: keyof CustodyTexts["suggestionBox"]["areas"]; label: string }[] = [
    { id: "altar", label: t.suggestionBox.areas.altar },
    { id: "rosary", label: t.suggestionBox.areas.rosary },
    { id: "intercession", label: t.suggestionBox.areas.intercession },
    { id: "saints", label: t.suggestionBox.areas.saints },
    { id: "i18n", label: t.suggestionBox.areas.i18n },
    { id: "other", label: t.suggestionBox.areas.other },
  ];

  const handleSendReportEmail = () => {
    const subjectPrefix = reportType === "bug" ? "Error" : "Sugerencia";
    const areaLabel = t.suggestionBox.areas[reportArea] || reportArea;
    const subject = encodeURIComponent(`[LumenPax - ${subjectPrefix}] ${areaLabel} (${locale.toUpperCase()})`);
    const bodyContent = `Tipo: ${reportType === "bug" ? "Reporte de Error" : "Sugerencia"}\nÁrea: ${areaLabel}\nIdioma: ${locale}\nFecha: ${new Date().toISOString()}\n\nDescripción:\n${reportText.trim() || "(Sin descripción adicional)"}`;
    const mailtoUrl = `mailto:buzon@lumenpax.org?subject=${subject}&body=${encodeURIComponent(bodyContent)}`;
    window.open(mailtoUrl, "_blank");
  };

  const handleCopyOfficialEmail = async () => {
    try {
      await navigator.clipboard.writeText("buzon@lumenpax.org");
      setIsEmailCopied(true);
      setTimeout(() => setIsEmailCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleToggleLatinMode = () => {
    const next = !latinLiturgicalMode;
    setLatinLiturgicalMode(next);
    safeSetItem("lumenpax_latin_mode", String(next));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("lumenpax:latin-mode-change", { detail: next }));
      window.dispatchEvent(new CustomEvent(DEVOTIONAL_STATE_UPDATED_EVENT));
    }
  };

  const handleJumpToKeyRedemption = () => {
    if (activeCustodioKey) {
      setShowAlternativeKeyForm(true);
    }
    setTimeout(() => {
      const el = document.getElementById("canje-llave");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      keyInputRef.current?.focus();
    }, 60);
  };

  const updateAjustesModalUrl = useCallback(
    (modal: "guia" | "estado" | "sugerencia" | null, push = false) => {
      if (typeof window === "undefined") return;
      const url = new URL(window.location.href);
      if (modal) {
        url.searchParams.set("modal", modal);
      } else {
        url.searchParams.delete("modal");
      }
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      if (push && modal) {
        pushedAjustesModalRef.current = modal;
        window.history.pushState(
          { ...(window.history.state || {}), lumenpaxAjustesModal: modal },
          "",
          nextUrl
        );
      } else if (!modal && pushedAjustesModalRef.current && window.history.state?.lumenpaxAjustesModal === pushedAjustesModalRef.current) {
        pushedAjustesModalRef.current = null;
        window.history.back();
      } else {
        if (!modal) pushedAjustesModalRef.current = null;
        window.history.replaceState(window.history.state, "", nextUrl);
      }
    },
    []
  );

  const syncAjustesFromParams = useCallback((params: URLSearchParams) => {
    const modal = params.get("modal");
    const action = params.get("action");

    setSanctuaryGuideOpen(modal === "guia");
    setStatusModalOpen(modal === "estado");
    const isSuggestion = modal === "sugerencia";
    setIsSuggestionBoxOpen(isSuggestion);

    if (!modal) {
      pushedAjustesModalRef.current = null;
    }

    if (!hasHydratedAjustesUrlRef.current) {
      if (isSuggestion && typeof document !== "undefined") {
        setTimeout(() => {
          document.getElementById("buzon-sugerencias")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 90);
      }

      if (action === "restore" && typeof document !== "undefined") {
        setShowAlternativeKeyForm(true);
        setTimeout(() => {
          const el = document.getElementById("canje-llave");
          el?.scrollIntoView({ behavior: "smooth", block: "start" });
          keyInputRef.current?.focus();
        }, 90);
      }
      hasHydratedAjustesUrlRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    queueMicrotask(() => syncAjustesFromParams(new URLSearchParams(window.location.search)));
    const handlePopState = () => {
      syncAjustesFromParams(new URLSearchParams(window.location.search));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [syncAjustesFromParams]);

  const applyKeyData = (data: KeyStatusResponse) => {
    const normalizedRole = normalizeCustodyRole(data.role);
    setActiveCustodioKey(data.key);
    setCustodyRole(normalizedRole);
    setMaxKeys(data.max_keys);
    setRedeemedKeys(data.redeemed_keys ?? 0);
    if (typeof data.reclaimed_keys_notice === "number") setReclaimedKeysNotice(data.reclaimed_keys_notice);
    if (data.pool_usage) setPoolUsage(data.pool_usage);
    if (data.valid_until !== undefined) setValidUntil(data.valid_until);

    if (data.is_renewal_window !== undefined) {
      setIsRenewalWindow(Boolean(data.is_renewal_window));
    } else if (data.valid_until) {
      const diffHours = (new Date(data.valid_until).getTime() - Date.now()) / (1000 * 60 * 60);
      setIsRenewalWindow(!Number.isNaN(diffHours) && diffHours <= 72 && diffHours >= -72);
    } else if (data.valid_until === null) {
      setIsRenewalWindow(false);
    }

    if (data.is_grace_period !== undefined) {
      setIsGracePeriod(Boolean(data.is_grace_period));
    } else if (data.valid_until) {
      const diffHours = (new Date(data.valid_until).getTime() - Date.now()) / (1000 * 60 * 60);
      setIsGracePeriod(!Number.isNaN(diffHours) && diffHours < 0 && diffHours >= -72);
    } else if (data.valid_until === null) {
      setIsGracePeriod(false);
    }

    safeSetItem("lumenpax_custodio_key", data.key);
    safeSetItem("lumenpax_is_custodio", "true");
    safeSetItem("lumenpax_custody_role", normalizedRole);
    safeSetItem("lumenpax_max_keys", String(data.max_keys));
    if (data.key.startsWith("LUMEN-")) {
      safeSetItem("lumenpax_restoration_key", data.key);
      setUserRestorationKey(data.key);
    }
    if (data.valid_until) {
      safeSetItem("lumenpax_valid_until", data.valid_until);
    } else if (data.valid_until === null) {
      safeRemoveItem("lumenpax_valid_until");
    }

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(DEVOTIONAL_STATE_UPDATED_EVENT));
      window.dispatchEvent(new Event("storage"));
    }
  };

  const fetchKeyStatus = async (key: string): Promise<KeyStatusResponse> => {
    const res = await fetch("/api/keys/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || t.keyRedemption.genericError);
    return data as KeyStatusResponse;
  };

  useEffect(() => {
    const id = setTimeout(() => {
      try {
        setLatinLiturgicalMode(safeGetItem("lumenpax_latin_mode") === "true" || locale === "la");

        // 1. Verificación de dispositivo del equipo de LumenPax
        const isTeam = safeGetItem("lumenpax_team_device") === "true";
        if (isTeam) {
          setIsTeamDevice(true);
        } else {
          checkAdminSessionAction()
            .then((res) => {
              if (res.is_team_device) {
                setIsTeamDevice(true);
                safeSetItem("lumenpax_team_device", "true");
              }
            })
            .catch(() => {});
        }

        // 2. Sincronización automática de pago confirmado (Webhook -> Frontend)
        const urlParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
        const isPaymentSuccess = urlParams?.get("payment") === "success";
        const tokenInQuery = urlParams?.get("token");
        const effectiveUserToken = tokenInQuery || getClientUserToken();

        if (isPaymentSuccess) {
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
                setKeyValidationStatus("success");
                setStatusMessage(t.misc.paymentSuccessMsg);
              }
            })
            .catch(() => {});
        }

        const savedAnon = safeGetItem("lumenpax_restoration_key");
        if (savedAnon) setUserRestorationKey(savedAnon);

        const savedKey = safeGetItem("lumenpax_custodio_key");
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
        const savedRole = safeGetItem("lumenpax_custody_role");
        const savedMax = Number(safeGetItem("lumenpax_max_keys") || "0");
        const savedValidUntil = safeGetItem("lumenpax_valid_until");
        if (savedValidUntil) {
          setValidUntil(savedValidUntil);
          const expTime = new Date(savedValidUntil).getTime();
          const now = Date.now();
          const diffHours = (expTime - now) / (1000 * 60 * 60);
          if (diffHours <= 72 && diffHours >= -72) {
            setIsRenewalWindow(true);
            if (diffHours < 0) setIsGracePeriod(true);
          }
        }
        setActiveCustodioKey(savedKey);
        if (savedRole) setCustodyRole(normalizeCustodyRole(savedRole));
        setMaxKeys(savedMax);
        fetchKeyStatus(savedKey).then(applyKeyData).catch(() => {});
      } catch (e) {
        console.error(e);
      }
    }, 0);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country, isCrisisCountry]);

  const handleLogoutTeam = async () => {
    try {
      await logoutAdminAction();
    } catch {}
    setIsTeamDevice(false);
    safeRemoveItem("lumenpax_team_device");
    setStatusMessage(t.misc.teamLogoutDone);
  };

  const handleSaveKeychain = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    const keyToSave = activeCustodioKey || userRestorationKey;
    if (!keyToSave) return;
    await saveKeyToDeviceKeychain(keyToSave);
    setKeychainSavedToast(true);
    setTimeout(() => setKeychainSavedToast(false), 3000);
  };

  // Validación / restauración de llave (LUMEN-, PARROQ-, LP-, VIGIL- o ADMIN_MASTER_KEY)
  const handleValidateKey = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const rawKey = keyInput.trim();

    if (!rawKey) {
      setKeyValidationStatus("error");
      setStatusMessage(t.keyRedemption.emptyKeyError);
      return;
    }

    if (rawKey.length < 5) {
      setKeyValidationStatus("error");
      setStatusMessage(t.keyRedemption.shortKeyError);
      return;
    }

    setIsValidating(true);
    setKeyValidationStatus("idle");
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
      if (!res.ok || !data.ok) throw new Error(data.error || t.keyRedemption.genericError);

      // Si es un acceso del equipo de LumenPax (Búnker Fantasma / ADMIN_MASTER_KEY)
      if (data.is_team_device) {
        setIsTeamDevice(true);
        safeSetItem("lumenpax_team_device", "true");
        setKeyValidationStatus("success");
        setStatusMessage(t.keyRedemption.teamSuccess);
        setKeyInput("");
        setRestoreAsParent(false);
        setShowAlternativeKeyForm(false);
        return;
      }

      if (data.user_token) {
        safeSetItem("lumenpax_user_token", data.user_token);
      }

      const hasPrefs = data.preferences && typeof data.preferences === "object" && Object.keys(data.preferences).length > 0;
      if (hasPrefs || data.altar_name) {
        restoreAltarPreferences({
          ...(data.preferences || {}),
          ...(data.altar_name ? { altarName: data.altar_name } : {}),
        });
      }

      applyKeyData(data);
      setKeyValidationStatus("success");
      setStatusMessage(
        data.restored_as_titular
          ? cDict.restore_success_titular || t.donorPanel.badge
          : normalizeCustodyRole(data.role) === "parish"
          ? dict?.Settings?.parish_role_badge || t.variantC.badge
          : data.role === "invitado"
          ? dict?.Settings?.guest_role_badge || cDict.altar_sustained || t.variantB.badge
          : dict?.Settings?.custodian_role_badge || cDict.silent_custody_active || t.donorPanel.badge
      );
      setKeyInput("");
      setRestoreAsParent(false);
      setShowAlternativeKeyForm(false);
    } catch (err) {
      setKeyValidationStatus("error");
      setStatusMessage(err instanceof Error ? err.message : t.keyRedemption.genericError);
    } finally {
      setIsValidating(false);
    }
  };

  const handleRemoveKey = () => {
    try {
      safeRemoveItem("lumenpax_custodio_key");
      safeRemoveItem("lumenpax_is_custodio");
      safeRemoveItem("lumenpax_custody_role");
      safeRemoveItem("lumenpax_max_keys");
      safeRemoveItem("lumenpax_valid_until");
      setActiveCustodioKey(null);
      setCustodyRole(null);
      setMaxKeys(0);
      setRedeemedKeys(0);
      setValidUntil(null);
      setIsRenewalWindow(false);
      setIsGracePeriod(false);
      setKeyValidationStatus("idle");
      setStatusMessage("");
      setShowQrCode(false);
      setShowAlternativeKeyForm(false);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(DEVOTIONAL_STATE_UPDATED_EVENT));
        window.dispatchEvent(new Event("storage"));
      }
    } catch (e) {
      console.error(e);
    }
  };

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
      if (!res.ok || !data.ok) throw new Error(data.error || t.keyRedemption.genericError);

      const origin = typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org";
      const url = `${origin}/${locale}/invitacion?key=${data.key}`;
      const text = t.shareMessage;
      const title = t.shareTitle;

      fetchKeyStatus(activeCustodioKey).then(applyKeyData).catch(() => {});
      setShareFeedback({ type: "success", text: t.misc.keyGeneratedFeedback(data.key) });

      return { title, text, url };
    } catch (err) {
      setShareFeedback({
        type: "error",
        text: err instanceof Error ? err.message : t.keyRedemption.genericError,
      });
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

  const handleDonateToMissionary = async () => {
    if (!activeCustodioKey) return;
    const available = Math.max(0, maxKeys - redeemedKeys);
    if (donateKeysCount <= 0 || donateKeysCount > available) {
      setDonateFeedback({
        type: "error",
        text: t.misc.donationQuantityError(available),
      });
      return;
    }

    setIsDonating(true);
    setDonateFeedback(null);
    try {
      const userToken = getClientUserToken();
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
        throw new Error(data.error || t.keyRedemption.genericError);
      }

      setDonateFeedback({
        type: "success",
        text: t.donorPanel.donateSuccess(donateKeysCount),
      });

      setRedeemedKeys((prev) => prev + donateKeysCount);
      setDonateKeysCount(1);

      fetchKeyStatus(activeCustodioKey).then(applyKeyData).catch(() => {});
    } catch (err) {
      setDonateFeedback({
        type: "error",
        text: err instanceof Error ? err.message : t.keyRedemption.genericError,
      });
    } finally {
      setIsDonating(false);
    }
  };

  const isCustodioActive = Boolean(activeCustodioKey);
  const availableKeys = Math.max(0, maxKeys - redeemedKeys);
  const fixedMax = maxKeys === 10 ? 5 : 5;
  const provisionalMax = maxKeys === 10 ? 5 : 10;
  const fixedAvailable = Math.max(0, fixedMax - (poolUsage.family_fixed || 0));
  const provisionalAvailable = Math.max(0, provisionalMax - (poolUsage.provisional_45d || 0));

  const renderKeyRedemptionCard = () => (
    <section
      id="canje-llave"
      className="scroll-mt-24 bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] rounded-2xl p-6 sm:p-8 shadow-sm space-y-5 transition-colors"
    >
      <div className="flex items-start justify-between gap-3 flex-wrap border-b border-[#E5DFD3] dark:border-[#27272A] pb-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
            <KeyRound size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
          </div>
          <div className="space-y-1">
            <span className="inline-block text-xs uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158]">
              {t.keyRedemption.badge}
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
              {t.keyRedemption.title}
            </h2>
            <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
              {t.keyRedemption.subtitle}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleValidateKey} className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="lumenpax-key-input"
            className="block text-xs sm:text-sm uppercase font-bold tracking-wider text-[#3F3F46] dark:text-[#E4E4E7]"
          >
            {t.keyRedemption.inputLabel}
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              ref={keyInputRef}
              id="lumenpax-key-input"
              type="text"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder={t.keyRedemption.inputPlaceholder}
              autoComplete="off"
              spellCheck={false}
              className="flex-1 bg-[#FDFBF7] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-[#3F3F46] rounded-xl px-4 py-3 font-mono text-sm sm:text-base text-[#111113] dark:text-[#F4F4F5] placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] transition-colors"
            />
            <button
              type="submit"
              disabled={isValidating}
              className="px-5 py-3 rounded-xl bg-[#78530D] hover:bg-[#5f4109] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] text-[#FDFBF7] dark:text-[#111113] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 disabled:opacity-50 cursor-pointer inline-flex items-center justify-center gap-2 shrink-0"
            >
              {isValidating ? (
                <>
                  <RefreshCw size={15} className="animate-spin" />
                  <span>{t.keyRedemption.validatingBtn}</span>
                </>
              ) : (
                <>
                  <KeyRound size={15} />
                  <span>{t.keyRedemption.submitBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#3F3F46] cursor-pointer">
          <input
            type="checkbox"
            checked={restoreAsParent}
            onChange={(e) => setRestoreAsParent(e.target.checked)}
            className="mt-1 h-4 w-4 accent-[#78530D] dark:accent-[#D4AF37] rounded cursor-pointer"
          />
          <span className="space-y-0.5 text-xs sm:text-sm">
            <span className="block font-semibold text-[#111113] dark:text-[#F4F4F5]">
              {t.keyRedemption.restoreParentLabel}
            </span>
            <span className="block text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
              {t.keyRedemption.restoreParentHint}
            </span>
          </span>
        </label>

        {statusMessage && (
          <div
            className={`p-3.5 rounded-xl text-sm flex items-start gap-2.5 leading-relaxed ${
              keyValidationStatus === "error"
                ? "bg-red-500/10 border border-red-500/40 text-red-700 dark:text-red-300"
                : "bg-[#D4AF37]/15 border border-[#78530D]/40 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158]"
            }`}
          >
            {keyValidationStatus === "error" ? (
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
            )}
            <span>{statusMessage}</span>
          </div>
        )}
      </form>

      {/* Llave de Respaldo Local (LUMEN-XXXX) cuando aún no es Custodio activo */}
      {userRestorationKey && !isCustodioActive && (
        <div className="p-4 sm:p-5 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#78530D]/40 dark:border-[#D4AF37]/40 space-y-3 animate-in fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] block">
                {t.keyRedemption.localBackupTitle}
              </span>
              <span className="font-mono text-base sm:text-lg font-bold text-[#111113] dark:text-[#F4F4F5] select-all">
                {userRestorationKey}
              </span>
              <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7]">
                {t.keyRedemption.localBackupDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleSaveKeychain}
                className="py-2 px-3.5 rounded-xl bg-[#F3EFE6] dark:bg-[#18181B] hover:bg-[#D4AF37]/15 border border-[#E5DFD3] dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#D4AF37] text-xs sm:text-sm font-semibold text-[#111113] dark:text-[#F4F4F5] transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <Shield size={14} className="text-[#78530D] dark:text-[#D4AF37]" />
                <span>{t.keyRedemption.saveKeychainBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopyText(userRestorationKey)}
                className="py-2 px-3 rounded-xl bg-[#F3EFE6] dark:bg-[#18181B] hover:bg-[#D4AF37]/15 border border-[#E5DFD3] dark:border-[#3F3F46] text-xs sm:text-sm font-semibold text-[#78530D] dark:text-[#E5C158] transition-all inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedKey ? t.keyRedemption.copiedBtn : t.keyRedemption.copyBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowBackupQrCode((prev) => !prev)}
                className="py-2 px-3 rounded-xl bg-[#F3EFE6] dark:bg-[#18181B] hover:bg-[#D4AF37]/15 border border-[#E5DFD3] dark:border-[#3F3F46] text-xs sm:text-sm font-semibold text-[#78530D] dark:text-[#E5C158] transition-all inline-flex items-center gap-1.5 cursor-pointer"
              >
                <QrCode size={14} />
                <span>QR</span>
              </button>
            </div>
          </div>

          {keychainSavedToast && (
            <span className="text-xs sm:text-sm font-serif text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 animate-in fade-in">
              <Check size={13} />
              <span>{t.keyRedemption.savedKeychainToast}</span>
            </span>
          )}

          {showBackupQrCode && (
            <div className="pt-2">
              <LiturgicalQrCode
                value={userRestorationKey}
                label={cDict.scan_qr_desc || t.keyRedemption.localBackupDesc}
              />
            </div>
          )}
        </div>
      )}

      <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] flex items-start gap-2 leading-relaxed">
        <Church size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
        <span>{t.keyRedemption.pastoralHint}</span>
      </p>
    </section>
  );

  return (
    <main className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#FDFBF7] dark:bg-[#121214] text-[#111113] dark:text-[#F4F4F5] pb-32 font-sans transition-colors duration-300 selection:bg-[#D4AF37]/30 overscroll-x-none">
      <Suspense fallback={null}>
        <AjustesUrlWatcher onSync={syncAjustesFromParams} />
      </Suspense>
      {/* Barra Superior Litúrgica Adaptativa */}
      <nav className="sticky top-0 z-30 bg-[#FDFBF7]/95 dark:bg-[#121214]/95 backdrop-blur-md border-b border-[#E5DFD3] dark:border-[#27272A] px-3 sm:px-4 py-2 sm:py-2.5 transition-colors w-full max-w-full overflow-x-hidden">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-3 w-full min-w-0">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-colors py-1 px-2 rounded-xl hover:bg-black/5 dark:hover:bg-[#27272A]/50 active:scale-95 shrink-0"
          >
            <ChevronLeft size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
            <span className="hidden sm:inline">{cDict.back_to_altar || "Altar"}</span>
            <span className="sm:hidden font-serif">Altar</span>
          </Link>

          <div className="flex items-center gap-2 shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => {
                captureScroll();
                setSanctuaryGuideOpen(true);
                updateAjustesModalUrl("guia", true);
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] px-2 sm:px-2.5 py-1 rounded-xl hover:bg-black/5 dark:hover:bg-[#27272A]/50 transition-colors cursor-pointer active:scale-95 shrink-0"
              title={t.misc.howItWorks}
            >
              <HelpCircle size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
              <span className="hidden sm:inline">{t.misc.howItWorks}</span>
            </button>
            <span className="hidden md:inline-flex text-xs sm:text-sm uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 items-center justify-center text-center leading-snug shadow-2xs shrink-0 break-words">
              <span>{t.misc.custodyBadge}</span>
            </span>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 flex flex-col gap-8 sm:gap-10">
        {/* TARJETA FANTASMA — CENTRO DE MANDO EQUIPO LUMENPAX */}
        {isTeamDevice && (
          <div className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#78530D] dark:border-[#D4AF37] rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden transition-all animate-in fade-in slide-in-from-top-4">
            <div className="absolute top-0 right-0 w-44 h-44 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0 shadow-inner">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#111113] dark:text-[#F4F4F5] flex items-center gap-2 flex-wrap">
                    <span>{t.misc.teamCommandTitle}</span>
                    <span className="text-xs font-sans font-bold bg-[#D4AF37] text-[#111113] px-2.5 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center justify-center text-center leading-snug">
                      {t.misc.teamCommandBadge}
                    </span>
                  </h2>
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] mt-0.5 leading-relaxed lining-nums tabular-nums">
                    {t.misc.teamCommandDesc}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                <Link
                  href={`/${locale}/admin`}
                  className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all inline-flex items-center justify-center gap-1.5 shadow-md active:scale-95 text-center"
                >
                  <span>{t.misc.teamCommandBtn}</span>
                  <ExternalLink size={14} />
                </Link>
                <button
                  type="button"
                  onClick={handleLogoutTeam}
                  className="bg-[#EAE4D7] dark:bg-[#27272A] hover:bg-[#DDD6C8] dark:hover:bg-zinc-700 text-[#111113] dark:text-[#E4E4E7] font-medium px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer active:scale-95"
                >
                  {t.misc.teamLogoutBtn}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Encabezado General */}
        <header className="text-center space-y-2.5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/40 mb-1 shadow-inner">
            <Shield size={22} className="text-[#78530D] dark:text-[#E5C158]" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30">
              <Flame size={12} className="shrink-0" />
              <span>{cDict.beta_notice_title || t.foundationalWindow.versionBadge}</span>
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#111113] dark:text-[#F4F4F5]">
            {t.misc.custodyBadge}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#27272A] dark:text-[#E4E4E7] font-serif italic max-w-2xl mx-auto">
            {t.misc.freeAccessSummary}
          </p>
        </header>

        {/* Tarjeta Serena de Ventana Fundacional + Canales Gratuitos Activos */}
        <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#78530D]/35 dark:border-[#D4AF37]/35 rounded-2xl p-5 sm:p-7 shadow-sm space-y-5 transition-colors">
          {!CUSTODY_PAYMENTS_ENABLED && (
            <div className="p-4 sm:p-5 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#78530D]/30 dark:border-[#D4AF37]/35 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-sm sm:text-base font-serif font-bold text-[#78530D] dark:text-[#E5C158]">
                  <Flame size={16} className="shrink-0" />
                  <span>{t.foundationalWindow.windowTitle}</span>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/30">
                  {cDict.beta_notice_title || t.foundationalWindow.versionBadge}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                {cDict.beta_notice_desc || t.foundationalWindow.windowDesc}
              </p>
              <div className="flex flex-wrap gap-2 pt-0.5 text-xs sm:text-sm font-medium text-[#78530D] dark:text-[#E5C158]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#D4AF37]/10 border border-[#78530D]/20 dark:border-[#D4AF37]/25">
                  <Check size={13} strokeWidth={3} className="shrink-0" />
                  <span>{t.foundationalWindow.freeUntilLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#3F3F46] text-[#3F3F46] dark:text-[#E4E4E7]">
                  <Sparkles size={13} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <span>{t.foundationalWindow.contributionsOpenLabel}</span>
                </span>
              </div>
            </div>
          )}

          <div className="space-y-3">
            <h2 className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] px-0.5">
              {t.foundationalWindow.activeChannelsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Canal 1: Ministerio Pastoral para Sacerdotes */}
              <div className="rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#3F3F46] p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                      <Church size={17} className="text-[#78530D] dark:text-[#D4AF37]" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#111113] dark:text-[#F4F4F5] leading-snug">
                      {cDict.pastoral_ministry || t.foundationalWindow.pastoralTitle}
                    </h3>
                  </div>
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                    {cDict.pastoral_desc || t.foundationalWindow.pastoralDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href={`/${locale}/parroquias`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#78530D] hover:bg-[#5f4109] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] text-[#FDFBF7] dark:text-[#111113] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 shadow-2xs"
                  >
                    <Church size={14} className="shrink-0" />
                    <span>{cDict.pastoral_btn || t.foundationalWindow.pastoralBtn}</span>
                  </Link>
                  <a
                    href="mailto:buzon@lumenpax.org"
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#E5DFD3] dark:border-[#3F3F46] bg-[#F3EFE6] dark:bg-[#18181B] hover:border-[#78530D] dark:hover:border-[#D4AF37] text-xs sm:text-sm font-semibold text-[#78530D] dark:text-[#E5C158] transition-colors"
                  >
                    <Mail size={14} className="shrink-0" />
                    <span>buzon@lumenpax.org</span>
                  </a>
                </div>
              </div>

              {/* Canal 2: Alianzas Institucionales */}
              <div className="rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#3F3F46] p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                      <HeartHandshake size={17} className="text-[#78530D] dark:text-[#D4AF37]" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#111113] dark:text-[#F4F4F5] leading-snug">
                      {cDict.alliances_title || t.foundationalWindow.alliancesTitle}
                    </h3>
                  </div>
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                    {cDict.alliances_desc || t.foundationalWindow.alliancesDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="mailto:alianzas@lumenpax.org"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[#78530D] dark:border-[#D4AF37] bg-[#F3EFE6] dark:bg-[#18181B] hover:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98"
                  >
                    <Mail size={14} className="shrink-0" />
                    <span>{cDict.alliances_btn || t.foundationalWindow.alliancesBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOQUES 1 Y 2: MODELO DUAL SIN REGISTRO (Custodio Familiar + Kit de Vigilia) */}
        <VoluntaryContributionBetaSection
          locale={locale}
          country={country}
          onJumpToKeyRedemption={handleJumpToKeyRedemption}
        />

        {/* BLOQUE 3: CANJE DE LLAVE FRATERNA / ACCESO PASTORAL + RESPALDO LOCAL (cuando no hay custodia activa o al expandir) */}
        {(!isCustodioActive || showAlternativeKeyForm) && renderKeyRedemptionCard()}

        {/* GESTIÓN DE CUSTODIO ACTIVO (PARA DISPOSITIVOS CON LLAVE VINCULADA) */}
        {isCustodioActive && (
          <div className="space-y-8 animate-in fade-in">
            {maxKeys >= 10 && isRenewalWindow && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#D4AF37]/15 border-2 border-[#78530D] dark:border-[#D4AF37] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md animate-in fade-in">
                <div className="flex items-start gap-3.5">
                  <Flame size={20} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-serif font-bold text-[#78530D] dark:text-[#E5C158] leading-relaxed">
                      {RENEWAL_ALERT_LABELS[locale] || RENEWAL_ALERT_LABELS.es}
                    </p>
                    {validUntil && (
                      <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-mono lining-nums tabular-nums">
                        {isGracePeriod ? t.misc.renewalGracePrefix : t.misc.renewalExpiresPrefix}
                        {new Date(validUntil).toLocaleDateString(locale === "la" ? "es" : locale, {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    )}
                  </div>
                </div>
                <div className="w-full sm:w-auto shrink-0 bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158] font-bold py-2 px-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-xs">
                  <Shield size={14} className="text-[#78530D] dark:text-[#D4AF37]" />
                  <span>{t.misc.renewalActiveBadge}</span>
                </div>
              </div>
            )}

            {/* Tarjeta de Llave Activa Vinculada y Privilegios Litúrgicos */}
            <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#78530D]/50 dark:border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#78530D] dark:via-[#D4AF37] to-transparent opacity-90" />

              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/35 dark:border-[#D4AF37]/35 flex items-center gap-1.5">
                  <Flame size={13} className="text-[#78530D] dark:text-[#D4AF37]" />
                  {custodyRole === "parish"
                    ? t.variantC.badge
                    : maxKeys === 0
                    ? t.variantB.badge
                    : t.donorPanel.badge}
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAlternativeKeyForm((prev) => !prev)}
                    className="text-xs sm:text-sm font-semibold text-[#78530D] dark:text-[#E5C158] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {showAlternativeKeyForm
                      ? t.keyRedemption.hideSwitchKeyBtn
                      : t.keyRedemption.switchKeyBtn}
                  </button>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#111113] dark:text-[#F4F4F5] mb-2">
                  {cDict.active_altar_title || t.variantB.title}
                </h2>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {custodyRole === "parish"
                    ? t.variantC.panelClarification
                    : maxKeys === 0
                    ? t.variantB.description
                    : t.variantA.description}
                </p>
              </div>

              {/* Formulario semántico compatible con iCloud Keychain y Google Password Manager */}
              <form
                id="lumenpax-keychain-form"
                onSubmit={handleSaveKeychain}
                className="p-4 sm:p-5 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="space-y-1">
                    <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158] block">
                      {cDict.linked_custodian_key || t.keyRedemption.localBackupTitle}
                    </span>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        name="lumenpax_key"
                        autoComplete="username"
                        value={activeCustodioKey || ""}
                        readOnly
                        aria-label={t.keyRedemption.localBackupTitle}
                        className="font-mono text-base sm:text-lg font-bold text-[#111113] dark:text-[#F4F4F5] bg-transparent outline-none border-none p-0 cursor-default select-all"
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
                      className="px-3 py-2 rounded-lg bg-[#EAE4D7] dark:bg-black/40 hover:bg-[#ded6c7] dark:hover:bg-black/60 border border-black/10 dark:border-white/15 text-[#78530D] dark:text-[#E5C158] transition-all cursor-pointer flex items-center gap-1.5 text-xs sm:text-sm font-semibold active:scale-95"
                    >
                      {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedKey ? t.keyRedemption.copiedBtn : t.keyRedemption.copyBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowQrCode((prev) => !prev)}
                      className="px-3 py-2 rounded-lg bg-[#EAE4D7] dark:bg-black/40 hover:bg-[#ded6c7] dark:hover:bg-black/60 border border-black/5 dark:border-white/10 text-[#78530D] dark:text-[#D4AF37] transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold active:scale-95"
                    >
                      <QrCode size={14} />
                      <span>{showQrCode ? cDict.hide_qr || "QR" : cDict.show_qr || "QR"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleRemoveKey}
                      className="px-2.5 py-2 text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] hover:text-red-600 dark:hover:text-red-400 transition-colors underline underline-offset-2 cursor-pointer"
                      title={cDict.unlink_title || "Unlink"}
                    >
                      {cDict.unlink || "Desvincular"}
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto py-2.5 px-3.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#D4AF37]/15 border border-black/10 dark:border-white/15 hover:border-[#78530D] dark:hover:border-[#D4AF37]/50 text-xs sm:text-sm font-serif font-semibold text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-all cursor-pointer inline-flex items-center justify-center gap-2 shadow-xs active:scale-98"
                  >
                    <Shield size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                    <span>{t.keyRedemption.saveKeychainBtn}</span>
                  </button>

                  {keychainSavedToast && (
                    <span className="text-xs sm:text-sm font-serif text-emerald-700 dark:text-emerald-400 flex items-center gap-1 animate-in fade-in">
                      <Check size={13} />
                      <span>{t.keyRedemption.savedKeychainToast}</span>
                    </span>
                  )}
                </div>
              </form>

              {maxKeys === 0 && (
                <div className="p-3.5 rounded-xl bg-[#D4AF37]/10 border border-[#78530D]/35 dark:border-[#D4AF37]/35 text-sm font-serif text-[#111113] dark:text-[#F4F4F5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in">
                  <div className="space-y-0.5 min-w-0">
                    <span className="font-bold text-[#78530D] dark:text-[#E5C158] block">
                      {t.keyRedemption.localBackupTitle}:{" "}
                      <span className="font-mono text-sm">{activeCustodioKey}</span>
                    </span>
                    <span className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] block leading-relaxed break-words">
                      {t.keyRedemption.localBackupDesc}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyText(activeCustodioKey || "")}
                    className="px-3 py-1.5 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-[#D4AF37]/20 border border-black/10 dark:border-white/10 text-xs font-semibold text-[#78530D] dark:text-[#D4AF37] transition-all flex items-center gap-1.5 shrink-0 cursor-pointer self-end sm:self-center"
                  >
                    {copiedKey ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedKey ? t.keyRedemption.copiedBtn : t.keyRedemption.copyBtn}</span>
                  </button>
                </div>
              )}

              {showQrCode && (
                <div className="pt-1">
                  <LiturgicalQrCode
                    value={activeCustodioKey || ""}
                    label={cDict.scan_qr_desc || t.keyRedemption.localBackupDesc}
                  />
                </div>
              )}

              {/* Herramientas de Oración Activas en tu Altar */}
              <div className="rounded-xl bg-[#EAE4D7]/70 dark:bg-black/30 border border-[#E5DFD3] dark:border-[#27272A] p-4.5 space-y-3">
                <h4 className="text-xs sm:text-sm uppercase tracking-widest font-bold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5">
                  <CheckCircle2 size={15} />
                  <span>{t.variantA.benefitsHeader}</span>
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{t.variantA.candle}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{t.variantA.intentions}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{t.variantA.audio}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span>{t.variantA.media}</span>
                  </li>
                  <li className="flex items-center gap-2 sm:col-span-2">
                    <Check size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" strokeWidth={3} />
                    <span className="font-medium text-[#78530D] dark:text-[#E5C158]">
                      {t.offlineSanctuary.benefit}
                    </span>
                  </li>
                </ul>

                <div className="pt-2 border-t border-black/10 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      captureScroll();
                      setStatusModalOpen(true);
                      updateAjustesModalUrl("estado", true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-[#78530D] dark:border-[#D4AF37] bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78530D] dark:text-[#E5C158] font-serif text-xs sm:text-sm font-bold uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-xs text-center"
                  >
                    <Download size={15} className="text-[#78530D] dark:text-[#D4AF37]" />
                    <span>{t.misc.createStatusBtn}</span>
                  </button>
                </div>
              </div>

              <OfflineSanctuaryRow t={t} locale={locale} />
            </section>

            {/* VARIANTE C: Ministerio Sacerdotal & Parroquias (role === 'parish') */}
            {custodyRole === "parish" && (
              <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#78530D]/50 dark:border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#EAE4D7] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                      <Church size={16} className="text-[#78530D] dark:text-[#D4AF37]" />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                        {t.variantC.panelTitle(availableKeys, maxKeys)}
                      </h2>
                      <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158]">
                        {t.variantC.badge}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs sm:text-sm font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 lining-nums tabular-nums">
                    {maxKeys >= 10000 ? "∞" : t.variantC.availableBadge(availableKeys, maxKeys)}
                  </span>
                </div>

                {reclaimedKeysNotice > 0 && (
                  <div className="p-4 rounded-xl bg-[#D4AF37]/15 border border-[#78530D]/50 dark:border-[#D4AF37]/50 text-[#78530D] dark:text-[#E4E4E7] text-sm leading-relaxed space-y-1 lining-nums tabular-nums">
                    <div className="font-bold flex items-center gap-1.5 text-[#111113] dark:text-[#F4F4F5]">
                      <Church size={15} className="text-[#78530D] dark:text-[#D4AF37]" />
                      <span>{t.variantC.pastoralRecycleNotice(reclaimedKeysNotice)}</span>
                    </div>
                  </div>
                )}

                <div className="rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/60 border border-[#E5DFD3] dark:border-[#3F3F46] p-4.5 space-y-3.5">
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed lining-nums tabular-nums">
                    {t.variantC.panelClarification}
                  </p>

                  <div className="flex justify-between items-center text-sm font-medium text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                    <span>{t.variantC.quotaLabel}</span>
                    <span className="text-[#3F3F46] dark:text-[#E4E4E7] font-mono">
                      {t.variantC.quotaStats(redeemedKeys, maxKeys)}
                    </span>
                  </div>

                  <div
                    role="progressbar"
                    aria-valuenow={maxKeys > 0 ? Math.round((availableKeys / maxKeys) * 100) : 0}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={t.variantC.quotaLabel}
                    className="h-2 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden"
                  >
                    <div
                      className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                      style={{ width: `${maxKeys > 0 ? (availableKeys / maxKeys) * 100 : 0}%` }}
                    />
                  </div>

                  <div className="flex items-stretch gap-2">
                    <ShareButton
                      title={t.shareTitle}
                      text={t.shareMessage}
                      url={`${typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org"}/${locale}/invitacion?key=${activeCustodioKey || ""}`}
                      onShareStart={() => handlePrepareShareKey()}
                      fallbackMessage={t.shareFallbackCopied}
                      disabled={isSharing || availableKeys <= 0}
                      className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-3.5 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center text-center gap-2 shadow-sm break-words"
                    >
                      {isSharing ? (
                        <RefreshCw size={16} className="animate-spin shrink-0" />
                      ) : (
                        <Share2 size={16} className="shrink-0" />
                      )}
                      <span>
                        {availableKeys > 0 ? t.variantC.btnShareAvailable : t.variantC.btnShareEmpty}
                      </span>
                    </ShareButton>
                    <button
                      type="button"
                      onClick={() => {
                        const origin =
                          typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org";
                        const inviteUrl = `${origin}/${locale}/invitacion?key=${activeCustodioKey || ""}`;
                        setQrModalData({
                          isOpen: true,
                          title: cDict.pastoral_keys_title || t.variantC.badge,
                          subtitle: dict?.Share?.qr_subtitle_default || t.variantC.panelClarification,
                          url: inviteUrl,
                        });
                      }}
                      disabled={availableKeys <= 0}
                      title="QR"
                      className="px-3.5 rounded-xl border border-[#78530D]/40 dark:border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78530D] dark:text-[#E5C158] font-bold text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center text-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <QrCode size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                      <span className="hidden sm:inline">QR</span>
                    </button>
                  </div>

                  {shareFeedback && (
                    <div
                      className={`p-3.5 rounded-xl text-sm leading-relaxed break-words ${
                        shareFeedback.type === "success"
                          ? "bg-[#D4AF37]/15 border border-[#78530D]/40 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158]"
                          : "bg-red-500/15 border border-red-500/40 text-red-700 dark:text-red-300"
                      }`}
                    >
                      {shareFeedback.text}
                    </div>
                  )}
                </div>

                <div className="rounded-xl bg-[#EAE4D7]/50 dark:bg-[#202024]/70 border border-[#78530D]/30 dark:border-[#D4AF37]/30 p-4 space-y-2">
                  <div className="flex items-start gap-2.5 text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words lining-nums tabular-nums">
                    <RefreshCw size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{t.variantC.pastoralInactivityNote}</span>
                  </div>
                </div>

                <div className="rounded-xl bg-[#EAE4D7]/60 dark:bg-[#202024] border border-[#78530D]/30 dark:border-[#D4AF37]/30 p-5 space-y-2">
                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                    {t.variantC.personalNote}
                  </p>
                </div>
              </section>
            )}

            {/* PANEL DE CUSTODIO DONANTE ACTIVO (role === 'custodio' y max_keys > 0) */}
            {custodyRole !== "parish" && maxKeys > 0 && (
              <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-90" />

                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#EAE4D7] dark:bg-[#27272A] border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                      <Users size={16} className="text-[#78530D] dark:text-[#D4AF37]" />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                        {t.donorPanel.availableHeader(availableKeys, maxKeys)}
                      </h2>
                      <span className="text-xs uppercase font-bold tracking-wider text-[#78530D] dark:text-[#D4AF37]">
                        {t.donorPanel.badge}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs sm:text-sm font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 lining-nums tabular-nums">
                    {maxKeys >= 10000 ? "∞" : t.donorPanel.availableBadge(availableKeys, maxKeys)}
                  </span>
                </div>

                <div className="rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/60 border border-[#E5DFD3] dark:border-[#3F3F46] p-4.5 space-y-3.5">
                  <div className="flex justify-between items-center text-sm font-medium text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                    <span>{t.donorPanel.quotaLabel}</span>
                    <span className="text-[#3F3F46] dark:text-[#E4E4E7] font-mono">
                      {maxKeys >= 10000 ? `${redeemedKeys} / ∞` : t.donorPanel.quotaStats(redeemedKeys, maxKeys)}
                    </span>
                  </div>

                  <div
                    role="progressbar"
                    aria-valuenow={maxKeys > 0 ? Math.round((availableKeys / maxKeys) * 100) : 0}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={t.donorPanel.quotaLabel}
                    className="h-2 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden"
                  >
                    <div
                      className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                      style={{ width: `${maxKeys > 0 ? (availableKeys / maxKeys) * 100 : 0}%` }}
                    />
                  </div>

                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed lining-nums tabular-nums">
                    {t.donorPanel.directUseReminder}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Sub-tarjeta 1: Llaves Familiares Fijas */}
                  <div className="rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/50 border border-[#E5DFD3] dark:border-[#3F3F46] p-4.5 space-y-3.5 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5 break-words">
                          <Users size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                          <span>{t.donorPanel.familyFixedTitle}</span>
                        </span>
                        <span className="text-sm font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 shrink-0 lining-nums tabular-nums">
                          {fixedAvailable} / {fixedMax}
                        </span>
                      </div>
                      <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words lining-nums tabular-nums">
                        {t.donorPanel.familyFixedDesc}
                      </p>
                      <div
                        role="progressbar"
                        aria-valuenow={fixedMax > 0 ? Math.round((fixedAvailable / fixedMax) * 100) : 0}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={t.donorPanel.familyFixedTitle}
                        className="h-1.5 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden"
                      >
                        <div
                          className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                          style={{ width: `${(fixedAvailable / fixedMax) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-stretch gap-2 pt-2">
                      <ShareButton
                        title={t.shareTitle}
                        text={t.shareMessage}
                        url={`${typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org"}/${locale}/invitacion?key=${activeCustodioKey || ""}`}
                        onShareStart={() => handlePrepareShareKey("family_fixed")}
                        fallbackMessage={t.shareFallbackCopied}
                        disabled={isSharing || fixedAvailable <= 0}
                        className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-3 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center text-center gap-2 shadow-xs break-words"
                      >
                        {isSharing ? (
                          <RefreshCw size={15} className="animate-spin shrink-0" />
                        ) : (
                          <Share2 size={15} className="shrink-0" />
                        )}
                        <span>{t.donorPanel.familyFixedShare}</span>
                      </ShareButton>
                      <button
                        type="button"
                        onClick={() => {
                          const origin =
                            typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org";
                          const inviteUrl = `${origin}/${locale}/invitacion?key=${activeCustodioKey || ""}`;
                          setQrModalData({
                            isOpen: true,
                            title: t.donorPanel.familyFixedTitle,
                            subtitle: t.donorPanel.familyFixedDesc,
                            url: inviteUrl,
                          });
                        }}
                        disabled={fixedAvailable <= 0}
                        title="QR"
                        className="px-3 rounded-xl border border-[#78530D]/40 dark:border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78530D] dark:text-[#E5C158] font-bold text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer"
                      >
                        <QrCode size={16} className="text-[#78530D] dark:text-[#D4AF37]" />
                      </button>
                    </div>
                  </div>

                  {/* Sub-tarjeta 2: Llaves de Acompañamiento */}
                  <div className="rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/50 border border-[#E5DFD3] dark:border-[#3F3F46] p-4.5 space-y-3.5 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5 break-words">
                          <HeartHandshake size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                          <span>{t.donorPanel.provisionalTitle}</span>
                        </span>
                        <span className="text-sm font-mono font-bold text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 shrink-0 lining-nums tabular-nums">
                          {provisionalAvailable} / {provisionalMax}
                        </span>
                      </div>
                      <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words lining-nums tabular-nums">
                        {t.donorPanel.provisionalDesc}
                      </p>
                      <div
                        role="progressbar"
                        aria-valuenow={provisionalMax > 0 ? Math.round((provisionalAvailable / provisionalMax) * 100) : 0}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={t.donorPanel.provisionalTitle}
                        className="h-1.5 w-full rounded-full bg-[#E5DFD3] dark:bg-[#121214] overflow-hidden"
                      >
                        <div
                          className="h-full bg-[#D4AF37] transition-all duration-500 rounded-full"
                          style={{ width: `${(provisionalAvailable / provisionalMax) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-stretch gap-2 pt-2">
                      <ShareButton
                        title={t.shareTitle}
                        text={t.shareMessage}
                        url={`${typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org"}/${locale}/invitacion?key=${activeCustodioKey || ""}`}
                        onShareStart={() => handlePrepareShareKey("provisional_45d")}
                        fallbackMessage={t.shareFallbackCopied}
                        disabled={isSharing || provisionalAvailable <= 0}
                        className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-3 rounded-xl text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center text-center gap-2 shadow-xs break-words"
                      >
                        {isSharing ? (
                          <RefreshCw size={15} className="animate-spin shrink-0" />
                        ) : (
                          <Share2 size={15} className="shrink-0" />
                        )}
                        <span>{t.donorPanel.provisionalShare}</span>
                      </ShareButton>
                      <button
                        type="button"
                        onClick={() => {
                          const origin =
                            typeof window !== "undefined" ? window.location.origin : "https://www.lumenpax.org";
                          const inviteUrl = `${origin}/${locale}/invitacion?key=${activeCustodioKey || ""}`;
                          setQrModalData({
                            isOpen: true,
                            title: t.donorPanel.provisionalTitle,
                            subtitle: t.donorPanel.provisionalDesc,
                            url: inviteUrl,
                          });
                        }}
                        disabled={provisionalAvailable <= 0}
                        title="QR"
                        className="px-3 rounded-xl border border-[#78530D]/40 dark:border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78530D] dark:text-[#E5C158] font-bold text-sm uppercase tracking-wider transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer"
                      >
                        <QrCode size={16} className="text-[#78530D] dark:text-[#D4AF37]" />
                      </button>
                    </div>
                  </div>
                </div>

                {shareFeedback && (
                  <div
                    className={`p-3.5 rounded-xl text-sm leading-relaxed break-words ${
                      shareFeedback.type === "success"
                        ? "bg-[#D4AF37]/15 border border-[#78530D]/40 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158]"
                        : "bg-red-500/15 border border-red-500/40 text-red-700 dark:text-red-300"
                    }`}
                  >
                    {shareFeedback.text}
                  </div>
                )}

                {/* Mecenazgo Misionero & Fondo Fraterno */}
                <div className="rounded-xl bg-[#EAE4D7]/60 dark:bg-[#202024] border border-[#78530D]/40 dark:border-[#D4AF37]/40 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 border border-[#78530D]/40 dark:border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                      <Globe2 size={16} className="text-[#78530D] dark:text-[#E5C158]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#111113] dark:text-[#F4F4F5]">
                        {t.donorPanel.missionaryTitle}
                      </h3>
                      <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158]">
                        {t.donorPanel.missionarySubtitle}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                    {t.donorPanel.missionaryDesc}
                  </p>

                  <div className="p-4 sm:p-5 rounded-xl bg-[#FDFBF7] dark:bg-[#18181B]/80 border border-[#E5DFD3] dark:border-[#3F3F46] space-y-3.5">
                    <div className="flex items-start gap-2.5 text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed font-serif italic bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 p-3 rounded-lg border border-[#78530D]/30 dark:border-[#D4AF37]/30">
                      <HeartHandshake size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{t.donorPanel.missionaryReflection}</span>
                    </div>

                    <label className="block text-sm font-semibold text-[#111113] dark:text-[#F4F4F5]">
                      {t.donorPanel.donateLabel}
                    </label>

                    <div className="flex items-center gap-3 lining-nums tabular-nums">
                      <input
                        type="number"
                        min={1}
                        max={Math.max(1, availableKeys)}
                        value={donateKeysCount}
                        onChange={(e) =>
                          setDonateKeysCount(
                            Math.max(1, Math.min(availableKeys, parseInt(e.target.value, 10) || 1))
                          )
                        }
                        disabled={availableKeys <= 0 || isDonating}
                        className="w-24 bg-[#FDFBF7] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] rounded-lg px-3 py-2 text-sm font-mono text-[#111113] dark:text-[#F4F4F5] text-center focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] disabled:opacity-50 lining-nums tabular-nums"
                      />
                      <span className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans">
                        {t.donorPanel.availableOf(availableKeys)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleDonateToMissionary}
                      disabled={isDonating || availableKeys <= 0}
                      className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold py-3 px-4 rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-sm inline-flex items-center justify-center gap-2 text-center"
                    >
                      {isDonating ? <RefreshCw size={14} className="animate-spin" /> : <Flame size={14} />}
                      <span>{isDonating ? t.donorPanel.donating : t.donorPanel.btnDonate}</span>
                    </button>

                    {donateFeedback && (
                      <div
                        className={`p-3 rounded-lg text-sm leading-relaxed ${
                          donateFeedback.type === "success"
                            ? "bg-[#D4AF37]/15 border border-[#78530D]/40 dark:border-[#D4AF37]/40 text-[#78530D] dark:text-[#E5C158]"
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
        )}

        {/* SELECTOR GLOBAL DE LOS 15 IDIOMAS VIVOS OFICIALES + CONMUTADOR LATÍN LITÚRGICO (la) */}
        <section className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] rounded-2xl p-6 sm:p-8 shadow-sm space-y-5 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/5 dark:border-white/5 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/40 flex items-center justify-center shrink-0 shadow-2xs">
                <Globe2 size={20} className="text-[#78530D] dark:text-[#D4AF37]" />
              </div>
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                  {t.languageSection.title}
                </h2>
                <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans mt-0.5 leading-relaxed break-words lining-nums tabular-nums">
                  {t.languageSection.subtitle}
                </p>
              </div>
            </div>
            <div className="inline-flex items-center justify-center text-center flex-wrap gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 text-[#78530D] dark:text-[#E5C158] text-xs sm:text-sm font-semibold lining-nums tabular-nums">
              <span>{t.languageSection.living15Badge}</span>
              <span className="opacity-60">•</span>
              <span>{t.languageSection.latinBadge}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-1">
            {LIVING_LOCALES.map((loc) => {
              const isCurrent = loc === locale;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    if (isCurrent) return;
                    try {
                      document.cookie = `NEXT_LOCALE=${loc}; path=/; max-age=31536000; SameSite=Lax`;
                      safeSetItem("lumenpax_locale", loc);
                    } catch {}
                    const segments = window.location.pathname.split("/").filter(Boolean);
                    if (
                      segments.length > 0 &&
                      ((SUPPORTED_LOCALES as readonly string[]).includes(segments[0]) || segments[0] === "la")
                    ) {
                      segments[0] = loc;
                    } else {
                      segments.unshift(loc);
                    }
                    router.push(`/${segments.join("/")}`, { scroll: false });
                    router.refresh();
                  }}
                  className={`group relative p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2.5 ${
                    isCurrent
                      ? "bg-[#D4AF37]/15 dark:bg-[#D4AF37]/10 border-[#78530D] dark:border-[#D4AF37] shadow-sm ring-1 ring-[#D4AF37]/40"
                      : "bg-[#FDFBF7] dark:bg-[#27272A]/70 border-[#E5DFD3] dark:border-[#3F3F46] hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 hover:shadow-2xs"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-mono font-bold uppercase tracking-wider ${
                        isCurrent
                          ? "bg-[#78530D] dark:bg-[#D4AF37] text-[#FDFBF7] dark:text-[#111113]"
                          : "bg-black/5 dark:bg-white/10 text-[#3F3F46] dark:text-[#E4E4E7]"
                      }`}
                    >
                      {loc}
                    </span>
                    {isCurrent ? (
                      <Check size={14} strokeWidth={3} className="text-[#78530D] dark:text-[#D4AF37]" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-black/15 dark:bg-white/20 group-hover:bg-[#78530D]/60 dark:group-hover:bg-[#D4AF37]/60 transition-colors" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <span
                      className={`block font-serif text-sm sm:text-base font-bold leading-snug break-words ${
                        isCurrent ? "text-[#78530D] dark:text-[#E5C158]" : "text-[#111113] dark:text-[#F4F4F5]"
                      }`}
                    >
                      {LOCALE_NAMES[loc]}
                    </span>
                    <span className="block text-xs sm:text-sm font-sans text-[#3F3F46] dark:text-[#E4E4E7] mt-0.5 break-words leading-snug">
                      {LOCALE_SPANISH_NAMES[loc]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Conmutador independiente de Latín Litúrgico (la) */}
          <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0 mt-0.5">
                <Languages size={17} className="text-[#78530D] dark:text-[#D4AF37]" />
              </div>
              <div className="space-y-0.5">
                <p className="font-serif font-bold text-sm sm:text-base text-[#111113] dark:text-[#F4F4F5]">
                  {t.languageSection.latinToggleTitle}
                </p>
                <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {t.languageSection.latinToggleDesc}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={latinLiturgicalMode}
              onClick={handleToggleLatinMode}
              className={`shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider border transition-all cursor-pointer inline-flex items-center justify-center gap-2 ${
                latinLiturgicalMode
                  ? "bg-[#78530D] dark:bg-[#D4AF37] border-[#78530D] dark:border-[#D4AF37] text-[#FDFBF7] dark:text-[#111113]"
                  : "bg-[#F3EFE6] dark:bg-[#18181B] border-[#E5DFD3] dark:border-[#3F3F46] text-[#78530D] dark:text-[#E5C158] hover:border-[#78530D] dark:hover:border-[#D4AF37]"
              }`}
            >
              {latinLiturgicalMode && <Check size={14} strokeWidth={3} />}
              <span>
                {latinLiturgicalMode
                  ? t.languageSection.latinActiveLabel
                  : t.languageSection.latinInactiveLabel}
              </span>
            </button>
          </div>
        </section>

        {/* BUZÓN DE SUGERENCIAS & REPORTES (ACORDEÓN COMPACTO AL PIE) */}
        <section id="buzon-sugerencias" className="rounded-2xl border border-[#E5DFD3] dark:border-[#27272A] bg-[#F3EFE6] dark:bg-[#18181B] shadow-sm overflow-hidden transition-colors">
          <button
            type="button"
            aria-expanded={isSuggestionBoxOpen}
            onClick={() => {
              const next = !isSuggestionBoxOpen;
              if (next) {
                captureScroll();
                preserveScrollAcrossTransition(() => {
                  setIsSuggestionBoxOpen(true);
                  updateAjustesModalUrl("sugerencia", true);
                });
              } else {
                setIsSuggestionBoxOpen(false);
                updateAjustesModalUrl(null, false);
                restoreScroll();
              }
            }}
            className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A] border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                <Mail size={18} className="text-[#78530D] dark:text-[#D4AF37]" />
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5] break-words">
                  {t.suggestionBox.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {t.suggestionBox.accordionHint}
                </p>
              </div>
            </div>
            <ChevronDown
              size={20}
              className={`text-[#78530D] dark:text-[#E5C158] shrink-0 transition-transform duration-200 ${
                isSuggestionBoxOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isSuggestionBoxOpen && (
            <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[#E5DFD3] dark:border-[#27272A] space-y-4 animate-in fade-in">
              <div className="flex items-center gap-2 flex-wrap pt-2">
                <button
                  type="button"
                  onClick={() => setReportType("bug")}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 active:scale-95 ${
                    reportType === "bug"
                      ? "bg-[#78530D] dark:bg-[#D4AF37] text-[#FDFBF7] dark:text-[#111113] shadow-sm"
                      : "bg-[#FDFBF7] dark:bg-[#27272A] hover:bg-black/5 dark:hover:bg-white/10 text-[#111113] dark:text-[#E4E4E7] border border-[#E5DFD3] dark:border-[#3F3F46]"
                  }`}
                >
                  <Bug size={15} className="shrink-0" />
                  <span>{t.suggestionBox.bugPill}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setReportType("suggestion")}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 active:scale-95 ${
                    reportType === "suggestion"
                      ? "bg-[#78530D] dark:bg-[#D4AF37] text-[#FDFBF7] dark:text-[#111113] shadow-sm"
                      : "bg-[#FDFBF7] dark:bg-[#27272A] hover:bg-black/5 dark:hover:bg-white/10 text-[#111113] dark:text-[#E4E4E7] border border-[#E5DFD3] dark:border-[#3F3F46]"
                  }`}
                >
                  <Lightbulb size={15} className="shrink-0" />
                  <span>{t.suggestionBox.suggestionPill}</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#111113] dark:text-[#F4F4F5]">
                  {t.suggestionBox.areaLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {reportAreaItems.map((area) => {
                    const isSelected = reportArea === area.id;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => setReportArea(area.id)}
                        className={`p-2.5 rounded-lg text-xs sm:text-sm font-medium text-left transition-all border cursor-pointer break-words ${
                          isSelected
                            ? "bg-[#D4AF37]/20 border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158] font-bold shadow-xs"
                            : "bg-[#FDFBF7] dark:bg-[#27272A] border-[#E5DFD3] dark:border-[#3F3F46] text-[#111113] dark:text-[#E4E4E7] hover:border-[#78530D]/40 dark:hover:border-[#D4AF37]/40"
                        }`}
                      >
                        {area.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <textarea
                  rows={5}
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  placeholder={t.suggestionBox.placeholder}
                  className="w-full min-h-[136px] bg-[#FDFBF7] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-[#3F3F46] rounded-xl p-4 text-sm sm:text-base leading-relaxed text-[#111113] dark:text-[#F4F4F5] placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] transition-colors resize-y shadow-inner"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleSendReportEmail}
                  className="flex-1 bg-[#78530D] hover:bg-[#5f4109] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] text-[#FDFBF7] dark:text-[#111113] font-bold py-3 px-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-sm inline-flex items-center justify-center gap-2 text-center"
                >
                  <Mail size={15} className="shrink-0" />
                  <span>{t.suggestionBox.sendBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyOfficialEmail}
                  className="px-4 py-3 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A] hover:bg-[#D4AF37]/15 border border-[#E5DFD3] dark:border-[#3F3F46] text-xs sm:text-sm font-semibold text-[#78530D] dark:text-[#E5C158] transition-all inline-flex items-center justify-center gap-2 cursor-pointer active:scale-98 text-center"
                >
                  {isEmailCopied ? (
                    <Check size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <Copy size={14} className="shrink-0" />
                  )}
                  <span>
                    {isEmailCopied ? t.suggestionBox.copiedToast : t.suggestionBox.copyEmailBtn}
                  </span>
                </button>
              </div>
            </div>
          )}
        </section>

        {/* TÉRMINOS LEGALES Y CONDICIONES (DISCLAIMER AL PIE) */}
        <footer className="pt-6 border-t border-[#D6CFC2] dark:border-[#3F3F46] text-center space-y-2">
          <p className="text-sm text-[#27272A] dark:text-[#E4E4E7] leading-relaxed font-sans max-w-xl mx-auto">
            {cDict.legal_disclaimer ||
              "LumenPax — Santuario digital independiente."}
          </p>
          <p className="text-sm text-[#27272A] dark:text-[#E4E4E7] font-sans max-w-xl mx-auto leading-relaxed">
            <Link
              href={`/${locale}/legales?tab=privacidad#privacidad`}
              className="text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] underline underline-offset-4 transition-colors font-semibold"
            >
              {cDict.legal_privacy_link || "Privacidad"}
            </Link>{" "}
            <span className="opacity-60">•</span>{" "}
            <Link
              href={`/${locale}/legales?tab=terminos#terminos`}
              className="text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] underline underline-offset-4 transition-colors font-semibold"
            >
              {cDict.legal_terms_link || "Términos"}
            </Link>{" "}
            <span className="opacity-60">•</span>{" "}
            <Link
              href={`/${locale}/legales?tab=sostenimiento#sostenimiento`}
              className="text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] underline underline-offset-4 transition-colors font-semibold"
            >
              {cDict.legal_stewardship_link || "Sostenimiento"}
            </Link>
          </p>
        </footer>
      </div>

      {/* Modal Dialog Litúrgico para Custodia Nueva */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          hideCloseButton
          className="max-w-md bg-[#FDFBF7] dark:bg-[#18181B] border border-[#D6CFC2] dark:border-[#D4AF37]/30 text-[#111113] dark:text-[#F4F4F5] p-6 sm:p-7 rounded-2xl shadow-2xl"
        >
          <DialogHeader className="text-left space-y-2 border-b border-[#D6CFC2] dark:border-zinc-800 pb-3">
            <div className="flex items-start justify-between gap-3 w-full">
              <DialogTitle className="font-serif text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] flex items-center gap-2 min-w-0">
                {dialogType === "custodio" && (
                  <>
                    <Flame className="text-[#78530D] dark:text-[#D4AF37] shrink-0" size={22} />
                    <span>{t.dualModel.custodio.title}</span>
                  </>
                )}
              </DialogTitle>
              <DialogClose
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
                aria-label={dict?.Accessibility?.close_dialog || dict?.Accessibility?.close || "Cerrar"}
              >
                <X size={18} />
              </DialogClose>
            </div>
            <DialogDescription className="text-sm text-[#4A463F] dark:text-[#D4D4D8] font-sans leading-relaxed">
              {t.misc.paymentSuccessMsg}
            </DialogDescription>
          </DialogHeader>

          <div className="py-3 space-y-4 font-sans text-sm">
            {dialogType === "custodio" && (
              <div className="space-y-4">
                <p className="text-sm text-[#4A463F] dark:text-[#D4D4D8] leading-relaxed">
                  {t.keyRedemption.localBackupDesc}
                </p>

                <div className="p-4 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 flex items-center justify-between gap-3">
                  <div className="space-y-0.5 min-w-0">
                    <span className="text-xs sm:text-sm uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158]">
                      {t.keyRedemption.localBackupTitle}
                    </span>
                    <span className="font-mono text-base font-bold text-[#111113] dark:text-[#F4F4F5] block break-all leading-snug">
                      {activeCustodioKey || "LUMEN-CUSTODIO"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyText(activeCustodioKey || "LUMEN-CUSTODIO")}
                    className="p-2.5 rounded-lg bg-[#FDFBF7] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#18181B] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 transition-all cursor-pointer flex items-center gap-1.5 text-xs sm:text-sm font-semibold shrink-0"
                  >
                    {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedKey ? t.keyRedemption.copiedBtn : t.keyRedemption.copyBtn}</span>
                  </button>
                </div>

                <LiturgicalQrCode
                  value={activeCustodioKey || "LUMEN-CUSTODIO"}
                  label={cDict.dialog_qr_label || t.keyRedemption.localBackupDesc}
                />

                <div className="p-3.5 rounded-xl bg-[#D4AF37]/10 border border-[#78530D]/30 dark:border-[#D4AF37]/30 text-sm text-[#111113] dark:text-[#F4F4F5] space-y-1.5">
                  <p className="font-semibold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5">
                    <Sparkles size={15} />
                    <span>{t.variantA.benefitsHeader}</span>
                  </p>
                  <ul className="text-sm text-[#4A463F] dark:text-[#D4D4D8] list-disc list-inside space-y-1 pl-1 lining-nums tabular-nums">
                    {t.dualModel.custodio.features.map((feat, idx) => (
                      <li key={idx}>{feat}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setDialogOpen(false)}
              className="w-full bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 font-semibold py-3 px-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-colors cursor-pointer"
            >
              {t.dualModel.checkout.closeBtn}
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <SanctuaryGuideModal
        isOpen={sanctuaryGuideOpen}
        onClose={() => {
          setSanctuaryGuideOpen(false);
          updateAjustesModalUrl(null, false);
          restoreScroll();
        }}
        locale={locale}
      />

      <LiturgicalQrModal
        isOpen={qrModalData.isOpen}
        onClose={() => {
          setQrModalData((prev) => ({ ...prev, isOpen: false }));
          restoreScroll();
        }}
        title={qrModalData.title}
        subtitle={qrModalData.subtitle}
        url={qrModalData.url}
      />

      <DailyStatusModal
        isOpen={statusModalOpen}
        onClose={() => {
          setStatusModalOpen(false);
          updateAjustesModalUrl(null, false);
          restoreScroll();
        }}
        locale={locale}
        dict={dict}
      />
    </main>
  );
}
