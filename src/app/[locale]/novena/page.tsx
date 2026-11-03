"use client";

import { markPrayedToday, relightBoundCandle, clearCandleBond } from '@/lib/candleRitual';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, ChevronLeft, ArrowRight, Flame, Bell } from 'lucide-react';
import { trackNovenaStart } from '@/app/actions';
import ReminderConsentModal from '@/components/ReminderConsentModal';
import { getReminders, markReminderDayCompleted } from '@/lib/PrayerReminders';
import { useModalBackNavigation } from '@/hooks/useModalBackNavigation';

const SAINTS = [
  "Virgen del Carmen",
  "San Judas Tadeo",
  "San Benito Abad",
  "San Miguel Arcángel",
  "Virgen de Guadalupe"
];

export default function NovenaPage(props: { params: Promise<{ locale: string }> }) {
  const params = use(props.params);
  const displayLocale = params.locale;
  const router = useRouter();

  // Flujo: 'setup' -> 'prayer' -> 'completed'
  // El Rosario se delega integralmente a /[locale]/rezo para evitar duplicidad de código
  const [flowState, setFlowState] = useState<'setup' | 'prayer' | 'completed'>('setup');

  // Setup config
  const [selectedSaint, setSelectedSaint] = useState(SAINTS[0]);
  const [novenaMode, setNovenaMode] = useState<'solo' | 'rosario'>('solo');
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1);
  const [activeIntention, setActiveIntention] = useState<string | null>(null);
  const [showReminderModal, setShowReminderModal] = useState(false);

  useModalBackNavigation(showReminderModal, () => setShowReminderModal(false), 'novena-reminder');

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const stepParam = urlParams.get('step');

        // Hidratar novena activa desde localStorage
        const saved = localStorage.getItem('active_novena');
        if (saved) {
          const data = JSON.parse(saved);
          if (data.saint) setSelectedSaint(data.saint);
          if (data.mode) setNovenaMode(data.mode);
          if (typeof data.day === 'number' && data.day >= 1 && data.day <= 9) {
            setCurrentDay(data.day);
          }
        }

        const novenaIntention = localStorage.getItem('lumenpax_active_novena_intention');
        if (novenaIntention) {
          setActiveIntention(novenaIntention);
        }

        // Si regresamos desde el Santo Rosario unificado
        if (stepParam === 'prayer') {
          setFlowState('prayer');
        }
      } catch {
        // Ignorar fallos de acceso en navegación privada
      }
    });
  }, []);

  const changeFontSize = (delta: number) => {
    setFontSizeLevel(prev => Math.max(0, Math.min(3, prev + delta)));
  };

  const handleStart = () => {
    try {
      localStorage.setItem('active_novena', JSON.stringify({ saint: selectedSaint, mode: novenaMode, day: currentDay }));
      if (activeIntention) {
        localStorage.setItem('lumenpax_active_novena_intention', activeIntention);
      }
    } catch {
      // Almacenamiento no disponible
    }

    // Petición silenciosa al Server Action para métricas cookieless
    trackNovenaStart(novenaMode).catch(() => {});

    if (novenaMode === 'rosario') {
      // Redirección unificada al motor litúrgico oficial del Rosario en LumenPax
      router.push(`/${displayLocale}/rezo?from=novena&day=${currentDay}&saint=${encodeURIComponent(selectedSaint)}`);
    } else {
      setFlowState('prayer');
    }
  };

  const prayerFontClasses = [
    "prose-p:text-[16px] prose-p:leading-relaxed",
    "prose-p:text-[18px] prose-p:leading-relaxed",
    "prose-p:text-[21px] prose-p:leading-loose",
    "prose-p:text-[24px] prose-p:leading-loose"
  ][fontSizeLevel];

  // ---------------------------------------------
  // RENDERIZADO POR ESTADOS
  // ---------------------------------------------
  if (flowState === 'setup') {
    return (
      <main className="min-h-screen flex flex-col font-sans bg-background text-text-main p-4 sm:p-6 pb-28 max-w-xl mx-auto w-full transition-colors duration-300">
        <header className="mb-6 pt-2 flex items-center justify-between border-b border-black/10 dark:border-white/5 pb-4">
          <Link 
            href={`/${displayLocale}`}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/5 dark:bg-[#1a1a1c] hover:bg-black/10 dark:hover:bg-[#27272a] border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-all shadow-sm active:scale-95"
          >
            <ChevronLeft size={18} className="text-[#D4AF37]" />
            <span className="text-xs font-semibold">Altar</span>
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-base sm:text-lg font-serif text-[#78540B] dark:text-[#D4AF37] tracking-wider uppercase font-bold text-center">
              Santo Novenario
            </h1>
            <span className="text-xs text-[#27272A] dark:text-[#D4D4D8] font-mono">Día {currentDay} de 9</span>
          </div>
          <div className="w-10"></div>
        </header>

        {activeIntention && (
          <div className="mb-6 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#78540B] dark:text-[#D4AF37] px-4 py-2.5 rounded-2xl text-xs font-medium flex items-center gap-2 shadow-sm">
            <Flame size={16} className="shrink-0 text-[#D4AF37]" />
            <span>Ofrecido por: <strong>{activeIntention}</strong></span>
          </div>
        )}

        <div className="space-y-6 flex-1">
          {/* Selector de Santo */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold block">1. Santo o Advocación Mariana</label>
            <div className="relative group bg-[#F3EFE6] dark:bg-[#1a1a1c] rounded-2xl border border-black/10 dark:border-white/10">
              <select 
                value={selectedSaint}
                onChange={(e) => setSelectedSaint(e.target.value)}
                className="bg-transparent text-[#1C1917] dark:text-white border-none outline-none cursor-pointer appearance-none px-4 py-4 pr-10 text-base font-serif w-full focus:ring-0"
              >
                {SAINTS.map(s => <option key={s} value={s} className="bg-[#FDFBF7] dark:bg-[#121214] text-[#1C1917] dark:text-white">{s}</option>)}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#D4AF37]">
                <svg width="12" height="8" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Opciones de Oración */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold block">2. ¿Cómo deseas orar cada día?</label>
            <div className="grid grid-cols-1 gap-3">
              <div 
                onClick={() => setNovenaMode('solo')}
                className={`p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all ${novenaMode === 'solo' ? 'bg-[#D4AF37]/15 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]' : 'bg-[#F3EFE6] dark:bg-[#1a1a1c] border-black/10 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20'}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`font-serif text-base font-bold ${novenaMode === 'solo' ? 'text-[#78540B] dark:text-[#D4AF37]' : 'text-zinc-900 dark:text-zinc-200'}`}>Solo Oración de la Novena</h3>
                  {novenaMode === 'solo' && <div className="w-4 h-4 rounded-full bg-[#D4AF37] flex items-center justify-center"><div className="w-1.5 h-1.5 bg-[#FDFBF7] dark:bg-[#121214] rounded-full"></div></div>}
                </div>
                <p className="text-xs text-[#57534E] dark:text-zinc-400">Lectura directa de las meditaciones y gozos de cada día (aprox. 5 min).</p>
              </div>

              <div 
                onClick={() => setNovenaMode('rosario')}
                className={`p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all ${novenaMode === 'rosario' ? 'bg-[#D4AF37]/15 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]' : 'bg-[#F3EFE6] dark:bg-[#1a1a1c] border-black/10 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20'}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`font-serif text-base font-bold ${novenaMode === 'rosario' ? 'text-[#78540B] dark:text-[#D4AF37]' : 'text-zinc-900 dark:text-zinc-200'}`}>Santo Rosario Oficial + Novena</h3>
                  {novenaMode === 'rosario' && <div className="w-4 h-4 rounded-full bg-[#D4AF37] flex items-center justify-center"><div className="w-1.5 h-1.5 bg-[#FDFBF7] dark:bg-[#121214] rounded-full"></div></div>}
                </div>
                <p className="text-xs text-[#57534E] dark:text-zinc-400">Reza en el collar 3D interactivo con audio coral continuo, y culmina con la oración del día.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Botón: Activar recordatorio en la app */}
        <button 
          type="button"
          onClick={() => setShowReminderModal(true)}
          className="mt-6 w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-black/10 dark:border-[#27272A] hover:border-[#D4AF37] text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] bg-black/5 dark:bg-white/5 transition-all cursor-pointer active:scale-98 shadow-sm"
        >
          <Bell size={16} className="text-[#D4AF37]" />
          <span>Activar recordatorio diario de novena</span>
        </button>

        <button 
          onClick={handleStart}
          className="mt-4 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] px-6 py-4 rounded-2xl font-bold uppercase tracking-wider text-sm active:scale-95 transition-all shadow-[0_0_20px_rgba(212,175,55,0.25)] w-full flex justify-center items-center gap-2 min-h-[52px] cursor-pointer"
        >
          <span>Iniciar Día {currentDay} de 9</span>
          <ArrowRight size={18} strokeWidth={2.5} />
        </button>

        {showReminderModal && (
          <ReminderConsentModal
            isOpen={showReminderModal}
            onClose={() => setShowReminderModal(false)}
            type="novena"
            title={`Novena: ${selectedSaint}`}
            intention={activeIntention || undefined}
            locale={displayLocale}
          />
        )}
      </main>
    );
  }

  if (flowState === 'prayer') {
    return (
      <main className="min-h-screen flex flex-col font-sans bg-background text-text-main p-4 sm:p-6 lg:p-8 pb-36 relative max-w-4xl mx-auto w-full transition-colors duration-300">
        <header className="mb-6 pt-2 flex justify-between items-center border-b border-black/10 dark:border-white/5 pb-4">
          <div className="flex items-center gap-3">
            <Link 
              href={`/${displayLocale}`}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/5 dark:bg-[#1a1a1c] hover:bg-black/10 dark:hover:bg-[#27272a] border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-all shadow-sm active:scale-95"
            >
              <ChevronLeft size={18} className="text-[#D4AF37]" />
              <span className="text-xs font-semibold">Altar</span>
            </Link>
            <div>
              <span className="text-xs font-bold text-[#27272A] dark:text-[#D4D4D8] tracking-wider uppercase block">Día {currentDay} de 9</span>
              <h2 className="text-lg sm:text-xl font-serif text-[#78540B] dark:text-[#D4AF37] font-bold leading-tight">{selectedSaint}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Ajuste de letra A- / A+ */}
            <div className="flex items-center bg-black/5 dark:bg-[#1a1a1c] rounded-xl border border-black/10 dark:border-white/10 p-0.5">
              <button 
                onClick={() => changeFontSize(-1)}
                disabled={fontSizeLevel <= 0}
                className="px-2.5 py-1 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
                title="Reducir letra"
              >
                A-
              </button>
              <span className="w-[1px] h-3.5 bg-black/10 dark:bg-white/10"></span>
              <button 
                onClick={() => changeFontSize(1)}
                disabled={fontSizeLevel >= 3}
                className="px-2.5 py-1 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:text-[#D4AF37] disabled:opacity-30 cursor-pointer"
                title="Aumentar letra"
              >
                A+
              </button>
            </div>
          </div>
        </header>

        {activeIntention && (
          <div className="mb-5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#78540B] dark:text-[#D4AF37] px-4 py-2.5 rounded-2xl text-xs font-medium flex items-center gap-2 shadow-sm">
            <Flame size={16} className="shrink-0 text-[#D4AF37]" />
            <span>Intención de la Novena: <strong>{activeIntention}</strong></span>
          </div>
        )}

        <div className="flex-1 w-full space-y-4">
          <div className={`prose prose-zinc dark:prose-invert prose-p:font-serif ${prayerFontClasses} prose-p:text-zinc-800 dark:prose-p:text-zinc-200`}>
            <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-[#D4AF37] first-letter:mr-3 first-letter:float-left leading-relaxed">
              Oh Señor Dios Todopoderoso, por intercesión de {selectedSaint}, que en este día {currentDay} del novenario nos recuerdas la virtud de la perseverancia, la fe viva y la entrega confiada a tu Divina Voluntad. Concede a tu siervo la gracia de elevar el corazón y alcanzar fortaleza en esta necesidad que con devoción te encomendamos.
            </p>
            <p className="mt-4 leading-relaxed">
              (Aquí se despliega la meditación y los gozos propios del Día {currentDay} de la novena consagrada a {selectedSaint}. Tómate unos momentos de silencio y contemplación interior).
            </p>
            <p className="italic text-zinc-500 dark:text-zinc-400 text-center mt-8">
              Amén.
            </p>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 w-full p-4 sm:p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-background via-background/95 to-transparent dark:from-[#121214] dark:via-[#121214]/95 dark:to-transparent flex justify-center z-40">
          <button 
            onClick={() => {
              try {
                const nextDay = currentDay < 9 ? currentDay + 1 : 1;
                localStorage.setItem('active_novena', JSON.stringify({ saint: selectedSaint, mode: novenaMode, day: nextDay }));
                const list = getReminders();
                const novenas = list.filter(r => r.type === 'novena' && r.enabled);
                novenas.forEach(r => markReminderDayCompleted(r.id));
                // El rezo del día alimenta el Cirio: registra la fecha y reaviva la llama (o la libera al concluir la novena)
                markPrayedToday();
                if (currentDay >= 9) {
                  clearCandleBond();
                } else {
                  relightBoundCandle();
                }
              } catch (e) {
                console.warn(e);
              }
              setFlowState('completed');
            }}
            className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs sm:text-sm active:scale-95 transition-all shadow-[0_0_25px_rgba(212,175,55,0.35)] flex items-center justify-center gap-2 min-h-[52px] cursor-pointer"
          >
            <CheckCircle2 size={18} />
            Marcar Día {currentDay} Completado
          </button>
        </div>
      </main>
    );
  }

  if (flowState === 'completed') {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center font-sans bg-background text-text-main p-6 relative transition-colors duration-300">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="z-10 flex flex-col items-center text-center animate-in zoom-in duration-500 max-w-sm w-full">
          <div className="w-20 h-20 bg-[#D4AF37]/15 rounded-full flex items-center justify-center mb-6 border border-[#D4AF37]/30">
            <CheckCircle2 size={38} className="text-[#D4AF37]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif text-[#78540B] dark:text-[#D4AF37] mb-2 font-bold">¡Día {currentDay} Completado!</h1>
          <p className="text-[#27272A] dark:text-[#D4D4D8] font-serif italic text-base sm:text-lg mb-8 leading-relaxed">
            {currentDay < 9
              ? `Que la paz de esta oración te acompañe en este día. Vuelve mañana para continuar con el Día ${currentDay + 1}.`
              : '¡Has culminado los 9 días del Santo Novenario! Que el Señor escuche tu súplica.'}
          </p>

          <div className="flex flex-col gap-3 w-full">
            <Link 
              href={`/${displayLocale}`}
              className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-4 px-6 rounded-2xl text-sm uppercase tracking-wider shadow-lg text-center active:scale-95 transition-all flex items-center justify-center gap-2 min-h-[50px]"
            >
              <ChevronLeft size={18} />
              Volver al Altar
            </Link>
          </div>
        </div>

        {/* Modal de Consentimiento de Recordatorios */}
        {showReminderModal && (
          <ReminderConsentModal
            isOpen={showReminderModal}
            onClose={() => setShowReminderModal(false)}
            type="novena"
            title={`Novena: ${selectedSaint}`}
            intention={activeIntention || undefined}
            locale={displayLocale}
          />
        )}
      </main>
    );
  }

  return (
    <>
      {showReminderModal && (
        <ReminderConsentModal
          isOpen={showReminderModal}
          onClose={() => setShowReminderModal(false)}
          type="novena"
          title={`Novena: ${selectedSaint}`}
          intention={activeIntention || undefined}
          locale={displayLocale}
        />
      )}
    </>
  );
}
