import { ImageResponse } from 'next/og';
import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getSaintById, getSaintsCatalog, getTodayMMDD, type SaintRecord } from '@/lib/saints';
import { findCustodianByTokenOrKey } from '@/lib/custodyKeys';
import { SUPPORTED_LOCALES } from '@/i18n';

/**
 * GET /api/og/descargable
 *
 * Motor editorial de arte sacro e imprenta litúrgica en @vercel/og.
 * CERO estética sintética / CERO apariencia de IA: composición tipográfica
 * de Misal Romano, doble filete perimetral en bronce #D4AF37 y retratos oficiales intactos.
 *
 * Dos niveles de descarga según estatus (isCustodian):
 *  1. PÚBLICO GENERAL:
 *     - Estampa Devocional (2:3 — 1200×1800px)
 *     - Estado / Fondo de Altar (9:16 — 1080×1920px)
 *  2. EXCLUSIVO DE CUSTODIOS Y PORTADORES DE LLAVES:
 *     - Fondo Móvil Alta Definición (1080×2400px) con 300px superiores despejados para Lockscreen iOS/Android
 *     - Esfera Minimalista para Smartwatch AMOLED (800×800px) sobre fondo #000000 absoluto con trazo fino #D4AF37
 */

export const dynamic = 'force-dynamic';
export const revalidate = 86400;

const FONT_DIR = join(process.cwd(), 'assets', 'fonts');
const fontsPromise = Promise.all([
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-600-normal.woff')),
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-ext-600-normal.woff')),
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-500-italic.woff')),
]).catch(() => null);

const ALL_OG_LOCALES = [...SUPPORTED_LOCALES, 'la'] as const;

interface FormatConfig {
  width: number;
  height: number;
  maxChars: number;
  titleSize: number;
  dateSize: number;
  bodySize: number;
  crossWidth: number;
  crossHeight: number;
  isStory: boolean;
  isMinimal: boolean;
  paddingBottom: number;
  isLockscreenHd?: boolean;
  isSmartwatch?: boolean;
  isCustodianExclusive?: boolean;
}

