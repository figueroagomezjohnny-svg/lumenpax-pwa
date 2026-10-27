import { headers } from 'next/headers';
import type { Metadata } from 'next';
import AjustesClient from './AjustesClient';
import { getDictionary } from '../dictionaries';
import { CRISIS_COUNTRIES } from '@/lib/geo-missionary';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const CUSTODY_METADATA: Record<string, { title: string; description: string }> = {
  es: {
    title: 'Custodia & Sostenimiento | LumenPax',
    description: 'La misión, transparencia y sostenimiento del santuario digital LumenPax.',
  },
  en: {
    title: 'Custody & Stewardship | LumenPax',
    description: 'The mission, transparency, and stewardship of the LumenPax digital sanctuary.',
  },
  pt: {
    title: 'Custódia & Sustento | LumenPax',
    description: 'A missão, transparência e sustento do santuário digital LumenPax.',
  },
  it: {
    title: 'Custodia & Sostegno | LumenPax',
    description: 'La missione, trasparenza e sostegno del santuario digitale LumenPax.',
  },
  fr: {
    title: 'Custodie & Soutien | LumenPax',
    description: 'La mission, transparence et soutien du sanctuaire numérique LumenPax.',
  },
  pl: {
    title: 'Kustodia & Wsparcie | LumenPax',
    description: 'Misja, przejrzystość i podtrzymanie cyfrowego sanktuarium LumenPax.',
  },
};

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = CUSTODY_METADATA[locale] || CUSTODY_METADATA.es;
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function AjustesPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [dict, headersList] = await Promise.all([
    getDictionary(locale),
    headers(),
  ]);
  const country = headersList.get('x-vercel-ip-country') || headersList.get('cf-ipcountry') || 'ES';
  const isCrisisCountry = (CRISIS_COUNTRIES as readonly string[]).includes(country.toUpperCase());
  return <AjustesClient locale={locale} dict={dict} country={country} isCrisisCountry={isCrisisCountry} />;
}
