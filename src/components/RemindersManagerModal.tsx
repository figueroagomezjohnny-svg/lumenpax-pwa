"use client";

import React, { useState, useEffect, useRef } from "react";
import { Bell, X, Smartphone, Volume2 } from "lucide-react";
import PrayerReminders from "@/components/PrayerReminders";
import {
  triggerNotification,
  requestNotificationPermission,
  getNotificationPermission,
  isIOS,
  isIOSStandalone,
} from "@/lib/PrayerReminders";
import { useScrollLock } from "@/lib/scrollLock";
import { useLocaleDict } from "@/components/DictionaryProvider";

interface RemindersManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale?: string;
  dict?: Record<string, Record<string, string>>;
}

export default function RemindersManagerModal({
  isOpen,
  onClose,
  locale = "es",
  dict,
}: RemindersManagerModalProps) {
  useScrollLock(isOpen);
  const { dict: ctxDict } = useLocaleDict();
  const rDict = dict?.Reminders || ctxDict.Reminders || {};
  const aDict = dict?.Accessibility || ctxDict.Accessibility || {};
  const [testSent, setTestSent] = useState(false);
  const testTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (testTimerRef.current) {
        clearTimeout(testTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const isIPhoneBrowser = isIOS() && !isIOSStandalone();

  const handleTestNotification = async () => {
    let perm = getNotificationPermission();
    if (perm !== "granted") {
      perm = await requestNotificationPermission();
    }
    const success = await triggerNotification(
      rDict.test_notif_title || "LumenPax — Mi Regla de Oración",
      rDict.test_notif_body || "Tu regla de oración está activa y en paz. ¡Que Dios te bendiga!",
      `/${locale}`
    );
    if (success) {
      setTestSent(true);
      if (testTimerRef.current) clearTimeout(testTimerRef.current);
      testTimerRef.current = setTimeout(() => setTestSent(false), 2500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200 overscroll-contain"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-xl bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] rounded-3xl p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl relative overflow-hidden overscroll-contain flex flex-col max-h-[88dvh] animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div className="flex items-start justify-between gap-3 w-full pb-4 border-b border-[#D6CFC2] dark:border-zinc-800 relative z-10">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0">
              <Bell size={20} />
            </div>
            <div className="min-w-0">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                {rDict.rule_title || "Mi Regla de Oración"}
              </h2>
              <p className="text-sm text-[#4A463F] dark:text-[#D4D4D8] font-serif">
                {rDict.rule_subtitle || "Configura tus avisos de la mañana, compromisos activos y oración de la noche."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
            aria-label={aDict.close_dialog || "Cerrar"}
          >
            <X size={18} />
          </button>
        </div>

        {/* Panel de 3 tarjetas: Mi Regla de Oración */}
        <div className="flex-1 overflow-y-auto overscroll-contain py-4 scrollbar-hide">
          <PrayerReminders locale={locale} onNavigate={onClose} />
        </div>

        {/* Aviso de iPhone */}
        {isIPhoneBrowser && (
          <div className="p-2.5 rounded-xl bg-[#D4AF37]/10 border border-[#78530D]/25 dark:border-[#D4AF37]/25 text-xs font-serif text-[#4A463F] dark:text-[#D4D4D8] flex items-start gap-2 mb-3">
            <Smartphone size={14} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
            <span>
              {rDict.iphone_notice || "En iPhone (Safari): para recibir alertas con pantalla bloqueada, agrega LumenPax a tu pantalla de inicio desde el botón Compartir."}
            </span>
          </div>
        )}

        {/* Pie: Probar notificación */}
        <div className="pt-3 border-t border-[#D6CFC2] dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleTestNotification}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 text-sm font-serif font-medium transition-colors cursor-pointer"
          >
            <Volume2 size={15} className="shrink-0" />
            <span>{testSent ? (rDict.test_sent || "¡Aviso enviado!") : (rDict.test_notification || "Probar aviso")}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold text-xs uppercase tracking-wider transition-transform active:scale-95 cursor-pointer inline-flex items-center justify-center text-center"
          >
            {rDict.ready_btn || dict?.Saints?.back || "Listo"}
          </button>
        </div>
      </div>
    </div>
  );
}
