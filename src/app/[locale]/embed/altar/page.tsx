import type { Metadata } from 'next';
import { headers, cookies } from 'next/headers';
import { Flame, Sparkles } from 'lucide-react';
import { getSaintsCatalog, resolveTimezone, getUserLocalDate, formatSaintTitle, TIMEZONE_COOKIE } from '@/lib/saints';
import { getDailyLiturgy } from '@/lib/liturgy';
import { supabaseAdmin } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'LumenPax — Widget del Altar Litúrgico',
  description: 'Widget embebible del Altar Litúrgico de LumenPax para parroquias, colegios y blogs católicos.',
  robots: { index: false, follow: false },
};

interface EmbedTexts {
  todayFeastLabel: string;
  altarSubtitle: string;
  liturgicalSeasonLabel: string;
  defaultSeason: string;
  candlesLabel: string;
  btnAction: string;
  fallbackFeast: string;
}

const EMBED_TEXTS: Record<string, EmbedTexts> = {
  es: {
    todayFeastLabel: 'Festividad Litúrgica',
    altarSubtitle: 'Altar Litúrgico Digital',
    liturgicalSeasonLabel: 'Tiempo Litúrgico',
    defaultSeason: 'Tiempo Ordinario',
    candlesLabel: 'cirios encendidos en comunión',
    btnAction: '🕯️ Encender Cirio / Unirme en Oración en LumenPax.org',
    fallbackFeast: 'Conmemoración de los Santos de Dios',
  },
  en: {
    todayFeastLabel: 'Liturgical Feast',
    altarSubtitle: 'Digital Liturgical Altar',
    liturgicalSeasonLabel: 'Liturgical Season',
    defaultSeason: 'Ordinary Time',
    candlesLabel: 'candles lit in communion',
    btnAction: '🕯️ Light a Candle / Join in Prayer on LumenPax.org',
    fallbackFeast: 'Commemoration of the Saints of God',
  },
  pt: {
    todayFeastLabel: 'Festa Litúrgica',
    altarSubtitle: 'Altar Litúrgico Digital',
    liturgicalSeasonLabel: 'Tempo Litúrgico',
    defaultSeason: 'Tempo Comum',
    candlesLabel: 'velas acesas em comunhão',
    btnAction: '🕯️ Acender Vela / Unir-me em Oração em LumenPax.org',
    fallbackFeast: 'Comemoração dos Santos de Deus',
  },
  it: {
    todayFeastLabel: 'Festa Liturgica',
    altarSubtitle: 'Altare Liturgico Digitale',
    liturgicalSeasonLabel: 'Tempo Liturgico',
    defaultSeason: 'Tempo Ordinario',
    candlesLabel: 'ceri accesi in comunione',
    btnAction: '🕯️ Accendere un Cero / Unirmi in Preghiera su LumenPax.org',
    fallbackFeast: 'Commemorazione dei Santi di Dio',
  },
  fr: {
    todayFeastLabel: 'Fête Liturgique',
    altarSubtitle: 'Autel Liturgique Numérique',
    liturgicalSeasonLabel: 'Temps Liturgique',
    defaultSeason: 'Temps Ordinaire',
    candlesLabel: 'cierges allumés en communion',
    btnAction: '🕯️ Allumer un Cierge / M’unir en Prière sur LumenPax.org',
    fallbackFeast: 'Commémoration des Saints de Dieu',
  },
  pl: {
    todayFeastLabel: 'Święto Liturgiczne',
    altarSubtitle: 'Cyfrowy Ołtarz Liturgiczny',
    liturgicalSeasonLabel: 'Okres Liturgiczny',
    defaultSeason: 'Okres Zwykły',
    candlesLabel: 'świec płonących we wspólnocie',
    btnAction: '🕯️ Zapal Świecę / Dołącz do Modlitwy na LumenPax.org',
    fallbackFeast: 'Wspomnienie Świętych Bożych',
  },
  de: {
    todayFeastLabel: 'Liturgisches Fest',
    altarSubtitle: 'Digitaler Liturgischer Altar',
    liturgicalSeasonLabel: 'Liturgische Zeit',
    defaultSeason: 'Jahreskreis',
    candlesLabel: 'brennende Kerzen in Gemeinschaft',
    btnAction: '🕯️ Kerze anzünden / Im Gebet vereinen auf LumenPax.org',
    fallbackFeast: 'Gedenktag der Heiligen Gottes',
  },
  tl: {
    todayFeastLabel: 'Liturgikong Kapistahan',
    altarSubtitle: 'Digital na Altar na Liturhikal',
    liturgicalSeasonLabel: 'Panahong Liturhiko',
    defaultSeason: 'Karaniwang Panahon',
    candlesLabel: 'mga kandilang nagniningas sa panalangin',
    btnAction: '🕯️ Magsindi ng Kandila / Sumali sa Panalangin sa LumenPax.org',
    fallbackFeast: 'Paggunita sa mga Banal ng Diyos',
  },
  ml: {
    todayFeastLabel: 'ആരാധനാക്രമ തിരുനാൾ',
    altarSubtitle: 'ഡിജിറ്റൽ ആരാധനാക്രമ ബലിപീഠം',
    liturgicalSeasonLabel: 'ആരാധനാക്രമ കാലം',
    defaultSeason: 'സാധാരണ കാലം',
    candlesLabel: 'തിരികൾ പ്രാർത്ഥനയിൽ തെളിയുന്നു',
    btnAction: '🕯️ തിരി തെളിയിക്കുക / പ്രാർത്ഥനയിൽ ചേരുക LumenPax.org',
    fallbackFeast: 'വിശുദ്ധരുടെ അനുസ്മരണം',
  },
  id: {
    todayFeastLabel: 'Pesta Liturgis',
    altarSubtitle: 'Altar Liturgis Digital',
    liturgicalSeasonLabel: 'Masa Liturgi',
    defaultSeason: 'Masa Biasa',
    candlesLabel: 'lilin bernyala dalam persekutuan',
    btnAction: '🕯️ Nyalakan Lilin / Bergabung dalam Doa di LumenPax.org',
    fallbackFeast: 'Peringatan Para Kudus Allah',
  },
  vi: {
    todayFeastLabel: 'Lễ Phụng Vụ',
    altarSubtitle: 'Bàn Thờ Phụng Vụ Kỹ Thuật Số',
    liturgicalSeasonLabel: 'Mùa Phụng Vụ',
    defaultSeason: 'Mùa Thường Niên',
    candlesLabel: 'ngọn nến đang thắp trong hiệp thông',
    btnAction: '🕯️ Thắp Nến / Hiệp Thông Cầu Nguyện tại LumenPax.org',
    fallbackFeast: 'Kính Các Thánh Của Thiên Chúa',
  },
  ko: {
    todayFeastLabel: '전례 축일',
    altarSubtitle: '디지털 전례 제대',
    liturgicalSeasonLabel: '전례 시기',
    defaultSeason: '연중 시기',
    candlesLabel: '일치 안에서 타오르는 초',
    btnAction: '🕯️ 초 밝히기 / 기도에 함께하기 LumenPax.org',
    fallbackFeast: '하느님의 성인들 기념',
  },
  sw: {
    todayFeastLabel: 'Sikukuu ya Kiliturujia',
    altarSubtitle: 'Madhabahu ya Liturujia ya Kidijitali',
    liturgicalSeasonLabel: 'Majira ya Liturujia',
    defaultSeason: 'Kipindi cha Kawaida',
    candlesLabel: 'mishumaa inayowaka kwa umoja',
    btnAction: '🕯️ Washa Mshumaa / Ungana katika Sala kwenye LumenPax.org',
    fallbackFeast: 'Kumbukumbu ya Watakatifu wa Mungu',
  },
  hr: {
    todayFeastLabel: 'Liturgijski Blagdan',
    altarSubtitle: 'Digitalni Liturgijski Oltar',
    liturgicalSeasonLabel: 'Liturgijsko Vrijeme',
    defaultSeason: 'Vrijeme kroz godinu',
    candlesLabel: 'svijeća gori u molitvenom zajedništvu',
    btnAction: '🕯️ Zapali Svijeću / Pridruži se Molitvi na LumenPax.org',
    fallbackFeast: 'Spomen Svetih Božjih',
  },
  ht: {
    todayFeastLabel: 'Fèt Litijik',
    altarSubtitle: 'Lotèl Litijik Dijital',
    liturgicalSeasonLabel: 'Tan Litijik',
    defaultSeason: 'Tan Òdinè',
    candlesLabel: 'bouji limen nan kominyon lapriyè',
    btnAction: '🕯️ Limen yon Bouji / Vin Priye sou LumenPax.org',
    fallbackFeast: 'Komemorasyon Sen Bondye yo',
  },
};

