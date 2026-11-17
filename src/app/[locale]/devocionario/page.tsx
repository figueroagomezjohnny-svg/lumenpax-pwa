import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getDictionary } from '../dictionaries';
import DevocionarioClient from './DevocionarioClient';
import { buildLocaleAlternates } from '@/i18n';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale).catch(() => null);
  const d = dict?.Devocionario || {};
  const titleText = d.morning_title && d.night_title ? `${d.morning_title} · ${d.night_title}` : 'Devocionario Litúrgico';
  return {
    title: `${titleText} | LumenPax`,
    description: d.configure_desc || 'Oraciones de la mañana, noche, salmos y bendiciones en LumenPax.',
    alternates: buildLocaleAlternates(locale, '/devocionario'),
  };
}

export default async function DevocionarioPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ turno?: string; devocionario?: string }>;
}) {
  const [{ locale }, resolvedSearchParams] = await Promise.all([
    params,
    searchParams,
  ]);
  const dict = await getDictionary(locale);

  const rawMode = (
    resolvedSearchParams?.turno ||
    resolvedSearchParams?.devocionario ||
    ''
  ).toLowerCase();

  const initialMode: 'morning' | 'night' | 'youth' | 'psalms' | 'children' =
    rawMode === 'ninos' || rawMode === 'niños' || rawMode === 'children' || rawMode === 'familia'
      ? 'children'
      : rawMode === 'salmos' || rawMode === 'psalms'
      ? 'psalms'
      : rawMode === 'jovenes' || rawMode === 'youth'
      ? 'youth'
      : rawMode === 'noche' || rawMode === 'night' || rawMode === 'evening'
      ? 'night'
      : 'morning';

  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <DevocionarioClient
        locale={locale}
        initialMode={initialMode}
        dict={dict}
      />
    </Suspense>
  );
}
