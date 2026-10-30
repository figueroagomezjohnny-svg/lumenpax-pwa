"use client"
import { triggerTactileFeedback } from '@/lib/haptics';
import { markPrayedToday, relightBoundCandle, clearCandleBond } from '@/lib/candleRitual';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { PRAYERS, getMysteryOfTheDay } from '../rezo/prayers';
import { CheckCircle2, ChevronLeft, ArrowLeft, ArrowRight, Sparkles, Bell } from 'lucide-react';
import { trackNovenaStart } from '@/app/actions';
import ReminderConsentModal from '@/components/ReminderConsentModal';
import { getReminders, markReminderDayCompleted } from '@/lib/PrayerReminders';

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
  
  // Flujo: 'setup' -> 'rosario' -> 'prayer' -> 'completed'
  const [flowState, setFlowState] = useState<'setup' | 'rosario' | 'prayer' | 'completed'>('setup');
  
  // Setup config
  const [selectedSaint, setSelectedSaint] = useState(SAINTS[0]);
  const [novenaMode, setNovenaMode] = useState<'solo' | 'rosario'>('solo');
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1);
  const [activeIntention, setActiveIntention] = useState<string | null>(null);
  const [showReminderModal, setShowReminderModal] = useState(false);
  
  // Rosary config
  const [beadIndex, setBeadIndex] = useState(0);
  const [mysteryType] = useState<'joyful'|'sorrowful'|'glorious'|'luminous'>(() => getMysteryOfTheDay(new Date()));

  useEffect(() => {
    queueMicrotask(() => {
      try {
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
    } catch {
      // Almacenamiento no disponible
    }
    
    // Petición silenciosa al Server Action para métricas cookieless
    trackNovenaStart(novenaMode).catch(() => {});

    setFlowState(novenaMode === 'rosario' ? 'rosario' : 'prayer');
  };

  // ---------------------------------------------
  // LÓGICA DEL ROSARIO (Si eligió Rosario + Novena)
  // ---------------------------------------------
  const texts = PRAYERS[displayLocale] || PRAYERS.es;

  const rosarySequence = React.useMemo(() => {
    if (!texts || !texts.mysteries) return [];
    const seq = [];
    seq.push({ name: 'Señal de la Cruz', text: texts.signOfCross });
    seq.push({ name: 'Credo', text: texts.creed });
    seq.push({ name: 'Padre Nuestro', text: texts.ourFather });
    seq.push({ name: 'Ave María (1/3)', text: texts.hailMary });
    seq.push({ name: 'Ave María (2/3)', text: texts.hailMary });
    seq.push({ name: 'Ave María (3/3)', text: texts.hailMary });
    seq.push({ name: 'Gloria', text: texts.gloryBe });
    
    const mysteries = texts.mysteries[mysteryType];
    for (let i = 0; i < 5; i++) {
      const mystery = mysteries[i];
      const num = i + 1;
      seq.push({ name: `Misterio ${num}`, text: `${mystery.title}\n\nFruto del misterio: ${mystery.fruit}` });
      seq.push({ name: `Padre Nuestro (${num})`, text: texts.ourFather });
      for (let a = 1; a <= 10; a++) {
        seq.push({ name: `Ave María (${a}/10)`, text: texts.hailMary });
      }
      seq.push({ name: `Gloria (${num})`, text: texts.gloryBe });
      seq.push({ name: `Jaculatoria (${num})`, text: texts.fatima });
    }
    seq.push({ name: 'Salve Regina', text: texts.salveRegina });
    seq.push({ name: 'Letanías (Resumen)', text: texts.litanySummary });
    
    return seq;
  }, [texts, mysteryType]);

  const visualNodes = React.useMemo(() => {
    const nodes: { id: number, type: 'cross'|'medal'|'large'|'small', states: number[], cx: number, cy: number, r: number }[] = [];
    let id = 0;
    const pushN = (type: 'cross'|'medal'|'large'|'small', states: number[], cx: number, cy: number, r: number) => nodes.push({ id: id++, type, states, cx, cy, r });

    pushN('cross', [0, 1], 150, 490, 0); 
    pushN('large', [2], 150, 425, 6);    
    pushN('small', [3], 150, 400, 4);    
    pushN('small', [4], 150, 380, 4);    
    pushN('small', [5], 150, 360, 4);    
    pushN('large', [6], 150, 330, 6);    
    pushN('medal', [7, 8], 150, 280, 0); 

    const startAngle = 100 * Math.PI / 180;
    const endAngle = 440 * Math.PI / 180;
    const step = (endAngle - startAngle) / 53;
    let loopIndex = 0;

    for(let i=0; i<5; i++) {
      const base = 7 + i * 14;
      for(let a=0; a<10; a++) {
        const angle = startAngle + loopIndex * step;
        pushN('small', [base + 2 + a], 150 + 110 * Math.cos(angle), 140 + 110 * Math.sin(angle), 4);
        loopIndex++;
      }
      if (i < 4) {
        const nextBase = base + 14;
        const angle = startAngle + loopIndex * step;
        pushN('large', [base + 12, base + 13, nextBase, nextBase + 1], 150 + 110 * Math.cos(angle), 140 + 110 * Math.sin(angle), 6);
        loopIndex++;
      } else {
        const medalNode = nodes.find(n => n.type === 'medal');
        if (medalNode) medalNode.states.push(base + 12, base + 13, 77, 78);
      }
    }
    return nodes;
  }, []);

  const pendantPath = "M 150 280 L 150 490";
  const loopNodes = visualNodes.slice(7);
  const loopPath = `M 150 280 ` + loopNodes.map(n => `L ${n.cx} ${n.cy}`).join(' ') + ` L 150 280`;

  const nextBead = () => {
    if (beadIndex < rosarySequence.length - 1) {
      triggerTactileFeedback(15);
      setBeadIndex(b => b + 1);
    }
  };

  const prevBead = () => {
    if (beadIndex > 0) setBeadIndex(b => b - 1);
  };

  const currentPrayer = rosarySequence[beadIndex] || { name: '', text: '' };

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
      <main className="min-h-[100dvh] flex flex-col font-sans bg-background text-text-main p-6 pb-28 max-w-xl mx-auto w-full transition-colors duration-300">
        {/* Navegación de retorno al Altar */}
        <div className="flex items-center justify-between pt-2 mb-6 gap-3">
          <div className="flex items-center gap-3">
            <Link 
              href={`/${displayLocale}`}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/5 dark:bg-[#1a1a1c] hover:bg-black/10 dark:hover:bg-[#27272a] border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-all shadow-sm active:scale-95"
            >
              <ChevronLeft size={18} className="text-[#D4AF37]" />
              <span className="text-xs sm:text-sm font-semibold">Altar</span>
            </Link>
            <div>
              <h1 className="text-xl font-serif text-[#1C1917] dark:text-[#D4AF37] tracking-wider uppercase leading-tight font-bold">Iniciar Novenario</h1>
              <p className="text-[#57534E] dark:text-zinc-400 text-xs">9 días continuos de intercesión</p>
            </div>
          </div>
        </div>

        {activeIntention && (
          <div className="mb-6 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#78540B] dark:text-[#D4AF37] px-4 py-2.5 rounded-2xl text-xs font-medium flex items-center gap-2 shadow-sm">
            <Sparkles size={16} className="shrink-0 text-[#D4AF37]" />
            <span className="truncate">Ofrecido por: <strong>{activeIntention}</strong></span>
          </div>
        )}

        <div className="space-y-8 flex-1">
          {/* Selector de Santo */}
          <div className="space-y-3">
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
          <div className="space-y-3">
            <label className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold block">2. ¿Cómo deseas orar cada día?</label>
            <div className="grid grid-cols-1 gap-3">
              <div 
                onClick={() => setNovenaMode('solo')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${novenaMode === 'solo' ? 'bg-[#D4AF37]/15 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]' : 'bg-[#F3EFE6] dark:bg-[#1a1a1c] border-black/10 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20'}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`font-serif text-base font-bold ${novenaMode === 'solo' ? 'text-[#78540B] dark:text-[#D4AF37]' : 'text-zinc-900 dark:text-zinc-200'}`}>Solo Oración de la Novena</h3>
                  {novenaMode === 'solo' && <div className="w-4 h-4 rounded-full bg-[#D4AF37] flex items-center justify-center"><div className="w-1.5 h-1.5 bg-[#FDFBF7] dark:bg-[#121214] rounded-full"></div></div>}
                </div>
                <p className="text-xs text-[#57534E] dark:text-zinc-400">Lectura directa de las meditaciones y gozos de cada día (aprox. 5 min).</p>
              </div>

              <div 
                onClick={() => setNovenaMode('rosario')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${novenaMode === 'rosario' ? 'bg-[#D4AF37]/15 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]' : 'bg-[#F3EFE6] dark:bg-[#1a1a1c] border-black/10 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20'}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`font-serif text-base font-bold ${novenaMode === 'rosario' ? 'text-[#78540B] dark:text-[#D4AF37]' : 'text-zinc-900 dark:text-zinc-200'}`}>Santo Rosario + Novena</h3>
                  {novenaMode === 'rosario' && <div className="w-4 h-4 rounded-full bg-[#D4AF37] flex items-center justify-center"><div className="w-1.5 h-1.5 bg-[#FDFBF7] dark:bg-[#121214] rounded-full"></div></div>}
                </div>
                <p className="text-xs text-[#57534E] dark:text-zinc-400">Reza las cuentas del rosario primero, y concluye con la oración litúrgica.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Botón: Activar recordatorio en la app */}
        <button 
          type="button"
          onClick={() => setShowReminderModal(true)}
          className="mt-4 w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-black/10 dark:border-[#27272A] hover:border-[#D4AF37] text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] bg-black/5 dark:bg-white/5 transition-all cursor-pointer active:scale-98 shadow-sm"
        >
          <Bell size={16} className="text-[#D4AF37]" />
          <span>[ 🔔 Activar recordatorio en la app ]</span>
        </button>

        <button 
          onClick={handleStart}
          className="mt-4 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] px-6 py-4 rounded-2xl font-bold uppercase tracking-wider text-sm active:scale-95 transition-all shadow-[0_0_20px_rgba(212,175,55,0.25)] w-full flex justify-center items-center gap-2 min-h-[52px] cursor-pointer"
        >
          Iniciar Día {currentDay} de 9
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

  if (flowState === 'rosario') {
    return (
      <main className="h-[100dvh] flex flex-col font-sans bg-background text-text-main overflow-hidden relative transition-colors duration-300">
        <header className="absolute top-0 left-0 w-full flex justify-between items-center p-4 sm:p-6 z-50 pointer-events-none bg-gradient-to-b from-background via-background/90 to-transparent dark:from-[#121214] dark:via-[#121214]/90 dark:to-transparent">
          <div className="flex items-center gap-2 pointer-events-auto">
            <button 
              onClick={() => setFlowState('setup')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/5 dark:bg-[#1a1a1c]/90 border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-all text-xs font-semibold cursor-pointer"
            >
              <ChevronLeft size={16} /> Salir
            </button>
            <h1 className="text-base sm:text-lg font-serif text-[#78540B] dark:text-[#D4AF37] tracking-wider uppercase drop-shadow-sm font-bold">Novenario</h1>
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <span className="bg-black/5 dark:bg-[#1a1a1c]/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-black/10 dark:border-white/10 text-xs uppercase tracking-wider text-[#78540B] dark:text-[#D4AF37] font-bold">
              Paso 1: Rosario
            </span>
          </div>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center pt-20 pb-[42vh] w-full cursor-pointer relative z-10 px-4" onClick={nextBead}>
          <svg viewBox="0 0 300 560" className="w-full h-full max-h-[58vh] object-contain drop-shadow-2xl">
            <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <path d={pendantPath} stroke="#A1A1AA" strokeWidth="1.5" fill="none" className="dark:stroke-[#27272A]" />
            <path d={loopPath} stroke="#A1A1AA" strokeWidth="1.5" fill="none" className="dark:stroke-[#27272A]" />
            
            {visualNodes.map(node => {
              const isActive = node.states.includes(beadIndex);
              const isPast = Math.max(...node.states) < beadIndex;
              if (node.type === 'cross') {
                return (
                  <g key={node.id} transform={`translate(${node.cx - 35}, ${node.cy - 55})`} className="transition-all duration-700">
                     <CrucifixG active={isActive} isPast={isPast} />
                  </g>
                );
              }
              if (node.type === 'medal') {
                return (
                  <g key={node.id} transform={`translate(${node.cx - 30}, ${node.cy - 35})`} className="transition-all duration-700">
                     <MedalG active={isActive} isPast={isPast} />
                  </g>
                );
              }
              const beadFill = isActive ? "#D4AF37" : isPast ? "rgba(212,175,55,0.4)" : "#71717A";
              const beadStroke = isActive ? "none" : isPast ? "rgba(212,175,55,0.5)" : "none";
              return (
                <circle 
                  key={node.id} cx={node.cx} cy={node.cy} r={isActive ? node.r * 1.5 : node.r} 
                  fill={beadFill} stroke={beadStroke} strokeWidth={1}
                  className="transition-all duration-500" filter={isActive ? "url(#glow)" : ""}
                />
              );
            })}
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 w-full bg-[#F3EFE6]/95 dark:bg-[#18181B]/95 backdrop-blur-xl border-t border-[#D4AF37]/30 p-5 sm:p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] z-50 rounded-t-3xl shadow-[0_-15px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_-15px_50px_rgba(0,0,0,0.9)] flex flex-col items-center text-center pointer-events-auto">
          <div className="flex items-center justify-between w-full max-w-md mb-2 px-1">
            <span className="text-xs sm:text-sm uppercase tracking-wider text-[#78540B] dark:text-[#D4AF37] font-bold text-left truncate flex-1">
              {currentPrayer.name}
            </span>
            <span className="text-[11px] text-zinc-600 dark:text-zinc-400 bg-black/5 dark:bg-black/40 px-2.5 py-0.5 rounded-full font-mono shrink-0 ml-2 border border-black/10 dark:border-white/5 inline-flex items-center justify-center text-center leading-none">
              {beadIndex + 1} / {rosarySequence.length}
            </span>
          </div>

          <div className="w-full max-w-md max-h-[32vh] overflow-y-auto px-2 py-1 scrollbar-thin">
            <p className="text-[18px] font-serif text-[#1C1917] dark:text-zinc-100 leading-relaxed italic animate-in fade-in slide-in-from-bottom-2 duration-300 whitespace-pre-line" key={beadIndex}>
              &quot;{currentPrayer.text}&quot;
            </p>
          </div>
          
          <div className="mt-4 flex items-center justify-center gap-3 w-full max-w-md">
            {beadIndex > 0 && (
              <button 
                onClick={prevBead} 
                className="bg-black/5 dark:bg-[#27272a] hover:bg-black/10 dark:hover:bg-[#323236] border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 px-5 py-3.5 rounded-full font-bold uppercase tracking-wider text-xs active:scale-95 transition-all flex items-center justify-center gap-1.5 min-h-[48px] cursor-pointer"
              >
                <ArrowLeft size={16} />
                <span className="hidden sm:inline">Anterior</span>
              </button>
            )}

            {beadIndex < rosarySequence.length - 1 ? (
              <button 
                onClick={nextBead} 
                className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] px-8 py-3.5 rounded-full font-bold uppercase tracking-wider text-xs sm:text-sm active:scale-95 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
              >
                <span>Avanzar Cuenta</span>
                <ArrowRight size={18} strokeWidth={2.5} />
              </button>
            ) : (
              <button 
                onClick={() => setFlowState('prayer')} 
                className="flex-1 bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] px-8 py-3.5 rounded-full font-bold uppercase tracking-wider text-xs sm:text-sm active:scale-95 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
              >
                <span>Continuar a Oración</span>
                <ArrowRight size={18} strokeWidth={2.5} />
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  if (flowState === 'prayer') {
    return (
      <main className="min-h-[100dvh] flex flex-col font-sans bg-background text-text-main p-6 sm:p-8 lg:p-12 pb-[calc(7rem+env(safe-area-inset-bottom))] relative max-w-4xl mx-auto w-full transition-colors duration-300">
        <header className="mb-8 pt-2 flex justify-between items-center border-b border-black/10 dark:border-white/5 pb-4">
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
              <h2 className="text-xl font-serif text-[#78540B] dark:text-[#D4AF37] font-bold leading-tight">{selectedSaint}</h2>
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

        <div className="flex-1 w-full">
          <div className={`prose prose-zinc dark:prose-invert prose-p:font-serif ${prayerFontClasses} prose-p:text-zinc-800 dark:prose-p:text-zinc-200`}>
            <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-[#D4AF37] first-letter:mr-3 first-letter:float-left">
              Oh clementísima Virgen y Madre, que en este día primero nos recuerdas la virtud de la humildad y la entrega confiada. Concede a tu siervo la gracia de elevar el corazón a Dios y alcanzar fortaleza en esta necesidad.
            </p>
            <p className="mt-4">
              (Aquí se despliega la meditación y los gozos del primer día de la novena dedicada a {selectedSaint}. Dedica unos momentos de silencio y contemplación interior).
            </p>
            <p className="italic text-zinc-500 dark:text-zinc-400 text-center mt-10">
              Amén.
            </p>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 w-full p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-background via-background/95 to-transparent dark:from-[#121214] dark:via-[#121214]/95 dark:to-transparent flex justify-center z-40">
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
      <main className="min-h-[100dvh] flex flex-col items-center justify-center font-sans bg-background text-text-main p-6 relative overflow-hidden transition-colors duration-300">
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

// Componentes SVG del Rosario
function CrucifixG({ active, isPast }: { active: boolean, isPast: boolean }) {
  const color = active ? "#D4AF37" : isPast ? "#a1a1aa" : "#52525b";
  const crossColor = active ? "#2c2c2e" : "#1a1a1c";
  return (
    <>
      <rect x="33" y="0" width="4" height="110" rx="1" fill={crossColor} stroke="#3a3a3c" strokeWidth="0.5" />
      <rect x="15" y="25" width="40" height="4" rx="1" fill={crossColor} stroke="#3a3a3c" strokeWidth="0.5" />
      {active && <circle cx="35" cy="27" r="18" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.8" filter="url(#glow)" />}
      <circle cx="35" cy="19" r="2.5" fill={color} fillOpacity="0.9" />
      <path d="M35 24 C 25 24, 18 26, 18 26 L 18 27 C 22 26, 30 25, 35 25 C 40 25, 48 26, 52 27 L 52 26 C 52 26, 45 24, 35 24 Z" fill={color} fillOpacity="0.9" />
      <path d="M34 24 H 36 L 35.5 45 H 34.5 Z" fill={color} fillOpacity="0.9" />
      <path d="M34.5 45 H 35.5 L 35 60 H 35 Z" stroke={color} strokeWidth="1" strokeOpacity="0.9" strokeLinecap="round" />
    </>
  );
}

function MedalG({ active, isPast }: { active: boolean, isPast: boolean }) {
  const color = active ? "#D4AF37" : isPast ? "#a1a1aa" : "#52525b";
  return (
    <>
      <circle cx="30" cy="5" r="4" fill="#121214" stroke="#3a3a3c" strokeWidth="1.5" />
      <circle cx="30" cy="65" r="4" fill="#121214" stroke="#3a3a3c" strokeWidth="1.5" />
      <ellipse cx="30" cy="35" rx="22" ry="26" fill="#1c1c1e" stroke="#3a3a3c" strokeWidth="1.5" />
      <ellipse cx="30" cy="35" rx="20" ry="24" fill="#121214" stroke={color} strokeWidth="1.5" strokeDasharray={active ? "none" : "2 2"} />
      {active && <circle cx="30" cy="28" r="10" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.8" filter="url(#glow)" />}
      <path d="M24 45 C 24 35, 26 28, 30 28 C 34 28, 36 35, 36 45 Z" fill={color} fillOpacity="0.8" />
      <circle cx="30" cy="26" r="4" fill={color} fillOpacity="0.9" />
      <path d="M34 43 C 34 38, 35 34, 37 34 C 39 34, 40 38, 40 43 Z" fill={color} fillOpacity="0.7" />
      <circle cx="37" cy="32" r="2.5" fill={color} fillOpacity="0.9" />
      <path d="M22 47 Q 30 50 38 47" stroke={color} strokeWidth="1" fill="none" strokeOpacity="0.5" />
    </>
  );
}
