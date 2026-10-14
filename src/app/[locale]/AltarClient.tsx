"use client"
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import LanguageSelector from '@/components/LanguageSelector';
import ThemeToggle from '@/components/ThemeToggle';
import { useRouter } from 'next/navigation';
import { X, Flame, CalendarClock, ListTodo, Plus, Check, Edit2, Shield, Sparkles, Info, User, Search, Pencil, MapPin, Calendar } from 'lucide-react';
import RosaryIcon from '@/components/RosaryIcon';
import { downloadCalendarEvent } from '@/lib/calendar';
import { ui, type UiKey } from '@/lib/ui';
import type { DailyLiturgy } from '@/lib/liturgy';
import { countryDevotionMap, type SaintRecord, formatSaintTitle } from '@/lib/saints';
import { supabase } from '@/lib/supabase';
import { trackCandleLit } from '@/app/actions';
import LiturgyModal from '@/components/LiturgyModal';
import LiturgicalImage from '@/components/LiturgicalImage';
import { getCustodyTexts } from '@/lib/custody-i18n';


const POPULAR_PATRONS = [
  "San Padre Pío de Pietrelcina",
  "San José Gregorio Hernández",
  "Beato Carlo Acutis",
  "San José",
  "San Judas Tadeo",
  "San Miguel Arcángel",
  "San Benito Abad",
  "San Francisco de Asís",
  "San Antonio de Padua",
  "San Martín de Porres",
  "Santa Rosa de Lima",
  "San Chárbel Makhlouf",
  "San Juan Pablo II",
  "San Óscar Romero",
  "San Juan Bosco",
  "Santa Teresa de Lisieux",
  "Santa Faustina Kowalska",
  "Santa Teresa de Calcuta",
  "San Expedito"
];

const POPULAR_MARIAN = [
  "Nuestra Señora del Socorro",
  "Virgen de Guadalupe",
  "Divina Pastora",
  "Nuestra Señora de Coromoto",
  "Virgen de Chiquinquirá",
  "Virgen de la Caridad del Cobre",
  "Nuestra Señora de Aparecida",
  "Nuestra Señora de Fátima",
  "Nuestra Señora de Lourdes",
  "Nuestra Señora de Czestochowa",
  "Virgen del Carmen",
  "Virgen Desatanudos",
  "Virgen de Luján",
  "Virgen de la Medalla Milagrosa",
  "María Auxiliadora"
];

interface PersonalIntention {
  id: string;
  type: string;
  category: string;
  text: string;
  date: string;
  expiresAt?: string | null;
}

