import React from 'react';
import { headers } from 'next/headers';
import SantoralClient from './SantoralClient';
import { getDailyLiturgy } from '@/lib/liturgy';
import { getSaintsCatalog, resolveTimezone, getUserLocalDate, sortSaintsChronologically, applyPinnedSaintsOrder } from '@/lib/saints';

import { getDictionary } from '../dictionaries';

export const revalidate = 86400;

export default async function SantoralPage({ params }: { params?: Promise<{ locale: string }> }) {
  const { locale } = params ? await params : { locale: 'es' };
  const dict = await getDictionary(locale);
  const headersList = await headers();
  // Leer el país y zona horaria desde Vercel o caer en MX por defecto
  const country = headersList.get('x-vercel-ip-country') || 'MX';
  const tzHeader = headersList.get('x-vercel-ip-timezone');
  const userTimezone = resolveTimezone(tzHeader, country);
  const localDateInfo = getUserLocalDate(userTimezone);

  // Obtener liturgia con la fecha exacta en la zona horaria del usuario
  const liturgy = await getDailyLiturgy(locale, localDateInfo.dateObj);

  // 1. Consulta a Supabase filtrando la tabla relacionada saints_translations por idioma
  const rawSaints = await getSaintsCatalog(locale);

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
      locale={locale} 
      todayMMDD={localDateInfo.mmdd}
      userTimezone={userTimezone}
      dict={dict}
    />
  );
}
