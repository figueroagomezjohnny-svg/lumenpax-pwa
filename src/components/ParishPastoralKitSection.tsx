"use client";

import React, { useState, useEffect } from "react";
import { Church, QrCode as QrIcon, Share2, Copy, Check, Printer, X } from "lucide-react";
import LiturgicalQrCode from "@/components/LiturgicalQrCode";
import { useModalBackNavigation } from "@/hooks/useModalBackNavigation";
import { useScrollLock } from "@/lib/scrollLock";

interface ParishPastoralKitSectionProps {
  locale?: string;
}

export default function ParishPastoralKitSection({
  locale = "es",
}: ParishPastoralKitSectionProps) {
  const [parishName, setParishName] = useState<string>("Parroquia San José");
  const [priestName, setPriestName] = useState<string>("Pbro. Miguel");
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [showPosterModal, setShowPosterModal] = useState<boolean>(false);
  const [origin] = useState<string>(() =>
    typeof window !== "undefined" && window.location.origin
      ? window.location.origin
      : "https://www.lumenpax.org"
  );

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const savedParish = localStorage.getItem("lumenpax_pastoral_parish_name");
        const savedPriest = localStorage.getItem("lumenpax_pastoral_priest_name");
        if (savedParish) setParishName(savedParish);
        if (savedPriest) setPriestName(savedPriest);
      } catch {}
    });
  }, []);

  const handleParishChange = (val: string) => {
    setParishName(val);
    try {
      localStorage.setItem("lumenpax_pastoral_parish_name", val);
    } catch {}
  };

  const handlePriestChange = (val: string) => {
    setPriestName(val);
    try {
      localStorage.setItem("lumenpax_pastoral_priest_name", val);
    } catch {}
  };

  const cleanParish = parishName.trim() || "Nuestra Parroquia";
  const cleanPriest = priestName.trim() || "Pbro.";

  const inviteUrl = `${origin}/${locale}?origen=parroquia&parroquia=${encodeURIComponent(cleanParish)}&sacerdote=${encodeURIComponent(cleanPriest)}`;

  const whatsappMessage = `Paz y bien, hermanos. Desde nuestra comunidad de ${cleanParish}, ${cleanPriest ? `junto a ${cleanPriest}, ` : ""}los invitamos a unirse a LumenPax, nuestro santuario de oración diaria católica. Pueden ingresar libremente y orar en comunión desde este enlace: ${inviteUrl}`;

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(inviteUrl)
        .then(() => {
          setCopiedLink(true);
          setTimeout(() => setCopiedLink(false), 2500);
        })
        .catch(() => {});
    }
  };

  const handleShareWhatsapp = () => {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      <section className="bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37] rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6 transition-colors">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-90" />

        {/* Cabecera */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
              <Church size={22} className="text-[#D4AF37]" />
            </div>
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-0.5 rounded-full border border-[#D4AF37]/30 inline-block">
                100% Gratuito y Libre
              </span>
            </div>
          </div>
          <span className="text-xs font-serif italic text-zinc-500 dark:text-zinc-400">
            Ministerio Sacerdotal y Diocesano
          </span>
        </div>

        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#18181B] dark:text-[#F4F4F5] mb-2">
            Kit Pastoral Exclusivo para Sacerdotes, Parroquias y Diócesis
          </h2>
          <p className="text-base text-[#27272A] dark:text-[#D4D4D8] leading-relaxed font-serif">
            Genera al instante un enlace fraterno para los grupos de WhatsApp de tu parroquia y un afiche sagrado imprimible con Código QR personalizado para fijar en la cartelera del templo. Tus feligreses recibirán una acogida eclesial comunitaria al ingresar.
          </p>
        </div>

        {/* GENERADOR DIRECTO PASTORAL */}
        <div className="p-5 sm:p-6 rounded-xl bg-white/70 dark:bg-[#121214]/70 border border-[#D6CFC2] dark:border-[#27272A] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block mb-1.5">
                Nombre de la Parroquia o Diócesis
              </label>
              <input
                type="text"
                placeholder="Ej. Parroquia San José"
                value={parishName}
                onChange={(e) => handleParishChange(e.target.value)}
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm text-zinc-900 dark:text-zinc-100 font-sans focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="text-xs uppercase font-bold tracking-wider text-zinc-600 dark:text-zinc-400 block mb-1.5">
                Nombre Pastoral del Sacerdote / Párroco
              </label>
              <input
                type="text"
                placeholder="Ej. Pbro. Miguel Rodríguez"
                value={priestName}
                onChange={(e) => handlePriestChange(e.target.value)}
                className="w-full py-2.5 px-3.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1c1f] text-sm text-zinc-900 dark:text-zinc-100 font-sans focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          {/* Enlace generado */}
          <div className="space-y-1.5 pt-1">
            <span className="text-[11px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] block">
              Enlace Pastoral de tu Parroquia:
            </span>
            <div className="p-3 rounded-xl bg-black/5 dark:bg-black/40 border border-black/10 dark:border-white/5 font-mono text-xs text-zinc-800 dark:text-zinc-200 truncate select-all">
              {inviteUrl}
            </div>
          </div>

          {/* Botones de Acción */}
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={handleCopyLink}
              className="py-3 px-4 rounded-xl border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50 bg-black/5 dark:bg-white/5 text-zinc-800 dark:text-zinc-200 hover:text-black dark:hover:text-white transition-all text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
            >
              {copiedLink ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
              <span>{copiedLink ? "Enlace Copiado" : "Copiar Enlace"}</span>
            </button>

            <button
              type="button"
              onClick={handleShareWhatsapp}
              className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-all text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
            >
              <Share2 size={14} />
              <span>Enviar por WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPosterModal(true)}
              className="py-3 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-md active:scale-95"
            >
              <QrIcon size={14} />
              <span>Ver Cartelera Imprimible</span>
            </button>
          </div>
        </div>
      </section>

      {/* MODAL DE CARTELERA PARROQUIAL IMPRIMIBLE */}
      {showPosterModal && (
        <ParishPrintablePosterModal
          parishName={cleanParish}
          priestName={cleanPriest}
          inviteUrl={inviteUrl}
          onClose={() => setShowPosterModal(false)}
        />
      )}
    </>
  );
}

function ParishPrintablePosterModal({
  parishName,
  priestName,
  inviteUrl,
  onClose,
}: {
  parishName: string;
  priestName: string;
  inviteUrl: string;
  onClose: () => void;
}) {
  const { handleClose } = useModalBackNavigation(true, onClose, "modal-parish-poster");
  useScrollLock(true);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      {/* Estilos para impresión limpia sin navbar ni controles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-parish-poster, #printable-parish-poster * {
            visibility: visible;
          }
          #printable-parish-poster {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto;
            margin: 0;
            padding: 2.5cm;
            background: white !important;
            color: #121214 !important;
            box-shadow: none !important;
            border: 2px solid #D4AF37 !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="relative w-full max-w-lg bg-[#FDFBF7] text-[#121214] rounded-3xl border-2 border-[#D4AF37] shadow-2xl p-6 sm:p-8 flex flex-col items-center text-center space-y-6 max-h-[92vh] overflow-y-auto">
        {/* Botón de cierre en pantalla */}
        <button
          type="button"
          onClick={handleClose}
          className="no-print absolute top-4 right-4 p-2 rounded-full bg-black/5 hover:bg-black/10 text-zinc-700 transition-colors cursor-pointer"
          aria-label="Cerrar afiche"
        >
          <X size={20} />
        </button>

        {/* CONTENEDOR SACRO IMPRIMIBLE */}
        <div id="printable-parish-poster" className="w-full flex flex-col items-center space-y-5">
          {/* Cruz Litúrgica */}
          <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] flex items-center justify-center text-[#78540B] bg-[#D4AF37]/15">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <rect x="10" y="2" width="4" height="20" rx="1" />
              <rect x="4" y="7" width="16" height="4" rx="1" />
            </svg>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] sm:text-xs uppercase font-serif tracking-[0.2em] text-[#78540B] font-bold block">
              Santuario de Oración Diaria LumenPax
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#18181B] leading-tight">
              {parishName}
            </h1>
            {priestName && (
              <p className="text-sm font-serif italic text-zinc-700">
                Acompañados pastoralmente por {priestName}
              </p>
            )}
          </div>

          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-1" />

          {/* Código QR Litúrgico de alta legibilidad */}
          <div className="my-2 p-3 bg-white rounded-2xl border-2 border-[#D4AF37] shadow-md">
            <LiturgicalQrCode
              value={inviteUrl}
              label="Escanea con la cámara de tu móvil"
            />
          </div>

          {/* Texto de llamado a la feligresía */}
          <div className="max-w-sm space-y-2">
            <p className="font-serif text-sm sm:text-base text-zinc-800 leading-relaxed font-medium">
              &quot;Donde dos o tres se reúnen en mi nombre, allí estoy yo en medio de ellos.&quot;
            </p>
            <p className="text-xs text-zinc-600 leading-relaxed font-sans">
              Apunta la cámara de tu teléfono móvil hacia este código para unirte a nuestro santuario de oración diaria, ofrecer intenciones y rezar el Santo Rosario en comunión con nuestra comunidad parroquial.
            </p>
          </div>

          <div className="pt-2 text-[10px] text-zinc-500 font-sans uppercase tracking-widest">
            Acceso 100% Libre y Gratuito • www.lumenpax.org
          </div>
        </div>

        {/* Botones de acción en pantalla (no se imprimen) */}
        <div className="no-print pt-2 flex flex-col sm:flex-row items-center gap-3 w-full">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 w-full py-3 px-5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer size={16} />
            <span>Imprimir Cartelera (PDF / Impresora)</span>
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="py-3 px-5 rounded-xl border border-black/10 hover:bg-black/5 text-zinc-700 font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
