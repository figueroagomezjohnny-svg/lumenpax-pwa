"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Download,
  Globe2,
  Link2,
  Sparkles,
  Sun,
} from "lucide-react";
import {
  CAMPAIGN_ANGLE_ORDER,
  CAMPAIGN_ANGLES,
  OFFICIAL_BIO_15,
  SOLAR_WAVE_BY_LOCALE,
  SUPPORTED_LOCALES,
  LOCALE_FLAGS,
  LOCALE_NAMES,
  generateSocialCopy,
  type CampaignAngleId,
  type SupportedLocale,
} from "@/lib/socialTemplates";

export interface Station1BrandAndSocialProps {
  diffLocale: SupportedLocale;
  onChangeLocale: (locale: SupportedLocale) => void;
  activeTitle: string;
  selectedCauseId?: string;
  onCopied?: (message: string) => void;
  onCopyError?: (message: string) => void;
}

export interface BrandKitHeaderBlockProps {
  diffLocale: SupportedLocale;
  defaultOpen?: boolean;
  onCopied?: (message: string) => void;
  onCopyError?: (message: string) => void;
}

interface BrandAssetLink {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  filename: string;
}

function useCopyWithFeedback(
  onCopied?: (message: string) => void,
  onCopyError?: (message: string) => void
) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string, successLabel: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onCopied?.(`${successLabel} copiado al portapapeles.`);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      onCopyError?.("No se pudo copiar al portapapeles en este navegador.");
    }
  };

  return { copiedKey, handleCopy };
}

/**
 * Bloque colapsable del Kit de Identidad Visual y Apertura de Perfiles.
 * Puede montarse de forma independiente en la cabecera de la Estación 1
 * o integrarse dentro de Station1BrandAndSocial.
 */
