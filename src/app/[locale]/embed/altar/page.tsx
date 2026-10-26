import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Flame } from 'lucide-react';
import { getSaintsCatalog, resolveTimezone, getUserLocalDate } from '@/lib/saints';
import { getDailyLiturgy } from '@/lib/liturgy';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'LumenPax — Widget del Altar Litúrgico',
  description: 'Widget embebible del Altar Litúrgico de LumenPax para parroquias y blogs católicos.',
  robots: { index: false, follow: false },
};

const EMBED_TEXTS: Record<
  string,
  {
    todayFeastLabel: string;
    altarSubtitle: string;
    btnLightCandle: string;
    fallbackFeast: string;
  }
> = {
  es: {
    todayFeastLabel: 'Festividad Litúrgica de Hoy',
    altarSubtitle: 'Altar Digital',
    btnLightCandle: '[ 🕯️ Encender Cirio en LumenPax ]',
    fallbackFeast: 'Conmemoración de los Santos de Dios',
  },
  en: {
    todayFeastLabel: "Today's Liturgical Feast",
    altarSubtitle: 'Digital Altar',
    btnLightCandle: '[ 🕯️ Light a Candle on LumenPax ]',
    fallbackFeast: 'Commemoration of the Saints of God',
  },
  pt: {
    todayFeastLabel: 'Festa Litúrgica de Hoje',
    altarSubtitle: 'Altar Digital',
    btnLightCandle: '[ 🕯️ Acender Vela no LumenPax ]',
    fallbackFeast: 'Comemoração dos Santos de Deus',
  },
  it: {
    todayFeastLabel: 'Festa Liturgica di Oggi',
    altarSubtitle: 'Altare Digitale',
    btnLightCandle: '[ 🕯️ Accendere un Cero su LumenPax ]',
    fallbackFeast: 'Commemorazione dei Santi di Dio',
  },
  fr: {
    todayFeastLabel: "Fête Liturgique d'Aujourd'hui",
    altarSubtitle: 'Autel Digital',
    btnLightCandle: '[ 🕯️ Allumer un Cierge sur LumenPax ]',
    fallbackFeast: 'Commémoration des Saints de Dieu',
  },
  pl: {
    todayFeastLabel: 'Dzisiejsze Święto Liturgiczne',
    altarSubtitle: 'Cyfrowy Ołtarz',
    btnLightCandle: '[ 🕯️ Zapal Świecę w LumenPax ]',
    fallbackFeast: 'Wspomnienie Świętych Bożych',
  },
  de: {
    todayFeastLabel: 'Heutiges Liturgisches Fest',
    altarSubtitle: 'Digitaler Altar',
    btnLightCandle: '[ 🕯️ Kerze auf LumenPax anzünden ]',
    fallbackFeast: 'Gedenktag der Heiligen Gottes',
  },
  tl: {
    todayFeastLabel: 'Liturgikong Kapistahan Ngayong Araw',
    altarSubtitle: 'Digital na Altar',
    btnLightCandle: '[ 🕯️ Magsindi ng Kandila sa LumenPax ]',
    fallbackFeast: 'Paggunita sa mga Banal ng Diyos',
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

  const headersList = await headers();
  const country =
    headersList.get('x-vercel-ip-country') ||
    headersList.get('cf-ipcountry') ||
    'ES';
  const tzHeader = headersList.get('x-vercel-ip-timezone');
  const userTimezone = resolveTimezone(tzHeader, country);
  const localDateInfo = getUserLocalDate(userTimezone);
  const mmdd = localDateInfo.mmdd;

  let feastTitle = labels.fallbackFeast;

  try {
    const [initialSaints, liturgy] = await Promise.all([
      getSaintsCatalog(normLocale),
      getDailyLiturgy(normLocale, localDateInfo.dateObj).catch(() => null),
    ]);

    const todaySaint = initialSaints?.find((s) => s.feast_date === mmdd);
    if (todaySaint?.title) {
      feastTitle = todaySaint.title;
    } else if (liturgy?.celebrationTitle) {
      feastTitle = liturgy.celebrationTitle;
    }
  } catch (e) {
    console.error('[Embed Altar] Error resolviendo festividad:', e);
  }

  return (
    <main className="fixed inset-0 w-screen h-screen flex items-center justify-center bg-[#121214] p-0 m-0 overflow-hidden select-none">
      <div className="w-[320px] h-[180px] bg-[#121214] border border-[#27272A] rounded-2xl p-3.5 flex flex-col justify-between relative overflow-hidden shadow-2xl font-sans">
        {/* Línea superior dorada de acento litúrgico (#D4AF37) */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

        {/* 1. Cabecera del Widget: Sello Sacro y Subtítulo */}
        <div className="flex items-center justify-between pt-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[#D4AF37] text-xs">✦</span>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#D4AF37]">
              LUMENPAX
            </span>
          </div>
          <span className="text-[10px] text-zinc-400 font-serif tracking-wide">
            {labels.altarSubtitle}
          </span>
        </div>

        {/* 2. Sección Central: Cirio Dorado Animado y Festividad Litúrgica */}
        <div className="flex items-center gap-3 my-auto">
          {/* Pequeño icono animado del Cirio dorado */}
          <div
            className="relative shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-[#1C1C1E] border border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.22)]"
            title="LumenPax — Cirio Votivo Litúrgico"
          >
            <div className="absolute inset-0 rounded-xl bg-[#D4AF37]/15 animate-pulse pointer-events-none" />
            <Flame
              size={22}
              className="text-[#D4AF37] animate-pulse drop-shadow-[0_0_8px_rgba(212,175,55,0.85)] relative z-10"
            />
          </div>

          {/* Nombre de la Festividad Litúrgica */}
          <div className="min-w-0 flex-1 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider font-semibold text-zinc-400 block truncate">
              {labels.todayFeastLabel}
            </span>
            <h1 className="font-serif font-bold text-sm text-[#F4F4F5] leading-tight line-clamp-2">
              {feastTitle}
            </h1>
          </div>
        </div>

        {/* 3. Botón de Acción: Encender Cirio / Pedir Oración en LumenPax */}
        <a
          href={`https://lumenpax.com/${normLocale}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-3 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] active:scale-[0.98] transition-all text-[#121214] font-bold text-[11px] uppercase tracking-wider text-center shadow-md flex items-center justify-center gap-1.5 no-underline group cursor-pointer"
        >
          <span className="truncate">{labels.btnLightCandle}</span>
          <span className="text-[10px] opacity-75 group-hover:translate-x-0.5 transition-transform font-mono">
            ↗
          </span>
        </a>
      </div>
    </main>
  );
}
