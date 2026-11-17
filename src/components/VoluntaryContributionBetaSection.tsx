"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useScrollPreservation } from "@/hooks/useScrollPreservation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronUp,
  CreditCard,
  FileText,
  Flame,
  Headphones,
  HeartHandshake,
  Image as ImageIcon,
  Info,
  KeyRound,
  Mail,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getCustodyTexts } from "@/lib/custody-i18n";
import { getClientUserToken } from "@/lib/altarSync";

const CUSTODY_PAYMENTS_ENABLED =
  process.env.NEXT_PUBLIC_CUSTODY_PAYMENTS_ENABLED === "true";

interface VoluntaryContributionBetaSectionProps {
  country?: string;
  locale?: string;
  onJumpToKeyRedemption?: () => void;
}

type SelectedPlan = "custodio_monthly" | "custodio_annual" | "vigil_kit" | null;

const VALID_PLANS: readonly Exclude<SelectedPlan, null>[] = [
  "custodio_monthly",
  "custodio_annual",
  "vigil_kit",
];

function parsePlanParam(raw: string | null): SelectedPlan {
  if (!raw) return null;
  return (VALID_PLANS as readonly string[]).includes(raw) ? (raw as SelectedPlan) : null;
}

function CustodyUrlWatcher({ onSync }: { onSync: (params: URLSearchParams) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    onSync(new URLSearchParams(searchParams.toString()));
  }, [searchParams, onSync]);
  return null;
}

