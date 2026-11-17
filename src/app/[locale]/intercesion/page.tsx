import type { Metadata } from 'next';
import { getDictionary } from '../dictionaries';
import IntercesionClient from './IntercesionClient';
import { getGlobalCausesAction, getIntentionByIdAction } from './actions';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const INTERCESSION_METADATA: Record<string, { base: string; desc: string }> = {
  es: {
    base: 'Intercesión Litúrgica & Llamados de la Santa Sede | LumenPax',
    desc: 'Únete en oración a los llamados del Santo Padre y la Santa Sede ante el altar de oración.',
  },
  en: {
    base: "Liturgical Intercession & Appeals of the Holy See | LumenPax",
    desc: 'Join in prayer with the appeals of the Holy Father and the Holy See at the altar of prayer.',
  },
  pt: {
    base: 'Intercessão Litúrgica & Apelos da Santa Sé | LumenPax',
    desc: 'Una-se em oração aos apelos do Santo Padre e da Santa Sé diante do altar de oração.',
  },
  it: {
    base: 'Intercessione Liturgica & Appelli della Santa Sede | LumenPax',
    desc: "Unisciti in preghiera agli appelli del Santo Padre e della Santa Sede davanti all'altare di preghiera.",
  },
  fr: {
    base: "Intercession Liturgique & Appels du Saint-Siège | LumenPax",
    desc: "Unissez-vous dans la prière aux appels du Saint-Père et du Saint-Siège devant l'autel de prière.",
  },
  pl: {
    base: 'Wstawiennictwo Liturgiczne & Apele Stolicy Apostolskiej | LumenPax',
    desc: 'Zjednocz się w modlitwie z apelami Ojca Świętego i Stolicy Apostolskiej przed ołtarzem modlitwy.',
  },
  de: {
    base: 'Liturgische Fürbitte & Aufrufe des Heiligen Stuhls | LumenPax',
    desc: 'Schließe dich im Gebet den Aufrufen des Heiligen Vaters und des Heiligen Stuhls vor dem Gebetsaltar an.',
  },
  tl: {
    base: 'Liturhikal na Pamamagitan at mga Panawagan ng Banal na Luklukan | LumenPax',
    desc: 'Makiisa sa panalangin sa mga panawagan ng Santo Papa at ng Banal na Luklukan sa harap ng dambana ng panalangin.',
  },
  ko: {
    base: '전례 전구 기도 & 교황청의 호소 | LumenPax',
    desc: '기도의 제대 앞에서 교황님과 교황청의 호소에 기도로 동참하십시오.',
  },
  vi: {
    base: 'Cầu Thay Phụng Vụ & Lời Kêu Gọi Của Tòa Thánh | LumenPax',
    desc: 'Hiệp thông cầu nguyện cùng những lời kêu gọi của Đức Thánh Cha và Tòa Thánh trước bàn thờ phụng vụ.',
  },
  ml: {
    base: 'ആരാധനാക്രമ മധ്യസ്ഥ പ്രാർത്ഥനയും പരിശുദ്ധ സിംഹാസനത്തിന്റെ ആഹ്വാനങ്ങളും | LumenPax',
    desc: 'പ്രാർത്ഥനാ ബലിപീഠത്തിന് മുന്നിൽ പരിശുദ്ധ പിതാവിന്റെയും പരിശുദ്ധ സിംഹാസനത്തിന്റെയും ആഹ്വാനങ്ങളോട് ഒപ്പം പ്രാർത്ഥിക്കുക.',
  },
  id: {
    base: 'Doa Syafaat Liturgis & Seruan Takhta Suci | LumenPax',
    desc: 'Bersatu dalam doa bersama seruan Bapa Suci dan Takhta Suci di hadapan altar doa.',
  },
  sw: {
    base: 'Maombezi ya Kiliturujia & Wito wa Vatikani | LumenPax',
    desc: 'Ungana katika sala na wito wa Baba Mtakatifu na Vatikani mbele ya madhabahu ya sala.',
  },
  hr: {
    base: 'Liturgijski Zagovor & Pozivi Svete Stolice | LumenPax',
    desc: 'Pridružite se u molitvi pozivima Svetog Oca i Svete Stolice pred oltarom molitve.',
  },
  ht: {
    base: 'Entèsesyon Litijik & Apèl Sen Sièj la | LumenPax',
    desc: 'Ini nan lapriyè ak apèl Sen Papa a ak Sen Sièj la devan lotèl lapriyè a.',
  },
  la: {
    base: 'Intercessio Liturgica & Appellationes Sanctae Sedis | LumenPax',
    desc: 'Coniunge te in oratione cum appellationibus Sancti Patris et Sanctae Sedis ante altare orationis.',
  },
};