const FORMAT_CONFIGS: Record<string, FormatConfig> = {
  // 1. NIVEL PÚBLICO GENERAL: Estampa Devocional (2:3 - 1200x1800px)
  estampa: {
    width: 1200,
    height: 1800,
    maxChars: 640,
    titleSize: 84,
    dateSize: 32,
    bodySize: 36,
    crossWidth: 54,
    crossHeight: 84,
    isStory: false,
    isMinimal: false,
    paddingBottom: 120,
  },
  tarjeta: {
    width: 1200,
    height: 1800,
    maxChars: 640,
    titleSize: 84,
    dateSize: 32,
    bodySize: 36,
    crossWidth: 54,
    crossHeight: 84,
    isStory: false,
    isMinimal: false,
    paddingBottom: 120,
  },
  devocional: {
    width: 1200,
    height: 1800,
    maxChars: 640,
    titleSize: 84,
    dateSize: 32,
    bodySize: 36,
    crossWidth: 54,
    crossHeight: 84,
    isStory: false,
    isMinimal: false,
    paddingBottom: 120,
  },

  // 1. NIVEL PÚBLICO GENERAL: Estado / Fondo de Altar (9:16 - 1080x1920px)
  wallpaper: {
    width: 1080,
    height: 1920,
    maxChars: 420,
    titleSize: 80,
    dateSize: 30,
    bodySize: 34,
    crossWidth: 52,
    crossHeight: 82,
    isStory: false,
    isMinimal: true,
    paddingBottom: 130,
  },
  fondo: {
    width: 1080,
    height: 1920,
    maxChars: 420,
    titleSize: 80,
    dateSize: 30,
    bodySize: 34,
    crossWidth: 52,
    crossHeight: 82,
    isStory: false,
    isMinimal: true,
    paddingBottom: 130,
  },
  altar: {
    width: 1080,
    height: 1920,
    maxChars: 420,
    titleSize: 80,
    dateSize: 30,
    bodySize: 34,
    crossWidth: 52,
    crossHeight: 82,
    isStory: false,
    isMinimal: true,
    paddingBottom: 130,
  },
  estado: {
    width: 1080,
    height: 1920,
    maxChars: 420,
    titleSize: 80,
    dateSize: 30,
    bodySize: 34,
    crossWidth: 52,
    crossHeight: 82,
    isStory: false,
    isMinimal: true,
    paddingBottom: 130,
  },

  // 2. NIVEL EXCLUSIVO CUSTODIOS: Fondo Móvil HD (1080x2400px - 300px superiores despejados)
  hd_wallpaper: {
    width: 1080,
    height: 2400,
    maxChars: 460,
    titleSize: 88,
    dateSize: 32,
    bodySize: 36,
    crossWidth: 60,
    crossHeight: 96,
    isStory: true,
    isMinimal: false,
    paddingBottom: 160,
    isLockscreenHd: true,
    isCustodianExclusive: true,
  },
  hd_fondo: {
    width: 1080,
    height: 2400,
    maxChars: 460,
    titleSize: 88,
    dateSize: 32,
    bodySize: 36,
    crossWidth: 60,
    crossHeight: 96,
    isStory: true,
    isMinimal: false,
    paddingBottom: 160,
    isLockscreenHd: true,
    isCustodianExclusive: true,
  },
  lockscreen: {
    width: 1080,
    height: 2400,
    maxChars: 460,
    titleSize: 88,
    dateSize: 32,
    bodySize: 36,
    crossWidth: 60,
    crossHeight: 96,
    isStory: true,
    isMinimal: false,
    paddingBottom: 160,
    isLockscreenHd: true,
    isCustodianExclusive: true,
  },
  story: {
    width: 1080,
    height: 2400,
    maxChars: 460,
    titleSize: 88,
    dateSize: 32,
    bodySize: 36,
    crossWidth: 60,
    crossHeight: 96,
    isStory: true,
    isMinimal: false,
    paddingBottom: 160,
    isLockscreenHd: true,
    isCustodianExclusive: true,
  },

  // 2. NIVEL EXCLUSIVO CUSTODIOS: Esfera Minimalista Smartwatch AMOLED (800x800px)
  smartwatch: {
    width: 800,
    height: 800,
    maxChars: 220,
    titleSize: 42,
    dateSize: 20,
    bodySize: 22,
    crossWidth: 48,
    crossHeight: 74,
    isStory: false,
    isMinimal: true,
    paddingBottom: 50,
    isSmartwatch: true,
    isCustodianExclusive: true,
  },
  watch: {
    width: 800,
    height: 800,
    maxChars: 220,
    titleSize: 42,
    dateSize: 20,
    bodySize: 22,
    crossWidth: 48,
    crossHeight: 74,
    isStory: false,
    isMinimal: true,
    paddingBottom: 50,
    isSmartwatch: true,
    isCustodianExclusive: true,
  },
  reloj: {
    width: 800,
    height: 800,
    maxChars: 220,
    titleSize: 42,
    dateSize: 20,
    bodySize: 22,
    crossWidth: 48,
    crossHeight: 74,
    isStory: false,
    isMinimal: true,
    paddingBottom: 50,
    isSmartwatch: true,
    isCustodianExclusive: true,
  },
  esfera: {
    width: 800,
    height: 800,
    maxChars: 220,
    titleSize: 42,
    dateSize: 20,
    bodySize: 22,
    crossWidth: 48,
    crossHeight: 74,
    isStory: false,
    isMinimal: true,
    paddingBottom: 50,
    isSmartwatch: true,
    isCustodianExclusive: true,
  },

  // Compatibilidad general
  square: {
    width: 1080,
    height: 1080,
    maxChars: 320,
    titleSize: 72,
    dateSize: 28,
    bodySize: 32,
    crossWidth: 44,
    crossHeight: 68,
    isStory: false,
    isMinimal: false,
    paddingBottom: 80,
  },
  post: {
    width: 1080,
    height: 1080,
    maxChars: 320,
    titleSize: 72,
    dateSize: 28,
    bodySize: 32,
    crossWidth: 44,
    crossHeight: 68,
    isStory: false,
    isMinimal: false,
    paddingBottom: 80,
  },
  og: {
    width: 1200,
    height: 630,
    maxChars: 240,
    titleSize: 62,
    dateSize: 26,
    bodySize: 30,
    crossWidth: 42,
    crossHeight: 66,
    isStory: false,
    isMinimal: false,
    paddingBottom: 50,
  },
};

