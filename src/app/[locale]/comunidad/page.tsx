import React from 'react';
import { getDictionary } from '../dictionaries';
import ComunidadClient from './ComunidadClient';

export default async function ComunidadPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return <ComunidadClient dict={dict} locale={locale} />;
}
