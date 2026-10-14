import React from 'react';
import type { Metadata } from 'next';
import AjustesClient from './AjustesClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === 'en' ? 'Custody & Stewardship | LumenPax' : 'Custodia & Sostenimiento | LumenPax',
    description: 'La misión, transparencia y sostenimiento del santuario digital LumenPax.',
  };
}

export default async function AjustesPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <AjustesClient locale={locale} />;
}