/**
 * Cruz canónica vectorial del altar litúrgico de LumenPax en trazo fino #D4AF37.
 */
function AltarCross({ width = 56, height = 88 }: { width?: number; height?: number }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 70 110"
      fill="none"
      style={{ display: 'flex' }}
    >
      {/* Resplandor áureo litúrgico detrás del crucifijo */}
      <circle cx="35" cy="27" r="24" fill="rgba(212,175,55,0.18)" />

      {/* Madero vertical en roble oscuro (#3D3734) ribeteado en oro (#D4AF37) */}
      <rect x="33" y="0" width="4" height="110" rx="1" fill="#3D3734" stroke="#D4AF37" strokeWidth="0.8" />

      {/* Madero horizontal */}
      <rect x="15" y="25" width="40" height="4" rx="1" fill="#3D3734" stroke="#D4AF37" strokeWidth="0.8" />

      {/* Nimbo / Aureola sagrada */}
      <circle cx="35" cy="27" r="14" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.9" />

      {/* Corpus Christi: Cabeza */}
      <circle cx="35" cy="19" r="2.5" fill="#D4AF37" fillOpacity="0.95" />

      {/* Corpus Christi: Brazos extendidos */}
      <path
        d="M35 24 C 25 24, 18 26, 18 26 L 18 27 C 22 26, 30 25, 35 25 C 40 25, 48 26, 52 27 L 52 26 C 52 26, 45 24, 35 24 Z"
        fill="#D4AF37"
        fillOpacity="0.95"
      />

      {/* Corpus Christi: Torso */}
      <path d="M34 24 H 36 L 35.5 45 H 34.5 Z" fill="#D4AF37" fillOpacity="0.95" />

      {/* Corpus Christi: Piernas */}
      <path
        d="M34.5 45 H 35.5 L 35 60 H 35 Z"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeOpacity="0.95"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Monograma Mariano Auspice Maria (ℳ coronada entrelazada) en trazo fino #D4AF37.
 */
function MarianMonogram({ width = 120, height = 120 }: { width?: number; height?: number }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      style={{ display: 'flex' }}
    >
      {/* Resplandor áureo sutil */}
      <circle cx="50" cy="50" r="38" fill="rgba(212,175,55,0.12)" />

      {/* Corona celestial sobre la M */}
      <path
        d="M34 30 L40 38 L50 26 L60 38 L66 30 L64 42 H36 Z"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="29" r="1.5" fill="#D4AF37" />
      <circle cx="50" cy="25" r="1.8" fill="#D4AF37" />
      <circle cx="66" cy="29" r="1.5" fill="#D4AF37" />

      {/* Monograma M entrelazada */}
      <path
        d="M26 78 V44 L50 70 L74 44 V78"
        stroke="#D4AF37"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Trazo transversal entrelazado Ave Maria */}
      <path
        d="M34 62 H66"
        stroke="#D4AF37"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Cruz superior sobre la corona */}
      <line x1="50" y1="12" x2="50" y2="22" stroke="#D4AF37" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="46" y1="16" x2="54" y2="16" stroke="#D4AF37" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

