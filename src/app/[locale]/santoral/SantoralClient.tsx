"use client"
import React, { useState, useEffect, useRef, useMemo, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, Filter, ChevronLeft, Sparkles, Shield, BookmarkCheck, Info, BookOpen, Plus, Check, X, Headphones, Pause, Volume2, Loader2 } from 'lucide-react'
import type { DailyLiturgy } from '@/lib/liturgy'
import LiturgyModal from '@/components/LiturgyModal'
import ThemeToggle from '@/components/ThemeToggle'
import { 
  type SaintRecord, 
  CATEGORY_LABELS, 
  BASE_SAINTS_FALLBACK, 
  getTodayMMDD, 
  formatFeastDate,
  formatSaintTitle,
  formatSaintPatronage,
  formatSaintBiography,
  formatSaintPrayer,
  sortSaintsChronologically,
  applyPinnedSaintsOrder,
  fuzzySearchSaints,
  normalizeSearchText
} from '@/lib/saints'
import Fuse from 'fuse.js'
import { CATECHISM_PRAYERS, getCatechismPrayerData, type CatechismPrayer } from '@/lib/catechismPrayers'
import { getDevocionarioConfig, saveDevocionarioConfig, type DevocionarioConfig } from '@/lib/devocionario'
import { nextAvailableAudio, markAudioMissing, type PrayerAudioKey } from '@/lib/audioMap'

// Devociones patronales regionales según país (alineadas con el catálogo de Supabase)
const countryDevotionMap = (c: string) => {
  switch (c) {
    case 'MX': return { s: 'San Felipe de Jesús', m: 'Nuestra Señora de Guadalupe' };
    case 'AR': return { s: 'San Martín de Tours', m: 'Virgen de Luján' };
    case 'CO': return { s: 'San Pedro Claver', m: 'Virgen de Chiquinquirá' };
    case 'ES': return { s: 'Santiago Apóstol', m: 'Virgen del Pilar' };
    case 'BR': return { s: 'San Antonio de Padua', m: 'Nuestra Señora de Aparecida' };
    case 'PE': return { s: 'San Martín de Porres', m: 'Santa Rosa de Lima' };
    case 'CL': return { s: 'San Alberto Hurtado', m: 'Virgen del Carmen' };
    case 'VE': return { s: 'San José Gregorio Hernández', m: 'Nuestra Señora de Coromoto' };
    case 'CU': return { s: 'San Juan Bosco', m: 'Virgen de la Caridad del Cobre' };
    case 'US': return { s: 'St. Patrick', m: 'Immaculate Conception' };
    case 'PL': return { s: 'San Juan Pablo II', m: 'Nuestra Señora de Czestochowa' };
    case 'IT': return { s: 'San Francisco de Asís', m: 'San Pío de Pietrelcina' };
    case 'FR': return { s: 'Santa Teresa de Lisieux', m: 'Nuestra Señora de Lourdes' };
    default: return { s: 'San Pío de Pietrelcina', m: 'Nuestra Señora del Socorro' };
  }
}

// Categorías del Catálogo Oficial
const CATEGORY_KEYS = [
  'Todos',
  'mariana',
  'apostol',
  'martir',
  'doctor',
  'contemporaneo'
]

const MOMENT_BADGES: Record<string, { morning: string; evening: string; anytime: string }> = {
  es: { morning: '☀️ Mañana', evening: '🌙 Noche', anytime: '☩ Tradicional' },
  en: { morning: '☀️ Morning', evening: '🌙 Evening', anytime: '☩ Traditional' },
  pt: { morning: '☀️ Manhã', evening: '🌙 Noite', anytime: '☩ Tradicional' },
  it: { morning: '☀️ Mattina', evening: '🌙 Sera', anytime: '☩ Tradizionale' },
  fr: { morning: '☀️ Matin', evening: '🌙 Soir', anytime: '☩ Traditionnelle' },
  pl: { morning: '☀️ Rano', evening: '🌙 Wieczór', anytime: '☩ Tradycyjna' }
};

