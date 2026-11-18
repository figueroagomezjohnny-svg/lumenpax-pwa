"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Bell, Check, Clock, X, Smartphone, ShieldCheck } from 'lucide-react';
import {
  type ReminderType,
  addOrUpdateReminder,
  requestNotificationPermission,
  getNotificationPermission,
  isIOS,
  isIOSStandalone,
  getTodayDateString
} from '@/lib/PrayerReminders';
import { useScrollLock } from '@/lib/scrollLock';
import { resolveDictionaryText } from '@/lib/devotionalTextResolver';

const CLOSE_LABEL_FALLBACKS: Record<string, string> = {
  es: 'Cerrar',
  en: 'Close',
  pt: 'Fechar',
  it: 'Chiudi',
  fr: 'Fermer',
  de: 'Schließen',
  pl: 'Zamknij',
  hr: 'Zatvori',
  tl: 'Isara',
  id: 'Tutup',
  vi: 'Đóng',
  ko: '닫기',
  ml: 'അടയ്ക്കുക',
  sw: 'Funga',
  ht: 'Fèmen',
  la: 'Claude',
};

interface ReminderConsentModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: ReminderType;
  title: string;
  defaultTime?: string;
  totalDays?: number;
  intention?: string;
  locale?: string;
  dict?: Record<string, Record<string, string>>;
  onSuccess?: (time: string) => void;
}

const PRESET_TIMES: Record<'morning' | 'noon' | 'evening', string> = {
  morning: '07:30',
  noon: '12:00',
  evening: '20:30'
};

