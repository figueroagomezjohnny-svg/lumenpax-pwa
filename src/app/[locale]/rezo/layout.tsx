import type { Metadata } from 'next';
import { getDictionary } from '../dictionaries';
import { buildLocaleAlternates } from '@/i18n';
import { resolveDictionaryText } from '@/lib/devotionalTextResolver';

const PRAY_TITLE_FALLBACKS: Record<string, string> = {
  es: 'Santo Rosario y Coronilla en Audio',
  en: 'Holy Rosary & Chaplet in Audio',
  pt: 'Santo Rosário e Terço em Áudio',
  it: 'Santo Rosario e Coroncina in Audio',
  fr: 'Saint Rosaire et Chapelet en Audio',
  de: 'Heiliger Rosenkranz & Barmherzigkeitskranz im Audio',
  pl: 'Różaniec Święty i Koronka w Audio',
  hr: 'Sveta Krunica i Krunica Božjeg Milosrđa u Zvuku',
  tl: 'Banal na Rosaryo at Koronilya sa Audio',
  id: 'Rosario Suci & Koronka dalam Audio',
  vi: 'Chuỗi Mân Côi & Chuỗi Lòng Thương Xót Âm Thanh',
  ko: '오디오 묵주기도와 자비의 5단 기도',
  ml: 'ഓഡിയോ ജപമാലയും കരുണക്കൊന്തയും',
  sw: 'Rosari Takatifu na Taji la Huruma kwa Sauti',
  ht: 'Sen Wozè ak Chapelet Mizèrikòd nan Odyo',
  la: 'Sanctum Rosarium et Corona Divinae Misericordiae',
};

const PRAY_SUBTITLE_FALLBACKS: Record<string, string> = {
  es: 'Reza el Santo Rosario guiado y la Coronilla de la Divina Misericordia sin distracciones en LumenPax.',
  en: 'Pray the guided Holy Rosary and the Chaplet of Divine Mercy without distractions in LumenPax.',
  pt: 'Reze o Santo Rosário guiado e o Terço da Divina Misericórdia sem distrações na LumenPax.',
  it: 'Prega il Santo Rosario guidato e la Coroncina della Divina Misericordia senza distrazioni in LumenPax.',
  fr: 'Priez le Saint Rosaire guidé et le Chapelet de la Miséricorde Divine sans distractions dans LumenPax.',
  de: 'Bete den geführten Heiligen Rosenkranz und den Barmherzigkeitskranz ohne Ablenkung in LumenPax.',
  pl: 'Módl się prowadzonym Różańcem Świętym i Koronką do Bożego Miłosierdzia bez rozproszeń w LumenPax.',
  hr: 'Moli vođenu svetu krunicu i Krunicu Božjeg milosrđa bez ometanja u LumenPaxu.',
  tl: 'Dasalin ang ginabayang Banal na Rosaryo at Koronilya ng Banal na Awa nang walang gambala sa LumenPax.',
  id: 'Doakan Rosario Suci terbimbing dan Koronka Kerahiman Ilahi tanpa gangguan di LumenPax.',
  vi: 'Lần hạt Mân Côi có hướng dẫn và Chuỗi Kinh Lòng Thương Xót không sao nhãng tại LumenPax.',
  ko: 'LumenPax에서 방해 없이 인도된 묵주기도와 하느님의 자비 기도를 바치세요.',
  ml: 'LumenPax-ൽ ശ്രദ്ധ തിരിയാതെ ജപമാലയും ദൈവകരുണയുടെ കൊന്തയും ചൊല്ലി പ്രാർത്ഥിക്കുക.',
  sw: 'Sali Rosari Takatifu inayoongozwa na Taji la Huruma ya Mungu bila usumbufu katika LumenPax.',
  ht: 'Priye Sen Wozè gide ak Chapelet Mizèrikòd Divin nan san distraksyon sou LumenPax.',
  la: 'Ora Sanctum Rosarium ductum et Coronam Divinae Misericordiae sine distractione in LumenPax.',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale).catch(() => null);
  const rawTitle = resolveDictionaryText(dict?.Pray, 'title', PRAY_TITLE_FALLBACKS, locale);
  const title = `${rawTitle} | LumenPax`;
  const description = resolveDictionaryText(dict?.Pray, 'subtitle', PRAY_SUBTITLE_FALLBACKS, locale);
  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, '/rezo'),
  };
}

export default function RezoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
