import React from 'react';
import { getDictionary } from '../dictionaries';
import ComunidadClient from './ComunidadClient';

export default async function ComunidadPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ id?: string }>;
}) {
  const { locale } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const dict = await getDictionary(locale);

  return (
    <ComunidadClient 
      dict={dict} 
      locale={locale} 
      initialIntentionId={resolvedSearchParams.id} 
    />
  );
}
