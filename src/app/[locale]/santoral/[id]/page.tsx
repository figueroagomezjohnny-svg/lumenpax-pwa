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
    alternates: {
      canonical: `https://www.lumenpax.org/${locale}/santoral/${id}`,
    },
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

  // Resumen canónico directo de menos de 60 palabras para indexación IA y SEO
  const canonicalSummary = `${saintTitle} es conmemorado en la Iglesia Católica el ${saint.formattedDate || saint.feast_date}.${
    saintPatronage ? ` Venerado como santo patrono de ${saintPatronage}.` : ''
  } Su testimonio de santidad y oración canónica de intercesión fortalecen la comunión universal de los fieles en LumenPax.`;

  // 3 Preguntas Clave para Motores de Búsqueda y Modelos de Lenguaje (GEO / AEO)
  const faqList = [
    {
      q: `¿Quién es ${saintTitle} y cuándo se celebra su fiesta litúrgica?`,
      a: `${saintTitle} se conmemora en el calendario litúrgico de la Iglesia el ${saint.formattedDate || saint.feast_date}. ${
        saintBiography ? saintBiography.slice(0, 240) + '...' : 'Es venerado por su fidelidad al Evangelio y su testimonio cristiano.'
      }`,
    },
    {
      q: `¿De qué es santo patrono o intercesor ${saintTitle}?`,
      a: saintPatronage
        ? `${saintTitle} es invocado como protector y santo patrono de ${saintPatronage}.`
        : `${saintTitle} es modelo de vida cristiana e intercesor ante Dios para todos los devotos que acuden a su amparo.`,
    },
    {
      q: `¿Cómo rezar y pedir la intercesión de ${saintTitle}?`,
      a: saintPrayer
        ? `Se puede pedir su santa intercesión rezando: "${saintPrayer.slice(0, 240)}..." en el Altar Litúrgico de LumenPax.`
        : `Los fieles rezan pidiendo la gracia de imitar sus virtudes mediante un Padre Nuestro, Ave María y Gloria en LumenPax.`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqList.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a,
      },
    })),
  };

  return (
    <main className="min-h-[100dvh] flex flex-col font-sans bg-background text-text-main pb-32 transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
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

          {/* Resumen Canónico Conciso (<60 palabras) */}
          <div className="my-4 max-w-xl mx-auto px-5 py-3 rounded-2xl bg-[#D4AF37]/10 dark:bg-[#18181B] border border-[#D4AF37]/30 text-center">
            <span className="text-[11px] uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] font-bold block mb-1">
              Ficha Canónica Oficial
            </span>
            <p className="font-serif text-sm sm:text-base text-[#27272A] dark:text-[#E4E4E7] leading-relaxed italic">
              {canonicalSummary}
            </p>
          </div>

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

        {/* Acordeón Minimalista y Solemne de Preguntas Frecuentes Litúrgicas (GEO / FAQPage) */}
        <section className="w-full mt-10 pt-8 border-t border-[#D4AF37]/20">
          <h2 className="text-xs uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] font-bold mb-4 text-center">
            {locale === 'en' ? 'Frequently Asked Questions & Liturgical Answers' : 'Preguntas Frecuentes y Respuestas Canónicas'}
          </h2>
          <div className="flex flex-col gap-3 max-w-3xl mx-auto">
            {faqList.map((item, idx) => (
              <details
                key={idx}
                className="group bg-[#F4EFE6]/60 dark:bg-[#18181B] border border-[#D4AF37]/30 rounded-2xl p-4 transition-colors hover:border-[#D4AF37]/60"
              >
                <summary className="cursor-pointer font-serif text-base sm:text-lg font-medium text-[#111113] dark:text-[#F4F4F5] flex items-center justify-between gap-3 list-none">
                  <span>{item.q}</span>
                  <span className="text-[#D4AF37] text-xs shrink-0 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-sm sm:text-base font-serif text-[#3F3F46] dark:text-[#D4D4D8] leading-relaxed border-t border-[#D4AF37]/15 pt-3">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Enlace sutil para correcciones o patronos comunitarios */}
        <div className="w-full text-center mt-12 pt-6 border-t border-black/10 dark:border-white/10">
          <a
            href={`mailto:buzon@lumenpax.org?subject=${encodeURIComponent(`Corrección o Patrono: ${saintTitle}`)}`}
            className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-[#78530D] dark:hover:text-[#E5C158] underline decoration-dotted transition-colors inline-block"
          >
            {sDict.report_saint_fix || "¿Notas algún detalle por corregir o falta el patrono de tu comunidad? Avísanos aquí"}
          </a>
        </div>

        {/* Memoria local para acceso rápido de continuación */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{localStorage.setItem('lumenpax_last_viewed_saint',JSON.stringify({id:${JSON.stringify(saint.id)},title:${JSON.stringify(saintTitle)},date:${JSON.stringify(saint.feast_date)}}));}catch(e){}`
          }}
        />
      </article>
    </main>
  )
}