export function BrandKitHeaderBlock({
  diffLocale,
  defaultOpen = false,
  onCopied,
  onCopyError,
}: BrandKitHeaderBlockProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const { copiedKey, handleCopy } = useCopyWithFeedback(onCopied, onCopyError);

  const bioText = OFFICIAL_BIO_15[diffLocale];

  const brandAssets: BrandAssetLink[] = useMemo(
    () => [
      {
        id: "avatar",
        label: "Avatar 1080×1080",
        sublabel: "PNG Perfil Universal",
        href: "/api/og/brand?asset=avatar&download=1",
        filename: "lumenpax-avatar-1080.png",
      },
      {
        id: "x-header",
        label: "Portada X",
        sublabel: `1500×500 (${diffLocale.toUpperCase()})`,
        href: `/api/og/brand?asset=x-header&locale=${diffLocale}&download=1`,
        filename: `lumenpax-x-header-${diffLocale}.png`,
      },
      {
        id: "facebook-cover",
        label: "Portada Facebook",
        sublabel: `1640×624 (${diffLocale.toUpperCase()})`,
        href: `/api/og/brand?asset=facebook-cover&locale=${diffLocale}&download=1`,
        filename: `lumenpax-facebook-cover-${diffLocale}.png`,
      },
      {
        id: "pinterest-cover",
        label: "Portada Pinterest",
        sublabel: `1600×900 (${diffLocale.toUpperCase()})`,
        href: `/api/og/brand?asset=pinterest-cover&locale=${diffLocale}&download=1`,
        filename: `lumenpax-pinterest-cover-${diffLocale}.png`,
      },
      {
        id: "cross-svg",
        label: "SVG Cruz Vectorial",
        sublabel: "Logo Vectorial Puro",
        href: "/api/og/brand?asset=cross-svg&download=1",
        filename: "lumenpax-cruz-vectorial.svg",
      },
    ],
    [diffLocale]
  );

  return (
    <div className="rounded-xl border border-[#27272A] bg-[#18181B] overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left bg-[#121214] hover:bg-[#18181B] transition-colors"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-base leading-none" aria-hidden="true">
            🎨
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#F4F4F5] truncate">
              Kit de Identidad Visual y Apertura de Perfiles
            </p>
            <p className="text-xs text-zinc-400 truncate">
              Descargas directas 1080×1080 / portadas ({LOCALE_FLAGS[diffLocale]}{" "}
              {diffLocale.toUpperCase()}) y Biografía Oficial
            </p>
          </div>
        </div>
        <span className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#18181B] px-2.5 py-1 text-xs font-medium text-[#D4AF37]">
          {isOpen ? (
            <>
              Ocultar
              <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              Desplegar
              <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </span>
      </button>

      {isOpen && (
        <div className="p-4 border-t border-[#27272A] space-y-4 bg-[#121214]/60">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37] mb-2">
              Activos Gráficos Oficiales (/api/og/brand)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
              {brandAssets.map((asset) => (
                <a
                  key={asset.id}
                  href={asset.href}
                  download={asset.filename}
                  className="group flex items-center justify-between gap-2 rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-2 text-xs hover:border-[#D4AF37]/60 hover:bg-[#18181B]/90 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-[#F4F4F5] truncate group-hover:text-[#D4AF37] transition-colors">
                      {asset.label}
                    </p>
                    <p className="text-[10px] text-zinc-400 truncate">
                      {asset.sublabel}
                    </p>
                  </div>
                  <Download className="w-3.5 h-3.5 shrink-0 text-zinc-400 group-hover:text-[#D4AF37] transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#27272A] bg-[#18181B] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#F4F4F5]">
                  Biografía Oficial ({LOCALE_FLAGS[diffLocale]}{" "}
                  {LOCALE_NAMES[diffLocale]})
                </span>
                <span className="rounded-full border border-[#27272A] bg-[#121214] px-2 py-0.5 text-[10px] text-zinc-400">
                  {bioText.length} caracteres
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    "official-bio",
                    bioText,
                    `Biografía Oficial (${diffLocale.toUpperCase()})`
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-1 text-xs font-medium text-[#D4AF37] hover:bg-[#D4AF37]/20 transition-colors"
              >
                {copiedKey === "official-bio" ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copiada
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copiar Biografía
                  </>
                )}
              </button>
            </div>
            <p className="text-xs leading-relaxed text-[#F4F4F5] bg-[#121214] border border-[#27272A] rounded-md p-2.5 select-all">
              {bioText}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export const BrandKitCollapsiblePanel = BrandKitHeaderBlock;

interface CopyCardConfig {
  key: string;
  buttonLabel: string;
  badge: string;
  content: string;
  successLabel: string;
}

/**
 * Factoría Social Multi-Ángulo de Estación 1:
 * - Selector 5×3 de los 15 idiomas vivos
 * - Panel automático de Ola Solar recomendada (7:30 AM local y equivalente UTC-4)
 * - Selector de 3 Ángulos de Campaña (Santuario Abierto / Kit de Vigilia / Custodio Familiar)
 * - Tarjetas de copia rápida que cumplen estrictamente las reglas algorítmicas
 */
export function SocialDiffusionFactory({
  diffLocale,
  onChangeLocale,
  activeTitle,
  selectedCauseId,
  onCopied,
  onCopyError,
}: Station1BrandAndSocialProps) {
  const [selectedAngle, setSelectedAngle] =
    useState<CampaignAngleId>("santuario_abierto");
  const { copiedKey, handleCopy } = useCopyWithFeedback(onCopied, onCopyError);

  const solarWave = SOLAR_WAVE_BY_LOCALE[diffLocale];
  const activeAngleMeta = CAMPAIGN_ANGLES[selectedAngle];

  const socialCopy = useMemo(
    () =>
      generateSocialCopy({
        angle: selectedAngle,
        locale: diffLocale,
        causeTitle: activeTitle,
        causeId: selectedCauseId,
      }),
    [selectedAngle, diffLocale, activeTitle, selectedCauseId]
  );

  const copyCards: CopyCardConfig[] = useMemo(
    () => [
      {
        key: "x-tweet-1",
        buttonLabel:
          "📋 X • Tuit 1 (Sin enlaces ni hashtags + pregunta de comunión)",
        badge: `${socialCopy.xTweet1.length} / 280 chars`,
        content: socialCopy.xTweet1,
        successLabel: "X Tuit 1",
      },
      {
        key: "x-tweet-2",
        buttonLabel: `🔗 X • Tuit 2 (Respuesta con enlace ${socialCopy.targetUrl.replace(
          "https://",
          ""
        )})`,
        badge: "Hilo / Respuesta",
        content: socialCopy.xTweet2,
        successLabel: "X Tuit 2",
      },
      {
        key: "fb-post",
        buttonLabel: "📘 Facebook • Post Adultos/Parroquias (Sin link)",
        badge: "Cuerpo limpio sin URL",
        content: socialCopy.fbPost,
        successLabel: "Facebook Post",
      },
      {
        key: "fb-first-comment",
        buttonLabel: "💬 Facebook • Primer Comentario (Con enlace)",
        badge: "Enlace canónico",
        content: socialCopy.fbFirstComment,
        successLabel: "Facebook Primer Comentario",
      },
      {
        key: "pinterest-seo",
        buttonLabel: "📌 Pinterest • Título y Descripción SEO",
        badge: "Título + Descripción con URL",
        content: `${socialCopy.pinterestTitle}\n\n${socialCopy.pinterestDescription}`,
        successLabel: "Pinterest Título y Descripción SEO",
      },
      {
        key: "instagram-caption",
        buttonLabel: "📸 Instagram • Caption Story/Reel",
        badge: "Sin enlaces rotos • www.lumenpax.org",
        content: socialCopy.instagramCaption,
        successLabel: "Instagram Caption",
      },
    ],
    [socialCopy]
  );

  return (
    <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-3">
        <div className="flex items-center gap-2">
          <Globe2 className="w-4 h-4 text-[#D4AF37]" />
          <h3 className="text-sm font-semibold text-[#F4F4F5]">
            Factoría Social Multi-Ángulo (15 Idiomas)
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#D4AF37]">
          {LOCALE_FLAGS[diffLocale]} {LOCALE_NAMES[diffLocale]} (
          {diffLocale.toUpperCase()})
        </span>
      </div>

      {/* Selector 5x3 de los 15 idiomas vivos */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
          Idioma de Difusión (15 Lenguas Activas)
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
          {SUPPORTED_LOCALES.map((loc) => {
            const isSelected = loc === diffLocale;
            return (
              <button
                key={loc}
                type="button"
                onClick={() => onChangeLocale(loc)}
                className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]"
                    : "border-[#27272A] bg-[#121214] text-zinc-300 hover:border-zinc-600 hover:text-[#F4F4F5]"
                }`}
                title={LOCALE_NAMES[loc]}
              >
                <span>{LOCALE_FLAGS[loc]}</span>
                <span className="uppercase">{loc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel automático de Ola Solar recomendada */}
      <div className="rounded-lg border border-[#D4AF37]/30 bg-[#121214] p-3 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#D4AF37]">
            <Sun className="w-4 h-4 shrink-0" />
            <span>Ola Solar recomendada: {solarWave.waveLabel}</span>
          </div>
          <span className="text-[11px] text-zinc-400">
            {solarWave.regionLabel}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
          <div className="flex items-start gap-1.5 text-zinc-300">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <span className="text-zinc-400">Objetivo local: </span>
              <span className="font-medium text-[#F4F4F5]">
                {solarWave.localTargetTime}
              </span>
            </div>
          </div>
          <div className="flex items-start gap-1.5 text-zinc-300">
            <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-zinc-400">Programar en UTC-4: </span>
              <span className="font-semibold text-emerald-300">
                {solarWave.utcMinus4Time}
              </span>
            </div>
          </div>
        </div>
        {solarWave.dualWaveNote && (
          <p className="text-[11px] text-amber-300/90 pt-1 border-t border-[#27272A]">
            {solarWave.dualWaveNote}
          </p>
        )}
      </div>

      {/* Selector de 3 Ángulos de Campaña */}
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
          Ángulo de Campaña (3 Pilares Sobrios)
        </p>
        <div className="grid grid-cols-1 gap-2">
          {CAMPAIGN_ANGLE_ORDER.map((angleId) => {
            const meta = CAMPAIGN_ANGLES[angleId];
            const isSelected = selectedAngle === angleId;
            return (
              <button
                key={angleId}
                type="button"
                onClick={() => setSelectedAngle(angleId)}
                className={`w-full text-left rounded-lg border p-3 transition-colors ${
                  isSelected
                    ? "border-[#D4AF37] bg-[#D4AF37]/10"
                    : "border-[#27272A] bg-[#121214] hover:border-zinc-600"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold ${
                      isSelected ? "text-[#D4AF37]" : "text-[#F4F4F5]"
                    }`}
                  >
                    {meta.title}
                  </span>
                  <span className="rounded-full border border-[#27272A] bg-[#18181B] px-2 py-0.5 text-[10px] font-medium text-zinc-300">
                    {meta.priceBadge}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                  {meta.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Insignia de causa activa y URL canónica de destino */}
      <div className="rounded-lg border border-[#27272A] bg-[#121214] p-3 space-y-2">
        {selectedAngle === "santuario_abierto" && activeTitle.trim() && (
          <div className="flex items-start gap-2 rounded-md border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1.5 min-w-0">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
            <div className="text-xs min-w-0 break-words">
              <span className="text-[#D4AF37] font-semibold">
                Causa activa integrada:{" "}
              </span>
              <span className="text-[#F4F4F5] break-words">{activeTitle}</span>
            </div>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 min-w-0">
            <Link2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <span className="text-zinc-400 shrink-0">Destino canónico:</span>
            <code className="text-[#F4F4F5] truncate font-mono text-[11px]">
              {socialCopy.targetUrl}
            </code>
          </div>
          <button
            type="button"
            onClick={() =>
              handleCopy(
                "target-url",
                socialCopy.targetUrl,
                "Enlace canónico"
              )
            }
            className="inline-flex items-center gap-1 rounded-md border border-[#27272A] bg-[#18181B] px-2 py-1 text-[11px] font-medium text-zinc-300 hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors"
          >
            {copiedKey === "target-url" ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                Copiado
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                Copiar URL
              </>
            )}
          </button>
        </div>
        <p className="text-[11px] text-zinc-500">
          Ángulo activo: {activeAngleMeta.shortTitle} • Ruta:{" "}
          {activeAngleMeta.routeHint}
        </p>
      </div>

      {/* Tarjetas de copia rápida por red social */}
      <div className="space-y-3">
        {copyCards.map((card) => {
          const isCopied = copiedKey === card.key;
          return (
            <div
              key={card.key}
              className="rounded-lg border border-[#27272A] bg-[#121214] p-3 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(card.key, card.content, card.successLabel)
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1.5 text-xs font-medium text-[#D4AF37] hover:bg-[#D4AF37]/20 transition-colors text-left"
                >
                  {isCopied ? (
                    <Check className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>
                    {isCopied ? `Copiado: ${card.successLabel}` : card.buttonLabel}
                  </span>
                </button>
                <span className="rounded-full border border-[#27272A] bg-[#18181B] px-2 py-0.5 text-[10px] text-zinc-400">
                  {card.badge}
                </span>
              </div>
              <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#F4F4F5] bg-[#18181B] border border-[#27272A] rounded-md p-2.5 select-all">
                {card.content}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Componente integrado completo de Estación 1:
 * Incluye el Kit de Identidad Visual colapsable arriba + la Factoría Social Multi-Ángulo.
 */
export function Station1BrandAndSocial(props: Station1BrandAndSocialProps) {
  return (
    <div className="space-y-4">
      <BrandKitHeaderBlock
        diffLocale={props.diffLocale}
        onCopied={props.onCopied}
        onCopyError={props.onCopyError}
      />
      <SocialDiffusionFactory {...props} />
    </div>
  );
}

export default Station1BrandAndSocial;
