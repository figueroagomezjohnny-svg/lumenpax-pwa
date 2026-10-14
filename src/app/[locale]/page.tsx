import React from 'react';
import { getDictionary } from './dictionaries';
import AltarClient from './AltarClient';
import { headers } from 'next/headers';
import { getDailyLiturgy } from '@/lib/liturgy';
import { getSaintsCatalog, resolveTimezone, getUserLocalDate } from '@/lib/saints';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const headersList = await headers();
  const country = headersList.get('x-vercel-ip-country') || headersList.get('cf-ipcountry') || 'ES';
  const tzHeader = headersList.get('x-vercel-ip-timezone');
  const userTimezone = resolveTimezone(tzHeader, country);
  const localDateInfo = getUserLocalDate(userTimezone);

  const liturgy = await getDailyLiturgy(locale, localDateInfo.dateObj);
  const initialSaints = await getSaintsCatalog(locale);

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