export default function AltarClient({ 
  dict, 
  locale, 
  country,
  liturgy,
  initialSaints = []
}: { 
  dict: Record<string, Record<string, string>>, 
  locale: string, 
  country: string,
  liturgy?: DailyLiturgy,
  initialSaints?: SaintRecord[]
}) {
  const router = useRouter();
  const custodyTexts = getCustodyTexts(locale);
  const [userName, setUserName] = useState("");
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState("");

  const [patronTitle, setPatronTitle] = useState("San Padre Pío de Pietrelcina");
  const [patronImageUrl, setPatronImageUrl] = useState<string | null>(null);
  const [patronId, setPatronId] = useState<string | null>(null);

  const [marianTitle, setMarianTitle] = useState("Nuestra Señora del Socorro");
  const [marianImageUrl, setMarianImageUrl] = useState<string | null>(null);
  const [marianId, setMarianId] = useState<string | null>(null);

  const matchSaint = useCallback((target: string, idHint?: string | null) => {
    if (!initialSaints || initialSaints.length === 0) return null;
    if (idHint) {
      const byId = initialSaints.find(s => s.id === idHint);
      if (byId) return byId;
    }
    const tNorm = target.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    return initialSaints.find(s => {
      const titleNorm = s.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      const canonNorm = s.canonical_name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      return (
        titleNorm === tNorm ||
        canonNorm === tNorm ||
        tNorm.includes(canonNorm) ||
        canonNorm.includes(tNorm) ||
        tNorm.includes(titleNorm) ||
        titleNorm.includes(tNorm) ||
        (tNorm.includes("pio") && (titleNorm.includes("pio") || canonNorm.includes("pio"))) ||
        (tNorm.includes("socorro") && (titleNorm.includes("socorro") || canonNorm.includes("socorro")))
      );
    });
  }, [initialSaints]);

  const handleGoToFicha = (type: 'patron' | 'marian') => {
    const id = type === 'patron' ? patronId : marianId;
    const title = type === 'patron' ? patronTitle : marianTitle;

    if (id) {
      router.push(`/${locale}/santoral/${id}`);
      return;
    }

    const matched = matchSaint(title);
    if (matched?.id) {
      router.push(`/${locale}/santoral/${matched.id}`);
      return;
    }

    router.push(`/${locale}/santoral?q=${encodeURIComponent(title)}`);
  };

  const [saintPickerType, setSaintPickerType] = useState<'patron' | 'marian' | null>(null);
  const [customSaintText, setCustomSaintText] = useState("");

  const t = (k: UiKey) => ui(locale, k);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [isCandleLit, setIsCandleLit] = useState(false);
  const [activeCandlesCount, setActiveCandlesCount] = useState<number>(0);
  const [personalIntentions, setPersonalIntentions] = useState<PersonalIntention[]>([]);
  const [showMissionaryNotice, setShowMissionaryNotice] = useState(false);
  
  // Modales
  const [intentionsSheetOpen, setIntentionsSheetOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<string>('cirio');
  const [newCat, setNewCat] = useState('health');
  const [newText, setNewText] = useState("");
  
  const [personalIntentionsSheetOpen, setPersonalIntentionsSheetOpen] = useState(false);
  const [rosaryOptionsOpen, setRosaryOptionsOpen] = useState(false);
  const [missionOpen, setMissionOpen] = useState(false);
  const [liturgyModalOpen, setLiturgyModalOpen] = useState(false);
  const [calendarConfirmation, setCalendarConfirmation] = useState<{
    isOpen: boolean;
    type: 'cirio' | 'novena';
    title: string;
    description: string;
  } | null>(null);
  const [calendarToast, setCalendarToast] = useState(false);

  const categories = [
    { id: 'health', label: dict?.Categories?.health || 'Salud y Sanación' },
    { id: 'thanksgiving', label: dict?.Categories?.thanksgiving || 'Acción de Gracias' },
    { id: 'peace_family', label: dict?.Categories?.peace_family || 'Familia y Reconciliación' },
    { id: 'work_needs', label: dict?.Categories?.work_needs || 'Trabajo y Necesidades' },
    { id: 'departed', label: dict?.Categories?.departed || 'Eterno Descanso' },
    { id: 'special', label: dict?.Categories?.special || 'Intención Especial' },
    { id: 'church_mission', label: dict?.Categories?.church_mission || 'Por la Iglesia y el Papa' },
    { id: 'world_peace_wisdom', label: dict?.Categories?.world_peace_wisdom || 'Paz Mundial y Sabiduría' }
  ];

  useEffect(() => {
    const storedName = localStorage.getItem('user_name');
    if (storedName) {
      queueMicrotask(() => {
        setUserName(storedName);
        setNameInput(storedName);
      });
    }

    const devotions = countryDevotionMap(country);
    const defaultPatronName = devotions.s;
    const defaultMarianName = devotions.m;

    // Consultar el contador real de cirios activos en Supabase
    supabase
      .from('candles')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true)
      .then(({ count, error }) => {
        if (!error && typeof count === 'number') {
          setActiveCandlesCount(count);
        }
      });

    // 1. Santo Patrono (desde Supabase o estado local)
    const savedPatronRaw = localStorage.getItem('patron_saint');
    let targetPatronName = defaultPatronName;
    let savedPatronImg: string | null = null;
    let savedPatronId: string | null = null;

    if (savedPatronRaw) {
      try {
        const parsed = JSON.parse(savedPatronRaw);
        if (parsed && typeof parsed === 'object') {
          targetPatronName = parsed.title || defaultPatronName;
          savedPatronImg = parsed.image_url || null;
          savedPatronId = parsed.id || null;
        } else if (typeof parsed === 'string') {
          targetPatronName = parsed;
        } else {
          targetPatronName = savedPatronRaw;
        }
      } catch {
        targetPatronName = savedPatronRaw;
      }
    }

    const foundPatron = matchSaint(targetPatronName, savedPatronId);

    // 2. Advocación Mariana (desde Supabase o estado local)
    const savedMarianRaw = localStorage.getItem('marian_devotion');
    let targetMarianName = defaultMarianName;
    let savedMarianImg: string | null = null;
    let savedMarianId: string | null = null;

    if (savedMarianRaw) {
      try {
        const parsed = JSON.parse(savedMarianRaw);
        if (parsed && typeof parsed === 'object') {
          targetMarianName = parsed.title || defaultMarianName;
          savedMarianImg = parsed.image_url || null;
          savedMarianId = parsed.id || null;
        } else if (typeof parsed === 'string') {
          targetMarianName = parsed;
        } else {
          targetMarianName = savedMarianRaw;
        }
      } catch {
        targetMarianName = savedMarianRaw;
      }
    }

    const foundMarian = matchSaint(targetMarianName, savedMarianId);

    const savedIntentions = localStorage.getItem('personal_intentions');

    queueMicrotask(() => {
      if (foundPatron) {
        setPatronTitle(foundPatron.title);
        setPatronImageUrl(foundPatron.image_url || savedPatronImg || null);
        setPatronId(foundPatron.id);
      } else {
        setPatronTitle(targetPatronName);
        setPatronImageUrl(savedPatronImg || null);
        setPatronId(savedPatronId || null);
      }

      if (foundMarian) {
        setMarianTitle(foundMarian.title);
        setMarianImageUrl(foundMarian.image_url || savedMarianImg || null);
        setMarianId(foundMarian.id);
      } else {
        setMarianTitle(targetMarianName);
        setMarianImageUrl(savedMarianImg || null);
        setMarianId(savedMarianId || null);
      }

      if (savedIntentions) {
        try {
          const parsed: PersonalIntention[] = JSON.parse(savedIntentions);
          setPersonalIntentions(parsed);
          
          const candleIntention = parsed.find(item => item.type === 'cirio');
          if (candleIntention) {
            const isCustodio = typeof window !== 'undefined' && localStorage.getItem('lumenpax_is_custodio') === 'true';
            if (candleIntention.expiresAt) {
              const expDate = new Date(candleIntention.expiresAt);
              setIsCandleLit(new Date() < expDate);
            } else if (candleIntention.date) {
              // Retrocompatibilidad: 9 días para custodios, 24 horas para usuarios generales
              const duration = isCustodio ? 9 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
              const expDate = new Date(new Date(candleIntention.date).getTime() + duration);
              setIsCandleLit(new Date() < expDate);
            } else {
              setIsCandleLit(false);
            }
          } else {
            setIsCandleLit(false);
          }
        } catch (e) {
          console.error(e);
        }
      } else {
        setIsCandleLit(false);
      }
    });
  }, [country, matchSaint]);

  // Mecenazgo Misionero / Fondo Fraterno para comunidades en crisis
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isCustodio = localStorage.getItem('lumenpax_is_custodio') === 'true';
    const modalAlreadyShown = localStorage.getItem('lumenpax_missionary_modal_shown') === 'true';
    const savedKey = localStorage.getItem('lumenpax_custodio_key') || '';

    let token = localStorage.getItem('lumenpax_user_token');
    if (!token) {
      token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : 'lumenpax_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
      localStorage.setItem('lumenpax_user_token', token);
    }

    if (isCustodio && savedKey.startsWith('LP-MIS-') && !modalAlreadyShown) {
      queueMicrotask(() => setShowMissionaryNotice(true));
      return;
    }

    if (!isCustodio && country) {
      fetch('/api/custodians/claim-missionary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ country, user_token: token }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.ok && data.granted && data.key) {
            localStorage.setItem('lumenpax_is_custodio', 'true');
            localStorage.setItem('lumenpax_custodio_key', data.key);
            localStorage.setItem('lumenpax_custody_role', 'custodian');
            localStorage.setItem('lumenpax_max_keys', '0');
            setShowMissionaryNotice(true);
          }
        })
        .catch((err) => console.warn('[missionary claim check error]', err));
    }
  }, [country]);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      localStorage.setItem('user_name', nameInput.trim());
      setUserName(nameInput.trim());
    }
    setIsEditingName(false);
  };

  const handleCancelName = () => {
    setNameInput(userName);
    setIsEditingName(false);
  };

  const selectSaint = (item: string | SaintRecord) => {
    let chosenTitle = typeof item === 'string' ? item : item.title;
    let chosenImg: string | null = typeof item === 'object' ? (item.image_url || null) : null;
    let chosenId: string | null = typeof item === 'object' ? item.id : null;

    const matched = matchSaint(chosenTitle, chosenId);
    if (matched) {
      chosenTitle = matched.title;
      chosenImg = matched.image_url || chosenImg || null;
      chosenId = matched.id;
    }

    if (saintPickerType === 'patron') {
      setPatronTitle(chosenTitle);
      setPatronImageUrl(chosenImg);
      setPatronId(chosenId);
      localStorage.setItem('patron_saint', JSON.stringify({ id: chosenId, title: chosenTitle, image_url: chosenImg }));
    } else if (saintPickerType === 'marian') {
      setMarianTitle(chosenTitle);
      setMarianImageUrl(chosenImg);
      setMarianId(chosenId);
      localStorage.setItem('marian_devotion', JSON.stringify({ id: chosenId, title: chosenTitle, image_url: chosenImg }));
    }
    setSaintPickerType(null);
    setCustomSaintText("");
  };

  const openIntentions = (action: string) => {
    setPendingAction(action);
    setSaveError(null);
    setIntentionsSheetOpen(true);
  };

  const executeAction = () => {
     // Intercesión obligatoria: sin intención NO se enciende el cirio, ni se inicia oración/novena con intención
     const text = newText.trim();
     if (!text || isSaving) {
       if (!text) setSaveError(t('sheet_required'));
       return;
     }

     setIsSaving(true);
     setSaveError(null);
     try {
        let saved: PersonalIntention[] = [];
        try {
          const raw = JSON.parse(localStorage.getItem('personal_intentions') || '[]');
          if (Array.isArray(raw)) saved = raw;
        } catch {
          saved = []; // almacenamiento corrupto: se reinicia sin romper el altar
        }
        const isCustodio = typeof window !== 'undefined' && localStorage.getItem('lumenpax_is_custodio') === 'true';
        const candleDurationMs = isCustodio
          ? 9 * 24 * 60 * 60 * 1000 // 9 días seguidos para custodios (durante las novenas)
          : 24 * 60 * 60 * 1000;    // 24 horas para usuarios en general

        const newIntention: PersonalIntention = {
          id: Date.now().toString(),
          type: pendingAction,
          category: newCat,
          text,
          date: new Date().toISOString(),
          expiresAt: pendingAction === 'cirio' ? new Date(Date.now() + candleDurationMs).toISOString() : null
        };
        
        const updatedIntentions = [...saved, newIntention];
        localStorage.setItem('personal_intentions', JSON.stringify(updatedIntentions));
        setPersonalIntentions(updatedIntentions);
        
        if (pendingAction === 'cirio') {
            setIsCandleLit(true);
            let token = typeof window !== 'undefined' ? localStorage.getItem('lumenpax_user_token') : null;
            if (!token) {
              token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
                ? crypto.randomUUID()
                : 'lumenpax_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
              localStorage.setItem('lumenpax_user_token', token);
            }
            supabase.from('candles').insert({
              user_token: token,
              is_perpetual: isCustodio,
              expires_at: new Date(Date.now() + candleDurationMs).toISOString(),
              is_active: true
            }).then(() => {
              setActiveCandlesCount(prev => prev + 1);
            });
            trackCandleLit(country).catch(console.error);
        } else if (pendingAction === 'rosario') {
            localStorage.setItem('lumenpax_active_rosary_intention', text);
        } else if (pendingAction === 'novena') {
            localStorage.setItem('lumenpax_active_novena_intention', text);
        }
     } catch (e) {
        console.error(e);
        setSaveError(t('sheet_error'));
        setIsSaving(false);
        return;
     }

     setIsSaving(false);
     setIntentionsSheetOpen(false);
     setNewText("");
     
     if (pendingAction === 'cirio') {
       setCalendarConfirmation({
         isOpen: true,
         type: 'cirio',
         title: dict?.Calendar?.candle_event_title || "LumenPax — Cirio de Oración (9 Días)",
         description: text,
       });
     } else if (pendingAction === 'novena') {
       setCalendarConfirmation({
         isOpen: true,
         type: 'novena',
         title: dict?.Calendar?.novena_event_title
           ? dict.Calendar.novena_event_title.replace('{title}', text || 'Intención')
           : `LumenPax — Novena: ${text || 'Intención'}`,
         description: text,
       });
     } else if (pendingAction === 'rosario') {
       router.push(`/${locale}/rezo`);
     }
  }

  return (
    <div className="flex-1 flex flex-col font-sans bg-background text-text-main overflow-hidden relative h-[100dvh] max-h-[100dvh] justify-between pb-[calc(4rem+env(safe-area-inset-bottom))] sm:pb-0 transition-colors duration-300">
      {/* Header / Barra Superior */}
      <header className="flex justify-between items-center px-4 py-2 sm:py-3.5 border-b border-[#E5DFD3] dark:border-white/5 relative z-20 backdrop-blur-md bg-background/90 dark:bg-[#121214]/90 shrink-0 transition-colors duration-300">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
             {isEditingName ? (
               <form onSubmit={handleSaveName} className="flex gap-2 items-center">
                  <span className="text-sm text-[#1C1917] dark:text-zinc-300 font-serif font-semibold">{dict.Altar?.unnamed_altar || "Altar de"}</span>
                  <input 
                    autoFocus 
                    type="text" 
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder={dict.Altar?.name_placeholder || "¿Cómo deseas ser llamado aquí?"} 
                    className="bg-[#E5DFD3] dark:bg-black/60 border border-[#D4AF37] rounded-lg px-2.5 py-1 text-sm text-[#1C1917] dark:text-[#D4AF37] font-semibold w-40 outline-none focus:ring-2 focus:ring-[#D4AF37]" 
                  />
                  <button 
                    type="submit" 
                    className="bg-[#D4AF37] text-black p-1.5 rounded-lg hover:bg-[#ebd074] transition-colors cursor-pointer"
                    title="Guardar nombre"
                  >
                    <Check size={16} strokeWidth={2.5} />
                  </button>
                  <button 
                    type="button" 
                    onClick={handleCancelName}
                    className="bg-surface dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 p-1.5 rounded-lg hover:bg-black/10 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                    title="Cancelar"
                  >
                    <X size={16} />
                  </button>
               </form>
             ) : (
               <button 
                 onClick={() => { setNameInput(userName || ""); setIsEditingName(true); }} 
                 className="group flex items-center gap-2 text-lg sm:text-xl font-serif tracking-wider text-[#1C1917] dark:text-[#D4AF37] hover:text-[#78540B] dark:hover:text-[#ebd074] transition-colors cursor-pointer font-bold"
                 title="Toca para cambiar nombre"
               >
                 <span>{dict.Altar?.unnamed_altar || "Altar de"} {userName || "Mi Hogar"}</span>
                 <Edit2 size={15} className="text-[#78540B] dark:text-zinc-400 group-hover:text-[#1C1917] dark:group-hover:text-[#D4AF37] transition-colors" />
               </button>
             )}
          </div>
        </div>

        {/* Agrupación a la derecha: Toggle de Luz Alabastro / Noche Basalto, Selector de Idioma y [🌿 Misión] */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <ThemeToggle />
            <LanguageSelector currentLocale={locale} />
          </div>

          <button
            type="button"
            onClick={() => setMissionOpen(true)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-xs text-zinc-700 dark:text-zinc-300 hover:text-[#D4AF37] dark:hover:text-[#D4AF37] transition-all font-semibold active:scale-95 shadow-sm cursor-pointer"
            title="Conoce la misión de LumenPax"
          >
            <span>🌿</span>
            <span className="font-serif">{dict.Altar?.mission || "Misión"}</span>
          </button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 flex flex-col items-center justify-between px-3 sm:px-6 py-1 sm:py-3 relative overflow-y-auto sm:overflow-hidden scrollbar-none min-h-0">
        {/* Halo resplandeciente central del altar */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[420px] h-[340px] sm:h-[420px] bg-[#D4AF37]/15 dark:bg-[#D4AF37]/5 rounded-full blur-[80px] sm:blur-[100px] pointer-events-none transition-opacity duration-500"></div>

        {/* Estandarte / Cinta del Calendario Litúrgico Oficial */}
        {liturgy && (
          <div className="relative z-20 w-full max-w-sm sm:max-w-lg mx-auto my-1 px-1 shrink-0">
            <button
              type="button"
              onClick={() => setLiturgyModalOpen(true)}
              className="w-full group flex items-center justify-between gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl sm:rounded-2xl border transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-sm hover:shadow-md"
              style={{
                backgroundColor: `${liturgy.hex}14`,
                borderColor: `${liturgy.hex}45`,
                boxShadow: `0 2px 10px ${liturgy.hex}15`
              }}
              title="Toca para conocer el tiempo litúrgico y significado del color"
            >
              <div className="flex items-center gap-2 min-w-0">
                {/* Orbe litúrgico con anillo palpitante */}
                <div className="relative flex items-center justify-center shrink-0 w-3.5 h-3.5">
                  <span 
                    className="absolute w-full h-full rounded-full animate-ping opacity-60"
                    style={{ backgroundColor: liturgy.hex }}
                  />
                  <span 
                    className="relative w-3 h-3 rounded-full shadow-[0_0_8px_currentColor]"
                    style={{ backgroundColor: liturgy.hex, color: liturgy.hex }}
                  />
                </div>

                <div className="text-left min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span 
                      className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded border leading-none"
                      style={{
                        backgroundColor: `${liturgy.hex}25`,
                        borderColor: `${liturgy.hex}60`,
                        color: liturgy.color === 'white' ? '#78540B' : liturgy.hex
                      }}
                    >
                      {liturgy.seasonName}
                    </span>
                    {liturgy.celebrationRank && (
                      <span className="text-[10px] sm:text-[11px] text-zinc-600 dark:text-zinc-400 font-serif italic truncate">
                        • {liturgy.celebrationRank}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] sm:text-xs font-serif font-bold text-zinc-900 dark:text-zinc-100 truncate mt-0.5 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] transition-colors">
                    {liturgy.celebrationTitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 text-xs font-semibold text-zinc-700 dark:text-zinc-300 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] transition-colors pl-1">
                <span className="hidden sm:inline font-serif text-[11px] opacity-90">
                  {liturgy.colorName[locale] || liturgy.colorName.es}
                </span>
                <span className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-zinc-700 dark:text-zinc-200 border border-black/10 dark:border-white/10 group-hover:border-[#D4AF37]/50 flex items-center gap-1 font-sans">
                  <span>Conocer</span>
                  <Info size={11} />
                </span>
              </div>
            </button>
          </div>
        )}

        {/* TRÍPTICO LAYOUT */}
        <div className="relative z-10 grid grid-cols-3 gap-1.5 sm:gap-3 w-full max-w-sm sm:max-w-lg items-end my-auto py-1 sm:py-2 min-h-[160px] max-h-[220px] sm:max-h-[280px] shrink-0">
          
          {/* Lado Izquierdo: Santo Patrono */}
          <div className="flex flex-col items-center justify-end h-full relative">
            {/* Hornacina / Arco interactivo con micro-icono dorado */}
            <div 
              className="w-14 sm:w-20 h-24 sm:h-32 bg-[#27272A] border border-[#D4AF37]/30 rounded-t-full flex items-center justify-center hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all shadow-xl relative overflow-hidden cursor-pointer active:scale-95 transition-transform group"
              onClick={() => setSaintPickerType('patron')}
              role="button"
              tabIndex={0}
              title={`Toca para cambiar Santo Patrono (${formatSaintTitle(patronTitle, locale)})`}
            >
              {patronImageUrl ? (
                <LiturgicalImage 
                  src={patronImageUrl} 
                  alt={formatSaintTitle(patronTitle, locale)} 
                  containerClassName="rounded-t-full"
                />
              ) : (
                <div className="w-full h-full bg-[#27272A] rounded-t-full flex items-center justify-center">
                  <User size={28} className="text-[#A1A1AA] group-hover:scale-110 transition-transform" />
                </div>
              )}
              {/* Micro-icono minimalista en dorado #D4AF37 */}
              <div 
                className="absolute bottom-1 right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-black/70 border border-[#D4AF37]/60 text-[#D4AF37] flex items-center justify-center shadow-md backdrop-blur-xs pointer-events-none group-hover:scale-110 transition-transform"
                title="Cambiar devoción"
              >
                <Pencil size={10} className="text-[#D4AF37]" />
              </div>
            </div>
             
            {/* Título debajo del arco sin márgenes parásitos */}
            <button
              type="button"
              onClick={() => handleGoToFicha('patron')}
              className="truncate max-w-[105px] sm:max-w-[120px] text-xs font-serif tracking-wide text-zinc-800 dark:text-zinc-300 text-center mt-1 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-colors cursor-pointer"
              title={`Ver ficha devocional de ${formatSaintTitle(patronTitle, locale)}`}
            >
              {formatSaintTitle(patronTitle, locale)}
            </button>
          </div>

          {/* Centro: Crucifijo y Cirio Pascual */}
          <div className="flex flex-col items-center justify-end h-full">
            <div className="relative flex justify-center w-full z-20 mb-1 sm:mb-2">
              {/* Resplandor litúrgico dinámico detrás del Crucifijo central */}
              <div 
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-80 sm:h-80 rounded-full blur-2xl sm:blur-3xl pointer-events-none transition-all duration-700 -z-10 animate-pulse"
                style={{
                  background: `radial-gradient(circle, ${liturgy?.hex || '#1D5A3A'} 0%, ${liturgy?.hex || '#1D5A3A'}40 45%, transparent 70%)`,
                  opacity: 0.32
                }}
              />

              <svg width="75" height="120" viewBox="0 0 70 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_6px_16px_rgba(0,0,0,0.3)] dark:drop-shadow-[0_8px_20px_rgba(0,0,0,0.5)] sm:scale-110 origin-bottom">
                <rect x="33" y="0" width="4" height="110" rx="1" fill="#3D3734" stroke="#2B2522" strokeWidth="0.5" />
                <rect x="15" y="25" width="40" height="4" rx="1" fill="#3D3734" stroke="#2B2522" strokeWidth="0.5" />
                <circle cx="35" cy="27" r="14" stroke="#D4AF37" strokeWidth="0.5" strokeOpacity="0.4" />
                <circle cx="35" cy="19" r="2.5" fill="#D4AF37" fillOpacity="0.9" />
                <path d="M35 24 C 25 24, 18 26, 18 26 L 18 27 C 22 26, 30 25, 35 25 C 40 25, 48 26, 52 27 L 52 26 C 52 26, 45 24, 35 24 Z" fill="#D4AF37" fillOpacity="0.9" />
                <path d="M34 24 H 36 L 35.5 45 H 34.5 Z" fill="#D4AF37" fillOpacity="0.9" />
                <path d="M34.5 45 H 35.5 L 35 60 H 35 Z" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.9" strokeLinecap="round" />
              </svg>
            </div>
            
            {/* Cirio Virtual con resplandor adaptativo */}
            <div className="flex flex-col items-center relative z-10">
              {isCandleLit && (
                <div className="relative w-6 h-8 sm:w-8 sm:h-12 mb-0.5 sm:mb-1 flex items-center justify-center">
                  <div className="absolute inset-0 bg-[#D4AF37] rounded-full blur-md opacity-60 dark:opacity-40 animate-pulse shadow-[0_0_20px_rgba(212,175,55,0.7)] dark:shadow-[0_0_25px_rgba(212,175,55,0.4)]"></div>
                  <div className="absolute bottom-0 left-1/2 w-3.5 h-7 sm:w-4 sm:h-8.5 bg-gradient-to-t from-amber-600 via-yellow-500 to-yellow-100 rounded-[50%_50%_20%_20%] origin-bottom animate-flicker shadow-[0_0_12px_rgba(245,158,11,0.85)]"></div>
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.45)_0%,rgba(212,175,55,0)_70%)] pointer-events-none"></div>
                </div>
              )}
              {!isCandleLit && <div className="h-7 sm:h-11"></div>}
              
              <div className="w-8 sm:w-10 h-14 sm:h-20 bg-gradient-to-b from-[#FFFDF9] to-[#E5DFD3] dark:from-[#fdfbf7] dark:to-[#e3e1db] rounded-t-sm shadow-[0_4px_16px_rgba(212,175,55,0.25)] dark:shadow-[0_0_12px_rgba(212,175,55,0.15)] relative flex flex-col items-center justify-center border border-[#D8D0C0] dark:border-[#c8c6c0]">
                 <span className="text-[#8c1c13] font-serif text-[9px] sm:text-[10px] leading-none mb-0.5 font-bold">Α</span>
                 <svg width="12" height="16" viewBox="0 0 22 34" fill="none" className="text-[#8c1c13] my-0.5 sm:w-[14px] sm:h-[20px]">
                   <rect x="10" y="0" width="2" height="34" fill="currentColor" />
                   <rect x="2" y="10" width="18" height="2" fill="currentColor" />
                 </svg>
                 <span className="text-[#8c1c13] font-serif text-[9px] sm:text-[10px] leading-none mt-0.5 font-bold">Ω</span>
              </div>

              {activeCandlesCount > 0 && (
                <div className="flex items-center gap-1 mt-1 px-1.5 py-0.5 rounded-full bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 border border-[#D4AF37]/25 text-[10px] sm:text-[11px] font-serif font-medium text-[#78540B] dark:text-[#D4AF37]/90 tracking-wide text-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
                  <span>{activeCandlesCount} {t('active_vigils')}</span>
                </div>
              )}
            </div>
          </div>

          {/* Lado Derecho: Advocación Mariana */}
          <div className="flex flex-col items-center justify-end h-full relative">
            {/* Hornacina / Arco interactivo con micro-icono dorado */}
            <div 
              className="w-14 sm:w-20 h-24 sm:h-32 bg-[#27272A] border border-[#D4AF37]/30 rounded-t-full flex items-center justify-center hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all shadow-xl relative overflow-hidden cursor-pointer active:scale-95 transition-transform group"
              onClick={() => setSaintPickerType('marian')}
              role="button"
              tabIndex={0}
              title={`Toca para cambiar Advocación Mariana (${formatSaintTitle(marianTitle, locale)})`}
            >
              {marianImageUrl ? (
                <LiturgicalImage 
                  src={marianImageUrl} 
                  alt={formatSaintTitle(marianTitle, locale)} 
                  containerClassName="rounded-t-full"
                />
              ) : (
                <div className="w-full h-full bg-[#27272A] rounded-t-full flex items-center justify-center">
                  <Sparkles size={28} className="text-[#A1A1AA] group-hover:scale-110 transition-transform" />
                </div>
              )}
              {/* Micro-icono minimalista en dorado #D4AF37 */}
              <div 
                className="absolute bottom-1 right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-black/70 border border-[#D4AF37]/60 text-[#D4AF37] flex items-center justify-center shadow-md backdrop-blur-xs pointer-events-none group-hover:scale-110 transition-transform"
                title="Cambiar devoción"
              >
                <Pencil size={10} className="text-[#D4AF37]" />
              </div>
            </div>
             
            {/* Título debajo del arco sin márgenes parásitos */}
            <button
              type="button"
              onClick={() => handleGoToFicha('marian')}
              className="truncate max-w-[105px] sm:max-w-[120px] text-xs font-serif tracking-wide text-zinc-800 dark:text-zinc-300 text-center mt-1 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-colors cursor-pointer"
              title={`Ver ficha devocional de ${formatSaintTitle(marianTitle, locale)}`}
            >
              {formatSaintTitle(marianTitle, locale)}
            </button>
          </div>
        </div>

        {/* Acciones principales - Encapsulación 100% de pantalla móvil */}
        <div className="flex flex-col gap-2 sm:gap-2.5 w-full max-w-xs z-10 shrink-0 pb-1 sm:pb-2">
          {/* Botón 1: Cirio Pascual / Lámpara Votiva */}
          <button 
            onClick={() => openIntentions('cirio')} 
            className={`w-full py-2.5 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base transition-all duration-300 flex justify-center items-center gap-2.5 cursor-pointer active:scale-95 min-h-[46px] sm:min-h-[52px] ${
              isCandleLit
                ? "bg-[#D4AF37]/20 border-2 border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:bg-[#D4AF37]/30"
                : "bg-[#D4AF37] hover:bg-[#C59F2D] text-zinc-950 shadow-[0_4px_18px_rgba(212,175,55,0.35)] hover:shadow-[0_6px_24px_rgba(212,175,55,0.45)]"
            }`}
          >
            <Flame 
              size={20} 
              className={isCandleLit ? "text-amber-500 fill-amber-500 animate-pulse" : "text-zinc-950 fill-zinc-950/20"} 
            />
            <span className="truncate">
              {isCandleLit 
                ? "Cirio Encendido • Ofrenda Activa" 
                : (dict.Altar?.light_candle || "Encender Cirio")}
            </span>
          </button>
          
          {/* Botón 2: Santo Rosario */}
          <button 
            onClick={() => setRosaryOptionsOpen(true)} 
            className="w-full py-2.5 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base transition-all duration-300 flex justify-center items-center gap-2.5 cursor-pointer active:scale-95 bg-white/80 dark:bg-[#1a1a1e] border-2 border-[#D4AF37]/60 hover:border-[#D4AF37] text-zinc-900 dark:text-zinc-100 hover:text-[#78540B] dark:hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 dark:hover:bg-[#D4AF37]/15 shadow-sm hover:shadow-[0_4px_16px_rgba(212,175,55,0.18)] min-h-[46px] sm:min-h-[52px]"
          >
            <RosaryIcon size={20} className="text-[#78540B] dark:text-[#D4AF37]" />
            <span>{dict.Altar?.pray_rosary || "Santo Rosario"}</span>
          </button>
          
          {/* Fila compacta de acciones complementarias: Novena y Mis Peticiones */}
          <div className="grid grid-cols-2 gap-2 w-full">
            <button 
              onClick={() => openIntentions('novena')} 
              className="py-1.5 sm:py-2 px-2 rounded-xl font-semibold text-xs transition-all duration-300 flex justify-center items-center gap-1.5 cursor-pointer active:scale-95 bg-white/60 dark:bg-[#18181b] border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/60 text-zinc-800 dark:text-zinc-200 hover:text-[#78540B] dark:hover:text-[#D4AF37]"
              title={t('start_novena')}
            >
              <CalendarClock size={15} className="text-[#78540B] dark:text-[#D4AF37] shrink-0" />
              <span className="truncate">{t('start_novena')}</span>
            </button>

            <button 
              onClick={() => setPersonalIntentionsSheetOpen(true)} 
              className="py-1.5 sm:py-2 px-2 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-colors flex items-center justify-center gap-1.5 rounded-xl bg-white/60 dark:bg-[#18181b] border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/60 cursor-pointer"
              title={t('my_petitions')}
            >
              <ListTodo size={15} className="text-[#78540B] dark:text-[#D4AF37] shrink-0" />
              <span className="truncate">{t('my_petitions')} ({personalIntentions.length})</span>
            </button>
          </div>

          {/* Invitación Sacramental Solemne */}
          <div className="w-full text-center mt-1 p-2 sm:p-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-[#D4AF37]/25 shadow-xs">
            <h4 className="text-[11px] sm:text-xs font-serif font-bold text-[#78540B] dark:text-[#D4AF37] leading-tight">
              {dict.Altar?.sacramental_call_title || "La gracia sacramental te espera en el templo físico."}
            </h4>
            <p className="text-[10px] sm:text-[11px] font-serif text-zinc-600 dark:text-zinc-300 leading-snug mt-1 max-w-xs mx-auto">
              {dict.Altar?.sacramental_call_desc || "LumenPax acompaña tu oración cotidiana, pero la plenitud de la vida cristiana vive en la Santa Misa, la Sagrada Comunión y el Sacramento de la Reconciliación (Confesión)."}
            </p>
            <a 
              href="https://maps.google.com/search?q=iglesia+catolica+mas+cercana" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-serif font-semibold text-[#78540B] dark:text-[#D4AF37] hover:text-amber-700 dark:hover:text-[#F3EFE6] bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/40 px-3 py-1 rounded-full mt-1.5 transition-all active:scale-95 shadow-xs"
            >
              <MapPin size={12} className="text-[#78540B] dark:text-[#D4AF37] shrink-0" />
              <span>{dict.Altar?.find_church_btn || "[ Localizar Iglesia Católica más cercana ]"}</span>
            </a>
          </div>
        </div>
      </main>

      {/* MODAL 1: ELECCIÓN RÁPIDA DE ROSARIO */}
      {rosaryOptionsOpen && (
        <div className="fixed inset-0 z-[120] flex flex-col justify-end sm:justify-center sm:items-center pointer-events-auto">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setRosaryOptionsOpen(false)}></div>
          
          <div className="relative bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#1C1917] dark:text-white rounded-t-3xl sm:rounded-3xl p-6 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:pb-6 w-full max-w-md border-t sm:border border-[#D4AF37]/30 shadow-2xl animate-in slide-in-from-bottom-full duration-200">
            <button onClick={() => setRosaryOptionsOpen(false)} className="absolute top-3 right-3 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white p-3 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer">
              <X size={22} />
            </button>
            
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
                <RosaryIcon size={24} />
              </div>
              <h3 className="font-serif text-[#D4AF37] text-2xl font-bold">{dict.Altar?.pray_rosary || "Holy Rosary"}</h3>
            </div>
            <p className="text-zinc-600 dark:text-zinc-300 text-sm mb-6">{t('rosary_modal_q')}</p>
            
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => { 
                  if (typeof window !== 'undefined') localStorage.removeItem('lumenpax_active_rosary_intention');
                  setRosaryOptionsOpen(false); 
                  router.push(`/${locale}/rezo`); 
                }}
                className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-black p-4 rounded-2xl flex items-center gap-4 transition-all text-left shadow-lg active:scale-95 group min-h-[56px] cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-black/15 flex items-center justify-center text-black shrink-0 font-bold">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-base leading-tight">{t('pray_directly')}</h4>
                  <p className="text-xs text-zinc-800 leading-tight mt-0.5">{t('pray_directly_d')}</p>
                </div>
              </button>
              
              <button 
                onClick={() => { setRosaryOptionsOpen(false); openIntentions('rosario'); }}
                className="w-full bg-[#EAE4D7] dark:bg-[#27272a] hover:bg-[#DFD8C9] dark:hover:bg-[#323236] border border-[#D4AF37]/40 text-text-main p-4 rounded-2xl flex items-center gap-4 transition-all text-left active:scale-95 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0 font-bold">
                  <Edit2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-base text-[#D4AF37] leading-tight">{t('pray_with_intention')}</h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-tight mt-0.5">{t('pray_with_intention_d')}</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: SELECTOR VISUAL DE SANTOS Y ADVOCACIONES */}
      {saintPickerType && (
        <div className="fixed inset-0 z-[130] flex flex-col justify-end sm:justify-center sm:items-center pointer-events-auto">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSaintPickerType(null)}></div>
          
          <div className="relative bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#1C1917] dark:text-white rounded-t-3xl sm:rounded-3xl p-6 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:pb-6 w-full max-w-md border-t sm:border border-[#D4AF37]/30 shadow-2xl animate-in slide-in-from-bottom-full duration-200 max-h-[85vh] flex flex-col">
            <button onClick={() => setSaintPickerType(null)} className="absolute top-3 right-3 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white p-3 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer">
              <X size={22} />
            </button>
            
            <h3 className="font-serif text-[#78540B] dark:text-[#D4AF37] text-2xl font-bold mb-1">
              {saintPickerType === 'patron' ? t('patron_saint') : t('marian_devotion')}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs mb-3">
              {saintPickerType === 'patron' 
                ? t('choose_patron') 
                : t('choose_marian')}
            </p>

            {/* BARRA DE BÚSQUEDA Y ENTRADA PERSONALIZADA ARRIBA */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (customSaintText.trim()) selectSaint(customSaintText.trim());
              }}
              className="mb-3 flex gap-2 shrink-0"
            >
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 pointer-events-none" />
                <input
                  type="text"
                  value={customSaintText}
                  onChange={(e) => setCustomSaintText(e.target.value)}
                  placeholder={saintPickerType === 'patron' ? "Buscar o escribir santo..." : "Buscar o escribir advocación..."}
                  className="w-full bg-[#E5DFD3] dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37]"
                  autoFocus
                />
              </div>
              <button
                type="submit"
                disabled={!customSaintText.trim()}
                className="bg-[#D4AF37] hover:bg-[#ebd074] text-black px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold disabled:opacity-40 cursor-pointer transition-all active:scale-95 shrink-0"
              >
                {t('choose_btn') || "Elegir"}
              </button>
            </form>
            
            <div className="overflow-y-auto flex-1 pr-1 flex flex-col gap-2 mb-2">
              <div className="grid grid-cols-2 gap-2">
                {(() => {
                  const query = customSaintText.trim().toLowerCase();
                  const dbList = initialSaints?.filter(s => 
                    saintPickerType === 'patron' ? s.category !== 'mariana' : s.category === 'mariana'
                  ) || [];
                  const popularList = saintPickerType === 'patron' ? POPULAR_PATRONS : POPULAR_MARIAN;

                  if (dbList.length > 0) {
                    const filteredDb = query
                      ? dbList.filter(s => s.title.toLowerCase().includes(query))
                      : dbList;

                    if (filteredDb.length === 0) {
                      return (
                        <div className="col-span-2 text-center py-6 text-xs text-zinc-500 dark:text-zinc-400">
                          <p className="mb-1 font-medium text-zinc-800 dark:text-zinc-200">No se encontraron resultados en el catálogo</p>
                          <p>Pulsa &ldquo;Elegir&rdquo; para colocar &ldquo;{customSaintText}&rdquo; como devoción en tu altar.</p>
                        </div>
                      );
                    }

                    return filteredDb.map((saint) => (
                      <button
                        key={saint.id}
                        onClick={() => selectSaint(saint)}
                        className="p-2.5 text-left rounded-xl bg-[#EAE4D7] dark:bg-[#27272a] hover:bg-[#D4AF37]/20 border border-black/5 dark:border-white/5 hover:border-[#D4AF37]/60 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
                      >
                        {saint.image_url ? (
                          <img src={saint.image_url} alt={saint.title} className="w-6 h-6 rounded-full object-cover shrink-0" />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-[#18181B] border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                            {saintPickerType === 'patron' ? (
                              <User size={13} className="text-[#A1A1AA]" />
                            ) : (
                              <Sparkles size={13} className="text-[#A1A1AA]" />
                            )}
                          </div>
                        )}
                        <span className="truncate">{saint.title}</span>
                      </button>
                    ));
                  }

                  const filteredPopular = query
                    ? popularList.filter(item => item.toLowerCase().includes(query))
                    : popularList;

                  if (filteredPopular.length === 0) {
                    return (
                      <div className="col-span-2 text-center py-6 text-xs text-zinc-500 dark:text-zinc-400">
                        <p className="mb-1 font-medium text-zinc-800 dark:text-zinc-200">No se encontraron resultados</p>
                        <p>Pulsa &ldquo;Elegir&rdquo; para colocar &ldquo;{customSaintText}&rdquo; como devoción en tu altar.</p>
                      </div>
                    );
                  }

                  return filteredPopular.map((item) => (
                    <button
                      key={item}
                      onClick={() => selectSaint(item)}
                      className="p-3 text-left rounded-xl bg-[#EAE4D7] dark:bg-[#27272a] hover:bg-[#D4AF37]/20 border border-black/5 dark:border-white/5 hover:border-[#D4AF37]/60 text-sm font-semibold text-zinc-800 dark:text-zinc-200 transition-all active:scale-95 flex items-center justify-between cursor-pointer"
                    >
                      <span className="truncate">{formatSaintTitle(item, locale)}</span>
                    </button>
                  ));
                })()}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: CREAR PETICIÓN DE ALTAR */}
      {intentionsSheetOpen && (
        <div className="fixed inset-0 z-[110] flex flex-col justify-end sm:justify-center sm:items-center pointer-events-auto">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIntentionsSheetOpen(false)}></div>
          
          <div className="relative bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#1C1917] dark:text-white rounded-t-3xl sm:rounded-3xl p-6 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:pb-6 w-full max-w-md border-t sm:border border-[#D4AF37]/30 shadow-2xl animate-in slide-in-from-bottom-full duration-200">
            <button onClick={() => setIntentionsSheetOpen(false)} className="absolute top-3 right-3 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white p-3 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer">
              <X size={22} />
            </button>
            
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-serif text-[#78540B] dark:text-[#D4AF37] text-2xl font-bold">{t('sheet_title')}</h3>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs mb-5 flex items-center gap-1.5">
              <Shield size={14} className="text-[#78540B] dark:text-[#D4AF37]" />
              <span>{t('sheet_private')}</span>
            </p>
            
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5 relative">
                <label className="text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300 font-bold">{t('sheet_reason')}</label>
                <div className="relative">
                  <select 
                    value={newCat} 
                    onChange={e => setNewCat(e.target.value)}
                    className="bg-[#E5DFD3] dark:bg-black/60 border border-black/10 dark:border-white/15 rounded-xl px-4 py-3.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#D4AF37] w-full appearance-none font-medium"
                  >
                    {categories.map(c => <option key={c.id} value={c.id} className="bg-[#F3EFE6] text-[#1C1917] dark:bg-[#1c1c1e] dark:text-white">{c.label}</option>)}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#D4AF37]">
                    <svg width="12" height="8" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300 font-bold">{t('sheet_petition')}</label>
                <textarea 
                  value={newText}
                  onChange={e => { setNewText(e.target.value); if (saveError) setSaveError(null); }}
                  placeholder={t('sheet_placeholder')}
                  aria-required="true"
                  className="bg-[#E5DFD3] dark:bg-black/60 border border-black/10 dark:border-white/15 rounded-xl px-4 py-3.5 text-base text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#D4AF37] w-full resize-none h-28 leading-relaxed placeholder:text-zinc-500"
                  maxLength={180}
                />
              </div>

              <button 
                onClick={executeAction} 
                disabled={!newText.trim() || isSaving}
                className="mt-2 bg-[#D4AF37] hover:bg-[#ebd074] text-black py-4 font-bold uppercase tracking-widest rounded-xl active:scale-95 transition-transform shadow-[0_4px_20px_rgba(212,175,55,0.3)] text-sm flex items-center justify-center gap-2 disabled:opacity-40 min-h-[52px] cursor-pointer"
              >
                <Plus size={18} strokeWidth={3} />
                {isSaving ? t('sheet_saving') : t('sheet_confirm')}
              </button>

              {(pendingAction === 'cirio' || pendingAction === 'novena') && (
                <button
                  type="button"
                  onClick={() => {
                    const causeTitle = newText.trim() || t('sheet_title');
                    const title = pendingAction === 'novena'
                      ? (dict?.Calendar?.novena_event_title ? dict.Calendar.novena_event_title.replace('{title}', causeTitle) : `LumenPax — Novena: ${causeTitle}`)
                      : (dict?.Calendar?.candle_event_title || 'LumenPax — Cirio de Oración (9 Días)');
                    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.app';
                    const desc = dict?.Calendar?.event_description
                      ? `${dict.Calendar.event_description} ${origin}`
                      : `Momento diario de recogimiento y oración. Abre tu altar: ${origin}`;
                    downloadCalendarEvent({
                      title,
                      description: desc,
                      url: origin,
                      days: 9,
                    });
                    setCalendarToast(true);
                    setTimeout(() => setCalendarToast(false), 4000);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[#27272A] hover:border-[#D4AF37] text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] bg-black/5 dark:bg-black/30 transition-all cursor-pointer active:scale-95"
                >
                  <Calendar size={15} className="text-[#D4AF37]" />
                  <span>{dict?.Calendar?.add_reminder_9days || "[ 📅 Añadir recordatorio a mi calendario (9 Días) ]"}</span>
                </button>
              )}
              {(saveError || !newText.trim()) && (
                <p role="alert" className={`text-xs text-center ${saveError ? 'text-red-500' : 'text-zinc-500 dark:text-zinc-400'}`}>
                  {saveError || t('sheet_required')}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CONFIRMACIÓN Y RECORDATORIO DE CALENDARIO (9 DÍAS) */}
      {calendarConfirmation && calendarConfirmation.isOpen && (
        <div className="fixed inset-0 z-[125] flex flex-col justify-end sm:justify-center sm:items-center pointer-events-auto animate-in fade-in duration-200">
          <div 
            className="absolute inset-0 bg-black/75 backdrop-blur-sm" 
            onClick={() => {
              if (calendarConfirmation.type === 'novena') {
                router.push(`/${locale}/novena`);
              }
              setCalendarConfirmation(null);
            }} 
          />
          
          <div className="relative bg-[#F3EFE6] dark:bg-[#18181B] text-[#1C1917] dark:text-white rounded-t-3xl sm:rounded-3xl p-6 sm:p-7 w-full max-w-md border-t sm:border border-[#D4AF37]/30 shadow-2xl animate-in slide-in-from-bottom-full duration-300">
            <button 
              onClick={() => {
                if (calendarConfirmation.type === 'novena') {
                  router.push(`/${locale}/novena`);
                }
                setCalendarConfirmation(null);
              }} 
              className="absolute top-4 right-4 text-zinc-500 hover:text-black dark:hover:text-white p-2 cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
                {calendarConfirmation.type === 'cirio' ? (
                  <Flame size={20} />
                ) : (
                  <CalendarClock size={20} />
                )}
              </div>
              <div>
                <h3 className="font-serif text-[#78540B] dark:text-[#D4AF37] text-xl font-bold">
                  {calendarConfirmation.type === 'cirio'
                    ? (dict?.Altar?.candle_lit_title || "Cirio Encendido en tu Altar")
                    : (dict?.Altar?.novena_started_title || "Novenario Encomendado")}
                </h3>
                <span className="text-[11px] text-zinc-600 dark:text-zinc-400 font-medium">
                  {calendarConfirmation.type === 'cirio'
                    ? "Tu ofrenda arde ante el Señor y los santos"
                    : "9 días de oración constante"}
                </span>
              </div>
            </div>

            {calendarConfirmation.description && (
              <div className="bg-[#EAE4D7] dark:bg-black/40 border border-black/5 dark:border-white/5 rounded-2xl p-4 my-4">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] block mb-1">
                  Intención Encomendada:
                </span>
                <p className="text-xs sm:text-sm italic text-zinc-800 dark:text-zinc-200 font-serif leading-relaxed">
                  &quot;{calendarConfirmation.description}&quot;
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2.5 mt-4">
              {/* Botón Secundario: Añadir recordatorio a mi calendario (9 Días) */}
              <button
                type="button"
                onClick={() => {
                  const title = calendarConfirmation.type === 'novena'
                    ? (dict?.Calendar?.novena_event_title 
                        ? dict.Calendar.novena_event_title.replace('{title}', calendarConfirmation.description || 'Intención')
                        : `LumenPax — Novena: ${calendarConfirmation.description || 'Intención'}`)
                    : (dict?.Calendar?.candle_event_title || "LumenPax — Cirio de Oración (9 Días)");
                  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.app';
                  const desc = dict?.Calendar?.event_description
                    ? `${dict.Calendar.event_description} ${origin}`
                    : `Momento diario de recogimiento y oración. Abre tu altar: ${origin}`;
                  downloadCalendarEvent({
                    title,
                    description: desc,
                    url: origin,
                    days: 9,
                  });
                  setCalendarToast(true);
                  setTimeout(() => setCalendarToast(false), 4000);
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-[#27272A] hover:border-[#D4AF37] text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] bg-black/5 dark:bg-[#121214] transition-all cursor-pointer active:scale-95 shadow-sm"
              >
                <Calendar size={16} className="text-[#D4AF37]" />
                <span>{dict?.Calendar?.add_reminder_9days || "[ 📅 Añadir recordatorio a mi calendario (9 Días) ]"}</span>
              </button>

              {/* Botón Principal: Continuar */}
              <button
                type="button"
                onClick={() => {
                  if (calendarConfirmation.type === 'novena') {
                    router.push(`/${locale}/novena`);
                  }
                  setCalendarConfirmation(null);
                }}
                className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl transition-transform active:scale-95 shadow-md flex items-center justify-center cursor-pointer"
              >
                {calendarConfirmation.type === 'cirio' 
                  ? (dict?.Altar?.continue_in_altar || "Continuar en mi Altar") 
                  : (dict?.Altar?.go_to_novena || "Comenzar el Rezo del Novenario")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast de confirmación de calendario */}
      {calendarToast && (
        <div 
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[140] bg-[#18181B]/95 text-[#F4F4F5] border border-[#D4AF37]/50 shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-md px-5 py-3 rounded-full flex items-center gap-2.5 text-xs sm:text-sm font-medium animate-in fade-in slide-in-from-bottom-3 duration-300 pointer-events-none"
        >
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
          <span>{dict?.Calendar?.event_scheduled || "¡Recordatorio añadido a tu calendario!"}</span>
        </div>
      )}

      {/* MODAL 4: MIS PETICIONES PERSONALES */}
      {personalIntentionsSheetOpen && (
        <div className="fixed inset-0 z-[110] flex flex-col justify-end sm:justify-center sm:items-center pointer-events-auto">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setPersonalIntentionsSheetOpen(false)}></div>
          
          <div className="relative bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#1C1917] dark:text-white rounded-t-3xl sm:rounded-3xl p-6 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:pb-6 w-full max-w-md border-t sm:border border-[#D4AF37]/30 shadow-2xl animate-in slide-in-from-bottom-full duration-200 max-h-[85vh] flex flex-col">
            <button onClick={() => setPersonalIntentionsSheetOpen(false)} className="absolute top-3 right-3 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white p-3 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer">
              <X size={22} />
            </button>
            
            <h3 className="font-serif text-[#78540B] dark:text-[#D4AF37] text-2xl font-bold mb-1">Mis Peticiones Personales</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs mb-5 flex items-center gap-1.5">
              <Shield size={14} className="text-[#78540B] dark:text-[#D4AF37]" />
              <span>Privadas • Guardadas en tu altar personal</span>
            </p>
            
            <div className="flex flex-col gap-3 overflow-y-auto pr-1">
               {personalIntentions.length === 0 ? (
                 <div className="text-center text-zinc-500 text-sm py-10 bg-[#EAE4D7] dark:bg-[#27272a]/50 rounded-2xl border border-black/5 dark:border-white/5 p-6">
                   <p className="font-medium text-zinc-800 dark:text-zinc-300 mb-1">No tienes peticiones registradas aún.</p>
                   <p className="text-xs text-zinc-500">Al encender un cirio u orar con intención, se guardarán aquí.</p>
                 </div>
               ) : (
                 personalIntentions.slice().reverse().map(intent => {
                   const catLabel = categories.find(c => c.id === intent.category)?.label || 'Especial';
                   
                   let icon = null;
                   let typeLabel = "Oración";
                   if(intent.type === 'cirio') { icon = <Flame size={18} className="text-[#D4AF37]"/>; typeLabel = "Cirio"; }
                   if(intent.type === 'rosario') { icon = <RosaryIcon size={18} className="text-[#D4AF37]"/>; typeLabel = "Rosario"; }
                   if(intent.type === 'novena') { icon = <CalendarClock size={18} className="text-[#D4AF37]"/>; typeLabel = "Novena"; }

                   const isCustodio = typeof window !== 'undefined' && localStorage.getItem('lumenpax_is_custodio') === 'true';
                   const isExpired = intent.type === 'cirio' && !isCustodio && Boolean(intent.expiresAt && new Date(intent.expiresAt) <= new Date());

                   return (
                     <div key={intent.id} className="bg-[#EAE4D7] dark:bg-[#27272a] border border-black/5 dark:border-white/5 rounded-2xl p-4 flex flex-col gap-2 relative shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-bold flex items-center gap-1.5">
                            {icon} {typeLabel} {isExpired && intent.type === 'cirio' ? '(Apagado)' : ''}
                          </span>
                          <span className="text-xs text-zinc-500 dark:text-zinc-400">
                             {new Date(intent.date).toLocaleDateString()}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                           {catLabel}
                        </span>
                        <p className="text-base leading-relaxed italic text-zinc-800 dark:text-zinc-100 font-serif">
                           &quot;{intent.text}&quot;
                        </p>
                     </div>
                   )
                 })
               )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: MISIÓN DE LUMENPAX */}
      {missionOpen && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#F3EFE6] dark:bg-[#1c1c1e] text-[#1C1917] dark:text-white border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
            <button 
              onClick={() => setMissionOpen(false)} 
              className="absolute top-3 right-3 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white p-3 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Cerrar modal de misión"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2.5 mb-3">
              <span className="text-2xl">🌿</span>
              <h3 className="font-serif text-[#D4AF37] text-2xl font-bold">Misión LumenPax</h3>
            </div>

            <p className="font-serif italic text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
              &quot;Luz de Cristo para el alma y paz para el hogar.&quot;
            </p>

            <div className="text-sm text-zinc-600 dark:text-zinc-400 space-y-3 leading-relaxed mb-6 font-sans">
              <p>
                LumenPax nace como un santuario digital para preservar y avivar la devoción católica en la vida cotidiana.
              </p>
              <p>
                A través del altar doméstico, el encendido del cirio, la oración guiada del Santo Rosario y la intercesión mutua, buscamos conectar a los fieles en comunión de plegaria permanente.
              </p>
            </div>

            <Link
              href={`/${locale}/ajustes`}
              onClick={() => setMissionOpen(false)}
              className="block w-full text-center border border-[#D4AF37]/50 hover:bg-[#D4AF37]/15 text-[#D4AF37] font-semibold py-3 px-4 rounded-2xl text-xs uppercase tracking-wider mb-3 transition-colors cursor-pointer"
            >
              ✦ Sostener el Santuario Digital
            </Link>

            <button
              onClick={() => setMissionOpen(false)}
              className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold py-3.5 px-6 rounded-2xl text-xs uppercase tracking-wider transition-transform active:scale-95 shadow-md cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* MODAL 6: AVISO SOLEMNE DE MECENAZGO MISIONERO / FONDO FRATERNO */}
      {showMissionaryNotice && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#18181B] text-[#F4F4F5] border-2 border-[#D4AF37] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-[0_0_50px_rgba(212,175,55,0.25)] relative text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#27272A] border border-[#D4AF37]/50 mb-4 shadow-inner">
              <Flame size={32} className="text-[#D4AF37] animate-pulse" />
            </div>

            <span className="block text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF37] mb-2">
              {custodyTexts.altarModal.badge}
            </span>

            <h3 className="font-serif text-2xl font-bold text-white mb-4 leading-snug">
              {custodyTexts.altarModal.title}
            </h3>

            <p className="font-serif text-base sm:text-lg italic text-[#F4F4F5] leading-relaxed mb-6 px-2">
              &laquo;{custodyTexts.altarModal.message.replace(/^«|»$/g, '')}&raquo;
            </p>

            <button
              onClick={() => {
                localStorage.setItem('lumenpax_missionary_modal_shown', 'true');
                setShowMissionaryNotice(false);
                setIsCandleLit(true);
              }}
              className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-zinc-950 font-bold py-4 px-6 rounded-2xl text-xs uppercase tracking-widest transition-transform active:scale-95 shadow-[0_4px_25px_rgba(212,175,55,0.35)] cursor-pointer"
            >
              {custodyTexts.altarModal.btnAction}
            </button>
          </div>
        </div>
      )}

      {/* Modal del Calendario Litúrgico Oficial */}
      {liturgy && (
        <LiturgyModal
          isOpen={liturgyModalOpen}
          onClose={() => setLiturgyModalOpen(false)}
          liturgy={liturgy}
          locale={locale}
        />
      )}
    </div>
  )
}
