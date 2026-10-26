import { ImageResponse } from 'next/og';
import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getSaintById, getSaintsCatalog, getTodayMMDD, type SaintRecord } from '@/lib/saints';

/**
 * GET /api/og/descargable
 *
 * Endpoint dinámico para generar fondos de pantalla y estados diarios litúrgicos
 * a partir de las imágenes y devociones del Santoral.
 *
 * Parámetros soportados:
 *  - `id`: UUID del santo o slug canónico (ej. 'san-judas-tadeo').
 *          Si se omite o es 'today' | 'daily', resuelve automáticamente el santo del día.
 *  - `date`: Fecha de festividad en formato 'MM-DD' (ej. '10-28').
 *  - `locale`: Idioma del texto litúrgico ('es' | 'en' | 'pt' | 'it' | 'fr' | 'pl' | 'la'). Por defecto: 'es'.
 *  - `format`: Formato y resolución de salida:
 *              • 'story' | 'estado'     → 1080×2400 (Estados de WhatsApp / Instagram Stories / 9:20)
 *              • 'wallpaper' | 'fondo'  → 1080×1920 (Fondo de pantalla móvil / Bloqueo / 9:16)
 *              • 'estampa' | 'tarjeta'  → 1080×1620 (Estampa devocional clásica 2:3)
 *              • 'square' | 'post'      → 1080×1080 (Publicación cuadrada 1:1)
 *  - `mode`: Modo de acople de texto:
 *            • 'prayer' (defecto) → Oración litúrgica oficial
 *            • 'biography'        → Relato biográfico / semblanza
 *            • 'minimal'          → Modo fondo de pantalla (patronazgo corto, sin saturar la pantalla)
 *  - `image_url`: Sobrescritura de URL de imagen para previsualización directa desde el panel admin.
 *  - `download`: '1' o 'true' para forzar descarga directa con cabecera Content-Disposition.
 */

export const dynamic = 'force-dynamic';
export const revalidate = 86400;

const FONT_DIR = join(process.cwd(), 'assets', 'fonts');
const fontsPromise = Promise.all([
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-600-normal.woff')),
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-ext-600-normal.woff')),
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-500-italic.woff')),
]).catch(() => null);

import { SUPPORTED_LOCALES, type LiturgicalLocale } from '@/i18n';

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
}

const FORMAT_CONFIGS: Record<string, FormatConfig> = {
  story: { width: 1080, height: 2400, maxChars: 520, titleSize: 92, dateSize: 36, bodySize: 44, crossWidth: 64, crossHeight: 100, isStory: true, isMinimal: false, paddingBottom: 180 },
  estado: { width: 1080, height: 2400, maxChars: 520, titleSize: 92, dateSize: 36, bodySize: 44, crossWidth: 64, crossHeight: 100, isStory: true, isMinimal: false, paddingBottom: 180 },
  wallpaper: { width: 1080, height: 1920, maxChars: 380, titleSize: 84, dateSize: 34, bodySize: 38, crossWidth: 58, crossHeight: 90, isStory: false, isMinimal: true, paddingBottom: 140 },
  fondo: { width: 1080, height: 1920, maxChars: 380, titleSize: 84, dateSize: 34, bodySize: 38, crossWidth: 58, crossHeight: 90, isStory: false, isMinimal: true, paddingBottom: 140 },
  estampa: { width: 1080, height: 1620, maxChars: 620, titleSize: 82, dateSize: 34, bodySize: 38, crossWidth: 52, crossHeight: 82, isStory: false, isMinimal: false, paddingBottom: 130 },
  tarjeta: { width: 1080, height: 1620, maxChars: 620, titleSize: 82, dateSize: 34, bodySize: 38, crossWidth: 52, crossHeight: 82, isStory: false, isMinimal: false, paddingBottom: 130 },
  square: { width: 1080, height: 1080, maxChars: 300, titleSize: 70, dateSize: 30, bodySize: 32, crossWidth: 42, crossHeight: 66, isStory: false, isMinimal: false, paddingBottom: 90 },
  post: { width: 1080, height: 1080, maxChars: 300, titleSize: 70, dateSize: 30, bodySize: 32, crossWidth: 42, crossHeight: 66, isStory: false, isMinimal: false, paddingBottom: 90 },
  og: { width: 1200, height: 630, maxChars: 240, titleSize: 62, dateSize: 26, bodySize: 30, crossWidth: 42, crossHeight: 66, isStory: false, isMinimal: false, paddingBottom: 50 },
};

/**
 * Cruz canónica de nuestro altar litúrgico (Lumen Pax)
 * Reproducción vectorial fidedigna del crucifijo de AltarClient.tsx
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
      <rect x="33" y="0" width="4" height="110" rx="1" fill="#3D3734" stroke="#D4AF37" strokeWidth="0.6" />

      {/* Madero horizontal */}
      <rect x="15" y="25" width="40" height="4" rx="1" fill="#3D3734" stroke="#D4AF37" strokeWidth="0.6" />

      {/* Nimbo / Aureola sagrada */}
      <circle cx="35" cy="27" r="14" stroke="#D4AF37" strokeWidth="0.8" strokeOpacity="0.85" />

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

