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

interface PrayerRemindersProps {
  locale?: string;
  onNavigate?: () => void;
}

function exportMorningPrayerIcs(timeHHMM: string = "07:00") {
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

  const summary = "LumenPax — Oración de la Mañana";
  const description =
    "Consagra tu día al Señor en tu Santuario Digital Católico (https://www.lumenpax.org).";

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
  const [reminders, setReminders] = useState<PrayerReminder[]>([]);
  const [rosaryInProgress, setRosaryInProgress] = useState<{
    mysteryIndex: number;
    beadIndex: number;
  } | null>(null);
  const [icsExported, setIcsExported] = useState(false);

  const syncFromStorage = () => {
    setReminders(getReminders());
    if (typeof window !== "undefined") {
      try {
        const rawRosary = localStorage.getItem("lumenpax_rosary_progress");
        if (rawRosary) {
          const parsed = JSON.parse(rawRosary);
          if (parsed && typeof parsed.beadIndex === "number" && parsed.beadIndex > 0) {
            setRosaryInProgress({
              mysteryIndex: parsed.mysteryIndex || 0,
              beadIndex: parsed.beadIndex,
            });
          } else {
            setRosaryInProgress(null);
          }
        } else {
          setRosaryInProgress(null);
        }
      } catch {
        setRosaryInProgress(null);
      }
    }
  };

  useEffect(() => {
    queueMicrotask(syncFromStorage);
    window.addEventListener(REMINDERS_CHANGED_EVENT, syncFromStorage);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      window.removeEventListener(REMINDERS_CHANGED_EVENT, syncFromStorage);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, []);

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
        title: "Oración de la Mañana",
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
        title: "Oración de la Mañana",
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
    (r) => r.type === "novena" || r.type === "candle"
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
        title: "Santo Rosario Diario",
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
        title: "Santo Rosario Diario",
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
        title: "Oración de la Noche",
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
        title: "Oración de la Noche",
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
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#18181B] dark:text-[#F4F4F5]">
                ☀️ Al Despertar (Oración de la Mañana)
              </h3>
              <p className="text-sm text-[#27272A] dark:text-[#D4D4D8] font-serif">
                Consagra las primicias de tu día al Señor antes de iniciar tus labores.
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={morningEnabled}
            onClick={handleToggleMorning}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
              morningEnabled ? "bg-[#D4AF37]" : "bg-zinc-500 dark:bg-zinc-700"
            }`}
            title={morningEnabled ? "Activo" : "Inactivo"}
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
            <span>Hora:</span>
            <input
              type="time"
              value={morningTime}
              onChange={(e) => handleMorningTimeChange(e.target.value)}
              className="bg-background dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-xl px-2.5 py-1 text-sm font-mono font-bold text-[#18181B] dark:text-[#F4F4F5]"
            />
          </label>

          <button
            type="button"
            onClick={() => {
              exportMorningPrayerIcs(morningTime);
              setIcsExported(true);
              setTimeout(() => setIcsExported(false), 3000);
            }}
            className="px-3 py-1.5 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/40 text-[#78540B] dark:text-[#D4AF37] text-xs font-serif font-bold flex items-center gap-1.5 cursor-pointer transition-all"
          >
            {icsExported ? <Check size={14} /> : <Calendar size={14} />}
            <span>
              {icsExported
                ? "Exportado (.ics)"
                : "Exportar .ics (LumenPax — Oración de la Mañana)"}
            </span>
          </button>
        </div>
      </div>

      {/* TARJETA 2: 🕯️ Mis Compromisos Activos (Rosario y Novenas) */}
      <div
        className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-3 ${
          commitmentEnabled || activeNovenaOrCandle || rosaryInProgress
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
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#18181B] dark:text-[#F4F4F5]">
                🕯️ Mis Compromisos Activos (Rosario y Novenas)
              </h3>
              {activeNovenaOrCandle && novenaProgress ? (
                <p className="text-sm font-serif font-bold text-[#78540B] dark:text-[#D4AF37]">
                  Novena activa: Día {novenaProgress.currentDay} de {novenaProgress.totalDays} ({activeNovenaOrCandle.title})
                </p>
              ) : rosaryInProgress ? (
                <p className="text-sm font-serif font-bold text-[#78540B] dark:text-[#D4AF37]">
                  Santo Rosario en curso: Misterio {rosaryInProgress.mysteryIndex + 1} de 5
                </p>
              ) : (
                <p className="text-sm text-[#27272A] dark:text-[#D4D4D8] font-serif">
                  Compromiso de Santo Rosario diario y seguimiento automático de tus Novenas de 9 días.
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={commitmentEnabled}
            onClick={handleToggleCommitment}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
              commitmentEnabled ? "bg-[#D4AF37]" : "bg-zinc-500 dark:bg-zinc-700"
            }`}
            title={commitmentEnabled ? "Activo" : "Inactivo"}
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
            <span>Hora de aviso:</span>
            <input
              type="time"
              value={commitmentTime}
              onChange={(e) => handleCommitmentTimeChange(e.target.value)}
              className="bg-background dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-xl px-2.5 py-1 text-sm font-mono font-bold text-[#18181B] dark:text-[#F4F4F5]"
            />
          </label>

          <Link
            href={
              activeNovenaOrCandle?.referenceId
                ? `/${locale}/santoral/${activeNovenaOrCandle.referenceId}`
                : `/${locale}/rezo`
            }
            onClick={onNavigate}
            className="px-3.5 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] text-xs font-serif font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-xs"
          >
            <span>Ir a la oración del día</span>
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
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#18181B] dark:text-[#F4F4F5]">
                🌙 Al Descansar (Oración de la Noche)
              </h3>
              <p className="text-sm text-[#27272A] dark:text-[#D4D4D8] font-serif">
                Examen de conciencia breve, acción de gracias y entrega serena del día.
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={eveningEnabled}
            onClick={handleToggleEvening}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
              eveningEnabled ? "bg-[#D4AF37]" : "bg-zinc-500 dark:bg-zinc-700"
            }`}
            title={eveningEnabled ? "Activo" : "Inactivo"}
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
            <span>Hora:</span>
            <input
              type="time"
              value={eveningTime}
              onChange={(e) => handleEveningTimeChange(e.target.value)}
              className="bg-background dark:bg-[#18181B] border border-[#D4AF37]/50 rounded-xl px-2.5 py-1 text-sm font-mono font-bold text-[#18181B] dark:text-[#F4F4F5]"
            />
          </label>

          <Link
            href={`/${locale}/devocionario?turno=noche`}
            onClick={onNavigate}
            className="text-xs font-serif font-bold text-[#78540B] dark:text-[#D4AF37] hover:underline flex items-center gap-1"
          >
            <span>Abrir Oración de la Noche →</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