export default function VoluntaryContributionBetaSection({
  locale = "es",
  onJumpToKeyRedemption,
}: VoluntaryContributionBetaSectionProps) {
  const t = getCustodyTexts(locale);
  const dm = t.dualModel;
  const fw = t.foundationalWindow;

  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const pushedPlanRef = useRef(false);
  const { captureScroll, restoreScroll, preserveScrollAcrossTransition } = useScrollPreservation({
    isOverlayOpen: selectedPlan !== null,
  });

  const applyUrlParams = useCallback((params: URLSearchParams) => {
    const custodyParam = params.get("custody");
    const billingParam = params.get("billing");
    const planParam = parsePlanParam(params.get("plan"));

    if (billingParam === "annual" || billingParam === "monthly") {
      setBillingCycle(billingParam);
    } else if (planParam === "custodio_annual") {
      setBillingCycle("annual");
    } else if (planParam === "custodio_monthly") {
      setBillingCycle("monthly");
    }

    setSelectedPlan(planParam);
    if (!planParam) {
      pushedPlanRef.current = false;
    }
    setIsSupportOpen(custodyParam === "open" || planParam !== null);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    queueMicrotask(() => applyUrlParams(new URLSearchParams(window.location.search)));
    const handlePopState = () => {
      applyUrlParams(new URLSearchParams(window.location.search));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [applyUrlParams]);

  const updateCustodyUrl = useCallback(
    (
      nextOpen: boolean,
      nextBilling: "monthly" | "annual",
      nextPlan: SelectedPlan,
      push = false
    ) => {
      if (typeof window === "undefined") return;
      const url = new URL(window.location.href);
      if (nextOpen || nextPlan) {
        url.searchParams.set("custody", "open");
        url.searchParams.set("billing", nextBilling);
      } else {
        url.searchParams.delete("custody");
        url.searchParams.delete("billing");
      }
      if (nextPlan) {
        url.searchParams.set("plan", nextPlan);
      } else {
        url.searchParams.delete("plan");
      }
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      if (push) {
        window.history.pushState(window.history.state, "", nextUrl);
      } else {
        window.history.replaceState(window.history.state, "", nextUrl);
      }
    },
    []
  );

  const custodioIcons = [
    Headphones,
    Flame,
    Sparkles,
    ImageIcon,
    KeyRound,
    Users,
  ];

  const vigilIcons = [
    Users,
    FileText,
    HeartHandshake,
    Headphones,
  ];

  const handleOpenSupport = () => {
    preserveScrollAcrossTransition(() => {
      setIsSupportOpen(true);
      updateCustodyUrl(true, billingCycle, selectedPlan, true);
    });
  };

  const handleCloseSupport = () => {
    preserveScrollAcrossTransition(() => {
      setIsSupportOpen(false);
      setSelectedPlan(null);
      updateCustodyUrl(false, billingCycle, null, false);
    });
  };

  const handleChangeBilling = (nextCycle: "monthly" | "annual") => {
    preserveScrollAcrossTransition(() => {
      setBillingCycle(nextCycle);
      updateCustodyUrl(isSupportOpen, nextCycle, selectedPlan, false);
    });
  };

  const handleOpenCustodio = () => {
    captureScroll();
    const plan = billingCycle === "monthly" ? "custodio_monthly" : "custodio_annual";
    pushedPlanRef.current = true;
    setIsSupportOpen(true);
    setSelectedPlan(plan);
    updateCustodyUrl(true, billingCycle, plan, true);
  };

  const handleOpenVigil = () => {
    captureScroll();
    pushedPlanRef.current = true;
    setIsSupportOpen(true);
    setSelectedPlan("vigil_kit");
    updateCustodyUrl(true, billingCycle, "vigil_kit", true);
  };

  const handleClosePlanModal = () => {
    setSelectedPlan(null);
    setCheckoutError(null);
    setIsCheckingOut(false);
    if (pushedPlanRef.current && typeof window !== "undefined") {
      pushedPlanRef.current = false;
      window.history.back();
      restoreScroll();
      return;
    }
    updateCustodyUrl(isSupportOpen, billingCycle, null, false);
    restoreScroll();
  };

  const handleCheckout = async () => {
    if (!CUSTODY_PAYMENTS_ENABLED || !selectedPlan || isCheckingOut) return;
    setIsCheckingOut(true);
    setCheckoutError(null);
    try {
      const res = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_token: getClientUserToken(),
          locale,
          plan: selectedPlan,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok || !data?.checkout_url) {
        throw new Error(data?.error || fw.checkoutError);
      }
      window.location.href = data.checkout_url;
    } catch (err) {
      setCheckoutError(err instanceof Error ? err.message : fw.checkoutError);
      setIsCheckingOut(false);
    }
  };

  const handleJumpToKey = () => {
    handleClosePlanModal();
    if (onJumpToKeyRedemption) {
      onJumpToKeyRedemption();
      return;
    }
    if (typeof document !== "undefined") {
      const target = document.getElementById("canje-llave");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const selectedPlanSummary =
    selectedPlan === "custodio_monthly"
      ? dm.checkout.custodioMonthlySummary
      : selectedPlan === "custodio_annual"
      ? dm.checkout.custodioAnnualSummary
      : dm.checkout.vigilSummary;

  const urlWatcher = (
    <Suspense fallback={null}>
      <CustodyUrlWatcher onSync={applyUrlParams} />
    </Suspense>
  );

  if (!isSupportOpen) {
    return (
      <section className="flex flex-col items-center justify-center py-2">
        {urlWatcher}
        <button
          type="button"
          onClick={handleOpenSupport}
          aria-expanded={false}
          className="inline-flex flex-wrap items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] hover:bg-[#D4AF37]/15 dark:hover:bg-[#D4AF37]/15 border border-[#78530D]/40 dark:border-[#D4AF37]/45 text-[#78530D] dark:text-[#E5C158] font-serif font-bold text-sm sm:text-base transition-all active:scale-98 cursor-pointer shadow-xs text-center leading-snug break-words"
        >
          <HeartHandshake size={18} className="shrink-0" />
          <span>{dm.voluntaryGateBtn}</span>
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-6 animate-in fade-in duration-200">
      {urlWatcher}
      {/* Encabezado del Modelo Dual */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30">
              <ShieldCheck size={14} className="shrink-0" />
              <span>{dm.noRegBadge}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#78530D] dark:text-[#E5C158] bg-[#F3EFE6] dark:bg-[#18181B] px-3 py-1 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/30">
              <Flame size={13} className="shrink-0" />
              <span>{fw.versionBadge}</span>
            </div>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#111113] dark:text-[#F4F4F5] tracking-tight">
            {dm.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed max-w-2xl">
            {dm.sectionSubtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={handleCloseSupport}
          aria-expanded={true}
          className="self-start sm:self-end inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5DFD3] dark:border-[#3F3F46] bg-[#F3EFE6] dark:bg-[#18181B] hover:border-[#78530D] dark:hover:border-[#D4AF37] text-xs sm:text-sm font-semibold text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-colors cursor-pointer shrink-0 leading-snug"
        >
          <ChevronUp size={15} className="shrink-0" />
          <span>{dm.voluntaryGateHideBtn}</span>
        </button>
      </div>

      {/* Dos bloques principales del Modelo Dual (Bloque 1 y Bloque 2) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* BLOQUE 1: CUSTODIO FAMILIAR */}
        <article className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#78530D]/60 dark:border-[#D4AF37]/60 rounded-2xl p-6 sm:p-7 shadow-md relative overflow-hidden flex flex-col justify-between gap-6 transition-colors">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#78530D] dark:via-[#D4AF37] to-transparent opacity-90" />

          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/35 dark:border-[#D4AF37]/35">
                <Flame size={14} className="shrink-0" />
                <span>{dm.custodio.badge}</span>
              </span>
              {billingCycle === "annual" && (
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 rounded-full lining-nums tabular-nums">
                  {dm.custodio.annualSavings}
                </span>
              )}
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                {dm.custodio.title}
              </h3>

              {/* Selector Mensual / Anual */}
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46]">
                <button
                  type="button"
                  onClick={() => handleChangeBilling("monthly")}
                  className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer lining-nums tabular-nums leading-snug break-words flex items-center justify-center text-center ${
                    billingCycle === "monthly"
                      ? "bg-[#78530D] dark:bg-[#D4AF37] text-[#FDFBF7] dark:text-[#111113] shadow-xs"
                      : "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158]"
                  }`}
                >
                  {dm.custodio.monthlyLabel} ({dm.custodio.monthlyPrice})
                </button>
                <button
                  type="button"
                  onClick={() => handleChangeBilling("annual")}
                  className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer lining-nums tabular-nums leading-snug break-words flex items-center justify-center text-center ${
                    billingCycle === "annual"
                      ? "bg-[#78530D] dark:bg-[#D4AF37] text-[#FDFBF7] dark:text-[#111113] shadow-xs"
                      : "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158]"
                  }`}
                >
                  {dm.custodio.annualLabel} ({dm.custodio.annualPrice})
                </button>
              </div>

              <div className="flex flex-wrap items-baseline gap-2 pt-1 lining-nums tabular-nums">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-[#78530D] dark:text-[#E5C158]">
                  {billingCycle === "monthly" ? dm.custodio.monthlyPrice : dm.custodio.annualPrice}
                </span>
                <span className="text-sm font-semibold text-[#3F3F46] dark:text-[#E4E4E7]">
                  {billingCycle === "monthly" ? dm.custodio.monthlyUnit : dm.custodio.annualUnit}
                </span>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#111113] dark:text-[#F4F4F5] leading-relaxed lining-nums tabular-nums">
              {dm.custodio.features.map((feat, idx) => {
                const Icon = custodioIcons[idx % custodioIcons.length];
                return (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-[#FDFBF7] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={14} className="text-[#78530D] dark:text-[#D4AF37]" />
                    </span>
                    <span>{feat}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <div className="p-3 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#78530D]/25 dark:border-[#D4AF37]/30 flex items-start gap-2.5 text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed lining-nums tabular-nums">
              <Sparkles size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{dm.custodio.vigilDiscountNote}</span>
            </div>

            <button
              type="button"
              onClick={handleOpenCustodio}
              className="w-full py-3.5 px-4 rounded-xl bg-[#78530D] hover:bg-[#5f4109] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] text-[#FDFBF7] dark:text-[#111113] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-sm inline-flex items-center justify-center gap-2 text-center"
            >
              <HeartHandshake size={16} className="shrink-0" />
              <span>{dm.custodio.ctaBtn}</span>
            </button>
          </div>
        </article>

        {/* BLOQUE 2: KIT DE VIGILIA Y MEMORIAL FAMILIAR */}
        <article className="bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] rounded-2xl p-6 sm:p-7 shadow-sm relative overflow-hidden flex flex-col justify-between gap-6 transition-colors">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#FDFBF7] dark:bg-[#27272A] px-3 py-1 rounded-full border border-[#E5DFD3] dark:border-[#3F3F46]">
                <FileText size={14} className="shrink-0" />
                <span>{dm.vigilKit.badge}</span>
              </span>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                {dm.vigilKit.title}
              </h3>

              <div className="flex flex-wrap items-baseline gap-2 pt-1 lining-nums tabular-nums">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-[#78530D] dark:text-[#E5C158]">
                  {dm.vigilKit.price}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#3F3F46] dark:text-[#E4E4E7]">
                  {dm.vigilKit.priceMeta}
                </span>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#111113] dark:text-[#F4F4F5] leading-relaxed lining-nums tabular-nums">
              {dm.vigilKit.features.map((feat, idx) => {
                const Icon = vigilIcons[idx % vigilIcons.length];
                return (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-[#FDFBF7] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={14} className="text-[#78530D] dark:text-[#D4AF37]" />
                    </span>
                    <span>{feat}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <div className="p-3 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#3F3F46] flex items-start gap-2.5 text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed lining-nums tabular-nums">
              <Info size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{dm.vigilKit.upgradeCreditNote}</span>
            </div>

            <button
              type="button"
              onClick={handleOpenVigil}
              className="w-full py-3.5 px-4 rounded-xl border-2 border-[#78530D] dark:border-[#D4AF37] bg-[#FDFBF7] dark:bg-[#27272A] hover:bg-[#D4AF37]/15 dark:hover:bg-[#D4AF37]/20 text-[#78530D] dark:text-[#E5C158] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 cursor-pointer shadow-2xs inline-flex items-center justify-center gap-2 text-center lining-nums tabular-nums"
            >
              <Check size={16} className="shrink-0" />
              <span>{dm.vigilKit.ctaBtn}</span>
            </button>
          </div>
        </article>
      </div>

      {/* Modal transparente de resumen de activación y métodos de aporte */}
      <Dialog open={selectedPlan !== null} onOpenChange={(open) => !open && handleClosePlanModal()}>
        <DialogContent className="max-w-lg bg-[#FDFBF7] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] text-[#111113] dark:text-[#F4F4F5] p-6 sm:p-7 rounded-2xl shadow-2xl">
          <DialogHeader className="text-left space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 w-fit">
              <ShieldCheck size={13} />
              <span>{dm.checkout.badge}</span>
            </div>
            <DialogTitle className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
              {selectedPlanSummary}
            </DialogTitle>
            <DialogDescription className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
              {dm.checkout.immediateDelivery}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-2 text-sm text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
            <div className="p-4 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] space-y-2.5">
              <p className="text-xs uppercase font-bold tracking-wider text-[#78530D] dark:text-[#E5C158]">
                {dm.checkout.methodsTitle}
              </p>
              <div className="flex items-start gap-2.5">
                <CreditCard size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{dm.checkout.methodsCards}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Wallet size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{dm.checkout.methodsCrypto}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#D4AF37]/10 border border-[#78530D]/25 dark:border-[#D4AF37]/30 text-sm text-[#3F3F46] dark:text-[#E4E4E7] flex items-start gap-2.5 leading-relaxed">
              <Info size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                {selectedPlan === "vigil_kit"
                  ? dm.checkout.noRenewalVigil
                  : dm.checkout.cancelAnytime}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
              {dm.checkout.contactNote}
            </p>

            {!CUSTODY_PAYMENTS_ENABLED ? (
              <div className="p-4 rounded-xl bg-[#D4AF37]/10 border border-[#78530D]/35 dark:border-[#D4AF37]/40 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158]">
                  <Flame size={14} className="shrink-0" />
                  <span>{fw.versionBadge}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {fw.foundationalPendingNotice}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {checkoutError && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-700 dark:text-red-300 text-xs sm:text-sm flex items-start gap-2">
                    <AlertCircle size={15} className="shrink-0 mt-0.5" />
                    <span>{checkoutError}</span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-3 px-4 rounded-xl bg-[#78530D] hover:bg-[#5f4109] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] text-[#FDFBF7] dark:text-[#111113] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-98 disabled:opacity-60 cursor-pointer inline-flex items-center justify-center gap-2 text-center shadow-sm"
                >
                  {isCheckingOut ? (
                    <>
                      <RefreshCw size={15} className="animate-spin shrink-0" />
                      <span>{fw.processingCheckoutBtn}</span>
                    </>
                  ) : (
                    <>
                      <span>{fw.proceedCheckoutBtn}</span>
                      <ArrowRight size={15} className="shrink-0" />
                    </>
                  )}
                </button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleJumpToKey}
                className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer inline-flex items-center justify-center gap-2 text-center ${
                  CUSTODY_PAYMENTS_ENABLED
                    ? "border border-[#78530D]/40 dark:border-[#D4AF37]/45 bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158]"
                    : "bg-[#78530D] hover:bg-[#5f4109] dark:bg-[#D4AF37] dark:hover:bg-[#ebd074] text-[#FDFBF7] dark:text-[#111113]"
                }`}
              >
                <KeyRound size={15} className="shrink-0" />
                <span>{dm.checkout.haveKeyBtn}</span>
              </button>

              <a
                href="mailto:buzon@lumenpax.org"
                className="py-2.5 px-4 rounded-xl border border-[#E5DFD3] dark:border-[#3F3F46] bg-[#F3EFE6] dark:bg-[#27272A] hover:border-[#78530D] dark:hover:border-[#D4AF37] text-[#111113] dark:text-[#F4F4F5] font-semibold text-xs sm:text-sm transition-all inline-flex items-center justify-center gap-2 text-center"
              >
                <Mail size={15} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span>buzon@lumenpax.org</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E5DFD3] dark:border-[#27272A]">
              <Link
                href={`/${locale}/legales?tab=sostenimiento#sostenimiento`}
                onClick={handleClosePlanModal}
                className="text-xs sm:text-sm font-semibold text-[#78530D] dark:text-[#E5C158] hover:underline underline-offset-4"
              >
                {dm.checkout.legalLink}
              </Link>
              <button
                type="button"
                onClick={handleClosePlanModal}
                className="text-xs sm:text-sm font-semibold text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white cursor-pointer px-2 py-1"
              >
                {dm.checkout.closeBtn}
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
