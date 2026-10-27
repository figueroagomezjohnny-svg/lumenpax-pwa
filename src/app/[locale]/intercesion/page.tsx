import type { Metadata } from 'next';
import { getDictionary } from '../dictionaries';
import IntercesionClient from './IntercesionClient';
import { getGlobalCausesAction, getIntentionByIdAction } from './actions';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const INTERCESSION_METADATA: Record<string, { base: string; desc: string }> = {
  es: {
    base: 'Intercesión Litúrgica & Intenciones del Santo Padre | LumenPax',
    desc: 'Únete en comunión con el Papa León XIV y la Iglesia Universal ante el altar de oración.',
  },
  en: {
    base: "Liturgical Intercession & Holy Father's Intentions | LumenPax",
    desc: 'Join in communion with Pope Leo XIV and the Universal Church at the altar of prayer.',
  },
  pt: {
    base: 'Intercessão Litúrgica & Intenções do Santo Padre | LumenPax',
    desc: 'Una-se em comunhão com o Papa Leão XIV e a Igreja Universal diante do altar de oração.',
  },
  it: {
    base: 'Intercessione Liturgica & Intenzioni del Santo Padre | LumenPax',
    desc: "Unisciti in comunione con Papa Leone XIV e la Chiesa Universale davanti all'altare di preghiera.",
  },
  fr: {
    base: "Intercession Liturgique & Intentions du Saint-Père | LumenPax",
    desc: "Unissez-vous en communion avec le Pape Léon XIV et l'Église Universelle devant l'autel de prière.",
  },
  pl: {
    base: 'Wstawiennictwo Liturgiczne & Intencje Ojca Świętego | LumenPax',
    desc: 'Zjednocz się w komunii z Papieżem Leonem XIV i Kościołem Powszechnym przed ołtarzem modlitwy.',
  },
  de: {
    base: 'Liturgische Fürbitte & Anliegen des Heiligen Vaters | LumenPax',
    desc: 'Schließe dich in Gemeinschaft mit Papst Leo XIV. und der Weltkirche vor dem Gebetsaltar an.',
  },
  tl: {
    base: 'Liturhikal na Pamamagitan at mga Intensiyon ng Santo Papa | LumenPax',
    desc: 'Makiisa sa pakikipagkaisa kay Papa Leon XIV at sa Simbahang Pangkalahatan sa harap ng dambana ng panalangin.',
  },
};

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ id?: string; cat?: string; grace?: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolved = searchParams ? await searchParams : {};
  const intentionId = resolved.id;
  const categoryKey = resolved.cat;
  const isGrace = resolved.grace === '1' || resolved.grace === 'true';

  const metaLocale = INTERCESSION_METADATA[locale] || INTERCESSION_METADATA.es;
  let pageTitle = metaLocale.base;
  let pageDesc = metaLocale.desc;
  let ogCategory = categoryKey || 'world_peace_wisdom';
  let prayersCount = 0;

  if (intentionId) {
    try {
      const intention = await getIntentionByIdAction(intentionId, locale);
      if (intention) {
        if (isGrace || intention.is_granted || intention.category_key === 'thanksgiving') {
          pageTitle = `🕊️ Acción de Gracias: «${intention.title}» | LumenPax`;
          pageDesc = `Damos gracias a Dios por los frutos de esta oración en LumenPax. Únete a nuestra alabanza comunitaria.`;
        } else {
          pageTitle = `${intention.title} · Cadena de Oración | LumenPax`;
          pageDesc = intention.description || pageDesc;
        }
        ogCategory = intention.category_key || 'thanksgiving';
        prayersCount = intention.prayers_count || 0;
      }
    } catch {
      // fallback
    }
  } else if (categoryKey) {
    if (isGrace) {
      pageTitle = `🕊️ Acción de Gracias — Oración Escuchada · LumenPax`;
      pageDesc = `Damos gracias a Dios por los frutos de la oración en LumenPax. Únete a nuestra alabanza.`;
    } else {
      pageTitle = `Intención en Oración · LumenPax`;
    }
  }

  const ogImageUrl = `/api/og/causa?title=${encodeURIComponent(
    pageTitle
  )}&category=${encodeURIComponent(ogCategory)}&locale=${locale}&prayers=${prayersCount}${
    isGrace ? '&grace=1' : ''
  }`;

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
  searchParams?: Promise<{ id?: string; cat?: string; grace?: string }>;
}) {
  const { locale } = await params;

  // Carga concurrente para evitar efecto cascada en SSR
  const [resolvedSearchParams, dict, initialCauses] = await Promise.all([
    searchParams ? searchParams : Promise.resolve({ id: undefined, cat: undefined }),
    getDictionary(locale),
    getGlobalCausesAction(locale),
  ]);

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