const INVOCATIONS: Record<string, string> = {
  es: 'Ruega por nosotros',
  en: 'Pray for us',
  pt: 'Rogai por nós',
  it: 'Prega per noi',
  fr: 'Priez pour nous',
  pl: 'Módl się za nami',
  de: 'Bitte für uns',
  tl: 'Ipanalangin mo kami',
  ml: 'ഞങ്ങൾക്കുവേണ്ടി പ്രാർത്ഥിക്കണമേ',
  id: 'Doakanlah kami',
  vi: 'Cầu cho chúng con',
  ko: '저희를 위하여 빌어주소서',
  sw: 'Utuombee',
  hr: 'Moli za nas',
  ht: 'Lapriyè pou nou',
  la: 'Ora pro nobis',
};

function clipText(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('; '));
  return (end > max * 0.5 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, '') + '…').trim();
}

async function toDataUrl(url: string): Promise<string | null> {
  try {
    const u = new URL(url);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    const res = await fetch(u, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return null;
    const type = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(type)) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.byteLength > 7 * 1024 * 1024) return null;
    return `data:${type};base64,${buf.toString('base64')}`;
  } catch {
    return null;
  }
}

async function resolveSaint(
  idParam: string | null,
  dateParam: string | null,
  locale: string
): Promise<SaintRecord | null> {
  const cleanId = (idParam || '').trim();

  if (cleanId && cleanId !== 'today' && cleanId !== 'daily') {
    const byId = await getSaintById(cleanId, locale);
    if (byId) return byId;
  }

  const catalog = await getSaintsCatalog(locale);
  if (!catalog || catalog.length === 0) return null;

  const targetDate = dateParam && /^\d{2}-\d{2}$/.test(dateParam) ? dateParam : getTodayMMDD();

  const exact = catalog.find((s) => s.feast_date === targetDate);
  if (exact) return exact;

  const upcoming = catalog.find((s) => s.feast_date >= targetDate);
  if (upcoming) return upcoming;

  return catalog[0] || null;
}

interface DescargableElementProps {
  fmt: FormatConfig;
  bgDataUrl: string | null;
  saint: SaintRecord;
  invocation: string;
  clippedBody: string;
  isMarian: boolean;
  activeTitle: string;
}

