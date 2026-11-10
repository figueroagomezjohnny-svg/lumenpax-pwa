import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { 
  ChevronLeft, 
  Calendar 
} from 'lucide-react'
import { getSaintById, CATEGORY_LABELS, formatSaintTitle } from '@/lib/saints'
import DevotionAltarAction from './DevotionAltarAction'
import SantoralResourcesSection from './SantoralResourcesSection'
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
      description: sDict.title || 'Santoral y Oraciones de la Iglesia Católica'
    }
  }

  // Mapeo estricto del título traducido (nunca canonical_name)
  const activeTranslation = saint.saints_translations[0]
  const title = formatSaintTitle(activeTranslation.title, locale)
  const description = activeTranslation.patronage || 
    activeTranslation.biography?.slice(0, 160) || 
    sDict.intercession_prayer || 'Oración e intercesión litúrgica'

  return {
    title: `${title} | ${sDict.devotion_card || 'Ficha de Devoción'} | LumenPax`,
    description,
  }
}

export const revalidate = 3600;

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

  return (
    <main className="min-h-[100dvh] flex flex-col font-sans bg-background text-text-main pb-32 transition-colors duration-300">
      {/* Barra Superior con Navegación hacia el Santoral */}
      <nav className="sticky top-0 z-30 bg-background/90 backdrop-blur-md border-b border-black/5 dark:border-white/5 px-4 py-3.5 transition-colors">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            href={`/${locale}/santoral`}
            className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-colors py-1.5 px-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 active:scale-95 min-h-[42px]"
          >
            <ChevronLeft size={18} className="text-[#78530D] dark:text-[#E5C158]" />
            <span>{sDict.back_to_saints || "Volver al Santoral"}</span>
          </Link>

          <span className="text-sm uppercase tracking-widest font-semibold text-[#78530D] dark:text-[#E5C158] bg-[#78530D]/10 dark:bg-[#D4AF37]/15 px-4 py-1 rounded-full border border-[#78530D]/30 dark:border-[#D4AF37]/30 inline-flex items-center justify-center text-center leading-snug shrink-0 min-h-[36px]">
            {catLabel}
          </span>
        </div>
      </nav>

      <article className="max-w-5xl mx-auto w-full px-5 pt-6 flex flex-col gap-8">
        {/* 1. ENCABEZADO */}
        <header className="flex flex-col items-center text-center">
          {/* Festividad */}
          <div className="inline-flex items-center gap-1.5 text-sm uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] font-semibold mb-2 bg-[#78530D]/10 dark:bg-[#D4AF37]/10 px-4 py-1 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/25">
            <Calendar size={14} />
            <span>{saint.formattedDate}</span>
          </div>

          {/* Título en tipografía serif grande - siempre saint.saints_translations[0].title */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111113] dark:text-[#F4F4F5] mb-2 leading-tight">
            {saintTitle}
          </h1>

          {/* Patronazgo traducido */}
          {saintPatronage && (
            <p className="text-base sm:text-lg font-serif italic text-[#3F3F46] dark:text-[#E4E4E7] max-w-md leading-relaxed">
              {saintPatronage}
            </p>
          )}

          {/* Acción para fijar directamente en el Altar personal */}
          <DevotionAltarAction 
            id={saint.id}
            title={saintTitle} 
            category={saint.category} 
            imageUrl={saint.image_url || null}
            locale={locale} 
            dict={{
              placed_on_altar: sDict.placed_on_altar,
              go_to_altar: sDict.go_to_altar,
              place_marian: sDict.place_marian,
              place_patron: sDict.place_patron
            }}
          />
        </header>

        {/* Contenedor Responsivo: Imagen + Recursos a la izquierda, Biografía + Oración a la derecha en md: */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:gap-8 items-start">
          {/* Columna Izquierda: Imagen y Estampas */}
          <div className="md:col-span-5 flex flex-col gap-6">
            {/* 2. CONTENEDOR DE IMAGEN CON FILTRO LITÚRGICO */}
            <div className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] mx-auto rounded-3xl overflow-hidden border border-[#78530D]/30 dark:border-[#D4AF37]/30 shadow-2xl bg-[#27272A] group">
              <LiturgicalImage 
                src={saint.image_url || (saint.category === 'mariana' ? '/images/marian_default.jpg' : '/images/saint_default.jpg')} 
                alt={saintTitle}
                containerClassName="rounded-3xl"
              />
            </div>

            {/* 4. BOTONES DE RECURSOS EDITORIALES LITÚRGICOS (2 NIVELES) */}
            <SantoralResourcesSection
              saintId={saint.id}
              locale={locale}
              dict={sDict}
            />
          </div>

          {/* Columna Derecha: Biografía y Oración */}
          <div className="md:col-span-7 flex flex-col gap-6 mt-6 md:mt-0">
            {/* Bloque de texto para la Hagiografía / Biografía */}
            {saintBiography && (
              <section className="bg-[#F3EFE6] dark:bg-[#18181B] p-5 sm:p-7 rounded-2xl border border-[#D6CFC2] dark:border-[#3F3F46] shadow-sm">
                <h2 className="text-sm uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] font-bold mb-3 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#78530D] dark:bg-[#D4AF37]" />
                  <span>{sDict.hagiography_header || "Hagiografía y Vida"}</span>
                </h2>
                <div className="text-[#111113] dark:text-[#F4F4F5] text-base sm:text-lg leading-relaxed font-serif">
                  <p>{saintBiography}</p>
                </div>
              </section>
            )}

            {/* Contenedor para la Oración con borde litúrgico dorado */}
            {saintPrayer && (
              <section className="p-6 sm:p-8 rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] border-2 border-[#78530D]/40 dark:border-[#D4AF37]/50 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#78530D] dark:from-[#D4AF37] to-transparent" />
                <h2 className="text-sm uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] font-bold mb-3 text-center flex items-center justify-center gap-2">
                  <span>{sDict.full_intercession_prayer || "Oración de Intercesión"}</span>
                </h2>
                <div className="font-serif text-center italic text-[#111113] dark:text-[#F4F4F5] text-lg sm:text-xl leading-relaxed whitespace-pre-line max-w-lg mx-auto">
                  {saintPrayer}
                </div>
              </section>
            )}
          </div>
        </div>
      </article>
    </main>
  )
}
