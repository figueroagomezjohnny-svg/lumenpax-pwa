import { headers } from 'next/headers';
import { getDictionary } from './dictionaries';
import AltarClient from './AltarClient';
import { getDailyLiturgy } from '@/lib/liturgy';
import { getSaintsCatalog, resolveTimezone, getUserLocalDate } from '@/lib/saints';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  // Carga concurrente para evitar efecto cascada en SSR
  const [dict, headersList, initialSaints] = await Promise.all([
    getDictionary(locale),
    headers(),
    getSaintsCatalog(locale),
  ]);

  const country = headersList.get('x-vercel-ip-country') || headersList.get('cf-ipcountry') || 'ES';
  const tzHeader = headersList.get('x-vercel-ip-timezone');
  const userTimezone = resolveTimezone(tzHeader, country);
  const localDateInfo = getUserLocalDate(userTimezone);
  const liturgy = await getDailyLiturgy(locale, localDateInfo.dateObj);

  return (
    <AltarClient 
      dict={dict} 
      locale={locale} 
      country={country} 
      liturgy={liturgy} 
      initialSaints={initialSaints} 
    />
  );
}
