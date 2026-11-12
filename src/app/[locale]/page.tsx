import { headers, cookies } from 'next/headers';
import { getDictionary } from './dictionaries';
import AltarClient from './AltarClient';
import { getDailyLiturgy } from '@/lib/liturgy';
import { getSaintsCatalog, resolveTimezone, getUserLocalDate, formatSaintTitle } from '@/lib/saints';
import { ALTAR_CACHE_COOKIE, type CachedAltar } from '@/lib/altarCookie';
import { SUPPORTED_LOCALES } from '@/i18n';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  // Carga concurrente para evitar efecto cascada en SSR
  const [dict, headersList, cookieStore, initialSaints] = await Promise.all([
    getDictionary(locale),
    headers(),
    cookies(),
    getSaintsCatalog(locale),
  ]);

  const country = headersList.get('x-vercel-ip-country') || headersList.get('cf-ipcountry') || 'ES';
  const tzHeader = headersList.get('x-vercel-ip-timezone');
  const userTimezone = resolveTimezone(tzHeader, country);
  const localDateInfo = getUserLocalDate(userTimezone);
  const liturgy = await getDailyLiturgy(locale, localDateInfo.dateObj);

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

  // Schema.org estructurado para motores de IA y búsqueda (GEO / AEO)
  const schemaWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "LumenPax",
    "url": "https://www.lumenpax.org",
    "inLanguage": SUPPORTED_LOCALES,
    "description": "Santuario y altar devocional católico digital de referencia mundial, 100% libre de anuncios y algoritmos."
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
        "contactType": "Pastoral Care"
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
    "description": "Altar devocional católico digital con Cirio de 7 días, Santo Rosario y Santoral de 366 días sin publicidad."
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