export default async function EmbedAltarPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const normLocale = (locale || 'es').toLowerCase().slice(0, 2);
  const labels = EMBED_TEXTS[normLocale] || EMBED_TEXTS.es;

  const [headersList, cookieStore] = await Promise.all([headers(), cookies()]);
  const country =
    headersList.get('x-vercel-ip-country') ||
    headersList.get('cf-ipcountry') ||
    'ES';
  const tzHeader = headersList.get('x-vercel-ip-timezone');
  const tzCookie = cookieStore.get(TIMEZONE_COOKIE)?.value;
  const userTimezone = resolveTimezone(tzHeader, country, tzCookie);
  const localDateInfo = getUserLocalDate(userTimezone);
  const mmdd = localDateInfo.mmdd;

  let feastTitle = labels.fallbackFeast;
  let seasonName = labels.defaultSeason;
  let activeCandles = 148;

  try {
    const [initialSaints, liturgy, candleRes] = await Promise.all([
      getSaintsCatalog(normLocale),
      getDailyLiturgy(normLocale, localDateInfo.isoDate, userTimezone).catch(() => null),
      Promise.resolve(supabaseAdmin.from('candles').select('*', { count: 'exact', head: true })).catch(() => null),
    ]);

    const matches = initialSaints?.filter((s: { feast_date: string; category?: string; title?: string }) => s.feast_date === mmdd) || [];
    const todaySaint = matches.find((s: { category?: string }) => s.category === 'mariana') || matches[0];
    if (todaySaint?.title) {
      feastTitle = formatSaintTitle(todaySaint.title, normLocale);
    } else if (liturgy?.celebrationTitle) {
      feastTitle = liturgy.celebrationTitle;
    }

    if (liturgy?.seasonName) {
      seasonName = liturgy.seasonName;
    }

    if (candleRes && typeof candleRes.count === 'number' && candleRes.count > 0) {
      activeCandles = candleRes.count;
    }
  } catch (e) {
    console.error('[Embed Altar] Error resolviendo liturgia:', e);
  }

  return (
    <main className="fixed inset-0 w-screen h-screen flex items-center justify-center bg-[#121214] p-2 m-0 overflow-hidden select-none">
      <div className="w-full max-w-[340px] h-full max-h-[196px] bg-[#121214] border border-[#27272A] rounded-2xl p-3 flex flex-col justify-between relative overflow-hidden shadow-2xl font-sans">
        {/* Acento Litúrgico Superior (#D4AF37) */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

        {/* 1. Cabecera: LumenPax + Tiempo Litúrgico */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[#D4AF37] text-xs leading-none">•</span>
            <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#D4AF37]">
              LUMENPAX
            </span>
          </div>
          <span className="text-xs text-[#E4E4E7] font-serif tracking-wide truncate max-w-[155px]">
            {seasonName}
          </span>
        </div>

        {/* 2. Sección Central: Cirio Sagrado + Santo del Día + Contador de Cirios */}
        <div className="flex items-center gap-2.5 my-auto">
          {/* Cirio Animado en Marco Dorado */}
          <div
            className="relative shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-[#18181B] border border-[#D4AF37]/50 shadow-[0_0_15px_rgba(212,175,55,0.25)]"
            title={`LumenPax — ${labels.altarSubtitle}`}
          >
            <div className="absolute inset-0 rounded-xl bg-[#D4AF37]/15 animate-pulse pointer-events-none" />
            <Flame
              size={22}
              className="text-[#D4AF37] animate-pulse drop-shadow-[0_0_8px_rgba(212,175,55,0.85)] relative z-10"
            />
          </div>

          {/* Información del Santo y Cirios */}
          <div className="min-w-0 flex-1 space-y-0.5">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#E5C158] block truncate">
              {labels.todayFeastLabel}
            </span>
            <h1 className="font-serif font-bold text-sm text-[#F4F4F5] leading-snug line-clamp-2 break-words">
              {feastTitle}
            </h1>
            <div className="flex items-center gap-1 text-xs text-[#E4E4E7] pt-0.5">
              <Sparkles size={12} className="shrink-0 text-[#D4AF37]" />
              <span className="truncate font-mono">
                {activeCandles} {labels.candlesLabel}
              </span>
            </div>
          </div>
        </div>

        {/* 3. Botón de Acción Directo hacia https://www.lumenpax.org/[locale] */}
        <a
          href={`https://www.lumenpax.org/${normLocale}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] active:scale-[0.98] transition-all text-[#111113] font-bold text-xs uppercase tracking-wider text-center shadow-lg inline-flex items-center justify-center gap-1.5 no-underline group cursor-pointer"
        >
          <span className="truncate">{labels.btnAction}</span>
          <span className="text-xs opacity-80 group-hover:translate-x-0.5 transition-transform font-mono shrink-0">
            ↗
          </span>
        </a>
      </div>
    </main>
  );
}
