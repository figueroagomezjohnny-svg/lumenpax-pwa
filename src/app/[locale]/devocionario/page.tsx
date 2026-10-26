import { Suspense } from 'react';
import { getDictionary } from '../dictionaries';
import DevocionarioClient from './DevocionarioClient';

export default async function DevocionarioPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ turno?: string }>;
}) {
  const [{ locale }, resolvedSearchParams] = await Promise.all([
    params,
    searchParams,
  ]);
  const dict = await getDictionary(locale);

  const initialMode: 'morning' | 'night' | 'psalms' =
    resolvedSearchParams?.turno === 'salmos' || resolvedSearchParams?.turno === 'psalms'
      ? 'psalms'
      : resolvedSearchParams?.turno === 'noche' || resolvedSearchParams?.turno === 'night'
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
