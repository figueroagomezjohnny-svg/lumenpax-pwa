import type { Metadata } from 'next';
import { getDictionary } from '../dictionaries';
import { buildLocaleAlternates } from '@/i18n';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale).catch(() => null);
  const title = dict?.Pray?.title ? `${dict.Pray.title} | LumenPax` : 'Santo Rosario y Coronilla en Audio | LumenPax';
  const description =
    dict?.Pray?.subtitle ||
    'Reza el Santo Rosario guiado y la Coronilla de la Divina Misericordia sin distracciones en LumenPax.';
  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, '/rezo'),
  };
}

export default function RezoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
