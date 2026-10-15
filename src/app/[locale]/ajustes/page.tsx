import React from 'react';
import type { Metadata } from 'next';
import AjustesClient from './AjustesClient';
import { getDictionary } from '../dictionaries';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const titles: Record<string, { title: string; description: string }> = {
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
  const meta = titles[locale] || titles.es;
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
  const dict = await getDictionary(locale);
  return <AjustesClient locale={locale} dict={dict} />;
}