const INVOCATIONS: Record<string, string> = {
  es: 'Ruega por nosotros',
  en: 'Pray for us',
  pt: 'Rogai por nós',
  it: 'Prega per noi',
  fr: 'Priez pour nous',
  pl: 'Módl się za nami',
  de: 'Bitte für uns',
  tl: 'Ipanalangin mo kami',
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
    if (!['image/jpeg', 'image/png', 'image/gif'].includes(type)) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.byteLength > 7 * 1024 * 1024) return null;
    return `data:${type};base64,${buf.toString('base64')}`;
  } catch {
    return null;
  }
}

/**
 * Resuelve el santo a representar: por ID explícito o por la festividad del día
 */
async function resolveSaint(
  idParam: string | null,
  dateParam: string | null,
  locale: string
): Promise<SaintRecord | null> {
  const cleanId = (idParam || '').trim();

  // 1. Si se especificó un ID explícito (y no es 'today' o 'daily')
  if (cleanId && cleanId !== 'today' && cleanId !== 'daily') {
    const byId = await getSaintById(cleanId, locale);
    if (byId) return byId;
  }

  // 2. Si no se especificó ID, resolver santo del día del catálogo
  const catalog = await getSaintsCatalog(locale);
  if (!catalog || catalog.length === 0) return null;

  const targetDate = dateParam && /^\d{2}-\d{2}$/.test(dateParam) ? dateParam : getTodayMMDD();

  // Coincidencia exacta de fecha
  const exact = catalog.find((s) => s.feast_date === targetDate);
  if (exact) return exact;

  // Próxima festividad en el calendario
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
}