const OG_META_LABELS: Record<string, { thanksTitle: string; thanksDesc: string; chainTitle: string; generalIntention: string }> = {
  es: {
    thanksTitle: '🕊️ Acción de Gracias',
    thanksDesc: 'Damos gracias a Dios por los frutos de esta oración en LumenPax. Únete a nuestra alabanza comunitaria.',
    chainTitle: 'Cadena de Oración',
    generalIntention: 'Intención en Oración · LumenPax',
  },
  en: {
    thanksTitle: '🕊️ Thanksgiving',
    thanksDesc: 'We thank God for the fruits of this prayer on LumenPax. Join our community praise.',
    chainTitle: 'Prayer Chain',
    generalIntention: 'Prayer Intention · LumenPax',
  },
  pt: {
    thanksTitle: '🕊️ Ação de Graças',
    thanksDesc: 'Damos graças a Deus pelos frutos desta oração no LumenPax. Junte-se ao nosso louvor comunitário.',
    chainTitle: 'Corrente de Oração',
    generalIntention: 'Intenção em Oração · LumenPax',
  },
  it: {
    thanksTitle: '🕊️ Ringraziamento',
    thanksDesc: 'Rendiamo grazie a Dio per i frutti di questa preghiera su LumenPax. Unisciti alla nostra lode comunitaria.',
    chainTitle: 'Catena di Preghiera',
    generalIntention: 'Intenzione in Preghiera · LumenPax',
  },
  fr: {
    thanksTitle: '🕊️ Action de Grâce',
    thanksDesc: 'Nous rendons grâce à Dieu pour les fruits de cette prière sur LumenPax. Rejoignez notre louange communautaire.',
    chainTitle: 'Chaîne de Prière',
    generalIntention: 'Intention de Prière · LumenPax',
  },
  pl: {
    thanksTitle: '🕊️ Dziękczynienie',
    thanksDesc: 'Dziękujemy Bogu za owoce tej modlitwy w LumenPax. Dołącz do naszej wspólnej modlitwy.',
    chainTitle: 'Łańcuch Modlitwy',
    generalIntention: 'Intencja Modlitewna · LumenPax',
  },
  de: {
    thanksTitle: '🕊️ Danksagung',
    thanksDesc: 'Wir danken Gott für die Früchte dieses Gebets auf LumenPax. Schließe dich unserem Lobpreis an.',
    chainTitle: 'Gebetskette',
    generalIntention: 'Gebetsanliegen · LumenPax',
  },
  tl: {
    thanksTitle: '🕊️ Pasasalamat',
    thanksDesc: 'Nagpapasalamat tayo sa Diyos para sa mga bunga ng panalanging ito sa LumenPax. Makiisa sa aming pagpupuri.',
    chainTitle: 'Kadena ng Panalangin',
    generalIntention: 'Kahilingan sa Panalangin · LumenPax',
  },
  ko: {
    thanksTitle: '🕊️ 감사 기도',
    thanksDesc: 'LumenPax에서 이루어진 이 기도의 열매에 대해 하느님께 감사드립니다. 공동체의 찬미에 동참하십시오.',
    chainTitle: '기도의 고리',
    generalIntention: '기도 지향 · LumenPax',
  },
  vi: {
    thanksTitle: '🕊️ Lễ Tạ Ơn',
    thanksDesc: 'Chúng con tạ ơn Chúa vì những hoa trái của lời cầu nguyện này trên LumenPax. Hãy hiệp thông trong lời ca ngợi.',
    chainTitle: 'Chuỗi Cầu Nguyện',
    generalIntention: 'Ý Nguyện Cầu Nguyện · LumenPax',
  },
  ml: {
    thanksTitle: '🕊️ കൃതജ്ഞതാ പ്രാർത്ഥന',
    thanksDesc: 'ലുമെൻപാക്സിലെ ഈ പ്രാർത്ഥനയുടെ ഫലങ്ങൾക്ക് ഞങ്ങൾ ദൈവത്തിന് നന്ദി പറയുന്നു. ഞങ്ങളുടെ സമൂഹ സ്തുതിയിൽ പങ്കുചേരൂ.',
    chainTitle: 'പ്രാർത്ഥനാ ശൃംഖല',
    generalIntention: 'പ്രാർത്ഥനാ നിയോഗം · LumenPax',
  },
  id: {
    thanksTitle: '🕊️ Doa Syukur',
    thanksDesc: 'Kami bersyukur kepada Tuhan atas buah doa ini di LumenPax. Bergabunglah dalam pujian komunitas kami.',
    chainTitle: 'Rantai Doa',
    generalIntention: 'Intensi Doa · LumenPax',
  },
  sw: {
    thanksTitle: '🕊️ Shukrani',
    thanksDesc: 'Tunamshukuru Mungu kwa matunda ya sala hii katika LumenPax. Ungana na sifa zetu za kijumuiya.',
    chainTitle: 'Mnyororo wa Sala',
    generalIntention: 'Nia ya Sala · LumenPax',
  },
  hr: {
    thanksTitle: '🕊️ Zahvala',
    thanksDesc: 'Zahvaljujemo Bogu na plodovima ove molitve na LumenPaxu. Pridružite se našoj zajedničkoj hvali.',
    chainTitle: 'Molitveni Lanac',
    generalIntention: 'Molitvena Nakana · LumenPax',
  },
  ht: {
    thanksTitle: '🕊️ Aksyon de Gras',
    thanksDesc: 'Nou di Bondye mèsi pou fwi lapriyè sa a sou LumenPax. Vin jwenn lwanj kominotè nou an.',
    chainTitle: 'Chèn Lapriyè',
    generalIntention: 'Entansyon Lapriyè · LumenPax',
  },
  la: {
    thanksTitle: '🕊️ Gratiarum Actio',
    thanksDesc: 'Gratias agimus Deo pro fructibus huius orationis in LumenPax. Adiunge te laudi nostrae communitatis.',
    chainTitle: 'Catena Orationis',
    generalIntention: 'Intentio in Oratione · LumenPax',
  },
};

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ id?: string; cause?: string; circle?: string; cat?: string; grace?: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolved = searchParams ? await searchParams : {};
  const intentionId = resolved.cause || resolved.id || resolved.circle;
  const categoryKey = resolved.cat;
  const isGrace = resolved.grace === '1' || resolved.grace === 'true';

  const metaLocale = INTERCESSION_METADATA[locale] || INTERCESSION_METADATA.es;
  let pageTitle = metaLocale.base;
  let pageDesc = metaLocale.desc;
  let ogCategory = categoryKey || 'world_peace_wisdom';
  let prayersCount = 0;

  const ogLabels = OG_META_LABELS[locale] || OG_META_LABELS.es;

  if (intentionId) {
    try {
      const intention = await getIntentionByIdAction(intentionId, locale);
      if (intention) {
        if (isGrace || intention.is_granted || intention.category_key === 'thanksgiving') {
          pageTitle = `${ogLabels.thanksTitle}: «${intention.title}» | LumenPax`;
          pageDesc = ogLabels.thanksDesc;
        } else {
          pageTitle = `${intention.title} · ${ogLabels.chainTitle} | LumenPax`;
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
      pageTitle = `${ogLabels.thanksTitle} · LumenPax`;
      pageDesc = ogLabels.thanksDesc;
    } else {
      pageTitle = ogLabels.generalIntention;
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
    alternates: (await import('@/i18n')).buildLocaleAlternates(locale, '/intercesion'),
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
  searchParams?: Promise<{
    id?: string;
    cause?: string;
    circle?: string;
    cat?: string;
    grace?: string;
    create?: string;
    title?: string;
    commit?: string;
    urgent?: string;
    tab?: string;
    q?: string;
    modal?: string;
    step?: string;
  }>;
}) {
  const { locale } = await params;

  // Carga concurrente para evitar efecto cascada en SSR
  const [resolvedSearchParams, dict, initialCauses] = await Promise.all([
    searchParams
      ? searchParams
      : Promise.resolve({
          id: undefined,
          cause: undefined,
          circle: undefined,
          cat: undefined,
          grace: undefined,
          create: undefined,
          title: undefined,
          commit: undefined,
          urgent: undefined,
          tab: undefined,
          q: undefined,
          modal: undefined,
          step: undefined,
        }),
    getDictionary(locale),
    getGlobalCausesAction(locale),
  ]);

  return (
    <IntercesionClient
      locale={locale}
      dict={dict}
      initialGlobalCauses={initialCauses}
      viralCat={resolvedSearchParams.cat}
      viralId={resolvedSearchParams.cause || resolvedSearchParams.id || resolvedSearchParams.circle}
      initialCreateCircle={resolvedSearchParams.create === 'circle'}
      initialCircleTitle={resolvedSearchParams.title}
    />
  );
}
