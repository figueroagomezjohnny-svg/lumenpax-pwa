import type { Metadata } from 'next';
import ParroquiasClient from './ParroquiasClient';
import { buildLocaleAlternates } from '@/i18n';
import { getSeoPageTexts } from '@/lib/seoPagesI18n';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seoTxt = getSeoPageTexts(locale);

  return {
    title: seoTxt.parroquiasTitle,
    description: seoTxt.parroquiasDesc,
    alternates: buildLocaleAlternates(locale, '/parroquias'),
  };
}

export default async function ParroquiasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <ParroquiasClient locale={locale} />;
}
