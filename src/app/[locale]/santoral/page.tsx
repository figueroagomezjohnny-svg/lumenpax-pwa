import type { Metadata } from 'next';
import { headers, cookies } from 'next/headers';
import SantoralClient from './SantoralClient';
import { getDailyLiturgy } from '@/lib/liturgy';
import { 
  getSaintsCatalog, 
  resolveTimezone, 
  getUserLocalDate, 
  sortSaintsChronologically, 
  applyPinnedSaintsOrder,
  getHybridFeastOfDay,
  TIMEZONE_COOKIE
} from '@/lib/saints';
import { getDictionary } from '../dictionaries';
import { buildLocaleAlternates } from '@/i18n';
import { getSeoPageTexts } from '@/lib/seoPagesI18n';

export const revalidate = 3600;

export async function generateMetadata({ params }: { params?: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = params ? await params : { locale: 'es' };
  const seoTxt = getSeoPageTexts(locale);
  return {
    title: seoTxt.santoralTitle,
    description: seoTxt.santoralDesc,
    alternates: buildLocaleAlternates(locale, '/santoral'),
  };
}

export default async function SantoralPage({ params }: { params?: Promise<{ locale: string }> }) {
  const { locale } = params ? await params : { locale: 'es' };

  let headersList: Headers | null = null;
  let tzCookie: string | undefined;
  try {
    headersList = await headers();
    const cookieStore = await cookies();
    tzCookie = cookieStore.get(TIMEZONE_COOKIE)?.value;
  } catch {
    headersList = null;
  }

  // Carga concurrente para evitar efecto cascada en SSR / ISR
  const [dict, rawSaints] = await Promise.all([
    getDictionary(locale),
    getSaintsCatalog(locale),
  ]);

  // Leer el país y zona horaria desde Vercel o cookie del dispositivo sin forzar huso horario español por defecto
  const rawCountry = headersList?.get('x-vercel-ip-country') || headersList?.get('cf-ipcountry') || null;
  const country = rawCountry || 'MX';
  const tzHeader = headersList?.get('x-vercel-ip-timezone') || null;
  const userTimezone = resolveTimezone(tzHeader, rawCountry, tzCookie);
  const localDateInfo = getUserLocalDate(userTimezone);

  // Obtener liturgia con la fecha exacta en la zona horaria del usuario
  const liturgy = await getDailyLiturgy(locale, localDateInfo.isoDate, userTimezone);

  // Motor Litúrgico 100% Offline-First: Prioridad canónica absoluta al catálogo sagrado de 366 días
  const localMatches = rawSaints.filter(s => s.feast_date === localDateInfo.mmdd);
  const marianMatch = localMatches.find(s => s.category === 'mariana');
  const localMatch = marianMatch || localMatches[0] || null;
  const hybridFeast = !localMatch ? await getHybridFeastOfDay(locale, localDateInfo.dateObj, rawSaints) : null;
  const todaySaint = localMatch || hybridFeast?.saint || rawSaints[0];

  // 2. Ordenamiento cronológico dinámico en el servidor:
  // Festividades del día de "hoy" y días inmediatamente posteriores (orden ascendente),
  // enviando al fondo de la lista las fechas de los meses que ya transcurrieron en el año en curso.
  const initialSaints = sortSaintsChronologically(rawSaints, localDateInfo.mmdd);

  const seoTxt = getSeoPageTexts(locale);
  const todayTitle = todaySaint?.title || seoTxt.todaySaintFallback;
  const todayFeast = todaySaint?.formattedDate || localDateInfo.mmdd;
  const todayPatronage = todaySaint?.patronage || '';
  const patronageClause = todayPatronage
    ? seoTxt.santoralPatronageClause.replace('{patronage}', todayPatronage)
    : '';

  const santoralFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": seoTxt.santoralFaqQ1,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": seoTxt.santoralFaqA1
            .replace('{title}', todayTitle)
            .replace('{feast}', todayFeast)
            .replace('{patronageClause}', patronageClause)
            .trim()
        }
      },
      {
        "@type": "Question",
        "name": seoTxt.santoralFaqQ2,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": seoTxt.santoralFaqA2.replace('{url}', `https://www.lumenpax.org/${locale}/santoral`)
        }
      },
      {
        "@type": "Question",
        "name": seoTxt.santoralFaqQ3,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": seoTxt.santoralFaqA3
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(santoralFaqJsonLd) }}
      />
      <SantoralClient 
        country={country} 
        liturgy={liturgy} 
        initialSaints={initialSaints} 
        initialTodaySaint={todaySaint}
        isInitialExternal={false}
        locale={locale} 
        todayMMDD={localDateInfo.mmdd}
        userTimezone={userTimezone}
        dict={dict}
      />
    </>
  );
}
