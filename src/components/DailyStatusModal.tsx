"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { X, Download, Share2, Flame, Church, Users, Check, AlertCircle } from "lucide-react";
import type { DailyLiturgy } from "@/lib/liturgy";

export type DailyStatusMode = "cirio" | "evangelio" | "comunidad";

export interface DailyStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: string;
  liturgy?: DailyLiturgy | null;
  candle?: {
    isLit: boolean;
    intention?: string;
    expiresAt?: string;
  } | null;
  dict?: Record<string, Record<string, string>>;
}

export default function DailyStatusModal({
  isOpen,
  onClose,
  locale,
  liturgy: initialLiturgy,
  candle: initialCandle,
  dict,
}: DailyStatusModalProps) {
  const [liturgy, setLiturgy] = useState<DailyLiturgy | null>(initialLiturgy || null);
  const [candle, setCandle] = useState<DailyStatusModalProps["candle"]>(initialCandle || null);
  const [mode, setMode] = useState<DailyStatusMode>(initialCandle?.isLit ? "cirio" : "evangelio");
  const [isGenerating, setIsGenerating] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Diccionario y textos litúrgicos
  const d = dict?.Altar || {};
  const modalTitle = d.daily_status_title || "Estado del Día (9:16)";
  const modalSubtitle = d.daily_status_subtitle || "Historias y Estados para WhatsApp, Instagram y Redes Sociales";
  const labelCandle = d.daily_status_mode_candle || "Mi Cirio en Oración";
  const labelGospel = d.daily_status_mode_gospel || "Palabra y Pausa";
  const labelCommunity = d.daily_status_mode_community || "Cadena de Oración";
  const labelDownload = d.daily_status_download || "Descargar para Estado (9:16)";
  const labelShare = d.daily_status_share || "Compartir en Redes";
  const labelCopied = d.daily_status_copied || "¡Imagen descargada y lista para compartir!";

  // Llamados a la acción del pie de conversión
  const ctaLine1 = d.daily_status_cta_line1 || "🕯️ ENCIENDE TU CIRIO O REZA EL ROSARIO EN AUDIO";
  const ctaLine2 = d.daily_status_cta_line2 || "Gratis, sin cuentas y sin anuncios en:";

  // Cargar datos locales / fallback si no vinieron en props
  useEffect(() => {
    if (!isOpen) return;

    // 1. Liturgia
    if (!liturgy) {
      fetch(`/api/liturgy?locale=${encodeURIComponent(locale)}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data) setLiturgy(data);
        })
        .catch(() => {});
    }

    // 2. Cirio (determina también el modo por defecto)
    if (!candle && typeof window !== "undefined") {
      queueMicrotask(() => {
        try {
          const savedIntentions = localStorage.getItem("lumenpax_intentions");
          let activeIntention = "";
          let isLit = false;
          if (savedIntentions) {
            const parsed = JSON.parse(savedIntentions);
            const c = parsed.find((item: { type: string; title?: string; text?: string; expiresAt?: string; date?: string }) => item.type === "cirio");
            if (c) {
              activeIntention = c.text || c.title || "";
              if (c.expiresAt) {
                isLit = new Date() < new Date(c.expiresAt);
              } else if (c.date) {
                const exp = new Date(new Date(c.date).getTime() + 9 * 24 * 60 * 60 * 1000);
                isLit = new Date() < exp;
              }
            }
          }
          setCandle({
            isLit,
            intention: activeIntention,
          });
          if (isLit) {
            setMode("cirio");
          }
        } catch {}
      });
    } else if (candle?.isLit) {
      queueMicrotask(() => {
        setMode("cirio");
      });
    }
  }, [isOpen, liturgy, candle, locale]);

  // Manejo de tecla Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // Función de ajuste tipográfico multilínea (word-wrap) para Canvas
  const wrapText = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      text: string,
      x: number,
      y: number,
      maxWidth: number,
      lineHeight: number,
      maxLines = 10
    ): number => {
      const words = text.split(" ");
      let line = "";
      let currentY = y;
      let lineCount = 0;

      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + " ";
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        if (testWidth > maxWidth && n > 0) {
          ctx.fillText(line.trim(), x, currentY);
          line = words[n] + " ";
          currentY += lineHeight;
          lineCount++;
          if (lineCount >= maxLines - 1 && n < words.length - 1) {
            line += words.slice(n + 1).join(" ");
            while (ctx.measureText(line + "...").width > maxWidth && line.length > 0) {
              line = line.substring(0, line.length - 1);
            }
            line = line.trim() + "...";
            ctx.fillText(line, x, currentY);
            return currentY + lineHeight;
          }
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line.trim(), x, currentY);
      return currentY + lineHeight;
    },
    []
  );

  // Renderizador principal del Canvas (1080 x 2400 px, 9:16 vertical clásico editorial)
  const drawCanvas = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 1080;
    const height = 2400;
    canvas.width = width;
    canvas.height = height;

    // Asegurar carga de fuentes del sistema
    if (typeof document !== "undefined" && "fonts" in document) {
      try {
        await document.fonts.ready;
      } catch {}
    }

    // 1. Fondo pizarra profundo (#121214) con viñeteado sutil de imprenta
    ctx.fillStyle = "#121214";
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    const vignette = ctx.createRadialGradient(width / 2, height / 2, 400, width / 2, height / 2, 1300);
    vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
    vignette.addColorStop(1, "rgba(0, 0, 0, 0.55)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    // 2. Doble marco perimetral fino de imprenta clásica en bronce litúrgico (#D4AF37)
    ctx.save();
    // Filete exterior fino (2px)
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(48, 48, width - 96, height - 96);

    // Filete interior delicado (1px)
    ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
    ctx.lineWidth = 1;
    ctx.strokeRect(62, 62, width - 124, height - 124);

    // Ornamentos geométricos en las 4 esquinas
    const drawCornerCross = (cx: number, cy: number) => {
      ctx.save();
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      // Pequeño rombo / cruz de imprenta
      ctx.moveTo(cx - 10, cy);
      ctx.lineTo(cx + 10, cy);
      ctx.moveTo(cx, cy - 10);
      ctx.lineTo(cx, cy + 10);
      ctx.stroke();
      ctx.restore();
    };
    drawCornerCross(86, 86);
    drawCornerCross(width - 86, 86);
    drawCornerCross(86, height - 86);
    drawCornerCross(width - 86, height - 86);
    ctx.restore();

    // 3. Zona superior: Debajo de los 300px libres de interfaz (historias/estados)
    // Dibujo de la Cruz Vectorial minimalista de LumenPax en trazo fino (#D4AF37)
    const crossCenterX = 540;
    const crossTopY = 340;
    const crossBottomY = 440;
    const crossBeamY = 372;
    const crossLeftX = 502;
    const crossRightX = 578;

    ctx.save();
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "square";
    ctx.beginPath();
    // Vástago vertical
    ctx.moveTo(crossCenterX, crossTopY);
    ctx.lineTo(crossCenterX, crossBottomY);
    // Travesaño horizontal
    ctx.moveTo(crossLeftX, crossBeamY);
    ctx.lineTo(crossRightX, crossBeamY);
    ctx.stroke();

    // Nimbo geométrico sutil en la intersección
    ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(crossCenterX, crossBeamY, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Subtítulo de categoría de la plantilla
    const dateStr = liturgy?.formattedDate || new Date().toLocaleDateString(locale, { dateStyle: "full" });

    // ==========================================
    // MODO A: CIRIO EN ORACIÓN ("Mi Cirio en Oración")
    // ==========================================
    if (mode === "cirio") {
      const isLit = candle?.isLit;
      const intention = candle?.intention;

      // Resplandor cálido de fondo
      ctx.save();
      const fireGlow = ctx.createRadialGradient(540, 820, 20, 540, 820, 500);
      fireGlow.addColorStop(0, "rgba(212, 175, 55, 0.22)");
      fireGlow.addColorStop(1, "rgba(18, 18, 20, 0)");
      ctx.fillStyle = fireGlow;
      ctx.fillRect(48, 48, width - 96, 1200);
      ctx.restore();

      // Cabecera litúrgica
      ctx.save();
      ctx.font = "bold 24px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.letterSpacing = "6px";
      ctx.fillStyle = "#D4AF37";
      ctx.textAlign = "center";
      ctx.fillText("CIRIO DEL ALTAR • VIGILIA DE FE", 540, 490);

      ctx.font = "28px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.letterSpacing = "1px";
      ctx.fillStyle = "#D4D4D8";
      ctx.fillText(dateStr, 540, 535);

      // Separador geométrico fino en bronce
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(380, 575);
      ctx.lineTo(700, 575);
      ctx.stroke();
      ctx.restore();

      // Sección central editorial
      ctx.save();
      ctx.textAlign = "center";

      if (isLit && intention) {
        ctx.font = "bold 32px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.letterSpacing = "5px";
        ctx.fillStyle = "#D4AF37";
        ctx.fillText("EN ORACIÓN CONSTANTE POR:", 540, 760);

        ctx.font = 'italic 52px "Cormorant Garamond", Georgia, serif';
        ctx.fillStyle = "#F4F4F5";
        const nextY = wrapText(ctx, `«${intention}»`, 540, 860, 840, 78, 6);

        // Separador fino
        ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(420, nextY + 40);
        ctx.lineTo(660, nextY + 40);
        ctx.stroke();

        // Invitación fraterna a unirse
        ctx.font = '34px "Cormorant Garamond", Georgia, serif';
        ctx.fillStyle = "#D4D4D8";
        wrapText(
          ctx,
          "Tengo esta llama encendida en mi Altar. Acompáñame elevando una plegaria a Dios o encendiendo tu cirio en comunión espiritual.",
          540,
          nextY + 110,
          820,
          56,
          4
        );
      } else {
        ctx.font = "bold 32px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.letterSpacing = "5px";
        ctx.fillStyle = "#D4AF37";
        ctx.fillText("VIGILIA Y PAZ EN EL HOGAR", 540, 760);

        ctx.font = 'italic 48px "Cormorant Garamond", Georgia, serif';
        ctx.fillStyle = "#F4F4F5";
        const nextY = wrapText(
          ctx,
          "«En este día elevo una plegaria al Señor por la salud de los enfermos, la paz de las familias y la fortaleza de quienes sufren.»",
          540,
          860,
          840,
          74,
          6
        );

        ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(420, nextY + 40);
        ctx.lineTo(660, nextY + 40);
        ctx.stroke();

        ctx.font = '34px "Cormorant Garamond", Georgia, serif';
        ctx.fillStyle = "#D4D4D8";
        wrapText(
          ctx,
          "Únete a esta oración desde tu propio hogar encendiendo una llama perpetua en el santuario digital.",
          540,
          nextY + 110,
          820,
          56,
          4
        );
      }
      ctx.restore();
    }

    // ==========================================
    // MODO B: EVANGELIO ("Palabra y Pausa del Día")
    // ==========================================
    if (mode === "evangelio") {
      const colorHex = liturgy?.hex || "#10B981";

      // Halo sutil superior con el color litúrgico oficial
      ctx.save();
      const haloGrad = ctx.createRadialGradient(540, 420, 40, 540, 420, 650);
      haloGrad.addColorStop(0, `${colorHex}40`);
      haloGrad.addColorStop(0.6, `${colorHex}15`);
      haloGrad.addColorStop(1, "rgba(18, 18, 20, 0)");
      ctx.fillStyle = haloGrad;
      ctx.fillRect(48, 48, width - 96, 1100);
      ctx.restore();

      // Cabecera litúrgica
      ctx.save();
      const seasonText = (liturgy?.seasonName || "TIEMPO ORDINARIO").toUpperCase();
      const colorText = (liturgy?.colorName?.[locale] || liturgy?.colorName?.es || "VERDE").toUpperCase();

      ctx.font = "bold 24px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.letterSpacing = "6px";
      ctx.fillStyle = "#D4AF37";
      ctx.textAlign = "center";
      ctx.fillText(`${seasonText} • COLOR ${colorText}`, 540, 490);

      ctx.font = "28px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillStyle = "#D4D4D8";
      ctx.fillText(dateStr, 540, 535);

      // Separador fino en bronce
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(380, 575);
      ctx.lineTo(700, 575);
      ctx.stroke();
      ctx.restore();

      // Texto de la Meditación / Cita del Evangelio
      const quoteText =
        liturgy?.spiritualAdvice?.[locale] ||
        liturgy?.theologicalMeaning?.[locale] ||
        liturgy?.celebrationTitle ||
        "«Yo soy el camino, la verdad y la vida; nadie viene al Padre sino por mí.» (Jn 14, 6)";

      ctx.save();
      ctx.textAlign = "center";
      ctx.font = "bold 32px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.letterSpacing = "5px";
      ctx.fillStyle = "#D4AF37";
      ctx.fillText("PALABRA DE DIOS • PAUSA DE PAZ", 540, 750);

      ctx.font = 'italic 50px "Cormorant Garamond", Georgia, serif';
      ctx.fillStyle = "#F4F4F5";
      const nextY = wrapText(ctx, `«${quoteText}»`, 540, 850, 840, 78, 6);

      // Celebración o memoria litúrgica si existe
      if (liturgy?.celebrationTitle) {
        ctx.font = 'bold 30px "Cormorant Garamond", Georgia, serif';
        ctx.fillStyle = "#D4AF37";
        wrapText(ctx, liturgy.celebrationTitle, 540, nextY + 30, 820, 46, 2);
      }

      // Separador fino
      ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(420, nextY + 90);
      ctx.lineTo(660, nextY + 90);
      ctx.stroke();

      // Invitación a la pausa y oración coral
      ctx.font = '34px "Cormorant Garamond", Georgia, serif';
      ctx.fillStyle = "#D4D4D8";
      wrapText(
        ctx,
        "Haz una pausa de 3 minutos en tu jornada. Escucha la lectura del día y reza el Santo Rosario con audio coral continuo en recogimiento espiritual.",
        540,
        nextY + 160,
        820,
        56,
        4
      );
      ctx.restore();
    }

    // ==========================================
    // MODO C: CADENA DE ORACIÓN ("Cadena de Oración")
    // ==========================================
    if (mode === "comunidad") {
      ctx.save();
      ctx.font = "bold 24px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.letterSpacing = "6px";
      ctx.fillStyle = "#D4AF37";
      ctx.textAlign = "center";
      ctx.fillText("CADENA DE ORACIÓN • COMUNIÓN CATÓLICA", 540, 490);

      ctx.font = "28px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillStyle = "#D4D4D8";
      ctx.fillText(dateStr, 540, 535);

      // Separador fino en bronce
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(380, 575);
      ctx.lineTo(700, 575);
      ctx.stroke();
      ctx.restore();

      // Promesa Evangélica Central
      ctx.save();
      ctx.textAlign = "center";
      ctx.font = "bold 32px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.letterSpacing = "5px";
      ctx.fillStyle = "#D4AF37";
      ctx.fillText("NINGUNA PLEGARIA QUEDA EN EL OLVIDO", 540, 750);

      ctx.font = 'italic 50px "Cormorant Garamond", Georgia, serif';
      ctx.fillStyle = "#F4F4F5";
      const nextY = wrapText(
        ctx,
        "«Donde dos o tres se reúnen en mi nombre, allí estoy yo en medio de ellos.» (Mt 18, 20)",
        540,
        860,
        840,
        78,
        5
      );

      // Separador fino
      ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(420, nextY + 50);
      ctx.lineTo(660, nextY + 50);
      ctx.stroke();

      // Invitación fraterna a encender cirio gratuito o pedir por la familia
      ctx.font = '34px "Cormorant Garamond", Georgia, serif';
      ctx.fillStyle = "#D4D4D8";
      wrapText(
        ctx,
        "¿Tienes un enfermo o una intención urgente en tu familia? Puedes encender un cirio de 7 días sin costo y unirte a miles de fieles que rezan unos por otros en el santuario digital.",
        540,
        nextY + 120,
        820,
        56,
        5
      );
      ctx.restore();
    }

    // ==========================================
    // PIE DE CONVERSIÓN ("PUENTE PARA NUEVOS CATÓLICOS")
    // Visible y destacado en las 3 plantillas
    // ==========================================
    const cardX = 90;
    const cardY = 1860;
    const cardW = 900;
    const cardH = 340;
    const cardR = 28;

    ctx.save();
    // Fondo de la tarjeta en #18181B con borde litúrgico #D4AF37
    ctx.fillStyle = "#18181B";
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, cardR);
    ctx.fill();
    ctx.stroke();

    // Línea 1 (Dorado #D4AF37, bold, mayúsculas con espaciado)
    ctx.font = "bold 28px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.letterSpacing = "2px";
    ctx.fillStyle = "#D4AF37";
    ctx.textAlign = "center";
    ctx.fillText(ctaLine1, 540, cardY + 75);

    // Separador fino interior
    ctx.strokeStyle = "rgba(212, 175, 55, 0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(320, cardY + 115);
    ctx.lineTo(760, cardY + 115);
    ctx.stroke();

    // Línea 2 (Blanco marfil #F4F4F5)
    ctx.font = '30px "Cormorant Garamond", Georgia, serif';
    ctx.letterSpacing = "0.5px";
    ctx.fillStyle = "#F4F4F5";
    ctx.fillText(ctaLine2, 540, cardY + 165);

    // Línea 3 (Grande, tracking amplio, oro puro #D4AF37)
    ctx.font = "bold 58px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.letterSpacing = "8px";
    ctx.fillStyle = "#D4AF37";
    ctx.fillText("LUMENPAX.COM", 540, cardY + 255);

    // Leyenda de cierre al pie
    ctx.font = "bold 18px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.letterSpacing = "4px";
    ctx.fillStyle = "#71717A";
    ctx.fillText("✝ ALTAR LITÚRGICO DIGITAL DE LA IGLESIA CATÓLICA", 540, height - 110);
    ctx.restore();
  }, [mode, liturgy, candle, locale, ctaLine1, ctaLine2, wrapText]);

  // Dibujar al abrir o cambiar de modo
  useEffect(() => {
    if (isOpen) {
      drawCanvas();
    }
  }, [isOpen, mode, drawCanvas]);

  // Descarga del archivo PNG 9:16
  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const dataUrl = canvas.toDataURL("image/png");
      const todayISO = new Date().toISOString().slice(0, 10);
      const link = document.createElement("a");
      link.download = `lumenpax-estado-${todayISO}.png`;
      link.href = dataUrl;
      link.click();

      setFeedback({ type: "success", text: labelCopied });
      setTimeout(() => setFeedback(null), 4000);
    } catch {
      setFeedback({ type: "error", text: "No se pudo generar la imagen para descargar." });
    }
  };

  // Compartir mediante Web Share API
  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsGenerating(true);
    setFeedback(null);

    try {
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("Error al convertir imagen.");

      const todayISO = new Date().toISOString().slice(0, 10);
      const file = new File([blob], `lumenpax-estado-${todayISO}.png`, { type: "image/png" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "LumenPax · Altar Digital",
          text: "Te comparto este momento de oración desde LumenPax.com",
        });
        setFeedback({ type: "success", text: labelCopied });
      } else {
        // Fallback a descarga directa
        handleDownload();
      }
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") {
        handleDownload();
      }
    } finally {
      setIsGenerating(false);
      setTimeout(() => setFeedback(null), 4000);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-status-modal-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[92vh] flex flex-col rounded-2xl sm:rounded-3xl bg-[#18181B] text-[#F4F4F5] border border-[#D4AF37]/45 shadow-2xl overflow-hidden transition-all"
        onClick={(e) => e.stopPropagation()}
        style={{
          boxShadow: "0 25px 60px rgba(0,0,0,0.65), 0 0 35px rgba(212,175,55,0.25)",
        }}
      >
        {/* Barra superior en oro litúrgico */}
        <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-90" />

        {/* Encabezado del modal */}
        <div className="p-4 sm:p-5 pb-3 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
              <Flame size={18} className="text-[#D4AF37]" />
            </div>
            <div>
              <h3 id="daily-status-modal-title" className="font-serif text-lg sm:text-xl font-bold text-[#F4F4F5] leading-tight">
                {modalTitle}
              </h3>
              <p className="text-[11px] text-[#A1A1AA]">{modalSubtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Selector superior de los 3 modos orientados a atraer nuevos fieles */}
        <div className="px-4 sm:px-5 pt-3 pb-2">
          <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-black/40 border border-white/10">
            {/* Opción 1: Mi Cirio en Oración */}
            <button
              type="button"
              onClick={() => setMode("cirio")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                mode === "cirio"
                  ? "bg-[#D4AF37] text-[#121214] font-bold shadow-sm"
                  : "text-zinc-300 hover:text-[#F4F4F5] hover:bg-white/5"
              }`}
            >
              <Flame size={14} className={mode === "cirio" ? "text-[#121214]" : "text-[#D4AF37]"} />
              <span className="truncate">{labelCandle}</span>
            </button>

            {/* Opción 2: Palabra y Pausa */}
            <button
              type="button"
              onClick={() => setMode("evangelio")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                mode === "evangelio"
                  ? "bg-[#D4AF37] text-[#121214] font-bold shadow-sm"
                  : "text-zinc-300 hover:text-[#F4F4F5] hover:bg-white/5"
              }`}
            >
              <Church size={14} className={mode === "evangelio" ? "text-[#121214]" : "text-[#D4AF37]"} />
              <span className="truncate">{labelGospel}</span>
            </button>

            {/* Opción 3: Cadena de Oración */}
            <button
              type="button"
              onClick={() => setMode("comunidad")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                mode === "comunidad"
                  ? "bg-[#D4AF37] text-[#121214] font-bold shadow-sm"
                  : "text-zinc-300 hover:text-[#F4F4F5] hover:bg-white/5"
              }`}
            >
              <Users size={14} className={mode === "comunidad" ? "text-[#121214]" : "text-[#D4AF37]"} />
              <span className="truncate">{labelCommunity}</span>
            </button>
          </div>
        </div>

        {/* Previsualización en pantalla del Canvas (1080x2400) */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-2 flex flex-col items-center justify-center min-h-[280px]">
          <canvas
            ref={canvasRef}
            width={1080}
            height={2400}
            className="w-auto max-h-[46vh] sm:max-h-[50vh] aspect-[9/20] rounded-xl shadow-2xl border border-[#D4AF37]/35 bg-[#121214] mx-auto object-contain block transition-all"
          />
        </div>

        {/* Mensaje de feedback / confirmación */}
        {feedback && (
          <div
            className={`mx-4 sm:mx-6 my-1 p-2.5 rounded-xl text-xs flex items-center gap-2 ${
              feedback.type === "success"
                ? "bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37]"
                : "bg-red-500/15 border border-red-500/40 text-red-300"
            }`}
          >
            {feedback.type === "success" ? <Check size={14} /> : <AlertCircle size={14} />}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Botones inferiores de acción centrados */}
        <div className="p-4 sm:p-5 pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-[#F4F4F5] font-bold text-xs uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <Download size={16} className="text-[#D4AF37]" />
            <span>{labelDownload}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            disabled={isGenerating}
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold text-xs uppercase tracking-wider transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <Share2 size={16} />
            <span>{labelShare}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
