import type { Metadata } from 'next';
import { getDictionary } from '../dictionaries';
import { buildLocaleAlternates } from '@/i18n';
import { resolveDictionaryText } from '@/lib/devotionalTextResolver';

const NOVENA_TITLE_FALLBACKS: Record<string, string> = {
  es: 'Novenas Católicas',
  en: 'Catholic Novenas',
  pt: 'Novenas Católicas',
  it: 'Novene Cattoliche',
  fr: 'Neuvaines Catholiques',
  de: 'Katholische Novenen',
  pl: 'Nowenny Katolickie',
  hr: 'Katoličke Devetnice',
  tl: 'Mga Katolikong Nobena',
  id: 'Novena Katolik',
  vi: 'Tuần Cửu Nhật Công Giáo',
  ko: '가톨릭 9일 기도',
  ml: 'കത്തോലിക്കാ നൊവേനകൾ',
  sw: 'Novena za Kikatoliki',
  ht: 'Novèn Katolik',
  la: 'Novenae Catholicae',
};

const NOVENA_SUBTITLE_FALLBACKS: Record<string, string> = {
  es: 'Novenas de nueve días guiadas a la Virgen y los Santos en LumenPax.',
  en: 'Nine-day guided novenas to the Virgin Mary and the Saints in LumenPax.',
  pt: 'Novenas guiadas de nove dias à Virgem Maria e aos Santos na LumenPax.',
  it: 'Novene guidate di nove giorni alla Vergine e ai Santi in LumenPax.',
  fr: 'Neuvaines guidées de neuf jours à la Vierge Marie et aux Saints dans LumenPax.',
  de: 'Neuntägige geführte Novenen zur Jungfrau Maria und den Heiligen in LumenPax.',
  pl: 'Dziewięciodniowe nowenny prowadzone do Maryi i Świętych w LumenPax.',
  hr: 'Devetodnevne vođene devetnice Djevici Mariji i svecima u LumenPaxu.',
  tl: 'Siyam na araw na ginabayang nobena sa Mahal na Birhen at mga Santo sa LumenPax.',
  id: 'Novena sembilan hari terbimbing kepada Bunda Maria dan Para Kudus di LumenPax.',
  vi: 'Tuần cửu nhật chín ngày có hướng dẫn kính Đức Mẹ và Các Thánh tại LumenPax.',
  ko: 'LumenPax에서 성모 마리아와 성인들과 함께하는 9일 인도 기도.',
  ml: 'LumenPax-ൽ പരിശുദ്ധ കന്യാമറിയത്തിനും വിശുദ്ധർക്കുമായുള്ള ഒമ്പതു ദിവസത്തെ നൊവേനകൾ.',
  sw: 'Novena za siku tisa zinazoongozwa kwa Bikira Maria na Watakatifu katika LumenPax.',
  ht: 'Novèn nèf jou gide pou Vyèj Mari ak Sen yo sou LumenPax.',
  la: 'Novenae novem dierum ad Virginem Mariam et Sanctos in LumenPax ductae.',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale).catch(() => null);
  const rawTitle = resolveDictionaryText(dict?.Novena, 'title', NOVENA_TITLE_FALLBACKS, locale);
  const title = `${rawTitle} | LumenPax`;
  const description = resolveDictionaryText(dict?.Novena, 'subtitle', NOVENA_SUBTITLE_FALLBACKS, locale);
  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, '/novena'),
  };
}

export default function NovenaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