function buildDescargableElement({
  fmt,
  bgDataUrl,
  saint,
  invocation,
  clippedBody,
}: DescargableElementProps) {
  const dateLabel = saint.formattedDate || saint.feast_date;
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        position: 'relative',
        backgroundColor: '#121214',
        backgroundImage:
          'radial-gradient(circle at 50% 30%, rgba(212,175,55,0.24), rgba(18,18,20,1) 70%)',
        fontFamily: 'Cormorant Garamond',
        overflow: 'hidden',
      }}
    >
          {/* Capa 1: Fotografía / Retrato Sacro (si está disponible) */}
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
              }}
            />
          ) : (
            // Halo místico central si la imagen no está presente o se degrada
            <div
              style={{
                position: 'absolute',
                top: fmt.isStory ? '28%' : '25%',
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
                <AltarCross width={130} height={204} />
              </div>
            </div>
          )}

          {/* Capa 2: Filtro de oscuridad litúrgica establecido */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              backgroundColor: 'rgba(18,18,20,0.52)',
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

          {/* Capa 4: Degradado inferior oscuro para legibilidad impecable del texto litúrgico */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: fmt.isStory ? '62%' : '56%',
              display: 'flex',
              backgroundImage: 'linear-gradient(to bottom, rgba(18,18,20,0) 0%, rgba(18,18,20,0.85) 30%, rgba(18,18,20,0.98) 100%)',
            }}
          />

          {/* Capa 5: Doble marco litúrgico de oro (#D4AF37) */}
          <div
            style={{
              position: 'absolute',
              top: 36,
              left: 36,
              right: 36,
              bottom: 36,
              display: 'flex',
              border: '2px solid rgba(212,175,55,0.45)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 48,
              left: 48,
              right: 48,
              bottom: 48,
              display: 'flex',
              border: '1px solid rgba(212,175,55,0.20)',
            }}
          />

          {/* Estrellas litúrgicas en las esquinas interiores */}
          <div style={{ position: 'absolute', top: 54, left: 58, display: 'flex', color: '#D4AF37', fontSize: 20 }}>✦</div>
          <div style={{ position: 'absolute', top: 54, right: 58, display: 'flex', color: '#D4AF37', fontSize: 20 }}>✦</div>
          <div style={{ position: 'absolute', bottom: 54, left: 58, display: 'flex', color: '#D4AF37', fontSize: 20 }}>✦</div>
          <div style={{ position: 'absolute', bottom: 54, right: 58, display: 'flex', color: '#D4AF37', fontSize: 20 }}>✦</div>

          {/* Cabecera litúrgica superior: Sello canónico Lumen Pax */}
          <div
            style={{
              position: 'absolute',
              top: fmt.isStory ? 76 : (fmt.height <= 1080 ? 52 : 62),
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
                fontSize: 22,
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

          {/* Capa 6: Tipografía y textos litúrgicos acoplados */}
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
            {/* Emblema sacro central: Cruz de nuestro altar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: fmt.isStory ? 24 : 16,
              }}
            >
              <AltarCross width={fmt.crossWidth} height={fmt.crossHeight} />
            </div>

            {/* Título de la Devoción */}
            <div
              style={{
                display: 'flex',
                color: '#F4F4F5',
                fontSize: fmt.titleSize,
                fontWeight: 600,
                lineHeight: 1.08,
                marginBottom: 16,
                textShadow: '0 4px 20px rgba(0,0,0,0.8)',
              }}
            >
              {saint.title}
            </div>

            {/* Fecha de festividad canónica */}
            <div
              style={{
                display: 'flex',
                color: '#D4AF37',
                fontSize: fmt.dateSize,
                letterSpacing: 6,
                textTransform: 'uppercase',
                marginBottom: fmt.isStory ? 36 : 28,
                fontWeight: 600,
              }}
            >
              {dateLabel}
            </div>

            {/* Cuerpo litúrgico: Oración / Semblanza */}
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

            {/* Invocación e intercesión (Ruega por nosotros) */}
            <div
              style={{
                display: 'flex',
                marginTop: fmt.isStory ? 44 : 32,
                color: '#D4AF37',
                fontSize: 38,
                fontWeight: 600,
                letterSpacing: 3,
                textShadow: '0 0 15px rgba(212,175,55,0.4)',
              }}
            >
              {invocation}
            </div>

            {/* Pie canónico de Lumen Pax */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: fmt.isStory ? 26 : 18,
                gap: 12,
              }}
            >
              <div style={{ width: 32, height: 1, backgroundColor: 'rgba(212,175,55,0.45)' }} />
              <span
                style={{
                  color: '#D4AF37',
                  fontSize: fmt.isStory ? 24 : 20,
                  fontWeight: 600,
                  letterSpacing: 6,
                  textTransform: 'uppercase',
                  textShadow: '0 0 12px rgba(212,175,55,0.3)',
                }}
              >
                Lumen Pax
              </span>
              <span style={{ color: 'rgba(212,175,55,0.5)', fontSize: 16 }}>·</span>
              <span
                style={{
                  color: '#A1A1AA',
                  fontSize: fmt.isStory ? 20 : 17,
                  letterSpacing: 4,
                  textTransform: 'uppercase',
                  opacity: 0.85,
                }}
              >
                Altar Litúrgico Digital
              </span>
              <div style={{ width: 32, height: 1, backgroundColor: 'rgba(212,175,55,0.45)' }} />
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

    const rawFormat = (searchParams.get('format') || searchParams.get('tipo') || 'story').toLowerCase();
    const fmt = FORMAT_CONFIGS[rawFormat] || FORMAT_CONFIGS.story;

    const rawMode = (searchParams.get('mode') || searchParams.get('modo') || '').toLowerCase();
    const isMinimal = rawMode === 'minimal' || rawMode === 'wallpaper' || fmt.isMinimal;
    const isBio = rawMode === 'biography' || rawMode === 'vida';

    const customTitle = searchParams.get('title');
    const customText = searchParams.get('text') || searchParams.get('description');
    const customSubtitle = searchParams.get('subtitle') || searchParams.get('badge');

    // 1. Resolver el santo del catálogo o construir devoción/intención personalizada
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

    // 2. Cargar imagen y fuentes
    const rawImageUrl = searchParams.get('image_url') || saint.image_url || '';
    const bgDataUrl = rawImageUrl ? await toDataUrl(rawImageUrl) : null;
    const fonts = await fontsPromise;

    // 3. Seleccionar texto litúrgico
    let bodyText = '';
    if (isMinimal) {
      bodyText = saint.patronage || saint.prayer || '';
    } else if (isBio) {
      bodyText = saint.biography || saint.prayer || saint.patronage || '';
    } else {
      bodyText = saint.prayer || saint.patronage || saint.biography || '';
    }
    const clippedBody = clipText(bodyText, isMinimal ? 220 : fmt.maxChars);
    const invocation = INVOCATIONS[locale] || INVOCATIONS.es;

    const element = buildDescargableElement({
      fmt,
      bgDataUrl,
      saint,
      invocation,
      clippedBody,
    });

    const image = new ImageResponse(
      element,
      {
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
          'Cache-Control': 'public, immutable, no-transform, s-maxage=86400, stale-while-revalidate=86400',
          ...(searchParams.get('download') === '1' || searchParams.get('download') === 'true'
            ? {
                'Content-Disposition': `attachment; filename="lumen-pax-${saint.canonical_name
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-+|-+$/g, '')}-${rawFormat}-${locale}.png"`,
              }
            : {}),
        },
      }
    );

    return image;
  } catch (err: unknown) {
    if ((err as { digest?: string })?.digest === 'DYNAMIC_SERVER_USAGE') {
      throw err;
    }
    console.error('[api/og/descargable] Error generando material descargable:', err);
    return NextResponse.json(
      { ok: false, error: 'Ocurrió un error al generar la imagen descargable.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
