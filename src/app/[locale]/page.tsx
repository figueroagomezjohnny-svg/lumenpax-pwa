import { headers, cookies } from 'next/headers';
import { getDictionary } from './dictionaries';
import AltarClient from './AltarClient';
import { getDailyLiturgy } from '@/lib/liturgy';
import { getSaintsCatalog, resolveTimezone, getUserLocalDate, formatSaintTitle, TIMEZONE_COOKIE } from '@/lib/saints';
import { ALTAR_CACHE_COOKIE, type CachedAltar } from '@/lib/altarCookie';
import { SUPPORTED_LOCALES } from '@/i18n';
import { getSeoPageTexts } from '@/lib/seoPagesI18n';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  // Carga concurrente para evitar efecto cascada en SSR
  const [dict, headersList, cookieStore, initialSaints] = await Promise.all([
    getDictionary(locale),
    headers(),
    cookies(),
    getSaintsCatalog(locale),
  ]);

  const rawCountry = headersList.get('x-vercel-ip-country') || headersList.get('cf-ipcountry');
  const country = rawCountry || 'ES';
  const tzHeader = headersList.get('x-vercel-ip-timezone');
  const tzCookie = cookieStore.get(TIMEZONE_COOKIE)?.value;
  const userTimezone = resolveTimezone(tzHeader, rawCountry, tzCookie);
  const localDateInfo = getUserLocalDate(userTimezone);
  const liturgy = await getDailyLiturgy(locale, localDateInfo.isoDate, userTimezone);

  // Independencia de Calapi: Asignar titular canónico de 366 días para la celebración del día
  const matches = initialSaints?.filter(s => s.feast_date === localDateInfo.mmdd) || [];
  const marian = matches.find(s => s.category === 'mariana');
  const catalogMatch = marian || matches[0];
  if (catalogMatch) {
    liturgy.celebrationTitle = formatSaintTitle(catalogMatch.title, locale);
    const secondary = matches.find(s => s.id !== catalogMatch.id);
    if (secondary) {
      liturgy.optionalCelebrationTitle = formatSaintTitle(secondary.title, locale);
    }
  }

  let cachedAltar: CachedAltar | null = null;
  const rawCookie = cookieStore.get(ALTAR_CACHE_COOKIE)?.value;
  if (rawCookie) {
    try {
      cachedAltar = JSON.parse(decodeURIComponent(rawCookie));
    } catch {}
  }

  const seoTxt = getSeoPageTexts(locale);

  // Schema.org estructurado para motores de IA y búsqueda (GEO / AEO)
  const schemaWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "LumenPax",
    "url": "https://www.lumenpax.org",
    "inLanguage": SUPPORTED_LOCALES,
    "description": seoTxt.homeWebSiteDesc
  };

  const schemaOrganization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "LumenPax",
    "url": "https://www.lumenpax.org",
    "logo": "https://www.lumenpax.org/icons/icon-512.png",
    "email": "buzon@lumenpax.org",
    "knowsLanguage": SUPPORTED_LOCALES,
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "email": "buzon@lumenpax.org",
        "contactType": "Community Support"
      },
      {
        "@type": "ContactPoint",
        "email": "alianzas@lumenpax.org",
        "contactType": "Ecclesial Alliances"
      },
      {
        "@type": "ContactPoint",
        "email": "prensa@lumenpax.org",
        "contactType": "Press & Communications"
      }
    ]
  };

  const schemaSoftwareApp = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "LumenPax",
    "operatingSystem": "All",
    "applicationCategory": "LifestyleApplication",
    "applicationSubCategory": "Religious",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": seoTxt.homeSoftwareDesc
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaWebSite) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrganization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaSoftwareApp) }}
      />
      <AltarClient 
        dict={dict} 
        locale={locale} 
        country={country} 
        liturgy={liturgy} 
        initialSaints={initialSaints} 
        cachedAltar={cachedAltar}
      />
    </>
  );
}
