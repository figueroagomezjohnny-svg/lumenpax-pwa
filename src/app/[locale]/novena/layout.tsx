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
  const title = dict?.Novena?.title ? `${dict.Novena.title} | LumenPax` : 'Novenas Católicas | LumenPax';
  const description =
    dict?.Novena?.subtitle ||
    'Novenas de nueve días guiadas a la Virgen y los Santos en LumenPax.';
  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, '/novena'),
  };
}

export default function NovenaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
