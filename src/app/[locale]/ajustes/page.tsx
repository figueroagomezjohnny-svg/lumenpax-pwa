import { headers } from 'next/headers';
import type { Metadata } from 'next';
import AjustesClient from './AjustesClient';
import { getDictionary } from '../dictionaries';
import { CRISIS_COUNTRIES } from '@/lib/geo-missionary';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const CUSTODY_METADATA: Record<string, { title: string; description: string }> = {
  es: {
    title: 'Custodia & Sostenimiento | LumenPax',
    description: 'La misión, transparencia y sostenimiento del santuario digital LumenPax.',
  },
  en: {
    title: 'Custody & Stewardship | LumenPax',
    description: 'The mission, transparency, and stewardship of the LumenPax digital sanctuary.',
  },
  pt: {
    title: 'Custódia & Sustento | LumenPax',
    description: 'A missão, transparência e sustento do santuário digital LumenPax.',
  },
  it: {
    title: 'Custodia & Sostegno | LumenPax',
    description: 'La missione, trasparenza e sostegno del santuario digitale LumenPax.',
  },
  fr: {
    title: 'Custodie & Soutien | LumenPax',
    description: 'La mission, transparence et soutien du sanctuaire numérique LumenPax.',
  },
  pl: {
    title: 'Kustodia & Wsparcie | LumenPax',
    description: 'Misja, przejrzystość i podtrzymanie cyfrowego sanktuarium LumenPax.',
  },
  de: {
    title: 'Kustodie & Unterstützung | LumenPax',
    description: 'Die Mission, Transparenz und der Erhalt des digitalen Heiligtums LumenPax.',
  },
  tl: {
    title: 'Pangangalaga & Pagtataguyod | LumenPax',
    description: 'Ang misyon, transparency, at pagpapanatili ng digital santuwaryo ng LumenPax.',
  },
  ko: {
    title: '관리 & 후원 | LumenPax',
    description: '디지털 성역 LumenPax의 사명, 투명성 및 지속적인 후원.',
  },
  vi: {
    title: 'Giám Hộ & Duy Trì | LumenPax',
    description: 'Sứ mạng, tính minh bạch và sự duy trì của thánh đường kỹ thuật số LumenPax.',
  },
  ml: {
    title: 'സംരക്ഷണവും പരിപാലനവും | LumenPax',
    description: 'ലുമെൻപാക്സ് ഡിജിറ്റൽ സങ്കേതത്തിന്റെ ദൗത്യം, സുതാര്യത, പരിപാലനം.',
  },
  id: {
    title: 'Kustodi & Pemeliharaan | LumenPax',
    description: 'Misi, transparansi, dan pemeliharaan tempat suci digital LumenPax.',
  },
  sw: {
    title: 'Ulinzi na Utunzaji | LumenPax',
    description: 'Dhamira, uwazi na utunzaji wa patakatifu pa kidijitali pa LumenPax.',
  },
  hr: {
    title: 'Kustodija & Održavanje | LumenPax',
    description: 'Misija, transparentnost i održavanje digitalnog svetišta LumenPax.',
  },
  ht: {
    title: 'Gadyen & Soutyen | LumenPax',
    description: 'Misyon, transparans ak soutyen sanityè dijital LumenPax la.',
  },
  la: {
    title: 'Custodia & Sustentatio | LumenPax',
    description: 'Missio, perspicuitas et sustentatio sanctuarii digitalis LumenPax.',
  },
};

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = CUSTODY_METADATA[locale] || CUSTODY_METADATA.es;
  const { buildLocaleAlternates } = await import('@/i18n');
  return {
    title: meta.title,
    description: meta.description,
    alternates: buildLocaleAlternates(locale, '/ajustes'),
  };
}

export default async function AjustesPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [dict, headersList] = await Promise.all([
    getDictionary(locale),
    headers(),
  ]);
  const country = headersList.get('x-vercel-ip-country') || headersList.get('cf-ipcountry') || 'ES';
  const isCrisisCountry = (CRISIS_COUNTRIES as readonly string[]).includes(country.toUpperCase());
  return <AjustesClient locale={locale} dict={dict} country={country} isCrisisCountry={isCrisisCountry} />;
}
