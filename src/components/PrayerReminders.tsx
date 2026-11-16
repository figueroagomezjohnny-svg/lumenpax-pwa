"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sun, Moon, Clock, Calendar, ArrowRight, Flame, Check } from "lucide-react";
import {
  type PrayerReminder,
  getReminders,
  addOrUpdateReminder,
  toggleReminder,
  updateReminderTime,
  calculateReminderProgress,
  getTodayDateString,
  requestNotificationPermission,
  getNotificationPermission,
  REMINDERS_CHANGED_EVENT,
} from "@/lib/PrayerReminders";
import { useDevotionalState } from "@/hooks/useDevotionalState";
import {
  DEVOTIONAL_STATE_EVENT,
  getLocalizedNovenaSaintName,
  getMysteryNumberFromStep,
  getNovenaDailyProgress,
  sanitizeIntentionTitle,
  sanitizeNovenaTitle,
} from "@/lib/devotionalState";
import { useLocaleDict } from "@/components/DictionaryProvider";

interface PrayerRemindersProps {
  locale?: string;
  onNavigate?: () => void;
}

function exportMorningPrayerIcs(timeHHMM: string = "07:00", summaryText: string = "LumenPax — Oración de la Mañana") {
  if (typeof window === "undefined") return;
  const [hStr, mStr] = (timeHHMM || "07:00").split(":");
  const hour = parseInt(hStr || "7", 10);
  const minute = parseInt(mStr || "0", 10);

  const now = new Date();
  const eventDate = new Date(now);
  eventDate.setHours(isNaN(hour) ? 7 : hour, isNaN(minute) ? 0 : minute, 0, 0);
  if (eventDate.getTime() <= now.getTime()) {
    eventDate.setDate(eventDate.getDate() + 1);
  }

  const endDate = new Date(eventDate.getTime() + 15 * 60 * 1000);
  const formatIcsTime = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  const summary = summaryText;
  const description =
    "LumenPax — Catholic Digital Sanctuary (https://www.lumenpax.org).";

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//LumenPax//Mi Regla de Oracion//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:lumenpax-morning-${Date.now()}@lumenpax.org`,
    `DTSTAMP:${formatIcsTime(now)}`,
    `DTSTART:${formatIcsTime(eventDate)}`,
    `DTEND:${formatIcsTime(endDate)}`,
    "RRULE:FREQ=DAILY;INTERVAL=1",
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    "URL:https://www.lumenpax.org",
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-PT5M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${summary}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "lumenpax-oracion-manana.ics");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function PrayerReminders({ locale = "es", onNavigate }: PrayerRemindersProps) {
  const { dict } = useLocaleDict();
  const rDict = dict.Reminders || {};
  const dDict = dict.Devocionario || {};
  const { activeRosary, activeNovena, refresh: refreshDevotionalState } = useDevotionalState();
  const [reminders, setReminders] = useState<PrayerReminder[]>([]);
  const [icsExported, setIcsExported] = useState(false);

  useEffect(() => {
    const syncFromStorage = () => {
      setReminders(getReminders());
      refreshDevotionalState();
    };
    const handleVisibility = () => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        syncFromStorage();
      }
    };
    queueMicrotask(syncFromStorage);
    window.addEventListener(REMINDERS_CHANGED_EVENT, syncFromStorage);
    window.addEventListener(DEVOTIONAL_STATE_EVENT, syncFromStorage);
    window.addEventListener("storage", syncFromStorage);
    window.addEventListener("focus", syncFromStorage);
    window.addEventListener("pageshow", syncFromStorage);
    window.addEventListener("popstate", syncFromStorage);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.removeEventListener(REMINDERS_CHANGED_EVENT, syncFromStorage);
      window.removeEventListener(DEVOTIONAL_STATE_EVENT, syncFromStorage);
      window.removeEventListener("storage", syncFromStorage);
      window.removeEventListener("focus", syncFromStorage);
      window.removeEventListener("pageshow", syncFromStorage);
      window.removeEventListener("popstate", syncFromStorage);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [refreshDevotionalState]);

  const ensurePermissionIfEnabling = async (willEnable: boolean) => {
    if (willEnable && getNotificationPermission() !== "granted") {
      await requestNotificationPermission();
    }
  };

  // 1. Tarjeta 1: Al Despertar (Oración de la Mañana)
  const morningReminder = reminders.find(
    (r) => r.id === "devotional_morning" || r.type === "devotional_morning"
  );
  const morningTime = morningReminder?.time || "07:00";
  const morningEnabled = Boolean(morningReminder?.enabled);

  const handleToggleMorning = async () => {
    const nextEnabled = !morningEnabled;
    await ensurePermissionIfEnabling(nextEnabled);
    if (morningReminder) {
      toggleReminder(morningReminder.id, nextEnabled);
    } else {
      addOrUpdateReminder({
        id: "devotional_morning",
        type: "devotional_morning",
        title: dDict.morning_title || "Oración de la Mañana",
        time: morningTime,
        startDate: getTodayDateString(),
        totalDays: -1,
        completedDays: [],
        enabled: nextEnabled,
      });
    }
  };

  const handleMorningTimeChange = (newTime: string) => {
    if (morningReminder) {
      updateReminderTime(morningReminder.id, newTime);
    } else {
      addOrUpdateReminder({
        id: "devotional_morning",
        type: "devotional_morning",
        title: dDict.morning_title || "Oración de la Mañana",
        time: newTime,
        startDate: getTodayDateString(),
        totalDays: -1,
        completedDays: [],
        enabled: true,
      });
    }
  };

  // 2. Tarjeta 2: Mis Compromisos Activos (Rosario y Novenas)
  const activeNovenaOrCandle = reminders.find(
    (r) => (r.type === "novena" || r.type === "candle") && !calculateReminderProgress(r).isExpired
  );
  const rosaryReminder = reminders.find(
    (r) => r.id === "rosary_daily" || r.type === "rosary"
  );
  const commitmentTime =
    activeNovenaOrCandle?.time || rosaryReminder?.time || "18:00";
  const commitmentEnabled = Boolean(
    activeNovenaOrCandle?.enabled || rosaryReminder?.enabled
  );
  const novenaProgress = activeNovenaOrCandle
    ? calculateReminderProgress(activeNovenaOrCandle)
    : null;
  const activeNovenaDaily = activeNovena ? getNovenaDailyProgress(activeNovena) : null;
  const hasRosaryInProgress = Boolean(activeRosary && activeRosary.currentStepIndex > 0);
  const rosaryMysteryNumber = activeRosary
    ? getMysteryNumberFromStep(activeRosary.currentStepIndex, activeRosary.totalSteps)
    : 1;
  const commitmentTargetHref = (() => {
    if (activeNovena && activeNovenaDaily) {
      const saintName = getLocalizedNovenaSaintName(activeNovena.saintId, locale);
      return activeNovena.mode === "rosary_plus_novena"
        ? `/${locale}/rezo?from=novena&day=${activeNovenaDaily.nextDay}&saint=${encodeURIComponent(saintName)}`
        : `/${locale}/novena?step=prayer`;
    }
    if (activeNovenaOrCandle?.type === "novena") {
      return `/${locale}/novena?step=prayer`;
    }
    if (activeNovenaOrCandle?.type === "candle") {
      return `/${locale}`;
    }
    if (hasRosaryInProgress) {
      return `/${locale}/rezo?resume=1`;
    }
    return `/${locale}/rezo`;
  })();

  const handleToggleCommitment = async () => {
    const nextEnabled = !commitmentEnabled;
    await ensurePermissionIfEnabling(nextEnabled);
    if (activeNovenaOrCandle) {
      toggleReminder(activeNovenaOrCandle.id, nextEnabled);
    }
    if (rosaryReminder) {
      toggleReminder(rosaryReminder.id, nextEnabled);
    } else if (!activeNovenaOrCandle) {
      addOrUpdateReminder({
        id: "rosary_daily",
        type: "rosary",
        title: dict.Altar?.pray_rosary || "Santo Rosario",
        time: commitmentTime,
        startDate: getTodayDateString(),
        totalDays: -1,
        completedDays: [],
        enabled: nextEnabled,
      });
    }
  };

  const handleCommitmentTimeChange = (newTime: string) => {
    if (activeNovenaOrCandle) {
      updateReminderTime(activeNovenaOrCandle.id, newTime);
    }
    if (rosaryReminder) {
      updateReminderTime(rosaryReminder.id, newTime);
    } else if (!activeNovenaOrCandle) {
      addOrUpdateReminder({
        id: "rosary_daily",
        type: "rosary",
        title: dict.Altar?.pray_rosary || "Santo Rosario",
        time: newTime,
        startDate: getTodayDateString(),
        totalDays: -1,
        completedDays: [],
        enabled: true,
      });
    }
  };

  // 3. Tarjeta 3: Al Descansar (Oración de la Noche)
  const eveningReminder = reminders.find(
    (r) => r.id === "devotional_evening" || r.type === "devotional_evening"
  );
  const eveningTime = eveningReminder?.time || "21:30";
  const eveningEnabled = Boolean(eveningReminder?.enabled);

  const handleToggleEvening = async () => {
    const nextEnabled = !eveningEnabled;
    await ensurePermissionIfEnabling(nextEnabled);
    if (eveningReminder) {
      toggleReminder(eveningReminder.id, nextEnabled);
    } else {
      addOrUpdateReminder({
        id: "devotional_evening",
        type: "devotional_evening",
        title: dDict.night_title || "Oración de la Noche",
        time: eveningTime,
        startDate: getTodayDateString(),
        totalDays: -1,
        completedDays: [],
        enabled: nextEnabled,
      });
    }
  };

  const handleEveningTimeChange = (newTime: string) => {
    if (eveningReminder) {
      updateReminderTime(eveningReminder.id, newTime);
    } else {
      addOrUpdateReminder({
        id: "devotional_evening",
        type: "devotional_evening",
        title: dDict.night_title || "Oración de la Noche",
        time: newTime,
        startDate: getTodayDateString(),
        totalDays: -1,
        completedDays: [],
        enabled: true,
      });
    }
  };

  return (
    <div className="space-y-4">
      {/* TARJETA 1: ☀️ Al Despertar (Oración de la Mañana) */}
      <div
        className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-3 ${
          morningEnabled
            ? "bg-[#F3EFE6] dark:bg-[#27272A] border-[#D4AF37]/50 shadow-sm"
            : "bg-black/5 dark:bg-[#1c1c1f] border-black/10 dark:border-white/10"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] shrink-0">
              <Sun size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#18181B] dark:text-[#F4F4F5] break-words">
                {rDict.morning_card_title || "☀️ Al Despertar (Oración de la Mañana)"}
              </h3>
              <p className="text-sm text-[#27272A] dark:text-[#D4D4D8] font-serif break-words">
                {rDict.morning_card_desc || "Consagra las primicias de tu día al Señor antes de iniciar tus labores."}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={morningEnabled}
            aria-label={rDict.morning_card_title || "Oración de la Mañana"}
            onClick={handleToggleMorning}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158] focus-visible:ring-offset-2 ${
              morningEnabled ? "bg-[#D4AF37]" : "bg-zinc-500 dark:bg-zinc-700"
            }`}
            title={morningEnabled ? (rDict.active_state || "Activo") : (rDict.inactive_state || "Inactivo")}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                morningEnabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/10 dark:border-white/10">
          <label className="flex items-center gap-2 text-sm font-serif text-[#18181B] dark:text-[#F4F4F5]">
            <Clock size={15} className="text-[#D4AF37]" />
            <span>{rDict.time_label || "Hora:"}</span>
            <input
              type="time"
              value={morningTime}
              onChange={(e) => handleMorningTimeChange(e.target.value)}
              className="bg-background dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-xl px-2.5 py-1 text-sm font-mono font-bold text-[#18181B] dark:text-[#F4F4F5] lining-nums tabular-nums"
            />
          </label>

          <button
            type="button"
            onClick={() => {
              exportMorningPrayerIcs(morningTime, rDict.morning_card_title || "LumenPax");
              setIcsExported(true);
              setTimeout(() => setIcsExported(false), 3000);
            }}
            className="px-3 py-1.5 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/40 text-[#78540B] dark:text-[#D4AF37] text-xs font-serif font-bold flex items-center gap-1.5 cursor-pointer transition-all break-words text-left max-w-full"
          >
            {icsExported ? <Check size={14} /> : <Calendar size={14} />}
            <span>
              {icsExported
                ? (rDict.export_ics_done || "Exportado (.ics)")
                : (rDict.export_ics_btn || "Exportar .ics (Oración de la Mañana)")}
            </span>
          </button>
        </div>
      </div>

      {/* TARJETA 2: 🕯️ Mis Compromisos Activos (Rosario y Novenas) */}
      <div
        className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-3 ${
          commitmentEnabled || activeNovena || activeNovenaOrCandle || hasRosaryInProgress
            ? "bg-[#F3EFE6] dark:bg-[#27272A] border-[#D4AF37]/50 shadow-sm"
            : "bg-black/5 dark:bg-[#1c1c1f] border-black/10 dark:border-white/10"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] shrink-0">
              <Flame size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#18181B] dark:text-[#F4F4F5] break-words">
                {rDict.commitments_card_title || "🕯️ Mis Compromisos Activos (Rosario y Novenas)"}
              </h3>
              {activeNovena && activeNovenaDaily ? (
                <div className="space-y-0.5">
                  <p className="text-sm font-serif font-bold text-[#78540B] dark:text-[#D4AF37] lining-nums tabular-nums">
                    {(rDict.active_novena_progress || "Novena activa: Día {day} de {total} ({title})")
                      .replace("{day}", String(activeNovenaDaily.displayDay))
                      .replace("{total}", "9")
                      .replace(
                        "{title}",
                        sanitizeNovenaTitle(
                          getLocalizedNovenaSaintName(activeNovena.saintId, locale),
                          locale
                        )
                      )}
                  </p>
                  {activeNovenaDaily.isCompletedToday && (
                    <span className="text-xs font-serif font-semibold text-emerald-700 dark:text-emerald-300 block lining-nums tabular-nums">
                      {rDict.day_completed
                        ? rDict.day_completed.replace("{day}", String(activeNovenaDaily.displayDay))
                        : `✓ Día ${activeNovenaDaily.displayDay} completado en paz`}
                    </span>
                  )}
                </div>
              ) : activeNovenaOrCandle && novenaProgress ? (
                <p className="text-sm font-serif font-bold text-[#78540B] dark:text-[#D4AF37] lining-nums tabular-nums">
                  {(rDict.active_novena_progress || "Novena activa: Día {day} de {total} ({title})")
                    .replace("{day}", String(novenaProgress.currentDay))
                    .replace("{total}", String(novenaProgress.totalDays > 1 ? novenaProgress.totalDays : 9))
                    .replace("{title}", sanitizeIntentionTitle(activeNovenaOrCandle.title))}
                </p>
              ) : hasRosaryInProgress ? (
                <p className="text-sm font-serif font-bold text-[#78540B] dark:text-[#D4AF37] lining-nums tabular-nums">
                  {(rDict.rosary_in_progress || "Santo Rosario en curso: Misterio {mystery} de 5")
                    .replace("{mystery}", String(rosaryMysteryNumber))}
                </p>
              ) : (
                <p className="text-sm text-[#27272A] dark:text-[#D4D4D8] font-serif">
                  {rDict.commitments_card_desc || "Compromiso de Santo Rosario diario y seguimiento automático de tus Novenas de 9 días."}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={commitmentEnabled}
            aria-label={rDict.commitments_card_title || "Mis Compromisos Activos"}
            onClick={handleToggleCommitment}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158] focus-visible:ring-offset-2 ${
              commitmentEnabled ? "bg-[#D4AF37]" : "bg-zinc-500 dark:bg-zinc-700"
            }`}
            title={commitmentEnabled ? (rDict.active_state || "Activo") : (rDict.inactive_state || "Inactivo")}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                commitmentEnabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/10 dark:border-white/10">
          <label className="flex items-center gap-2 text-sm font-serif text-[#18181B] dark:text-[#F4F4F5]">
            <Clock size={15} className="text-[#D4AF37]" />
            <span>{rDict.alert_time_label || "Hora de aviso:"}</span>
            <input
              type="time"
              value={commitmentTime}
              onChange={(e) => handleCommitmentTimeChange(e.target.value)}
              className="bg-background dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-xl px-2.5 py-1 text-sm font-mono font-bold text-[#18181B] dark:text-[#F4F4F5] lining-nums tabular-nums"
            />
          </label>

          <Link
            href={commitmentTargetHref}
            onClick={onNavigate}
            className="px-3.5 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] text-xs font-serif font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-xs break-words max-w-full"
          >
            <span>{rDict.go_to_daily_prayer || "Ir a la oración del día"}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* TARJETA 3: 🌙 Al Descansar (Oración de la Noche) */}
      <div
        className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-3 ${
          eveningEnabled
            ? "bg-[#F3EFE6] dark:bg-[#27272A] border-[#D4AF37]/50 shadow-sm"
            : "bg-black/5 dark:bg-[#1c1c1f] border-black/10 dark:border-white/10"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] shrink-0">
              <Moon size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#18181B] dark:text-[#F4F4F5] break-words">
                {rDict.evening_card_title || "🌙 Al Descansar (Oración de la Noche)"}
              </h3>
              <p className="text-sm text-[#27272A] dark:text-[#D4D4D8] font-serif break-words">
                {rDict.evening_card_desc || "Examen de conciencia breve, acción de gracias y entrega serena del día."}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={eveningEnabled}
            aria-label={rDict.evening_card_title || "Oración de la Noche"}
            onClick={handleToggleEvening}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158] focus-visible:ring-offset-2 ${
              eveningEnabled ? "bg-[#D4AF37]" : "bg-zinc-500 dark:bg-zinc-700"
            }`}
            title={eveningEnabled ? (rDict.active_state || "Activo") : (rDict.inactive_state || "Inactivo")}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                eveningEnabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/10 dark:border-white/10">
          <label className="flex items-center gap-2 text-sm font-serif text-[#18181B] dark:text-[#F4F4F5]">
            <Clock size={15} className="text-[#D4AF37]" />
            <span>{rDict.time_label || "Hora:"}</span>
            <input
              type="time"
              value={eveningTime}
              onChange={(e) => handleEveningTimeChange(e.target.value)}
              className="bg-background dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-xl px-2.5 py-1 text-sm font-mono font-bold text-[#18181B] dark:text-[#F4F4F5] lining-nums tabular-nums"
            />
          </label>

          <Link
            href={`/${locale}/devocionario?turno=noche`}
            onClick={onNavigate}
            className="text-xs font-serif font-bold text-[#78540B] dark:text-[#D4AF37] hover:underline flex items-center gap-1"
          >
            <span>{rDict.open_night_prayer || "Abrir Oración de la Noche →"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

