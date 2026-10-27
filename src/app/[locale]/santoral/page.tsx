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

  // Motor Litúrgico Híbrido (365 días): PASO A (Búsqueda Local) -> PASO B (Salvavidas API Externa Calapi)
  const hybridFeast = await getHybridFeastOfDay(locale, localDateInfo.dateObj, rawSaints);

  // 2. Ordenamiento cronológico dinámico en el servidor:
  // Festividades del día de "hoy" y días inmediatamente posteriores (orden ascendente),
  // enviando al fondo de la lista las fechas de los meses que ya transcurrieron en el año en curso.
  // Con orden de prioridad fijo: San Pío de Pietrelcina siempre de primero en la lista general.
  const initialSaints = applyPinnedSaintsOrder(
    sortSaintsChronologically(rawSaints, localDateInfo.mmdd),
    'Todos'
  );

  return (
    <SantoralClient 
      country={country} 
      liturgy={liturgy} 
      initialSaints={initialSaints} 
      initialTodaySaint={hybridFeast.saint}
      isInitialExternal={hybridFeast.isExternal}
      locale={locale} 
      todayMMDD={localDateInfo.mmdd}
      userTimezone={userTimezone}
      dict={dict}
    />
  );
}
