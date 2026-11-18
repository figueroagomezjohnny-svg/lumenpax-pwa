"use client";

import React, { Suspense, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Church, Users, BookOpen, Shield, Smartphone, QrCode } from "lucide-react";
import { isSupportedLocale, type SupportedLocale } from "@/i18n";
import LiturgicalQrModal from "@/components/LiturgicalQrModal";
import { safeGetItem, safeSetItem, safeRemoveItem } from "@/lib/safeStorage";
import {
  getClientUserToken,
  getClientRestorationKey,
  parseSaintStorage,
  collectLocalPreferences,
} from "@/lib/altarSync";

const LITURGICAL_ALTAR_LABELS: Record<string, string> = {
  es: "Altar Litúrgico",
  en: "Liturgical Altar",
  pt: "Altar Litúrgico",
  it: "Altare Liturgico",
  fr: "Autel Liturgique",
  pl: "Ołtarz Liturgiczny",
  de: "Liturgischer Altar",
  tl: "Altar na Liturhikal",
  ml: "ആരാധനാക്രമ ബലിപീഠം",
  id: "Altar Liturgis",
  vi: "Bàn Thờ Phụng Vụ",
  ko: "전례 제대",
  sw: "Madhabahu ya Liturujia",
  hr: "Liturgijski Oltar",
  ht: "Lotèl Litijik",
  la: "Altare Liturgicum",
};

const INTERCESSION_FALLBACKS: Record<SupportedLocale, string> = {
  en: "Intercession",
  pt: "Intercessão",
  it: "Intercessione",
  fr: "Intercession",
  pl: "Wstawiennictwo",
  de: "Fürbitte",
  tl: "Pamamagitan",
  es: "Intercesión",
  ml: "മധ്യസ്ഥത",
  id: "Doa Syafaat",
  vi: "Cầu thay",
  ko: "전구 기도",
  sw: "Maombezi",
  hr: "Zagovor",
  ht: "Lapriyè Entècesyon",
};

export interface SideNavProps {
  locale: string;
  dict: Record<string, string>;
  settingsDict?: Record<string, string>;
}

const emptySubscribe = () => () => {};

