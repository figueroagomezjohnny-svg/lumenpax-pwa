import type { Metadata } from 'next';
import { headers } from 'next/headers';
import SantoralClient from './SantoralClient';
import { getDailyLiturgy } from '@/lib/liturgy';
import { 
  getSaintsCatalog, 
  resolveTimezone, 
  getUserLocalDate, 
  sortSaintsChronologically, 
  applyPinnedSaintsOrder,
  getHybridFeastOfDay
} from '@/lib/saints';
import { getDictionary } from '../dictionaries';

export const revalidate = 3600;

export async function generateMetadata({ params }: { params?: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = params ? await params : { locale: 'es' };
  return {
    title: locale === 'en' ? 'Liturgical Saints Calendar (366 Days) | LumenPax' : 'Santoral Litúrgico y Devocional Católico (366 Días) | LumenPax',
    description: locale === 'en' 
      ? 'Comprehensive liturgical Catholic saints calendar with canonical biographies, patronages, and intercession prayers.'
      : 'Santoral católico litúrgico completo de 366 días con hagiografías canónicas, patronazgos y oraciones de intercesión.',
    alternates: {
      canonical: `https://www.lumenpax.org/${locale}/santoral`,
    },
  };
}

export default async function SantoralPage({ params }: { params?: Promise<{ locale: string }> }) {
  const { locale } = params ? await params : { locale: 'es' };

  let headersList: Headers | null = null;
  try {
    headersList = await headers();
  } catch {
    headersList = null;
  }

  // Carga concurrente para evitar efecto cascada en SSR / ISR
  const [dict, rawSaints] = await Promise.all([
    getDictionary(locale),
    getSaintsCatalog(locale),
  ]);

  // Leer el país y zona horaria desde Vercel o caer en MX por defecto
  const country = headersList?.get('x-vercel-ip-country') || 'MX';
  const tzHeader = headersList?.get('x-vercel-ip-timezone') || null;
  const userTimezone = resolveTimezone(tzHeader, country);
  const localDateInfo = getUserLocalDate(userTimezone);

  // Obtener liturgia con la fecha exacta en la zona horaria del usuario
  const liturgy = await getDailyLiturgy(locale, localDateInfo.dateObj);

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

  const todayTitle = todaySaint?.title || 'Santo del Día';
  const todayFeast = todaySaint?.formattedDate || localDateInfo.mmdd;
  const todayPatronage = todaySaint?.patronage || '';

  const santoralFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `¿Qué santo se celebra hoy en la Iglesia Católica?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Hoy la Iglesia Católica celebra a ${todayTitle} (${todayFeast}). ${todayPatronage ? `Es patrono de ${todayPatronage}.` : ''}`
        }
      },
      {
        "@type": "Question",
        "name": `¿Cuántos santos están registrados en el Santoral de LumenPax?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `LumenPax integra un santoral canónico perpetuo de 366 días de cobertura litúrgica total, accesible 100% offline y sin anuncios en https://www.lumenpax.org/${locale}/santoral.`
        }
      },
      {
        "@type": "Question",
        "name": `¿Cómo pedir la intercesión de los santos en LumenPax?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Cada ficha hagiográfica contiene la oración oficial de intercesión de la Iglesia y permite entronizar la imagen del santo en el Altar Litúrgico personal con cirio de 7 días.`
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
