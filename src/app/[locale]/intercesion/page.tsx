import React from 'react';
import type { Metadata } from 'next';
import { getDictionary } from '../dictionaries';
import IntercesionClient from './IntercesionClient';
import { getGlobalCausesAction, getIntentionByIdAction } from './actions';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ id?: string; cat?: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolved = searchParams ? await searchParams : {};
  const intentionId = resolved.id;
  const categoryKey = resolved.cat;

  const titles: Record<string, { base: string; desc: string }> = {
    es: {
      base: 'Intercesión Litúrgica & Causas del Mundo | LumenPax',
      desc: 'Únete en oración ante el altar por las causas de la Iglesia, los enfermos y las intenciones del pueblo de Dios.',
    },
    en: {
      base: 'Liturgical Intercession & World Causes | LumenPax',
      desc: 'Join in prayer at the altar for the causes of the Church, the sick, and the intentions of the people of God.',
    },
    pt: {
      base: 'Intercessão Litúrgica & Causas do Mundo | LumenPax',
      desc: 'Una-se em oração diante do altar pelas causas da Igreja, enfermos e intenções do povo de Deus.',
    },
    it: {
      base: 'Intercessione Liturgica & Cause del Mondo | LumenPax',
      desc: "Unisciti in preghiera davanti all'altare per le cause della Chiesa, i malati e le intenzioni del popolo di Dio.",
    },
    fr: {
      base: "Intercession Liturgique & Causes du Monde | LumenPax",
      desc: "Unissez-vous dans la prière devant l'autel pour les causes de l'Église, les malades et les intentions du peuple de Dieu.",
    },
    pl: {
      base: 'Wstawiennictwo Liturgiczne & Sprawy Świata | LumenPax',
      desc: 'Zjednocz się w modlitwie przed ołtarzem w intencjach Kościoła, chorych i całego ludu Bożego.',
    },
  };

  const metaLocale = (titles[locale] || titles.es);
  let pageTitle = metaLocale.base;
  let pageDesc = metaLocale.desc;

  if (intentionId) {
    try {
      const intention = await getIntentionByIdAction(intentionId, locale);
      if (intention) {
        pageTitle = `${intention.title} · Cadena de Oración | LumenPax`;
        pageDesc = intention.description || pageDesc;
      }
    } catch {
      // fallback
    }
  } else if (categoryKey) {
    pageTitle = `Intención en Oración · LumenPax`;
  }

  const ogImageUrl = `/api/og/estampa?title=${encodeURIComponent(
    pageTitle
  )}&text=${encodeURIComponent(pageDesc)}&subtitle=${encodeURIComponent(
    'Intercesión Litúrgica'
  )}&format=og&locale=${locale}`;

  return {
    title: pageTitle,
    description: pageDesc,
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDesc,
      images: [ogImageUrl],
    },
  };
}

export default async function IntercesionPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ id?: string; cat?: string }>;
}) {
  const { locale } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const dict = await getDictionary(locale);
  const initialCauses = await getGlobalCausesAction(locale);

  return (
    <IntercesionClient
      locale={locale}
      dict={dict}
      initialGlobalCauses={initialCauses}
      viralCat={resolvedSearchParams.cat}
      viralId={resolvedSearchParams.id}
    />
  );
}
