"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Bell, BellOff, Clock, Trash2, X, Check, Smartphone, Volume2 } from 'lucide-react';
import {
  type PrayerReminder,
  getReminders,
  deleteReminder,
  toggleReminder,
  updateReminderTime,
  calculateReminderProgress,
  triggerNotification,
  requestNotificationPermission,
  getNotificationPermission,
  isIOS,
  isIOSStandalone,
  REMINDERS_CHANGED_EVENT
} from '@/lib/PrayerReminders';

interface RemindersManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale?: string;
  dict?: Record<string, Record<string, string>>;
}

export default function RemindersManagerModal({
  isOpen,
  onClose,
  locale = 'es',
  dict
}: RemindersManagerModalProps) {
  const rDict = dict?.Reminders || {};
  const [reminders, setReminders] = useState<PrayerReminder[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTimeVal, setEditTimeVal] = useState<string>('20:00');
  const [testSent, setTestSent] = useState(false);
  const testTimerRef = useRef<NodeJS.Timeout | null>(null);

  const loadList = () => {
    setReminders(getReminders());
  };

  useEffect(() => {
    return () => {
      if (testTimerRef.current) {
        clearTimeout(testTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      loadList();
      document.body.style.overflow = 'hidden';
      const handleSync = () => loadList();
      window.addEventListener(REMINDERS_CHANGED_EVENT, handleSync);
      return () => {
        window.removeEventListener(REMINDERS_CHANGED_EVENT, handleSync);
        document.body.style.overflow = 'auto';
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isIPhoneBrowser = isIOS() && !isIOSStandalone();

  const handleToggle = (id: string) => {
    toggleReminder(id);
  };

  const handleDelete = (id: string) => {
    deleteReminder(id);
  };

  const handleStartTimeEdit = (r: PrayerReminder) => {
    setEditingId(r.id);
    setEditTimeVal(r.time);
  };

  const handleSaveTimeEdit = (id: string) => {
    updateReminderTime(id, editTimeVal);
    setEditingId(null);
  };

  const handleTestNotification = async () => {
    let perm = getNotificationPermission();
    if (perm !== 'granted') {
      perm = await requestNotificationPermission();
    }
    const success = await triggerNotification(
      'LumenPax — Recordatorio de Prueba',
      'Tu sistema de avisos de oración está activo y en paz. ¡Que Dios te bendiga!',
      `/${locale}`
    );
    if (success) {
      setTestSent(true);
      if (testTimerRef.current) clearTimeout(testTimerRef.current);
      testTimerRef.current = setTimeout(() => setTestSent(false), 2500);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'novena': return '🕯️';
      case 'candle': return '🔥';
      case 'rosary': return '📿';
      case 'devotional_morning': return '☀️';
      case 'devotional_evening': return '🌙';
      default: return '✝️';
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-lg bg-[#F4EFE6] dark:bg-[#18181B] text-[#1C1917] dark:text-[#F4F4F5] rounded-3xl p-5 sm:p-6 border border-[#D4AF37]/40 shadow-2xl relative overflow-hidden flex flex-col max-h-[85vh] animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between pb-4 border-b border-black/5 dark:border-white/5 relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#78540B] dark:text-[#D4AF37]">
              <Bell size={20} />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-zinc-900 dark:text-zinc-100">
                {rDict.reminders_panel_title || "Mis Recordatorios de Oración"}
              </h2>
              <p className="text-[11px] text-zinc-500 font-serif">
                {rDict.reminders_panel_subtitle || "Gestiona tus avisos de novenas, cirios y devocionario personal."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Lista con Scroll */}
        <div className="flex-1 overflow-y-auto py-4 space-y-2.5 scrollbar-hide">
          {reminders.length === 0 ? (
            <div className="py-12 text-center text-zinc-500 font-serif italic flex flex-col items-center gap-2">
              <BellOff size={28} className="text-zinc-400" />
              <p className="text-sm">
                {rDict.no_reminders || "No tienes recordatorios activos en este momento."}
              </p>
              <p className="text-xs text-zinc-400 max-w-xs">
                Puedes activar recordatorios al iniciar una Novena, encender un Cirio o configurar tu Devocionario.
              </p>
            </div>
          ) : (
            reminders.map((r) => {
              const progress = calculateReminderProgress(r);
              const isEditing = editingId === r.id;

              return (
                <div 
                  key={r.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col gap-2.5 ${
                    r.enabled 
                      ? 'bg-[#EAE4D7] dark:bg-[#222226] border-[#D4AF37]/35 shadow-sm'
                      : 'bg-black/5 dark:bg-white/5 border-black/5 dark:border-white/5 opacity-65'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 min-w-0 flex-1">
                      <span className="text-xl shrink-0 mt-0.5">{getTypeIcon(r.type)}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-serif text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate">
                            {r.title}
                          </h4>
                          {progress.totalDays > 0 ? (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/25 font-bold">
                              {rDict.day_progress ? rDict.day_progress.replace('{day}', String(progress.currentDay)).replace('{total}', String(progress.totalDays)) : `Día ${progress.currentDay} de ${progress.totalDays}`}
                            </span>
                          ) : (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-zinc-500 border border-black/5 dark:border-white/5">
                              {rDict.daily || "Diario"}
                            </span>
                          )}
                        </div>

                        {progress.isCompletedToday && (
                          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-serif flex items-center gap-1 mt-0.5">
                            <Check size={12} />
                            <span>Completado hoy en paz</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Conmutador ON / OFF */}
                    <button
                      type="button"
                      onClick={() => handleToggle(r.id)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        r.enabled ? 'bg-[#D4AF37]' : 'bg-zinc-400 dark:bg-zinc-700'
                      }`}
                      title={r.enabled ? "Apagar recordatorio" : "Encender recordatorio"}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                          r.enabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Barra inferior: Selector de Hora y Eliminación */}
                  <div className="flex items-center justify-between pt-2 border-t border-black/5 dark:border-white/5 text-xs">
                    <div className="flex items-center gap-2">
                      <Clock size={13} className="text-[#D4AF37]" />
                      {isEditing ? (
                        <div className="flex items-center gap-1.5">
                          <input 
                            type="time" 
                            value={editTimeVal}
                            onChange={(e) => setEditTimeVal(e.target.value)}
                            className="bg-surface dark:bg-[#18181B] border border-[#D4AF37] rounded-lg px-2 py-0.5 text-xs font-mono font-bold"
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveTimeEdit(r.id)}
                            className="px-2 py-0.5 rounded-lg bg-[#D4AF37] text-black font-bold text-[11px] cursor-pointer"
                          >
                            ✓
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleStartTimeEdit(r)}
                          className="font-mono font-bold hover:underline hover:text-[#78540B] dark:hover:text-[#D4AF37] cursor-pointer"
                          title="Toca para cambiar la hora"
                        >
                          {r.time}
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDelete(r.id)}
                      className="text-zinc-400 hover:text-red-500 transition-colors p-1 rounded-lg cursor-pointer flex items-center gap-1 text-[11px]"
                      title={rDict.delete || "Eliminar"}
                    >
                      <Trash2 size={13} />
                      <span>{rDict.delete || "Eliminar"}</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Aviso de iPhone */}
        {isIPhoneBrowser && (
          <div className="p-2.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[11px] font-serif text-zinc-700 dark:text-zinc-300 flex items-start gap-2 mb-3">
            <Smartphone size={14} className="text-[#D4AF37] shrink-0 mt-0.5" />
            <span>En iPhone (Safari): para recibir alertas con pantalla bloqueada, agrega LumenPax a tu pantalla de inicio desde el botón Compartir.</span>
          </div>
        )}

        {/* Pie: Probar notificación */}
        <div className="pt-3 border-t border-black/5 dark:border-white/5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleTestNotification}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-serif font-medium text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
          >
            <Volume2 size={14} className="text-[#D4AF37]" />
            <span>{testSent ? "¡Aviso enviado!" : (rDict.test_notification || "Probar aviso")}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-wider transition-transform active:scale-95 cursor-pointer"
          >
            {dict?.Saints?.back || "Listo"}
          </button>
        </div>
      </div>
    </div>
  );
}
