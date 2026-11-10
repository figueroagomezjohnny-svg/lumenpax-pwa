import type { Metadata } from 'next';
import ParroquiasClient from './ParroquiasClient';
import { SUPPORTED_LOCALES } from '@/i18n';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';

  const languages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    languages[loc] = `https://www.lumenpax.org/${loc}/parroquias`;
  }
  languages['x-default'] = 'https://www.lumenpax.org/es/parroquias';

  return {
    title: isEn
      ? 'Pastoral Kit for Parishes, Dioceses & Catholic Schools | LumenPax'
      : 'Kit Pastoral para Parroquias, Diócesis y Colegios Católicos | LumenPax',
    description: isEn
      ? 'Free Catholic liturgical tools, printable noticeboard QR posters, and embeddable altar widgets for parish websites.'
      : 'Herramientas litúrgicas gratuitas, cartelera sagrada con código QR imprimible y widget embebible para webs de parroquias y colegios católicos.',
    alternates: {
      canonical: `https://www.lumenpax.org/${locale}/parroquias`,
      languages,
    },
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
