import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { 
  ChevronLeft, 
  BookOpen, 
  Smartphone, 
  Sparkles, 
  MapPin, 
  Calendar 
} from 'lucide-react'
import { getSaintById, CATEGORY_LABELS, formatSaintTitle } from '@/lib/saints'
import DevotionAltarAction from './DevotionAltarAction'
import LiturgicalImage from '@/components/LiturgicalImage'
import { getDictionary } from '../../dictionaries'

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; id: string }>
}): Promise<Metadata> {
  const { locale, id } = await params
  const [saint, dict] = await Promise.all([
    getSaintById(id, locale),
    getDictionary(locale)
  ])
  const sDict = dict.Saints || {}

  if (!saint || !saint.saints_translations?.[0]) {
    return {
      title: `${sDict.devotion_card || 'Ficha de Devoción'} | LumenPax`,
      description: sDict.title || 'Santoral y Vidas de la Iglesia Católica'
    }
  }

  // Mapeo estricto del título traducido (nunca canonical_name)
  const title = formatSaintTitle(saint.saints_translations[0].title, locale)
  const description = saint.saints_translations[0].patronage || 
    saint.saints_translations[0].biography?.slice(0, 160) || 
    sDict.intercession_prayer || 'Oración e intercesión litúrgica'

  return {
    title: `${title} | ${sDict.devotion_card || 'Ficha de Devoción'} | LumenPax`,
    description,
  }
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function SaintDevotionPage({
  params
}: {
  params: Promise<{ locale: string; id: string }>
}) {
  const { locale, id } = await params
  const [saint, dict] = await Promise.all([
    getSaintById(id, locale),
    getDictionary(locale)
  ])
  const sDict = dict.Saints || {}

  if (!saint || !saint.saints_translations || saint.saints_translations.length === 0) {
    notFound()
  }

  // 2. Mapeo en UI: Extraer obligatoriamente title y prayer desde saint.saints_translations[0]
  // NUNCA imprimir saint.canonical_name
  const activeTranslation = saint.saints_translations[0]
  const saintTitle = formatSaintTitle(activeTranslation.title, locale)
  const saintPrayer = activeTranslation.prayer
  const saintBiography = activeTranslation.biography
  const saintPatronage = activeTranslation.patronage

  const catLabel = CATEGORY_LABELS[saint.category]?.[locale] || saint.category
  const churchQueries: Record<string, string> = {
    it: 'chiesa cattolica',
    en: 'catholic church',
    pt: 'igreja catolica',
    fr: 'eglise catholique',
    pl: 'kosciol katolicki',
    es: 'iglesia catolica'
  }
  const nearMeMap: Record<string, string> = {
    it: 'vicino a me',
    en: 'near me',
    pt: 'perto de mim',
    fr: 'pres de moi',
    pl: 'blisko mnie',
    es: 'cerca de mi'
  }
  const mapsSearchQuery = encodeURIComponent(`${churchQueries[locale] || 'catholic church'} ${saintTitle} ${nearMeMap[locale] || 'near me'}`)
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsSearchQuery}`

  return (
    <main className="min-h-[100dvh] flex flex-col font-sans bg-background text-text-main pb-32 transition-colors duration-300">
      {/* Barra Superior con Navegación hacia el Santoral */}
      <nav className="sticky top-0 z-30 bg-background/90 backdrop-blur-md border-b border-black/5 dark:border-white/5 px-4 py-3.5 transition-colors">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <Link
            href={`/${locale}/santoral`}
            className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-colors py-1.5 px-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 active:scale-95"
          >
            <ChevronLeft size={18} className="text-[#D4AF37]" />
            <span>{sDict.back_to_saints || "Volver al Santoral"}</span>
          </Link>

          <span className="text-[11px] uppercase tracking-widest font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30">
            {catLabel}
          </span>
        </div>
      </nav>

      <article className="max-w-xl mx-auto w-full px-5 pt-6 flex flex-col gap-8">
        {/* 1. ENCABEZADO */}
        <header className="flex flex-col items-center text-center">
          {/* Festividad */}
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#78540B] dark:text-[#D4AF37] font-semibold mb-2 bg-[#D4AF37]/10 px-3.5 py-1 rounded-full border border-[#D4AF37]/25">
            <Calendar size={13} />
            <span>{saint.formattedDate}</span>
          </div>

          {/* Título en tipografía serif grande - siempre saint.saints_translations[0].title */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-2 leading-tight">
            {saint.saints_translations[0].title ? saintTitle : ''}
          </h1>

          {/* Patronazgo traducido */}
          {saintPatronage && (
            <p className="text-sm sm:text-base font-serif italic text-[#57534E] dark:text-[#A1A1AA] max-w-md leading-relaxed">
              {saintPatronage}
            </p>
          )}

          {/* Acción para fijar directamente en el Altar personal */}
          <DevotionAltarAction 
            title={saint.saints_translations[0].title ? saintTitle : ''} 
            category={saint.category} 
            locale={locale} 
            dict={{
              placed_on_altar: sDict.placed_on_altar,
              go_to_altar: sDict.go_to_altar,
              place_marian: sDict.place_marian,
              place_patron: sDict.place_patron
            }}
          />
        </header>

        {/* 2. CONTENEDOR DE IMAGEN CON FILTRO LITÚRGICO */}
        <div className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] mx-auto rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl bg-[#27272A] group">
          {saint.image_url ? (
            <LiturgicalImage 
              src={saint.image_url} 
              alt={saint.saints_translations[0].title ? saintTitle : ''}
              containerClassName="rounded-3xl"
            />
          ) : (
            /* Placeholder solemne si la URL está vacía */
            <div className="w-full h-full flex flex-col items-center justify-center p-6 relative overflow-hidden bg-gradient-to-b from-[#27272A] to-[#18181B]">
              {/* Aureola mística central */}
              <div className="absolute w-48 h-48 rounded-full bg-[#D4AF37]/20 blur-3xl pointer-events-none" />
              
              <div className="w-24 h-24 rounded-full bg-[#1f1f23] border border-[#D4AF37]/40 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(212,175,55,0.2)] relative z-10">
                <BookOpen size={40} className="text-[#D4AF37]" strokeWidth={1.5} />
              </div>
              
              <span className="font-serif text-lg text-zinc-100 font-bold relative z-10">
                {saint.saints_translations[0].title ? saintTitle : ''}
              </span>
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold mt-1 relative z-10">
                {catLabel}
              </span>
            </div>
          )}
        </div>

        {/* 3. CONTENIDO: BIOGRAFÍA Y ORACIÓN */}
        <div className="w-full space-y-6">
          {/* Bloque de texto para la Hagiografía / Biografía */}
          {saintBiography && (
            <section className="bg-[#F3EFE6] dark:bg-[#18181B] p-5 sm:p-7 rounded-2xl border border-black/5 dark:border-white/5 shadow-sm">
              <h2 className="text-xs uppercase tracking-widest text-[#78540B] dark:text-[#D4AF37] font-bold mb-3 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                <span>{sDict.hagiography_header || "Hagiografía y Vida"}</span>
              </h2>
              <div className="text-zinc-800 dark:text-[#F4F4F5] text-base sm:text-lg leading-relaxed font-serif">
                <p>{saintBiography}</p>
              </div>
            </section>
          )}

          {/* Contenedor para la Oración con borde litúrgico dorado - siempre saint.saints_translations[0].prayer */}
          {saintPrayer && (
            <section className="p-6 sm:p-8 rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#D4AF37]/50 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/60 to-transparent" />
              <h2 className="text-xs uppercase tracking-widest text-[#78540B] dark:text-[#D4AF37] font-bold mb-3 text-center flex items-center justify-center gap-2">
                <span>{sDict.full_intercession_prayer || "✦ Oración de Intercesión ✦"}</span>
              </h2>
              <div className="font-serif text-center italic text-zinc-900 dark:text-[#F4F4F5] text-base sm:text-lg leading-relaxed whitespace-pre-line max-w-lg mx-auto">
                {saint.saints_translations[0].prayer}
              </div>
            </section>
          )}
        </div>

        {/* 4. BOTONES DE RECURSOS GRÁFICOS (OUTLINE) */}
        <section className="pt-2">
          <h3 className="text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-bold mb-3 text-center">
            {sDict.resources_header || "Recursos y Estampas de Devoción"}
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={`/api/og/descargable?id=${encodeURIComponent(saint.id)}&locale=${locale}&format=wallpaper&download=1`}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="border-2 border-[#D4AF37]/60 hover:border-[#D4AF37] bg-transparent hover:bg-[#D4AF37]/10 text-[#78540B] dark:text-[#D4AF37] rounded-2xl py-3.5 px-4 font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2.5 active:scale-98 shadow-sm cursor-pointer group text-center"
            >
              <Smartphone size={16} className="text-[#D4AF37] group-hover:scale-110 transition-transform" />
              <span>{sDict.download_wallpaper || "[ ↓ Descargar Fondo Móvil ]"}</span>
            </a>

            <a
              href={`/api/og/descargable?id=${encodeURIComponent(saint.id)}&locale=${locale}&format=estampa&download=1`}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="border-2 border-[#D4AF37]/60 hover:border-[#D4AF37] bg-transparent hover:bg-[#D4AF37]/10 text-[#78540B] dark:text-[#D4AF37] rounded-2xl py-3.5 px-4 font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2.5 active:scale-98 shadow-sm cursor-pointer group text-center"
            >
              <Sparkles size={16} className="text-[#D4AF37] group-hover:scale-110 transition-transform" />
              <span>{sDict.download_stamp || "[ ↓ Descargar Estampa ]"}</span>
            </a>
          </div>
        </section>

        {/* 5. BOTÓN DE NAVEGACIÓN A TEMPLOS */}
        <footer className="pt-2 pb-4 flex justify-center">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-zinc-600 dark:text-zinc-400 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-colors py-3 px-4 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 text-center active:scale-98"
          >
            <MapPin size={16} className="text-[#D4AF37]" />
            <span>{sDict.find_churches || "Buscar templos dedicados a este santo cerca de ti"}</span>
          </a>
        </footer>
      </article>
    </main>
  )
}
