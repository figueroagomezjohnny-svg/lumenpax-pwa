"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ShieldCheck, Scale, HeartHandshake } from "lucide-react";
import { useScrollPreservation } from "@/hooks/useScrollPreservation";

export type LegalTabId = "privacidad" | "terminos" | "sostenimiento";

interface LegalTabsNavProps {
  title: string;
  tabPrivacy: string;
  tabTerms: string;
  tabStewardship: string;
}

const VALID_TABS: readonly LegalTabId[] = ["privacidad", "terminos", "sostenimiento"];

function parseLegalTab(raw: string | null | undefined): LegalTabId | null {
  if (!raw) return null;
  const clean = raw.replace(/^#/, "").toLowerCase().trim();
  return (VALID_TABS as readonly string[]).includes(clean) ? (clean as LegalTabId) : null;
}

export default function LegalTabsNav({
  title,
  tabPrivacy,
  tabTerms,
  tabStewardship,
}: LegalTabsNavProps) {
  const searchParams = useSearchParams();
  const queryTab = parseLegalTab(searchParams.get("tab"));
  const [hashTab, setHashTab] = useState<LegalTabId | null>(null);
  const [clickedTab, setClickedTab] = useState<LegalTabId | null>(null);
  const hasHandledInitialDeepLinkRef = useRef(false);
  const { preserveScrollAcrossTransition } = useScrollPreservation();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncFromLocation = () => {
      const params = new URLSearchParams(window.location.search);
      const fromQuery = parseLegalTab(params.get("tab"));
      const fromHash = parseLegalTab(window.location.hash);
      setHashTab(fromHash);
      if (fromQuery) {
        setClickedTab(fromQuery);
      } else if (fromHash) {
        setClickedTab(fromHash);
      } else {
        setClickedTab(null);
      }
    };

    syncFromLocation();
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);
    return () => {
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("popstate", syncFromLocation);
    };
  }, []);

  const activeTab: LegalTabId = useMemo(() => {
    return queryTab || clickedTab || hashTab || "privacidad";
  }, [queryTab, clickedTab, hashTab]);

  // Solo al aterrizar inicialmente por URL directa (?tab= o #hash) sin scroll previo, desplazar a la sección
  useEffect(() => {
    if (typeof window === "undefined" || hasHandledInitialDeepLinkRef.current) return;
    hasHandledInitialDeepLinkRef.current = true;
    const target = queryTab || parseLegalTab(window.location.hash);
    if (!target || window.scrollY > 40) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
    return () => clearTimeout(timer);
  }, [queryTab]);

  const handleSelectTab = (e: React.MouseEvent<HTMLAnchorElement>, tabId: LegalTabId) => {
    e.preventDefault();
    preserveScrollAcrossTransition(() => {
      setClickedTab(tabId);
      setHashTab(tabId);
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.set("tab", tabId);
        url.hash = `#${tabId}`;
        window.history.pushState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
      }
    });
  };

  const tabs: { id: LegalTabId; label: string; icon: typeof ShieldCheck }[] = [
    { id: "privacidad", label: tabPrivacy, icon: ShieldCheck },
    { id: "terminos", label: tabTerms, icon: Scale },
    { id: "sostenimiento", label: tabStewardship, icon: HeartHandshake },
  ];

  return (
    <nav aria-label={title} className="max-w-3xl mx-auto pt-2.5 pb-1 grid grid-cols-3 gap-2">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        return (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            aria-current={isActive ? "page" : undefined}
            onClick={(e) => handleSelectTab(e, tab.id)}
            className={`min-w-0 min-h-[44px] px-2 sm:px-3 py-2 rounded-xl border transition-all flex flex-wrap items-center justify-center gap-1.5 text-[clamp(11px,2.9vw,14px)] font-semibold tracking-wide text-center leading-snug shadow-2xs lining-nums tabular-nums break-words ${
              isActive
                ? "bg-[#D4AF37]/15 dark:bg-[#D4AF37]/20 border-[#78530D] dark:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158] ring-1 ring-[#78530D]/30 dark:ring-[#D4AF37]/30"
                : "bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#EAE4D7] dark:hover:bg-[#323238] border-[#E5DFD3] dark:border-[#3F3F46] text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#D4AF37]"
            }`}
          >
            <Icon
              size={15}
              aria-hidden="true"
              className="text-[#78530D] dark:text-[#D4AF37] shrink-0 hidden sm:inline"
            />
            <span className="break-words leading-snug">{tab.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
