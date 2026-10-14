"use client"
import React, { useState, useEffect, useRef, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, Filter, ChevronLeft, Sparkles, Shield, BookmarkCheck, Info } from 'lucide-react'
import type { DailyLiturgy } from '@/lib/liturgy'
import LiturgyModal from '@/components/LiturgyModal'
import ThemeToggle from '@/components/ThemeToggle'
import { 
  type SaintRecord, 
  CATEGORY_LABELS, 
  BASE_SAINTS_FALLBACK, 
  getTodayMMDD, 
  formatFeastDate,
  formatSaintTitle
} from '@/lib/saints'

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

export default function SantoralClient({ 
  country,
  liturgy,
  initialSaints = [],
  locale = 'es'
}: { 
  country: string,
  liturgy?: DailyLiturgy,
  initialSaints?: SaintRecord[],
  locale?: string
}) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("Todos")
  const [visibleCount, setVisibleCount] = useState(10)
  const [selectedSaint, setSelectedSaint] = useState<SaintRecord | null>(null)
  const [liturgyModalOpen, setLiturgyModalOpen] = useState(false)
  
  // Devociones del país del usuario
  const localDevotions = useMemo(() => countryDevotionMap(country), [country]);

  // Lista unificada: datos de Supabase + respaldo
  const allSaints = useMemo(() => {
    if (initialSaints && initialSaints.length > 0) {
      return initialSaints;
    }
    return BASE_SAINTS_FALLBACK;
  }, [initialSaints]);

  // Filtrado y Ordenamiento
  const filteredSaints = useMemo(() => {
    let list = allSaints.filter(s => {
      const q = search.toLowerCase().trim();
      const trTitle = formatSaintTitle(s.saints_translations?.[0]?.title || s.title, locale);
      const trPatronage = s.saints_translations?.[0]?.patronage || s.patronage || '';
      const trBio = s.saints_translations?.[0]?.biography || s.biography || '';
      const matchSearch = !q || 
        trTitle.toLowerCase().includes(q) ||
        s.canonical_name.toLowerCase().includes(q) ||
        trPatronage.toLowerCase().includes(q) ||
        trBio.toLowerCase().includes(q);

      const matchCat = category === "Todos" || s.category === category;
      return matchSearch && matchCat;
    });

    // Priorizar patronos locales cuando no hay búsqueda
    if (!search && category === "Todos") {
      list = list.slice().sort((a, b) => {
        const aIsLocal = a.canonical_name === localDevotions.s || a.canonical_name === localDevotions.m;
        const bIsLocal = b.canonical_name === localDevotions.s || b.canonical_name === localDevotions.m;
        if (aIsLocal && !bIsLocal) return -1;
        if (!aIsLocal && bIsLocal) return 1;
        return 0;
      });
    }

    return list;
  }, [allSaints, search, category, localDevotions]);

  // Festividad de Hoy o más próxima según fecha 'MM-DD'
  const { todaySaint, isExactToday } = useMemo(() => {
    const todayMMDD = getTodayMMDD();
    const exactMatch = allSaints.find(s => s.feast_date === todayMMDD);
    if (exactMatch) return { todaySaint: exactMatch, isExactToday: true };

    // Si hoy no hay santo exacto en la lista, mostrar el de la festividad más próxima en el calendario
    const upcoming = allSaints.find(s => s.feast_date >= todayMMDD);
    if (upcoming) return { todaySaint: upcoming, isExactToday: false };

    return { todaySaint: allSaints[0] || BASE_SAINTS_FALLBACK[0], isExactToday: false };
  }, [allSaints]);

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
    return <SaintDetail saint={selectedSaint} onBack={() => setSelectedSaint(null)} locale={locale} />
  }

  return (
    <main className="flex-1 flex flex-col font-sans bg-background text-text-main p-4 max-w-lg mx-auto w-full transition-colors duration-300 pb-28">
      {/* Header y Buscador */}
      <header className="mb-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h1 className="font-serif text-[#1C1917] dark:text-[#D4AF37] text-2xl font-bold">
            Santoral y Vidas
          </h1>
          <div className="flex items-center gap-2">
            <Link
              href={`/${locale}/admin`}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78540B] dark:text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-semibold transition-all active:scale-95 shadow-sm cursor-pointer"
              title="Administrar o agregar nuevos santos"
            >
              <span>⚙ Curaduría / Admin</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>
        <p className="text-xs text-[#57534E] dark:text-zinc-400 mb-4 font-serif">
          Intercesores, doctores y modelos de santidad de la Iglesia Universal.
        </p>

        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input 
              type="text" 
              placeholder="Buscar santo, mártir o patronazgo..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#EAE4D7] dark:bg-[#27272A] text-text-main text-sm border border-black/10 dark:border-transparent rounded-2xl pl-11 pr-4 py-3 outline-none placeholder:text-zinc-500 focus:border-[#D4AF37]/50 transition-colors"
            />
          </div>
          
          {/* Categorías Oficiales */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <Filter size={14} className="text-zinc-500 flex-shrink-0 ml-1 mr-1" />
            {CATEGORY_KEYS.map(cat => {
              const label = cat === 'Todos' ? 'Todos' : (CATEGORY_LABELS[cat]?.[locale] || cat);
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

      {/* Estandarte Principal del Calendario Litúrgico Oficial */}
      {liturgy && (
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
                  Calendario Litúrgico Oficial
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
                <h3 className="text-sm sm:text-base font-serif font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] transition-colors truncate">
                  {liturgy.celebrationTitle}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 flex items-center gap-1.5">
                  <span className="font-serif">{liturgy.colorName[locale || 'es'] || liturgy.colorName.es}</span>
                  {liturgy.cycle && <span className="text-[11px] opacity-75">({liturgy.cycle})</span>}
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-xl bg-black/5 dark:bg-white/10 text-xs font-semibold text-[#78540B] dark:text-[#D4AF37] border border-black/5 dark:border-white/10 group-hover:border-[#D4AF37]/40 transition-colors">
                <span>Ver tiempo</span>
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
              {isExactToday ? 'Festividad del Día' : 'Próxima Festividad'}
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
                  <span>✦ Oración de Intercesión Completa</span>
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
      <div className="flex flex-col gap-2.5 mt-2">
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
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`font-serif text-base transition-colors truncate ${isLocal ? 'text-[#78540B] dark:text-[#D4AF37] font-bold' : 'text-zinc-900 dark:text-zinc-100 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37]'}`}>
                    {formatSaintTitle(s.saints_translations?.[0]?.title || s.title, locale)}
                  </h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] shrink-0 bg-[#D4AF37]/10 px-2 py-0.5 rounded-full border border-[#D4AF37]/20">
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
                      <span className="text-[#78540B] dark:text-[#D4AF37] font-semibold">Patrono Regional</span>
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
                      <span>✦ Oración de Intercesión</span>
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
        
        {filteredSaints.length === 0 && (
          <div className="py-16 text-center text-zinc-500 text-sm font-serif italic">
            No se encontraron santos para el criterio seleccionado.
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

function SaintDetail({ saint, onBack, locale = 'es' }: { saint: SaintRecord, onBack: () => void, locale?: string }) {
  const router = useRouter();
  const [assigned, setAssigned] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = 'auto' }
  }, [])

  const activeTitle = formatSaintTitle(saint.saints_translations?.[0]?.title || saint.title, locale);
  const activePrayer = saint.saints_translations?.[0]?.prayer || saint.prayer;
  const activePatronage = saint.saints_translations?.[0]?.patronage || saint.patronage;
  const activeBiography = saint.saints_translations?.[0]?.biography || saint.biography;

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
          <span className="text-xs font-semibold uppercase tracking-wider">Volver</span>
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
                  <Shield size={14} /> Colocado en tu Altar
                </span>
                <button 
                  onClick={() => router.push(`/${locale}`)}
                  className="bg-[#D4AF37] hover:bg-[#ebd074] text-black text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm"
                >
                  Ir al Altar
                </button>
              </div>
            ) : (
              <button 
                onClick={handlePlaceOnAltar}
                className="bg-[#EAE4D7] dark:bg-[#1a1a1d] hover:bg-[#D4AF37]/20 border border-black/10 dark:border-white/10 hover:border-[#D4AF37] text-[#1C1917] dark:text-zinc-200 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all active:scale-95 shadow-sm cursor-pointer"
              >
                <Sparkles size={14} className="text-[#D4AF37]" />
                <span>{saint.category === 'mariana' ? 'Colocar como Advocación Mariana en mi Altar' : 'Colocar como Santo Patrono en mi Altar'}</span>
              </button>
            )}
          </div>
          
          <div className="w-full text-left space-y-6">
            {/* Patronazgo e Intercesión */}
            {activePatronage && (
              <section className="bg-[#EAE4D7] dark:bg-[#1a1a1d] rounded-2xl p-5 border border-black/5 dark:border-white/5">
                <h2 className="text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2 font-bold flex items-center gap-2">
                  <BookmarkCheck size={16} className="text-[#D4AF37]" />
                  Patronato e Intercesión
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
                  <span className="w-3 h-[1px] bg-zinc-400 dark:bg-zinc-600"></span> Hagiografía y Vida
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
                  <span>✦ Oración de Intercesión ✦</span>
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