export default function ReminderConsentModal({
  isOpen,
  onClose,
  type,
  title,
  defaultTime,
  totalDays = 9,
  intention,
  locale = 'es',
  dict,
  onSuccess
}: ReminderConsentModalProps) {
  const rDict = dict?.Reminders || {};
  const closeAriaLabel = resolveDictionaryText(dict?.Accessibility, 'close', CLOSE_LABEL_FALLBACKS, locale);
  const [selectedPreset, setSelectedPreset] = useState<'morning' | 'noon' | 'evening' | 'custom'>('evening');
  const [customTime, setCustomTime] = useState<string>(defaultTime || '20:30');
  const [isActivating, setIsActivating] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Determinar la hora efectiva según preset
  const effectiveTime = selectedPreset === 'custom' ? customTime : PRESET_TIMES[selectedPreset];

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useScrollLock(isOpen);

  useEffect(() => {
    if (isOpen) {
      // Ajustar preset inicial según tipo
      const id = setTimeout(() => {
        if (type === 'devotional_morning') {
          setSelectedPreset('morning');
        } else if (type === 'devotional_evening' || type === 'novena' || type === 'candle') {
          setSelectedPreset('evening');
        }
      }, 0);
      return () => {
        clearTimeout(id);
      };
    }
  }, [isOpen, type]);

  if (!isOpen) return null;

  const isIPhoneBrowser = isIOS() && !isIOSStandalone();

  const handleConfirm = async () => {
    setIsActivating(true);

    // 1. Solicitar permiso nativo al navegador / sistema
    let permission = getNotificationPermission();
    if (permission === 'default') {
      permission = await requestNotificationPermission();
    }

    // 2. Registrar el recordatorio en el motor local
    const reminderId = `${type}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const effectiveTotalDays = (type === 'novena' || type === 'candle') ? (totalDays || 9) : (type === 'rosary' ? 1 : -1);

    addOrUpdateReminder({
      id: reminderId,
      type,
      title,
      time: effectiveTime,
      startDate: getTodayDateString(),
      totalDays: effectiveTotalDays,
      completedDays: [],
      enabled: true,
      intention: intention || title
    });

    setIsActivating(false);
    setShowSuccessToast(true);

    if (onSuccess) {
      onSuccess(effectiveTime);
    }

    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setShowSuccessToast(false);
      onClose();
    }, 1400);
  };

  return (
    <div 
      className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200 overscroll-contain"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] rounded-3xl p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl relative animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Resplandor decorativo */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />

        {/* Cabecera Flexbox con Botón de Cierre */}
        <div className="flex items-start justify-between gap-3 w-full mb-4 relative z-10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0 shadow-sm">
              <Bell size={20} className="animate-bounce" />
            </div>
            <div className="min-w-0">
              <h3 className="font-serif text-lg font-bold text-[#111113] dark:text-[#F4F4F5]">
                {rDict.modal_title || "Recordatorio de Oración"}
              </h3>
              <p className="text-xs sm:text-sm text-[#78530D] dark:text-[#E5C158] font-medium font-serif">
                {title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors cursor-pointer"
            aria-label={closeAriaLabel}
          >
            <X size={18} />
          </button>
        </div>

        <p className="text-sm text-[#4A463F] dark:text-[#D4D4D8] font-serif leading-relaxed mb-4">
          {rDict.modal_subtitle || "Elige la hora en que deseas recibir tu llamado diario de recogimiento y oración en la app:"}
        </p>

        {/* Selector de Horarios Predefinidos */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <button
            type="button"
            onClick={() => setSelectedPreset('morning')}
            className={`py-3 px-2 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
              selectedPreset === 'morning'
                ? 'bg-[#D4AF37] text-[#111113] border-[#D4AF37] font-bold shadow-md scale-[1.02]'
                : 'bg-[#F3EFE6] dark:bg-[#27272A] border-[#D6CFC2] dark:border-zinc-700 text-[#111113] dark:text-[#F4F4F5] hover:border-[#D4AF37]/40'
            }`}
          >
            <span className="text-base">☀️</span>
            <span className="text-xs font-serif font-bold">07:30</span>
            <span className="text-xs uppercase tracking-wider leading-tight break-words">{rDict.time_morning || "Mañana"}</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedPreset('noon')}
            className={`py-3 px-2 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
              selectedPreset === 'noon'
                ? 'bg-[#D4AF37] text-[#111113] border-[#D4AF37] font-bold shadow-md scale-[1.02]'
                : 'bg-[#F3EFE6] dark:bg-[#27272A] border-[#D6CFC2] dark:border-zinc-700 text-[#111113] dark:text-[#F4F4F5] hover:border-[#D4AF37]/40'
            }`}
          >
            <span className="text-base">🕊️</span>
            <span className="text-xs font-serif font-bold">12:00</span>
            <span className="text-xs uppercase tracking-wider leading-tight break-words">{rDict.time_noon || "Mediodía"}</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedPreset('evening')}
            className={`py-3 px-2 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
              selectedPreset === 'evening'
                ? 'bg-[#D4AF37] text-[#111113] border-[#D4AF37] font-bold shadow-md scale-[1.02]'
                : 'bg-[#F3EFE6] dark:bg-[#27272A] border-[#D6CFC2] dark:border-zinc-700 text-[#111113] dark:text-[#F4F4F5] hover:border-[#D4AF37]/40'
            }`}
          >
            <span className="text-base">🌙</span>
            <span className="text-xs font-serif font-bold">20:30</span>
            <span className="text-xs uppercase tracking-wider leading-tight break-words">{rDict.time_evening || "Noche"}</span>
          </button>
        </div>

        {/* Opción de Hora Personalizada */}
        <div className="mb-4">
          <div 
            onClick={() => setSelectedPreset('custom')}
            className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
              selectedPreset === 'custom'
                ? 'bg-[#F3EFE6] dark:bg-[#27272A] border-[#78530D] dark:border-[#D4AF37] shadow-sm'
                : 'bg-[#F3EFE6] dark:bg-[#27272A] border-[#D6CFC2] dark:border-zinc-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <Clock size={16} className={selectedPreset === 'custom' ? 'text-[#78530D] dark:text-[#D4AF37]' : 'text-[#4A463F] dark:text-[#D4D4D8]'} />
              <span className="text-xs sm:text-sm font-serif font-semibold text-[#111113] dark:text-[#F4F4F5]">
                {rDict.time_custom || "Elegir hora exacta:"}
              </span>
            </div>
            <input 
              type="time" 
              value={customTime}
              onChange={(e) => {
                setCustomTime(e.target.value);
                setSelectedPreset('custom');
              }}
              className="bg-[#FDFBF7] dark:bg-[#18181B] border border-[#D6CFC2] dark:border-zinc-700 rounded-xl px-2.5 py-1 text-xs font-mono font-bold text-[#111113] dark:text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* Detección Especial para iPhone (iOS Safari en navegador no instalado) */}
        {isIPhoneBrowser && (
          <div className="mb-4 p-3 rounded-2xl bg-[#D4AF37]/10 border border-[#78530D]/25 dark:border-[#D4AF37]/30 text-sm font-serif text-[#4A463F] dark:text-[#D4D4D8] leading-relaxed flex items-start gap-2.5">
            <Smartphone size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0 mt-0.5" />
            <p>
              {rDict.ios_notice || "En iPhone (iOS): tu recordatorio estará activo en tu Altar. Si deseas recibir la notificación con la pantalla bloqueada, toca el botón Compartir de Safari y selecciona «Agregar a pantalla de inicio»."}
            </p>
          </div>
        )}

        {/* Banner de Éxito al Confirmar */}
        {showSuccessToast && (
          <div className="mb-4 p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-sm font-serif flex items-center gap-2 animate-in fade-in">
            <ShieldCheck size={18} className="text-emerald-500 shrink-0" />
            <span>{rDict.permission_granted || "¡Recordatorio activado en paz! Te acompañaremos cada día."}</span>
          </div>
        )}

        {/* Botones de Acción */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 px-3 rounded-2xl bg-[#F3EFE6] hover:bg-[#E7E0D2] text-[#78530D] border border-[#78530D]/40 dark:bg-[#27272A] dark:hover:bg-[#323236] dark:text-[#E5C158] dark:border-[#D4AF37]/40 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            {rDict.cancel_btn || "Ahora no"}
          </button>

          <button
            type="button"
            disabled={isActivating || showSuccessToast}
            onClick={handleConfirm}
            className="flex-[2] py-3 px-4 rounded-2xl bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Check size={16} />
            <span>{rDict.confirm_btn || "Confirmar y Activar"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