function buildDescargableElement({
  fmt,
  bgDataUrl,
  saint,
  invocation,
  clippedBody,
  isMarian,
  activeTitle,
}: DescargableElementProps) {
  const dateLabel = saint.formattedDate || saint.feast_date;
  const isSmartwatch = Boolean(fmt.isSmartwatch);
  const isLockscreenHd = Boolean(fmt.isLockscreenHd);

  // --------------------------------------------------------------------------
  // CASO A: ESFERA MINIMALISTA PARA SMARTWATCH AMOLED (800x800px)
  // Fondo #000000 absoluto, cruz o monograma mariano en trazo fino #D4AF37
  // --------------------------------------------------------------------------
  if (isSmartwatch) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          backgroundColor: '#000000',
          fontFamily: 'Cormorant Garamond, Cinzel, serif',
          overflow: 'hidden',
          padding: 40,
        }}
      >
        {/* Doble filete perimetral circular concéntrico en bronce #D4AF37 */}
        <div
          style={{
            position: 'absolute',
            top: 24,
            left: 24,
            right: 24,
            bottom: 24,
            borderRadius: '50%',
            border: '1px solid rgba(212,175,55,0.7)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 36,
            left: 36,
            right: 36,
            bottom: 36,
            borderRadius: '50%',
            border: '1px solid rgba(212,175,55,0.3)',
            display: 'flex',
          }}
        />

        {/* Emblema sacro central: Monograma Mariano o Cruz del Altar en trazo fino */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 20,
          }}
        >
          {isMarian ? (
            <MarianMonogram width={150} height={150} />
          ) : (
            <AltarCross width={92} height={146} />
          )}
        </div>

        {/* Nombre sagrado de la devoción */}
        <div
          style={{
            display: 'flex',
            color: '#F4F4F5',
            fontSize: 38,
            fontWeight: 600,
            lineHeight: 1.15,
            textAlign: 'center',
            maxWidth: 620,
            marginBottom: 8,
            letterSpacing: 1,
          }}
        >
          {activeTitle}
        </div>

        {/* Festividad / Fecha litúrgica en bronce */}
        <div
          style={{
            display: 'flex',
            color: '#D4AF37',
            fontSize: 20,
            letterSpacing: 4,
            textTransform: 'uppercase',
            fontWeight: 600,
            marginBottom: 16,
          }}
        >
          {dateLabel}
        </div>

        {/* Invocación concisa */}
        <div
          style={{
            display: 'flex',
            color: '#D4AF37',
            fontSize: 22,
            fontStyle: 'italic',
            letterSpacing: 2,
            opacity: 0.9,
          }}
        >
          {invocation}
        </div>

        {/* Pie editorial discreto */}
        <div
          style={{
            position: 'absolute',
            bottom: 46,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{ color: 'rgba(212,175,55,0.75)', fontSize: 13, letterSpacing: 3, textTransform: 'uppercase' }}>
            LumenPax.com • Altar Digital Católico
          </span>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // CASO B: FONDO MÓVIL ALTA DEFINICIÓN (1080x2400px - LOCKSCREEN DESPEJADO 300px)
  // O ESTAMPA DEVOCIONAL (1200x1800px) / ESTADO DE ALTAR (1080x1920px)
  // --------------------------------------------------------------------------
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        position: 'relative',
        backgroundColor: '#121214',
        backgroundImage:
          'radial-gradient(circle at 50% 35%, rgba(212,175,55,0.18), rgba(18,18,20,1) 75%)',
        fontFamily: 'Cormorant Garamond, Cinzel, serif',
        overflow: 'hidden',
      }}
    >
      {/* Capa 1: Fotografía / Retrato Sacro oficial intacto a todo color */}
      {bgDataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={bgDataUrl}
          alt=""
          width={fmt.width}
          height={fmt.height}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            // En Lockscreen HD se enfoca bajo la zona del reloj (top 320px)
            objectPosition: isLockscreenHd ? 'center 35%' : 'center top',
          }}
        />
      ) : (
        // Resplandor litúrgico central si la imagen no está cargada
        <div
          style={{
            position: 'absolute',
            top: isLockscreenHd ? '42%' : '32%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 520,
            height: 520,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid rgba(212,175,55,0.25)',
            boxShadow: '0 0 120px rgba(212,175,55,0.25)',
            backgroundColor: 'rgba(212,175,55,0.04)',
          }}
        >
          <div
            style={{
              width: 420,
              height: 420,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px dashed rgba(212,175,55,0.35)',
            }}
          >
            {isMarian ? <MarianMonogram width={160} height={160} /> : <AltarCross width={130} height={204} />}
          </div>
        </div>
      )}

      {/* Capa 2: Filtro de oscuridad litúrgica sobrio */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          backgroundColor: isLockscreenHd ? 'rgba(18,18,20,0.58)' : 'rgba(18,18,20,0.50)',
        }}
      />

      {/* Capa 3: Viñeta radial para concentrar la devoción */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          backgroundImage:
            'radial-gradient(circle at 50% 40%, rgba(18,18,20,0) 30%, rgba(18,18,20,0.92) 100%)',
        }}
      />

      {/* Capa 4: ZONA LOCKSCREEN DESPEJADA (300px superiores limpios para el reloj) */}
      {isLockscreenHd && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 320,
            display: 'flex',
            backgroundImage:
              'linear-gradient(to bottom, rgba(18,18,20,0.92) 0%, rgba(18,18,20,0.40) 80%, rgba(18,18,20,0) 100%)',
          }}
        />
      )}

      {/* Capa 5: Degradado inferior oscuro para legibilidad impecable del texto litúrgico */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: isLockscreenHd ? '60%' : fmt.isStory ? '62%' : '56%',
          display: 'flex',
          backgroundImage:
            'linear-gradient(to bottom, rgba(18,18,20,0) 0%, rgba(18,18,20,0.85) 30%, rgba(18,18,20,0.98) 100%)',
        }}
      />

      {/* Capa 6: Doble filete perimetral de 1px en bronce (#D4AF37) */}
      <div
        style={{
          position: 'absolute',
          top: 32,
          left: 32,
          right: 32,
          bottom: 32,
          display: 'flex',
          border: '1px solid rgba(212,175,55,0.75)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 44,
          right: 44,
          bottom: 44,
          display: 'flex',
          border: '1px solid rgba(212,175,55,0.30)',
        }}
      />

      {/* Estrellas litúrgicas en las esquinas interiores */}
      <div style={{ position: 'absolute', top: 50, left: 52, display: 'flex', color: '#D4AF37', fontSize: 18 }}>✦</div>
      <div style={{ position: 'absolute', top: 50, right: 52, display: 'flex', color: '#D4AF37', fontSize: 18 }}>✦</div>
      <div style={{ position: 'absolute', bottom: 50, left: 52, display: 'flex', color: '#D4AF37', fontSize: 18 }}>✦</div>
      <div style={{ position: 'absolute', bottom: 50, right: 52, display: 'flex', color: '#D4AF37', fontSize: 18 }}>✦</div>

      {/* Cabecera litúrgica superior (sólo si no es Lockscreen HD para no tapar el reloj) */}
      {!isLockscreenHd && (
        <div
          style={{
            position: 'absolute',
            top: 58,
            left: 0,
            right: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            zIndex: 10,
          }}
        >
          <div style={{ width: 44, height: 1, backgroundColor: 'rgba(212,175,55,0.45)' }} />
          <span
            style={{
              color: '#D4AF37',
              fontSize: 20,
              letterSpacing: 8,
              textTransform: 'uppercase',
              fontWeight: 600,
              textShadow: '0 2px 10px rgba(0,0,0,0.85)',
            }}
          >
            Lumen Pax
          </span>
          <div style={{ width: 44, height: 1, backgroundColor: 'rgba(212,175,55,0.45)' }} />
        </div>
      )}

      {/* Capa 7: Composición de textos y tipografía litúrgica acoplada */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          padding: `0 96px ${fmt.paddingBottom}px`,
          textAlign: 'center',
        }}
      >
        {/* Emblema sacro central: Monograma Mariano o Cruz del Altar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: isLockscreenHd ? 22 : 16,
          }}
        >
          {isMarian ? (
            <MarianMonogram width={fmt.crossWidth * 1.4} height={fmt.crossHeight * 1.1} />
          ) : (
            <AltarCross width={fmt.crossWidth} height={fmt.crossHeight} />
          )}
        </div>

        {/* Título canónico de la Devoción */}
        <div
          style={{
            display: 'flex',
            color: '#F4F4F5',
            fontSize: fmt.titleSize,
            fontWeight: 600,
            lineHeight: 1.08,
            marginBottom: 12,
            textShadow: '0 4px 20px rgba(0,0,0,0.8)',
          }}
        >
          {activeTitle}
        </div>

        {/* Fecha de festividad canónica */}
        <div
          style={{
            display: 'flex',
            color: '#D4AF37',
            fontSize: fmt.dateSize,
            letterSpacing: 6,
            textTransform: 'uppercase',
            marginBottom: isLockscreenHd ? 28 : 22,
            fontWeight: 600,
          }}
        >
          {dateLabel}
        </div>

        {/* Cuerpo litúrgico: Oración oficial o cita de meditación */}
        {clippedBody && (
          <div
            style={{
              display: 'flex',
              color: '#F4F4F5',
              fontSize: fmt.bodySize,
              fontStyle: 'italic',
              lineHeight: 1.45,
              opacity: 0.94,
              maxWidth: '92%',
              textShadow: '0 2px 10px rgba(0,0,0,0.9)',
            }}
          >
            &ldquo;{clippedBody}&rdquo;
          </div>
        )}

        {/* Invocación litúrgica (Ruega por nosotros / Ora pro nobis) */}
        <div
          style={{
            display: 'flex',
            marginTop: isLockscreenHd ? 32 : 24,
            color: '#D4AF37',
            fontSize: 34,
            fontWeight: 600,
            letterSpacing: 3,
            textShadow: '0 0 15px rgba(212,175,55,0.4)',
          }}
        >
          {invocation}
        </div>

        {/* Pie editorial discreto: LumenPax.com • Altar Digital Católico */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: isLockscreenHd ? 28 : 20,
            gap: 12,
          }}
        >
          <div style={{ width: 36, height: 1, backgroundColor: 'rgba(212,175,55,0.5)' }} />
          <span
            style={{
              color: '#D4AF37',
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: 5,
              textTransform: 'uppercase',
              textShadow: '0 0 12px rgba(212,175,55,0.3)',
            }}
          >
            LumenPax.com
          </span>
          <span style={{ color: 'rgba(212,175,55,0.5)', fontSize: 16 }}>•</span>
          <span
            style={{
              color: '#A1A1AA',
              fontSize: 16,
              letterSpacing: 3,
              textTransform: 'uppercase',
              opacity: 0.88,
            }}
          >
            Altar Digital Católico
          </span>
          <div style={{ width: 36, height: 1, backgroundColor: 'rgba(212,175,55,0.5)' }} />
        </div>
      </div>
    </div>
  );
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const idParam = searchParams.get('id');
    const dateParam = searchParams.get('date');
    const rawLocale = (searchParams.get('locale') || 'es').toLowerCase();
    const locale = (ALL_OG_LOCALES as readonly string[]).includes(rawLocale) ? rawLocale : 'es';

    const rawFormat = (
      searchParams.get('format') ||
      searchParams.get('tipo') ||
      'wallpaper'
    ).toLowerCase();
    const fmt = FORMAT_CONFIGS[rawFormat] || FORMAT_CONFIGS.wallpaper;

    // 1. Control de acceso: Verificar nivel exclusivo de Custodios y Portadores de Llaves
    // (Abierto gratuitamente durante la Edición Fundacional hasta el 31 de diciembre)
    const foundationalOpen = new Date().getFullYear() <= 2026;
    const isCustodianParam = searchParams.get('isCustodian') === 'true' || foundationalOpen;
    const tokenParam = searchParams.get('token') || searchParams.get('user_token');
    const keyParam = searchParams.get('key') || searchParams.get('custodio_key');

    let isCustodian = isCustodianParam;
    if (!isCustodian && (tokenParam || keyParam)) {
      try {
        const cust = await findCustodianByTokenOrKey(tokenParam, keyParam);
        if (cust && cust.is_active) {
          isCustodian = true;
        }
      } catch {
        // En caso de fallo transitorio en Supabase, se mantiene el chequeo estricto
      }
    }

    if (fmt.isCustodianExclusive && !isCustodian) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Este formato (Fondo Móvil HD 1080x2400 o Esfera AMOLED Smartwatch) está reservado exclusivamente para Custodios y Portadores de Llaves de LumenPax.',
        },
        { status: 403, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const rawMode = (searchParams.get('mode') || searchParams.get('modo') || '').toLowerCase();
    const isMinimal = rawMode === 'minimal' || rawMode === 'wallpaper' || fmt.isMinimal;
    const isBio = rawMode === 'biography' || rawMode === 'vida';

    const customTitle = searchParams.get('title');
    const customText = searchParams.get('text') || searchParams.get('description');
    const customSubtitle = searchParams.get('subtitle') || searchParams.get('badge');

    // 2. Resolver el santo del catálogo o devoción personalizada
    let saint = await resolveSaint(idParam, dateParam, locale);
    if (!saint && customTitle) {
      saint = {
        id: idParam || 'og-custom',
        canonical_name: customTitle,
        title: customTitle,
        feast_date: dateParam || '01-01',
        formattedDate: customSubtitle || 'Altar Litúrgico Digital',
        prayer: customText || '',
        biography: customText || '',
        patronage: customSubtitle || 'Comunión de Oración',
        image_url: searchParams.get('image_url') || '',
        category: 'Intención',
        saints_translations: [],
        language_code: locale,
      };
    } else if (saint && customTitle) {
      saint = {
        ...saint,
        title: customTitle,
        canonical_name: customTitle,
        formattedDate: customSubtitle || saint.formattedDate,
        prayer: customText || saint.prayer,
        patronage: customSubtitle || saint.patronage,
      };
    }

    if (!saint) {
      return NextResponse.json(
        { ok: false, error: 'No se encontró ninguna devoción o intención en el Santoral.' },
        { status: 404, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    // 3. Soporte para Latín ('la') o idioma litúrgico activo
    const targetLocale = (searchParams.get('lang') || locale).toLowerCase();
    let bodyText = '';
    let activeTitle = saint.title;

    if (targetLocale === 'la') {
      const latinTrans = saint.saints_translations?.find(
        (t) => t.language_code?.toLowerCase() === 'la'
      );
      if (latinTrans?.prayer) bodyText = latinTrans.prayer;
      if (latinTrans?.title) activeTitle = latinTrans.title;
    }

    if (!bodyText) {
      if (isMinimal) {
        bodyText = saint.patronage || saint.prayer || '';
      } else if (isBio) {
        bodyText = saint.biography || saint.prayer || saint.patronage || '';
      } else {
        bodyText = saint.prayer || saint.patronage || saint.biography || '';
      }
    }

    const clippedBody = clipText(bodyText, isMinimal ? 240 : fmt.maxChars);
    const invocation =
      targetLocale === 'la'
        ? INVOCATIONS.la
        : INVOCATIONS[locale] || INVOCATIONS.es;

    const isMarian =
      saint.category === 'mariana' ||
      /virgen|mar[ií]a|guadalupe|f[aá]tima|lourdes|carmen|madre de dios|mother of god|our lady|madonna/i.test(
        saint.title || saint.canonical_name || ''
      );

    // 4. Cargar imagen y fuentes
    const rawImageUrl = searchParams.get('image_url') || saint.image_url || '';
    // En el modo Smartwatch AMOLED se prioriza el fondo negro absoluto y vector sin foto
    const bgDataUrl =
      !fmt.isSmartwatch && rawImageUrl ? await toDataUrl(rawImageUrl) : null;
    const fonts = await fontsPromise;

    const element = buildDescargableElement({
      fmt,
      bgDataUrl,
      saint,
      invocation,
      clippedBody,
      isMarian,
      activeTitle,
    });

    const image = new ImageResponse(element, {
      width: fmt.width,
      height: fmt.height,
      fonts: fonts
        ? [
            { name: 'Cormorant Garamond', data: fonts[0], weight: 600, style: 'normal' },
            { name: 'Cormorant Garamond', data: fonts[1], weight: 600, style: 'normal' },
            { name: 'Cormorant Garamond', data: fonts[2], weight: 500, style: 'italic' },
          ]
        : undefined,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control':
          'public, immutable, no-transform, s-maxage=86400, stale-while-revalidate=86400',
        ...(searchParams.get('download') === '1' || searchParams.get('download') === 'true'
          ? {
              'Content-Disposition': `attachment; filename="lumen-pax-${saint.canonical_name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-+|-+$/g, '')}-${rawFormat}-${targetLocale}.png"`,
            }
          : {}),
      },
    });

    return image;
  } catch (err: unknown) {
    if ((err as { digest?: string })?.digest === 'DYNAMIC_SERVER_USAGE') {
      throw err;
    }
    console.error('[api/og/descargable] Error generando material editorial litúrgico:', err);
    return NextResponse.json(
      { ok: false, error: 'Ocurrió un error al generar la imagen descargable.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
