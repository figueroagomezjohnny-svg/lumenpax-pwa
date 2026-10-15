import React from 'react';
import { headers } from 'next/headers';
import SantoralClient from './SantoralClient';
import { getDailyLiturgy } from '@/lib/liturgy';
import { getSaintsCatalog, resolveTimezone, getUserLocalDate } from '@/lib/saints';

import { getDictionary } from '../dictionaries';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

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

  // 1. Lógica de Consulta: Consulta a Supabase filtrando estrictamente la tabla relacionada
  // saints_translations con language_code.eq(locale) y join saints_translations!inner(...)
  const initialSaints = await getSaintsCatalog(locale);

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
