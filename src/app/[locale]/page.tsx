import { headers, cookies } from 'next/headers';
import { getDictionary } from './dictionaries';
import AltarClient from './AltarClient';
import { getDailyLiturgy } from '@/lib/liturgy';
import { getSaintsCatalog, resolveTimezone, getUserLocalDate, formatSaintTitle } from '@/lib/saints';
import { ALTAR_CACHE_COOKIE, type CachedAltar } from '@/lib/altarCookie';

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
  const catalogMatch = initialSaints?.find(s => s.feast_date === localDateInfo.mmdd);
  if (catalogMatch) {
    liturgy.celebrationTitle = formatSaintTitle(catalogMatch.title, locale);
  }

  let cachedAltar: CachedAltar | null = null;
  const rawCookie = cookieStore.get(ALTAR_CACHE_COOKIE)?.value;
  if (rawCookie) {
    try {
      cachedAltar = JSON.parse(decodeURIComponent(rawCookie));
    } catch {}
  }

  return (
    <AltarClient 
      dict={dict} 
      locale={locale} 
      country={country} 
      liturgy={liturgy} 
      initialSaints={initialSaints} 
      cachedAltar={cachedAltar}
    />
  );
}
