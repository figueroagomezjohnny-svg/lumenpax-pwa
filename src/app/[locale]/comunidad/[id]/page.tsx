import React from 'react';
import type { Metadata } from 'next';
import { getDictionary } from '../../dictionaries';
import ComunidadClient from '../ComunidadClient';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams?: Promise<{ title?: string; text?: string; author?: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};

  let intentionTitle = resolvedSearchParams.title || '';
  let intentionDesc = resolvedSearchParams.text || '';

  if (!intentionTitle && id) {
    try {
      const { data } = await supabase
        .from('intentions')
        .select('title, description, author')
        .eq('id', id)
        .single();
      if (data) {
        intentionTitle = data.title || data.description || '';
        intentionDesc = data.description || '';
      }
    } catch {
      // Ignorar error de red y usar valores por defecto
    }
  }

  const finalTitle = intentionTitle
    ? `${intentionTitle} · Cadena de Oración | LumenPax`
    : 'Cadena de Oración Comunitaria | LumenPax';

  const finalDesc =
    intentionDesc || 'Únete en oración y comunión litúrgica a través del altar de LumenPax.';

  const ogImageUrl = `/api/og/estampa?title=${encodeURIComponent(
    intentionTitle || 'Cadena de Oración'
  )}&text=${encodeURIComponent(finalDesc)}&subtitle=${encodeURIComponent(
    'Intención Comunitaria'
  )}&format=og&locale=${locale}`;

  return {
    title: finalTitle,
    description: finalDesc,
    openGraph: {
      title: finalTitle,
      description: finalDesc,
      type: 'article',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: intentionTitle || 'Intención de Oración LumenPax',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: finalTitle,
      description: finalDesc,
      images: [ogImageUrl],
    },
  };
}

export default async function ComunidadIntentionPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const dict = await getDictionary(locale);

  return (
    <ComunidadClient 
      dict={dict} 
      locale={locale} 
      initialIntentionId={id} 
    />
  );
}