export function normalizeNavPath(path: string): string {
  if (!path) return "";
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

export function getNavRouteFlags(currentPath: string, locale: string) {
  const normalized = normalizeNavPath(currentPath);
  const isAltar = normalized === `/${locale}` || normalized === "/";
  const isIntercesion =
    normalized === `/${locale}/intercesion` ||
    normalized.startsWith(`/${locale}/intercesion/`) ||
    normalized === `/${locale}/comunidad` ||
    normalized.startsWith(`/${locale}/comunidad/`);
  const isSantoral =
    normalized === `/${locale}/santoral` ||
    normalized.startsWith(`/${locale}/santoral/`);
  const isCustodios =
    normalized === `/${locale}/ajustes` ||
    normalized.startsWith(`/${locale}/ajustes/`) ||
    normalized === `/${locale}/legales` ||
    normalized.startsWith(`/${locale}/legales/`) ||
    normalized === `/${locale}/privacidad` ||
    normalized.startsWith(`/${locale}/privacidad/`);

  return { normalized, isAltar, isIntercesion, isSantoral, isCustodios };
}

interface SideNavLinkItem {
  href: string;
  label: string;
  icon: typeof Church;
  isActive: boolean;
}

function SideNavLinksList({
  navItems,
  normalizedPath,
  ariaLabel,
  searchString,
}: {
  navItems: SideNavLinkItem[];
  normalizedPath: string;
  ariaLabel: string;
  searchString?: string;
}) {
  return (
    <nav className="px-3 py-4 flex flex-col gap-1.5" aria-label={ariaLabel}>
      {navItems.map((item) => {
        const active = item.isActive;
        const effectiveSearch =
          searchString !== undefined
            ? searchString
            : typeof window !== "undefined"
              ? window.location.search.replace(/^\?/, "")
              : "";
        const isExactRootWithoutQuery =
          normalizedPath === item.href && (!effectiveSearch || effectiveSearch === "");
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            onClick={(e) => {
              if (isExactRootWithoutQuery && typeof window !== "undefined") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className={`group flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158] ${
              active
                ? "bg-[#78530D]/12 dark:bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] font-bold border border-[#78530D]/35 dark:border-[#D4AF37]/35 shadow-xs"
                : "text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-[#F4F4F5] hover:bg-black/5 dark:hover:bg-white/5 border border-transparent"
            }`}
          >
            <item.icon
              size={20}
              aria-hidden="true"
              className={
                active
                  ? "text-[#78530D] dark:text-[#E5C158] shrink-0"
                  : "text-[#3F3F46] dark:text-[#E4E4E7] group-hover:text-[#78530D] dark:group-hover:text-[#D4AF37] shrink-0 transition-colors"
              }
            />
            <span className="leading-snug break-words">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function SideNavLinksInner({
  navItems,
  normalizedPath,
  ariaLabel,
}: {
  navItems: SideNavLinkItem[];
  normalizedPath: string;
  ariaLabel: string;
}) {
  const searchParams = useSearchParams();
  return (
    <SideNavLinksList
      navItems={navItems}
      normalizedPath={normalizedPath}
      ariaLabel={ariaLabel}
      searchString={searchParams.toString()}
    />
  );
}

export default function SideNav({ locale, dict, settingsDict }: SideNavProps) {
  const pathname = usePathname();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [syncUrl, setSyncUrl] = useState("");
  const [isOpeningSync, setIsOpeningSync] = useState(false);

  const handleOpenSyncModal = async () => {
    if (typeof window === "undefined" || isOpeningSync) return;
    setIsOpeningSync(true);
    try {
      const origin = window.location.origin;
      const url = new URL(`/${locale}`, origin);

      const name = safeGetItem("lumenpax_user_name") || safeGetItem("user_name") || "";
      if (name) url.searchParams.set("altarName", name);

      // Priorizar almacenamiento unificado (patron_saint / marian_devotion) y migrar huérfanos legados
      const rawPatron = safeGetItem("patron_saint");
      const orphanPatron = safeGetItem("lumenpax_patron_devotion");
      if (!rawPatron && orphanPatron) {
        safeSetItem("patron_saint", orphanPatron);
        safeRemoveItem("lumenpax_patron_devotion");
      } else if (rawPatron && orphanPatron) {
        safeRemoveItem("lumenpax_patron_devotion");
      }
      const patron = parseSaintStorage(rawPatron || orphanPatron);
      if (patron?.id) url.searchParams.set("patron", patron.id);
      else if (patron?.title) url.searchParams.set("patron", patron.title);

      const rawMarian = safeGetItem("marian_devotion");
      const orphanMarian = safeGetItem("lumenpax_marian_devotion");
      if (!rawMarian && orphanMarian) {
        safeSetItem("marian_devotion", orphanMarian);
        safeRemoveItem("lumenpax_marian_devotion");
      } else if (rawMarian && orphanMarian) {
        safeRemoveItem("lumenpax_marian_devotion");
      }
      const marian = parseSaintStorage(rawMarian || orphanMarian);
      if (marian?.id) url.searchParams.set("marian", marian.id);
      else if (marian?.title) url.searchParams.set("marian", marian.title);

      const key = getClientRestorationKey() || "";
      const userToken = getClientUserToken();
      const preferences = collectLocalPreferences();

      // Magic Link Efímero (15 min) para transferencia segura sin exponer tokens ni nombres privados (Zero-Knowledge)
      if (key || userToken) {
        try {
          const res = await fetch("/api/keys/restore", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "create_magic",
              key: key || undefined,
              user_token: userToken,
              preferences,
            }),
          });
          if (res.ok) {
            const magicData = await res.json();
            if (magicData?.ok && magicData?.temp_code) {
              url.searchParams.set("magic", magicData.temp_code);
            }
          }
        } catch (err) {
          console.warn("[SideNav] Enlace mágico no disponible en modo offline/local, usando enlace directo:", err);
        }
      }

      setSyncUrl(url.toString());
      setSyncModalOpen(true);
    } finally {
      setIsOpeningSync(false);
    }
  };

  const currentPath = pathname || "";
  const { normalized: normalizedPath, isAltar, isIntercesion, isSantoral, isCustodios } =
    getNavRouteFlags(currentPath, locale);

  const intercessionLabel =
    dict?.intercession ||
    (isSupportedLocale(locale)
      ? INTERCESSION_FALLBACKS[locale]
      : locale === "es"
        ? INTERCESSION_FALLBACKS.es
        : INTERCESSION_FALLBACKS.en);
  const custodiansLabel = dict?.custodians || dict?.settings || (locale === "es" ? "Custodios" : "Custodians");
  const altarLabel = dict?.altar || "Altar";
  const santoralLabel = dict?.saints || dict?.santoral || (locale === "es" ? "Santoral" : "Saints");

  const navItems = [
    { href: `/${locale}`, label: altarLabel, icon: Church, isActive: isAltar },
    { href: `/${locale}/intercesion`, label: intercessionLabel, icon: Users, isActive: isIntercesion },
    { href: `/${locale}/santoral`, label: santoralLabel, icon: BookOpen, isActive: isSantoral },
    { href: `/${locale}/ajustes`, label: custodiansLabel, icon: Shield, isActive: isCustodios },
  ];

  return (
    <>
      <aside
        className="hidden md:flex fixed top-0 left-0 h-screen w-56 lg:w-64 flex-col justify-between z-50 bg-[#F3EFE6]/95 dark:bg-[#18181B]/95 backdrop-blur-md border-r border-[#E5DFD3] dark:border-[#27272A] shadow-xs select-none transition-colors"
      >
        <div className="flex flex-col">
          {/* Cabecera Tectónica: Logotipo y Cruz de LumenPax */}
          <Link
            href={`/${locale}`}
            className="p-5 border-b border-[#E5DFD3] dark:border-[#27272A] flex items-center gap-3 group transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158]"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#78530D]/10 dark:bg-[#D4AF37]/15 border border-[#78530D]/35 dark:border-[#D4AF37]/40 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shadow-sm shrink-0 group-hover:scale-105 transition-transform">
              <Church size={22} aria-hidden="true" className="text-[#78530D] dark:text-[#D4AF37]" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif font-bold text-xl tracking-wider text-[#111113] dark:text-[#F4F4F5] leading-none">
                LumenPax
              </span>
              <span className="text-xs uppercase tracking-widest font-sans font-bold text-[#78530D] dark:text-[#E5C158] mt-1.5 leading-snug break-words">
                {LITURGICAL_ALTAR_LABELS[locale] ||
                  (locale === "es" ? LITURGICAL_ALTAR_LABELS.es : LITURGICAL_ALTAR_LABELS.en)}
              </span>
            </div>
          </Link>

          {/* Módulos alineados verticalmente */}
          <Suspense
            fallback={
              <SideNavLinksList
                navItems={navItems}
                normalizedPath={normalizedPath}
                ariaLabel={dict?.desktop_nav_aria || "Módulos del Santuario"}
              />
            }
          >
            <SideNavLinksInner
              navItems={navItems}
              normalizedPath={normalizedPath}
              ariaLabel={dict?.desktop_nav_aria || "Módulos del Santuario"}
            />
          </Suspense>
        </div>

        {/* Consola de Santuario Inferior Izquierda: Resguardo Local */}
        <div className="p-3 m-3 rounded-xl bg-[#F3EFE6]/70 dark:bg-[#27272A]/60 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex flex-col gap-2 shadow-xs transition-colors">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs uppercase tracking-widest font-bold text-[#78530D] dark:text-[#E5C158] flex items-center gap-1.5 leading-snug break-words">
              <span>{dict?.local_stewardship || settingsDict?.sync_phone_btn || (locale === "es" ? "Resguardo Local" : "Local Stewardship")}</span>
            </span>
          </div>

          <div className="flex flex-col gap-1.5 pt-0.5">
            {/* Botón: [ 📱 Llevar a mi Teléfono ] */}
            <button
              type="button"
              onClick={handleOpenSyncModal}
              disabled={isOpeningSync}
              aria-busy={isOpeningSync}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 min-h-[40px] rounded-lg bg-white/70 dark:bg-black/30 hover:bg-[#78530D]/10 dark:hover:bg-[#D4AF37]/15 border border-[#E5DFD3] dark:border-white/10 hover:border-[#78530D]/50 dark:hover:border-[#D4AF37]/50 text-sm font-semibold text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-all cursor-pointer text-left active:scale-98 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158] ${
                isOpeningSync ? "opacity-70 cursor-wait" : ""
              }`}
              title={
                settingsDict?.sync_modal_subtitle ||
                (locale === "es"
                  ? "Escanea un código QR desde tu teléfono para transferir tu Altar al instante sin registrarte"
                  : "Scan a QR code from your phone to transfer your Altar instantly without signing up")
              }
            >
              <div className="flex items-center gap-2 min-w-0">
                <Smartphone size={15} aria-hidden="true" className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
                <span className="text-sm font-sans font-semibold leading-snug break-words">
                  {settingsDict?.sync_phone_btn || (locale === "es" ? "Llevar a mi Teléfono" : "Take to my Phone")}
                </span>
              </div>
              <QrCode size={15} aria-hidden="true" className="text-[#78530D] dark:text-[#E5C158] shrink-0" />
            </button>
          </div>
        </div>
      </aside>

      {/* Modal Litúrgico de Código QR para Sincronizar con el Móvil (guarda de montaje cliente) */}
      {mounted && (
        <LiturgicalQrModal
          isOpen={syncModalOpen}
          onClose={() => setSyncModalOpen(false)}
          url={syncUrl}
          title={settingsDict?.sync_modal_title || (locale === "es" ? "Llevar mi Altar a mi Teléfono" : "Take my Altar to my Phone")}
          subtitle={
            settingsDict?.sync_modal_subtitle ||
            (locale === "es"
              ? "Escanea este código con la cámara de tu móvil para transferir tu Altar al instante sin crear cuentas ni usar contraseñas."
              : "Scan this code with your mobile camera to transfer your Altar instantly without creating accounts or passwords.")
          }
          badge={
            settingsDict?.sync_modal_badge ||
            (locale === "es" ? "LumenPax • Sincronización Sin Cuentas" : "LumenPax • Account-Free Sync")
          }
        />
      )}
    </>
  );
}