export default function SantoralClient({ 
  country,
  liturgy,
  initialSaints = [],
  locale = 'es',
  todayMMDD,
  userTimezone,
  dict
}: { 
  country: string,
  liturgy?: DailyLiturgy,
  initialSaints?: SaintRecord[],
  locale?: string,
  todayMMDD?: string,
  userTimezone?: string,
  dict?: Record<string, Record<string, string>>;
}) {
  const sDict = dict?.Saints || {};
  const [searchInput, setSearchInput] = useState("")
  const [search, setSearch] = useState("")
  const [isPending, startTransition] = useTransition()
  const [category, setCategory] = useState("Todos")
  const [visibleCount, setVisibleCount] = useState(10)
  const [selectedSaint, setSelectedSaint] = useState<SaintRecord | null>(null)
  const [selectedCatechismPrayer, setSelectedCatechismPrayer] = useState<CatechismPrayer | null>(null)
  const [liturgyModalOpen, setLiturgyModalOpen] = useState(false)
  const [devConfig, setDevConfig] = useState<DevocionarioConfig | null>(null)

  // Sincronizar configuración del devocionario personal
  useEffect(() => {
    setDevConfig(getDevocionarioConfig());
    const handleStorage = () => {
      setDevConfig(getDevocionarioConfig());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleDevocionarioRoutine = (prayerId: string, routine: 'morning' | 'night', e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    const current = devConfig || getDevocionarioConfig();
    const currentVal = Boolean(current[routine]?.[prayerId]);
    const updated: DevocionarioConfig = {
      ...current,
      [routine]: {
        ...current[routine],
        [prayerId]: !currentVal
      }
    };
    saveDevocionarioConfig(updated);
    setDevConfig(updated);
  };
  
  // Devociones del país del usuario
  const localDevotions = useMemo(() => countryDevotionMap(country), [country]);

  // Lista unificada: datos de Supabase + respaldo, garantizando orden cronológico desde hoy
  const allSaints = useMemo(() => {
    const list = (initialSaints && initialSaints.length > 0) ? initialSaints : BASE_SAINTS_FALLBACK;
    return sortSaintsChronologically(list, todayMMDD || getTodayMMDD());
  }, [initialSaints, todayMMDD]);

  // Filtrado de Oraciones del Catecismo (con soporte de búsqueda difusa)
  const filteredCatechismPrayers = useMemo(() => {
    const rawQ = search.trim();
    if (category !== 'catecismo' && (category !== "Todos" || !rawQ)) {
      return [];
    }

    if (!rawQ) return CATECHISM_PRAYERS;

    const normQ = normalizeSearchText(rawQ);

    const enrichedPrayers = CATECHISM_PRAYERS.map((p) => {
      const data = getCatechismPrayerData(p.id, locale);
      const latinData = p.translations.la;
      const title = data?.title || p.canonical_name;
      const subtitle = data?.subtitle || '';
      const content = data?.content || '';
      return {
        prayer: p,
        title,
        subtitle,
        canonical_name: p.canonical_name,
        latin_name: p.latin_name,
        content,
        normTitle: normalizeSearchText(title),
        normCanonical: normalizeSearchText(p.canonical_name),
        normLatin: normalizeSearchText(p.latin_name),
        normContent: normalizeSearchText(content),
      };
    });

    const exact: CatechismPrayer[] = [];
    const seenIds = new Set<string>();

    enrichedPrayers.forEach((item) => {
      if (
        item.normTitle.includes(normQ) ||
        item.normCanonical.includes(normQ) ||
        item.normLatin.includes(normQ) ||
        item.normContent.includes(normQ)
      ) {
        exact.push(item.prayer);
        seenIds.add(item.prayer.id);
      }
    });

    const fuse = new Fuse(enrichedPrayers, {
      keys: [
        { name: 'normTitle', weight: 0.7 },
        { name: 'title', weight: 0.6 },
        { name: 'normCanonical', weight: 0.5 },
        { name: 'normLatin', weight: 0.4 },
        { name: 'normContent', weight: 0.2 },
      ],
      threshold: 0.45,
      ignoreLocation: true,
      minMatchCharLength: 2,
    });

    const fuzzyResults = fuse.search(normQ);
    const results = [...exact];
    fuzzyResults.forEach((r) => {
      if (!seenIds.has(r.item.prayer.id)) {
        seenIds.add(r.item.prayer.id);
        results.push(r.item.prayer);
      }
    });

    return results;
  }, [category, search, locale]);

  // Filtrado de Santos con orden de prioridad fijo por defecto y búsqueda difusa (Fuse.js)
  const filteredSaints = useMemo(() => {
    if (category === 'catecismo') return [];

    const categorySaints = category === "Todos" 
      ? allSaints 
      : allSaints.filter(s => s.category === category);

    const q = search.trim();

    // 1. ORDEN DE PRIORIDAD FIJO: cuando el buscador está vacío
    // - San Pío de Pietrelcina SIEMPRE de primero en la lista general y de santos
    // - Nuestra Señora del Socorro SIEMPRE de primera cuando se filtran/muestran las advocaciones marianas
    // - El resto del catálogo continúa a continuación
    if (!q) {
      return applyPinnedSaintsOrder(categorySaints, category);
    }

    // 2. BÚSQUEDA DIFUSA (FUZZY SEARCH) TOLERANTE A ERRORES Y TILDES CON FUSE.JS
    return fuzzySearchSaints(categorySaints, q, locale);
  }, [allSaints, search, category, locale]);

  // Festividad de Hoy o más próxima sincronizada con la zona horaria del usuario ('MM-DD')
  const { todaySaint, isExactToday } = useMemo(() => {
    const targetMMDD = (todayMMDD || getTodayMMDD()).trim();
    const exactMatch = allSaints.find(s => s.feast_date === targetMMDD);
    if (exactMatch) return { todaySaint: exactMatch, isExactToday: true };

    // Si hoy no hay santo exacto en la lista, mostrar el de la festividad más próxima en el calendario.
    // Como allSaints ya está ordenado cronológicamente desde hoy, allSaints[0] es la festividad inmediata.
    const upcoming = allSaints[0];
    if (upcoming) return { todaySaint: upcoming, isExactToday: false };

    return { todaySaint: BASE_SAINTS_FALLBACK[0], isExactToday: false };
  }, [allSaints, todayMMDD]);

  const loaderRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const target = entries[0]
      if (target.isIntersecting) {
        setVisibleCount(prev => Math.min(prev + 10, filteredSaints.length))
      }
    }, { threshold: 0.1, rootMargin: "100px" })
    
    if (loaderRef.current) observer.observe(loaderRef.current)
    
    return () => observer.disconnect()
  }, [filteredSaints.length, visibleCount])

  const [prevFilter, setPrevFilter] = useState({ search, category });
  if (prevFilter.search !== search || prevFilter.category !== category) {
    setPrevFilter({ search, category });
    setVisibleCount(10);
  }

  if (selectedSaint) {
    return <SaintDetail saint={selectedSaint} onBack={() => setSelectedSaint(null)} locale={locale} dict={dict} />
  }

  if (selectedCatechismPrayer) {
    return (
      <CatechismPrayerDetail
        prayer={selectedCatechismPrayer}
        onClose={() => setSelectedCatechismPrayer(null)}
        locale={locale}
        dict={dict}
        devConfig={devConfig}
        onToggleRoutine={toggleDevocionarioRoutine}
      />
    )
  }

  return (
    <main className="flex-1 flex flex-col font-sans bg-background text-text-main p-4 max-w-lg mx-auto w-full transition-colors duration-300 pb-28">
      {/* Header y Buscador */}
      <header className="mb-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h1 className="font-serif text-[#1C1917] dark:text-[#D4AF37] text-2xl font-bold">
            {sDict.title || "Santoral y Oraciones"}
          </h1>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
        <p className="text-xs text-[#57534E] dark:text-zinc-400 mb-4 font-serif">
          {sDict.subtitle || "Intercesores, doctores y modelos de santidad de la Iglesia Universal."}
        </p>

        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" size={18} />
            <input 
              type="text" 
              placeholder={sDict.search_placeholder || "Buscar santo, mártir o patronazgo..."}
              value={searchInput}
              onChange={(e) => {
                const val = e.target.value;
                setSearchInput(val);
                startTransition(() => {
                  setSearch(val);
                });
              }}
              className="w-full bg-[#EAE4D7] dark:bg-[#27272A] text-text-main text-sm border border-black/10 dark:border-transparent rounded-2xl pl-11 pr-11 py-3 outline-none placeholder:text-zinc-500 focus:border-[#D4AF37]/50 transition-colors"
            />
            {isPending ? (
              <Loader2 size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF37] animate-spin pointer-events-none" />
            ) : searchInput ? (
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  startTransition(() => {
                    setSearch("");
                  });
                }}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 p-1 cursor-pointer transition-colors"
                title="Limpiar búsqueda"
              >
                <X size={16} />
              </button>
            ) : null}
          </div>

          {/* Tarjeta destacada exclusiva para Oraciones del Catecismo */}
          <button
            type="button"
            onClick={() => setCategory(category === 'catecismo' ? 'Todos' : 'catecismo')}
            className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 cursor-pointer shadow-sm active:scale-[0.99] group relative overflow-hidden flex items-center justify-between gap-3 ${
              category === 'catecismo'
                ? 'bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37]/10 to-transparent border-[#D4AF37] shadow-[0_0_18px_rgba(212,175,55,0.22)]'
                : 'bg-[#EAE4D7]/70 dark:bg-[#1c1c1f]/80 hover:bg-[#EAE4D7] dark:hover:bg-[#222226] border-[#D4AF37]/35 dark:border-[#D4AF37]/25 hover:border-[#D4AF37]/60'
            }`}
            title="Toca para ver las 12 oraciones tradicionales del Catecismo"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-serif text-lg font-bold shrink-0 transition-colors ${
                category === 'catecismo'
                  ? 'bg-[#D4AF37] text-zinc-950 shadow-sm'
                  : 'bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/30 group-hover:bg-[#D4AF37]/25'
              }`}>
                ✝
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="font-serif text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] transition-colors leading-tight">
                    {sDict.catechism_prayers_title || "Oraciones del Catecismo"}
                  </h2>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-2 py-0.5 rounded-full border border-[#D4AF37]/30 shrink-0">
                    12
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-400 font-serif line-clamp-1 mt-0.5">
                  {sDict.catechism_prayers_desc || "Las 12 oraciones fundamentales de la Iglesia Católica"}
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center">
              {category === 'catecismo' ? (
                <span className="text-[11px] font-serif font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Check size={12} />
                  <span>Activo</span>
                </span>
              ) : (
                <span className="text-[11px] font-serif font-semibold text-zinc-500 dark:text-zinc-400 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] transition-colors">
                  Rezar →
                </span>
              )}
            </div>
          </button>
          
          {/* Categorías Oficiales */}
          <div className="flex items-center overflow-x-auto whitespace-nowrap gap-2 pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <Filter size={14} className="text-zinc-500 flex-shrink-0 ml-1 mr-1" />
            {CATEGORY_KEYS.map(cat => {
              const label = cat === 'Todos' ? (sDict.all_categories || 'Todos') : (CATEGORY_LABELS[cat]?.[locale] || cat);
              return (
                <button 
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-colors min-h-[38px] cursor-pointer ${
                    category === cat 
                      ? 'bg-[#EAE4D7] dark:bg-[#1c1c1e] text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/50 shadow-sm' 
                      : 'bg-transparent text-zinc-600 dark:text-zinc-400 border border-black/10 dark:border-zinc-800 hover:text-black dark:hover:text-zinc-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Banner Explicativo cuando está en Catecismo */}
      {category === 'catecismo' && (
        <div className="mb-4 mt-2 px-1">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#EAE4D7] dark:from-[#1c1c1f] to-background dark:to-[#121214] border border-[#D4AF37]/30 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[#D4AF37] font-serif text-lg">✝</span>
              <h2 className="font-serif text-base font-bold text-zinc-900 dark:text-zinc-100">
                {sDict.catechism_prayers_title || "Oraciones del Catecismo"}
              </h2>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 font-serif leading-relaxed">
              {sDict.catechism_prayers_desc || "Las 12 oraciones fundamentales de la Iglesia Católica para rezar individualmente o integrar a tu Devocionario de la Mañana y de la Noche."}
            </p>
          </div>
        </div>
      )}

      {/* Estandarte Principal del Calendario Litúrgico Oficial */}
      {liturgy && category !== 'catecismo' && (
        <div className="mb-4 mt-2 px-1">
          <button
            type="button"
            onClick={() => setLiturgyModalOpen(true)}
            className="w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-sm hover:shadow-md group relative overflow-hidden"
            style={{
              backgroundColor: `${liturgy.hex}14`,
              borderColor: `${liturgy.hex}40`,
              boxShadow: `0 4px 18px ${liturgy.hex}15`
            }}
            title="Toca para ver el Calendario Litúrgico oficial de hoy"
          >
            {/* Resplandor decorativo de esquina */}
            <div 
              className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-xl pointer-events-none opacity-40 transition-opacity"
              style={{ backgroundColor: liturgy.hex }}
            />

            <div className="flex items-center justify-between gap-2 mb-2 relative z-10">
              <div className="flex items-center gap-2 min-w-0">
                <span 
                  className="w-2.5 h-2.5 rounded-full shrink-0 shadow-[0_0_8px_currentColor] animate-pulse" 
                  style={{ backgroundColor: liturgy.hex, color: liturgy.hex }} 
                />
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 font-serif">
                  {sDict.official_calendar || "Calendario Litúrgico Oficial"}
                </span>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium hidden sm:inline">
                  • {liturgy.formattedDate}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span 
                  className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border"
                  style={{
                    backgroundColor: `${liturgy.hex}22`,
                    borderColor: `${liturgy.hex}50`,
                    color: liturgy.color === 'white' ? '#78540B' : liturgy.hex
                  }}
                >
                  {liturgy.seasonName}
                </span>
                {liturgy.celebrationRank && (
                  <span className="text-[10px] font-serif italic text-zinc-500 dark:text-zinc-400 hidden sm:inline">
                    • {liturgy.celebrationRank}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 relative z-10">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-serif font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] transition-colors line-clamp-2 leading-snug">
                  {liturgy.celebrationTitle}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 flex items-center gap-1.5">
                  <span className="font-serif">{liturgy.colorName[locale || 'es'] || liturgy.colorName.es}</span>
                  {liturgy.cycle && <span className="text-[11px] opacity-75">({liturgy.cycle})</span>}
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-xl bg-black/5 dark:bg-white/10 text-xs font-semibold text-[#78540B] dark:text-[#D4AF37] border border-black/5 dark:border-white/10 group-hover:border-[#D4AF37]/40 transition-colors">
                <span>{sDict.view_season || "Ver tiempo"}</span>
                <Info size={13} />
              </div>
            </div>
          </button>
        </div>
      )}

      {/* Festividad de Hoy con Sincronización Litúrgica */}
      {!search && category === "Todos" && todaySaint && (
        <div className="mb-4 mt-2 px-1">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold flex items-center gap-2">
              <span 
                className="w-2.5 h-2.5 rounded-full animate-pulse shadow-sm"
                style={{ backgroundColor: liturgy?.hex || '#1D5A3A' }}
              />
              {isExactToday ? (sDict.today_feast || 'Festividad del Día') : (sDict.upcoming_feast || 'Próxima Festividad')}
            </h2>
            {liturgy && (
              <button 
                type="button"
                onClick={() => setLiturgyModalOpen(true)}
                className="text-[11px] px-2.5 py-0.5 rounded-full font-serif font-medium border transition-colors truncate max-w-[200px] hover:border-[#D4AF37] cursor-pointer"
                style={{
                  borderColor: `${liturgy.hex}40`,
                  backgroundColor: `${liturgy.hex}15`,
                  color: liturgy.color === 'white' ? '#78540B' : liturgy.hex
                }}
                title={liturgy.celebrationTitle}
              >
                {liturgy.celebrationTitle || liturgy.seasonName}
              </button>
            )}
          </div>

          <Link 
            href={`/${locale}/santoral/${todaySaint.id}`}
            className="group relative p-5 rounded-2xl bg-[#F3EFE6] dark:bg-[#1a1a1c] cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-all overflow-hidden border block"
            style={{
              borderColor: `${liturgy?.hex || '#D4AF37'}40`,
              boxShadow: `0 0 25px ${liturgy?.haloRgba || 'rgba(212,175,55,0.1)'}, 0 4px 15px rgba(0,0,0,0.03)`
            }}
          >
            {/* Resplandor superior muy fino con el color litúrgico oficial */}
            <div 
              className="absolute top-0 left-0 w-full h-[2px] opacity-90 transition-all"
              style={{
                background: `linear-gradient(90deg, transparent, ${liturgy?.hex || '#D4AF37'}, transparent)`
              }}
            />

            <div className="flex justify-between items-center mb-1">
              <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] transition-colors font-bold">
                {formatSaintTitle(todaySaint.saints_translations?.[0]?.title || todaySaint.title, locale)}
              </h3>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
                {todaySaint.formattedDate || formatFeastDate(todaySaint.feast_date, locale)}
              </span>
            </div>

            {(todaySaint.saints_translations?.[0]?.patronage || todaySaint.patronage) && (
              <p className="text-xs text-[#78540B] dark:text-[#D4AF37]/90 font-medium mb-1.5 flex items-center gap-1.5">
                <Sparkles size={12} />
                <span>{todaySaint.saints_translations?.[0]?.patronage || todaySaint.patronage}</span>
              </p>
            )}

            {(todaySaint.saints_translations?.[0]?.biography || todaySaint.biography) && (
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed italic">
                &quot;{todaySaint.saints_translations?.[0]?.biography || todaySaint.biography}&quot;
              </p>
            )}

            {(todaySaint.saints_translations?.[0]?.prayer || todaySaint.prayer) && (
              <div className="mt-3 pt-2.5 border-t border-[#D4AF37]/30">
                <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] mb-1.5">
                  <span>{sDict.full_intercession_prayer || "✦ Oración de Intercesión Completa"}</span>
                </div>
                <div className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 font-serif italic leading-relaxed whitespace-pre-line bg-[#EAE4D7]/60 dark:bg-[#121214]/60 p-3 rounded-xl border border-[#D4AF37]/25">
                  {todaySaint.saints_translations?.[0]?.prayer || todaySaint.prayer}
                </div>
              </div>
            )}
          </Link>
        </div>
      )}

      {/* Lista de Santos y Devociones */}
      <div 
        key={`${search}_${category}`}
        className={`flex flex-col gap-2.5 mt-2 animate-in fade-in duration-300 transition-opacity ${
          isPending ? 'opacity-50' : 'opacity-100'
        }`}
      >
        {/* Cabecera cuando se buscan oraciones en modo 'Todos' */}
        {category === 'Todos' && filteredCatechismPrayers.length > 0 && (
          <div className="flex items-center gap-2 px-1 mt-1 mb-0.5">
            <span className="text-xs uppercase tracking-wider text-[#78540B] dark:text-[#D4AF37] font-bold flex items-center gap-1.5">
              <span>✝</span>
              <span>{sDict.catechism_prayers_title || "Oraciones del Catecismo"}</span>
            </span>
            <span className="text-[10px] bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] font-bold px-2 py-0.5 rounded-full border border-[#D4AF37]/25">
              {filteredCatechismPrayers.length}
            </span>
          </div>
        )}

        {/* Tarjetas de Oraciones del Catecismo */}
        {filteredCatechismPrayers.map((prayer) => {
          const trans = getCatechismPrayerData(prayer.id, locale);
          const title = trans?.title || prayer.canonical_name;
          const content = trans?.content || '';
          const excerpt = content.replace(/\n+/g, ' ').slice(0, 130) + '...';
          const momentBadge = MOMENT_BADGES[locale]?.[prayer.suggestedMoment] || prayer.suggestedMoment;
          const inMorning = Boolean(devConfig?.morning?.[prayer.id]);
          const inNight = Boolean(devConfig?.night?.[prayer.id]);

          return (
            <div
              key={prayer.id}
              onClick={() => setSelectedCatechismPrayer(prayer)}
              className="group p-4 rounded-xl cursor-pointer bg-[#F3EFE6] dark:bg-[#171719] border border-black/5 dark:border-white/[0.04] hover:border-[#D4AF37]/40 dark:hover:border-[#D4AF37]/40 hover:bg-black/5 dark:hover:bg-[#1c1c1e] transition-all shadow-sm active:scale-[0.99] flex flex-col gap-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-serif text-base font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] transition-colors">
                      {title}
                    </h3>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded-full border border-black/5 dark:border-white/5">
                      {prayer.latin_name}
                    </span>
                  </div>
                  {trans?.subtitle && (
                    <p className="text-[11px] text-[#78540B] dark:text-[#D4AF37] font-medium font-serif mt-0.5">
                      {trans.subtitle}
                    </p>
                  )}
                </div>

                <span className="shrink-0 text-[10px] font-serif px-2.5 py-0.5 rounded-full bg-[#D4AF37]/10 text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/20 font-medium">
                  {momentBadge}
                </span>
              </div>

              <p className="text-xs text-zinc-600 dark:text-zinc-300 font-serif italic leading-relaxed line-clamp-2">
                &quot;{excerpt}&quot;
              </p>

              {/* Acciones de 1-toque para Devocionario */}
              <div className="flex items-center justify-between pt-2 border-t border-black/5 dark:border-white/5 gap-2" onClick={(e) => e.stopPropagation()}>
                <span className="text-[11px] text-zinc-500 font-serif flex items-center gap-1">
                  <BookOpen size={13} className="text-[#D4AF37]" />
                  <span>{sDict.read_prayer || "Rezar oración"}</span>
                </span>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => toggleDevocionarioRoutine(prayer.id, 'morning', e)}
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1 cursor-pointer ${
                      inMorning
                        ? 'bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37] border-[#D4AF37]'
                        : 'bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border-transparent hover:border-[#D4AF37]/40'
                    }`}
                    title="Añadir a Oración de la Mañana"
                  >
                    {inMorning ? <Check size={11} className="text-[#D4AF37]" /> : <Plus size={11} />}
                    <span>{inMorning ? (sDict.in_morning || '✓ En Mañana') : (sDict.add_to_morning || '+ Mañana')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => toggleDevocionarioRoutine(prayer.id, 'night', e)}
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1 cursor-pointer ${
                      inNight
                        ? 'bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37] border-[#D4AF37]'
                        : 'bg-black/5 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border-transparent hover:border-[#D4AF37]/40'
                    }`}
                    title="Añadir a Oración de la Noche"
                  >
                    {inNight ? <Check size={11} className="text-[#D4AF37]" /> : <Plus size={11} />}
                    <span>{inNight ? (sDict.in_night || '✓ En Noche') : (sDict.add_to_night || '+ Noche')}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Separador cuando en Todos hay oraciones y santos coincidentes */}
        {category === 'Todos' && filteredCatechismPrayers.length > 0 && filteredSaints.length > 0 && (
          <div className="flex items-center gap-2 px-1 mt-3 mb-1">
            <span className="text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold">
              ✦ {sDict.title || "Santoral y Oraciones"}
            </span>
          </div>
        )}

        {filteredSaints.slice(0, visibleCount).map((s) => {
          const isLocal = s.canonical_name === localDevotions.s || s.canonical_name === localDevotions.m;
          const catLabel = CATEGORY_LABELS[s.category]?.[locale] || s.category;
          
          return (
            <Link 
              key={s.id} 
              href={`/${locale}/santoral/${s.id}`}
              className={`group flex items-start justify-between p-4 rounded-xl cursor-pointer hover:bg-black/5 dark:hover:bg-[#1c1c1e] transition-all active:scale-[0.99] ${
                isLocal 
                  ? 'bg-gradient-to-r from-[#EAE4D7] dark:from-[#1c1c1e] to-background dark:to-[#121214] border-l-2 border-l-[#D4AF37] border-y border-r border-black/5 dark:border-white/5 shadow-md' 
                  : 'bg-[#F3EFE6] dark:bg-[#171719] border border-black/5 dark:border-white/[0.02]'
              }`}
            >
              <div className="flex flex-col gap-1.5 flex-1 min-w-0 pr-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className={`font-serif text-base transition-colors line-clamp-2 leading-snug ${isLocal ? 'text-[#78540B] dark:text-[#D4AF37] font-bold' : 'text-zinc-900 dark:text-zinc-100 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37]'}`}>
                    {formatSaintTitle(s.saints_translations?.[0]?.title || s.title, locale)}
                  </h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] shrink-0 bg-[#D4AF37]/10 px-2 py-0.5 rounded-full border border-[#D4AF37]/20 mt-0.5">
                    {s.formattedDate || formatFeastDate(s.feast_date, locale)}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400 tracking-wide flex-wrap">
                  <span className="capitalize">{catLabel}</span>
                  {(s.saints_translations?.[0]?.patronage || s.patronage) && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-zinc-400"></span>
                      <span className="truncate italic text-zinc-700 dark:text-zinc-300 max-w-[220px]">
                        {s.saints_translations?.[0]?.patronage || s.patronage}
                      </span>
                    </>
                  )}
                  {isLocal && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-zinc-400"></span>
                      <span className="text-[#78540B] dark:text-[#D4AF37] font-semibold">
                        {sDict.regional_patron || "Patrono Regional"}
                      </span>
                    </>
                  )}
                </div>

                {/* Biografía en tarjeta */}
                {(s.saints_translations?.[0]?.biography || s.biography) && (
                  <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed italic mt-0.5">
                    &quot;{s.saints_translations?.[0]?.biography || s.biography}&quot;
                  </p>
                )}

                {/* Oración de Intercesión Completa en la Ficha */}
                {(s.saints_translations?.[0]?.prayer || s.prayer) && (
                  <div className="mt-2.5 pt-2 border-t border-[#D4AF37]/25">
                    <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] mb-1">
                      <span>✦ {sDict.intercession_prayer || "Oración de Intercesión"}</span>
                    </div>
                    <div className="text-xs text-zinc-800 dark:text-zinc-200 font-serif italic leading-relaxed whitespace-pre-line bg-[#EAE4D7]/50 dark:bg-[#121214]/50 p-2.5 rounded-lg border border-[#D4AF37]/20">
                      {s.saints_translations?.[0]?.prayer || s.prayer}
                    </div>
                  </div>
                )}
              </div>
              <ChevronLeft size={16} className={`rotate-180 transition-colors shrink-0 mt-1 ${isLocal ? 'text-[#D4AF37]' : 'text-zinc-400 group-hover:text-[#D4AF37]'}`} />
            </Link>
          )
        })}
        
        {visibleCount < filteredSaints.length && (
          <div ref={loaderRef} className="py-8 flex justify-center">
            <div className="w-5 h-5 rounded-full border-2 border-zinc-400 dark:border-zinc-700 border-t-[#D4AF37] animate-spin"></div>
          </div>
        )}
        
        {category === 'catecismo' && filteredCatechismPrayers.length === 0 && (
          <div className="py-16 text-center text-zinc-500 text-sm font-serif italic">
            {sDict.no_results || "No se encontraron oraciones para el criterio seleccionado."}
          </div>
        )}

        {category !== 'catecismo' && filteredSaints.length === 0 && filteredCatechismPrayers.length === 0 && (
          <div className="py-16 text-center text-zinc-500 text-sm font-serif italic">
            {sDict.no_results || "No se encontraron santos para el criterio seleccionado."}
          </div>
        )}
      </div>

      {/* Modal del Calendario Litúrgico Oficial */}
      {liturgy && (
        <LiturgyModal
          isOpen={liturgyModalOpen}
          onClose={() => setLiturgyModalOpen(false)}
          liturgy={liturgy}
          locale={locale || 'es'}
        />
      )}
    </main>
  )
}

function SaintDetail({ saint, onBack, locale = 'es', dict }: { saint: SaintRecord, onBack: () => void, locale?: string, dict?: Record<string, Record<string, string>> }) {
  const router = useRouter();
  const [assigned, setAssigned] = useState(false);
  const sDict = dict?.Saints || {};

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = 'auto' }
  }, [])

  const activeTitle = formatSaintTitle(saint.saints_translations?.[0]?.title || saint.title, locale);
  const activePrayer = formatSaintPrayer(saint.id, activeTitle, saint.saints_translations?.[0]?.prayer || saint.prayer, locale);
  const activePatronage = formatSaintPatronage(saint.id, activeTitle, saint.saints_translations?.[0]?.patronage || saint.patronage, locale);
  const activeBiography = formatSaintBiography(saint.id, activeTitle, saint.saints_translations?.[0]?.biography || saint.biography, locale);

  const handlePlaceOnAltar = () => {
    if (saint.category === 'mariana') {
      localStorage.setItem('marian_devotion', activeTitle);
    } else {
      localStorage.setItem('patron_saint', activeTitle);
    }
    setAssigned(true);
  };

  const catLabel = CATEGORY_LABELS[saint.category]?.[locale] || saint.category;

  return (
    <div className="fixed inset-0 z-[100] bg-background text-text-main flex flex-col overflow-hidden animate-in slide-in-from-right-8 duration-300">
      <header className="flex items-center justify-between p-4 border-b border-[#E5DFD3] dark:border-white/5 bg-background/95 dark:bg-[#121214] z-10">
        <button onClick={onBack} className="px-3 py-2 -ml-1 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 min-h-[44px] active:scale-95 cursor-pointer">
          <ChevronLeft size={20} className="text-[#D4AF37]" />
          <span className="text-xs font-semibold uppercase tracking-wider">{sDict.back || "Volver"}</span>
        </button>
        <div className="text-center">
          <span className="text-xs uppercase tracking-wider text-[#78540B] dark:text-[#D4AF37] font-semibold bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/25">
            {catLabel}
          </span>
        </div>
        <div className="flex items-center justify-end">
          <ThemeToggle />
        </div>
      </header>
      
      <main className="flex-1 overflow-y-auto p-6 pb-28 scrollbar-hide">
        <div className="max-w-xl mx-auto flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#EAE4D7] dark:from-[#1c1c1e] to-surface dark:to-[#0a0a0a] border border-[#D4AF37]/30 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(212,175,55,0.15)] relative">
            <div className="absolute inset-2 rounded-full border border-dashed border-zinc-400 dark:border-zinc-700/50"></div>
            <span className="font-serif text-2xl text-[#78540B] dark:text-[#D4AF37] font-bold">
              {activeTitle.charAt(0)}
            </span>
          </div>
          
          <h1 className="text-2xl sm:text-3xl font-serif mb-2 text-zinc-900 dark:text-zinc-100 font-bold">
            {activeTitle}
          </h1>
          <p className="text-xs sm:text-sm text-[#78540B] dark:text-[#D4AF37] mb-4 tracking-wider uppercase font-semibold">
            {saint.formattedDate || formatFeastDate(saint.feast_date, locale)}
          </p>

          {/* Acción directa: Colocar en el Altar personal */}
          <div className="mb-6 flex justify-center gap-2">
            {assigned ? (
              <div className="flex items-center gap-2">
                <span className="bg-[#D4AF37]/20 border border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37] text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm">
                  <Shield size={14} /> {sDict.placed_on_altar || "Colocado en tu Altar"}
                </span>
                <button 
                  onClick={() => router.push(`/${locale}`)}
                  className="bg-[#D4AF37] hover:bg-[#ebd074] text-black text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm"
                >
                  {sDict.go_to_altar || "Ir al Altar"}
                </button>
              </div>
            ) : (
              <button 
                onClick={handlePlaceOnAltar}
                className="bg-[#EAE4D7] dark:bg-[#1a1a1d] hover:bg-[#D4AF37]/20 border border-black/10 dark:border-white/10 hover:border-[#D4AF37] text-[#1C1917] dark:text-zinc-200 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all active:scale-95 shadow-sm cursor-pointer"
              >
                <Sparkles size={14} className="text-[#D4AF37]" />
                <span>{saint.category === 'mariana' ? (sDict.place_marian || 'Colocar como Advocación Mariana en mi Altar') : (sDict.place_patron || 'Colocar como Santo Patrono en mi Altar')}</span>
              </button>
            )}
          </div>
          
          <div className="w-full text-left space-y-6">
            {/* Patronazgo e Intercesión */}
            {activePatronage && (
              <section className="bg-[#EAE4D7] dark:bg-[#1a1a1d] rounded-2xl p-5 border border-black/5 dark:border-white/5">
                <h2 className="text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2 font-bold flex items-center gap-2">
                  <BookmarkCheck size={16} className="text-[#D4AF37]" />
                  {sDict.patronage_header || "Patronato e Intercesión"}
                </h2>
                <p className="text-zinc-800 dark:text-zinc-200 text-sm font-serif leading-relaxed">
                  {activePatronage}
                </p>
              </section>
            )}

            {/* Hagiografía */}
            {activeBiography && (
              <section>
                <h2 className="text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-3 font-bold flex items-center gap-2">
                  <span className="w-3 h-[1px] bg-zinc-400 dark:bg-zinc-600"></span> {sDict.hagiography_header || "Hagiografía y Vida"}
                </h2>
                <p className="text-zinc-800 dark:text-zinc-200 text-base sm:text-lg leading-relaxed font-serif">
                  {activeBiography}
                </p>
              </section>
            )}
            
            {/* Oración Oficial */}
            {activePrayer && (
              <section className="bg-[#F3EFE6] dark:bg-[#171719] rounded-2xl p-6 border-2 border-[#D4AF37]/50 relative overflow-hidden shadow-md">
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/60 to-transparent"></div>
                <h2 className="text-xs uppercase tracking-widest text-[#78540B] dark:text-[#D4AF37] mb-3 font-bold flex items-center gap-2">
                  <span>{sDict.full_intercession_prayer || "✦ Oración de Intercesión ✦"}</span>
                </h2>
                <div className="text-zinc-900 dark:text-[#F4F4F5] text-base sm:text-lg leading-relaxed font-serif italic whitespace-pre-line">
                  {activePrayer}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

function CatechismPrayerDetail({
  prayer,
  onClose,
  locale = 'es',
  dict,
  devConfig,
  onToggleRoutine
}: {
  prayer: CatechismPrayer;
  onClose: () => void;
  locale?: string;
  dict?: Record<string, Record<string, string>>;
  devConfig: DevocionarioConfig | null;
  onToggleRoutine: (id: string, routine: 'morning' | 'night') => void;
}) {
  const [useLatin, setUseLatin] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const sDict = dict?.Saints || {};
  const devDict = dict?.Devocionario || {};

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const trans = getCatechismPrayerData(prayer.id, locale, useLatin);
  const activeTitle = trans?.title || (useLatin ? prayer.latin_name : prayer.canonical_name);
  const activeContent = trans?.content || '';
  const momentBadge = MOMENT_BADGES[locale]?.[prayer.suggestedMoment] || prayer.suggestedMoment;

  const inMorning = Boolean(devConfig?.morning?.[prayer.id]);
  const inNight = Boolean(devConfig?.night?.[prayer.id]);

  const btnMorning = sDict.add_to_morning || '+ Mañana';
  const btnNight = sDict.add_to_night || '+ Noche';
  const btnInMorning = sDict.in_morning || '✓ En Mañana';
  const btnInNight = sDict.in_night || '✓ En Noche';

  // Audio Litúrgico con Media Session API y caché offline
  useEffect(() => {
    let audio = audioRef.current;
    if (!audio) {
      audio = new Audio();
      audioRef.current = audio;
    }

    if (!isPlayingAudio) {
      audio.pause();
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'paused';
      }
      return;
    }

    let cancelled = false;
    const audioLocale = useLatin ? 'la' : locale;
    const audioKey = prayer.id as PrayerAudioKey;

    const giveUp = () => {
      if (cancelled) return;
      setIsPlayingAudio(false);
    };

    const attempt = () => {
      if (cancelled || !audio) return;
      const src = nextAvailableAudio(audioLocale, audioKey);
      if (!src) return giveUp();

      audio.onerror = () => {
        markAudioMissing(src);
        attempt();
      };

      audio.onended = () => {
        setIsPlayingAudio(false);
      };

      audio.src = src;
      audio.play().then(() => {
        if ('mediaSession' in navigator) {
          navigator.mediaSession.playbackState = 'playing';
        }
      }).catch(() => {
        giveUp();
      });
    };

    attempt();

    // Metadatos Media Session API para pantalla de bloqueo
    if ('mediaSession' in navigator && typeof MediaMetadata !== 'undefined') {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: activeTitle,
          artist: 'LumenPax',
          album: sDict.catechism_prayers_title || 'Oraciones del Catecismo',
          artwork: [
            { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' }
          ]
        });

        navigator.mediaSession.setActionHandler('play', () => setIsPlayingAudio(true));
        navigator.mediaSession.setActionHandler('pause', () => setIsPlayingAudio(false));
      } catch {}
    }

    return () => {
      cancelled = true;
    };
  }, [isPlayingAudio, useLatin, locale, prayer.id, activeTitle, sDict]);

  // Limpieza total del elemento de audio al desmontar o cerrar
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current = null;
      }
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'none';
      }
    };
  }, []);

  const toggleAudio = () => {
    setIsPlayingAudio(prev => !prev);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-background text-text-main flex flex-col overflow-hidden animate-in slide-in-from-right-8 duration-300">
      <header className="flex items-center justify-between p-4 border-b border-[#E5DFD3] dark:border-white/5 bg-background/95 dark:bg-[#121214] z-10">
        <button
          onClick={onClose}
          className="px-3 py-2 -ml-1 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 min-h-[44px] active:scale-95 cursor-pointer"
        >
          <ChevronLeft size={20} className="text-[#D4AF37]" />
          <span className="text-xs font-semibold uppercase tracking-wider">{sDict.back || "Volver"}</span>
        </button>

        <div className="flex items-center gap-2">
          {/* Botón de Audio Litúrgico */}
          <button
            onClick={toggleAudio}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wider transition-all border cursor-pointer flex items-center gap-1.5 ${
              isPlayingAudio
                ? 'bg-[#D4AF37] text-zinc-950 border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.35)] animate-pulse'
                : 'bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50'
            }`}
            title={isPlayingAudio ? "Pausar audio litúrgico" : "Reproducir audio litúrgico"}
            aria-label={isPlayingAudio ? "Pausar audio litúrgico" : "Reproducir audio litúrgico"}
          >
            {isPlayingAudio ? <Pause size={14} /> : <Headphones size={14} />}
            <span className="hidden sm:inline">{isPlayingAudio ? "Pausar" : "Audio"}</span>
          </button>

          {/* Conmutador Latín */}
          <button
            onClick={() => setUseLatin(prev => !prev)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold tracking-wider transition-all border cursor-pointer ${
              useLatin
                ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.35)]'
                : 'bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50'
            }`}
            title="Ver en Latín"
          >
            LAT {useLatin ? '✓' : ''}
          </button>

          <ThemeToggle />
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 pb-28 scrollbar-hide">
        <div className="max-w-xl mx-auto flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#EAE4D7] dark:from-[#1c1c1e] to-surface dark:to-[#0a0a0a] border border-[#D4AF37]/40 flex items-center justify-center mb-4 shadow-[0_0_35px_rgba(212,175,55,0.15)] relative">
            <span className="font-serif text-2xl text-[#78540B] dark:text-[#D4AF37] font-bold">
              ✝
            </span>
          </div>

          <span className="text-[11px] uppercase tracking-widest text-[#78540B] dark:text-[#D4AF37] font-bold bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/25 mb-2">
            {momentBadge}
          </span>

          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 dark:text-zinc-100 mb-1">
            {activeTitle}
          </h1>

          <p className="text-xs sm:text-sm text-zinc-500 font-mono tracking-wider mb-4">
            {useLatin ? prayer.canonical_name : prayer.latin_name}
          </p>

          {/* Botones de Integración al Devocionario */}
          <div className="flex items-center justify-center gap-2.5 mb-5 w-full max-w-sm">
            <button
              type="button"
              onClick={() => onToggleRoutine(prayer.id, 'morning')}
              className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                inMorning
                  ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37] shadow-sm'
                  : 'bg-[#EAE4D7] dark:bg-[#1c1c1f] border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#D4AF37]/50'
              }`}
            >
              {inMorning ? <Check size={14} className="text-[#D4AF37]" /> : <Plus size={14} />}
              <span>{inMorning ? btnInMorning : btnMorning}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleRoutine(prayer.id, 'night')}
              className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                inNight
                  ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37] shadow-sm'
                  : 'bg-[#EAE4D7] dark:bg-[#1c1c1f] border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#D4AF37]/50'
              }`}
            >
              {inNight ? <Check size={14} className="text-[#D4AF37]" /> : <Plus size={14} />}
              <span>{inNight ? btnInNight : btnNight}</span>
            </button>
          </div>

          {/* Botón destacado de Reproducción Litúrgica */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <button
              type="button"
              onClick={toggleAudio}
              className={`px-4 py-2 rounded-full border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm active:scale-98 ${
                isPlayingAudio
                  ? 'bg-[#D4AF37] text-zinc-950 border-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.4)]'
                  : 'bg-[#EAE4D7] dark:bg-[#1c1c1f] border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#D4AF37]/60'
              }`}
            >
              {isPlayingAudio ? <Pause size={14} /> : <Volume2 size={14} className="text-[#D4AF37]" />}
              <span>
                {isPlayingAudio 
                  ? "Pausar Oración en Audio" 
                  : (devDict.liturgical_audio_available || "Audio litúrgico disponible")}
              </span>
            </button>
          </div>

          {/* Cuerpo íntegro de la oración */}
          <div className="w-full text-left bg-[#F3EFE6] dark:bg-[#17171a] rounded-2xl p-6 sm:p-8 border-2 border-[#D4AF37]/40 shadow-md relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/60 to-transparent"></div>
            
            <div className="flex items-center justify-between mb-4 border-b border-[#D4AF37]/20 pb-2">
              <span className="text-[11px] uppercase tracking-widest text-[#78540B] dark:text-[#D4AF37] font-bold">
                {useLatin ? 'Textus Canonicus' : (sDict.catechism_prayers_title || "Catecismo de la Iglesia Católica")}
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">
                {useLatin ? 'Latina' : locale.toUpperCase()}
              </span>
            </div>

            <div className="text-zinc-900 dark:text-[#F4F4F5] text-base sm:text-xl leading-relaxed sm:leading-loose font-serif whitespace-pre-line italic">
              {activeContent}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
