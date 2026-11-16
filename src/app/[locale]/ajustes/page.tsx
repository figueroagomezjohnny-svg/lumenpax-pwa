import { headers } from 'next/headers';
import type { Metadata } from 'next';
import AjustesClient from './AjustesClient';
import { getDictionary } from '../dictionaries';
import { CRISIS_COUNTRIES } from '@/lib/geo-missionary';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const CUSTODY_METADATA: Record<string, { title: string; description: string }> = {
  es: {
    title: 'Custodios & Sostenimiento | LumenPax',
    description: 'Custodio Familiar, Kit de Vigilia, canje de llaves fraternas sin registro y transparencia del santuario LumenPax.',
  },
  en: {
    title: 'Custodians & Stewardship | LumenPax',
    description: 'Family Custodian, Vigil Kit, registration-free fraternal key redemption, and stewardship transparency at LumenPax.',
  },
  pt: {
    title: 'Custódios & Sustento | LumenPax',
    description: 'Custódio Familiar, Kit de Vigília, resgate de chaves fraternas sem cadastro e transparência do santuário LumenPax.',
  },
  it: {
    title: 'Custodi & Sostegno | LumenPax',
    description: 'Custode Familiare, Kit di Veglia, riscatto chiavi fraterne senza registrazione e trasparenza di LumenPax.',
  },
  fr: {
    title: 'Gardiens & Soutien | LumenPax',
    description: 'Gardien Familial, Kit de Veillée, échange de clés fraternelles sans inscription et transparence de LumenPax.',
  },
  pl: {
    title: 'Kustosze & Wsparcie | LumenPax',
    description: 'Kustosz Rodzinny, Pakiet Czuwania, klucze braterskie bez rejestracji i przejrzystość sanktuarium LumenPax.',
  },
  de: {
    title: 'Hüter & Unterstützung | LumenPax',
    description: 'Familienhüter, Vigil-Paket, brüderliche Schlüssel ohne Registrierung und Transparenz des Heiligtums LumenPax.',
  },
  tl: {
    title: 'Mga Tagapangalaga & Pagtustos | LumenPax',
    description: 'Tagapangalaga ng Pamilya, Kit ng Vigil, mga susing kapatiran nang walang pagpapatala at kalinawan ng LumenPax.',
  },
  ko: {
    title: '수호자 & 후원 | LumenPax',
    description: '가족 수호자, 철야 키트, 무가입 형제애 열쇠 등록 및 LumenPax 성소 투명성 안내.',
  },
  vi: {
    title: 'Quản Thủ & Duy Trì | LumenPax',
    description: 'Người Canh Giữ Gia Đình, Bộ Canh Thức, đổi khóa huynh đệ không cần đăng ký và tính minh bạch của LumenPax.',
  },
  ml: {
    title: 'കാവൽക്കാരും പരിപാലനവും | LumenPax',
    description: 'കുടുംബ കാവൽക്കാരൻ, ജാഗരണ കിറ്റ്, രജിസ്ട്രേഷൻ ഇല്ലാത്ത സഹോദര താക്കോലുകളും സുതാര്യതയും.',
  },
  id: {
    title: 'Penjaga & Dukungan | LumenPax',
    description: 'Penjaga Keluarga, Kit Vigili, penukaran kunci persaudaraan tanpa registrasi dan transparansi LumenPax.',
  },
  sw: {
    title: 'Walinzi & Utunzaji | LumenPax',
    description: 'Mlinzi wa Familia, Kifurushi cha Kesha, ukombozi wa funguo bila usajili na uwazi wa LumenPax.',
  },
  hr: {
    title: 'Čuvari & Održavanje | LumenPax',
    description: 'Obiteljski Čuvar, Paket Bdijenja, bratski ključevi bez registracije i transparentnost svetišta LumenPax.',
  },
  ht: {
    title: 'Koustòd & Soutyen | LumenPax',
    description: 'Koustòd Fanmi, Twous Veye, echanj kle fratènèl san enskripsyon ak transparans sanktyè LumenPax.',
  },
  la: {
    title: 'Custodes & Sustentatio | LumenPax',
    description: 'Custos Familiaris, Apparatus Vigiliarum, commutatio clavium sine inscriptione et perspicuitas LumenPax.',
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
