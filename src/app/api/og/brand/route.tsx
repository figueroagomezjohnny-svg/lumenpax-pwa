import { ImageResponse } from 'next/og';
import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { SUPPORTED_LOCALES, type SupportedLocale } from '@/i18n';

export const dynamic = 'force-dynamic';

const FONT_DIR = join(process.cwd(), 'assets', 'fonts');
const fontsPromise = Promise.all([
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-600-normal.woff')),
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-ext-600-normal.woff')),
  readFile(join(FONT_DIR, 'cormorant-garamond-latin-500-italic.woff')),
]).catch(() => null);

type BrandAsset = 'avatar' | 'x-header' | 'facebook-cover' | 'pinterest-cover' | 'cross-svg';

const ASSET_ALIASES: Record<string, BrandAsset> = {
  avatar: 'avatar',
  'x-header': 'x-header',
  'facebook-cover': 'facebook-cover',
  'pinterest-cover': 'pinterest-cover',
  'cross-svg': 'cross-svg',
  svg: 'cross-svg',
  cross: 'cross-svg',
};

const LOCALIZED_SUBTITLES: Record<SupportedLocale, string> = {
  es: 'Santuario Digital y Red Global de Oración Católica',
  en: 'Digital Sanctuary & Global Catholic Prayer Network',
  pt: 'Santuário Digital e Rede Global de Oração Católica',
  it: 'Santuario Digitale e Rete Globale di Preghiera Cattolica',
  fr: 'Sanctuaire Numérique et Réseau Mondial de Prière Catholique',
  de: 'Digitales Heiligtum & Globales Katholisches Gebetsnetzwerk',
  pl: 'Cyfrowe Sanktuarium i Globalna Sieć Modlitwy Katolickiej',
  hr: 'Digitalno Svetište i Globalna Katolička Molitvena Mreža',
  tl: 'Digital na Santuwaryo at Pandaigdigang Katolikong Dalanginan',
  id: 'Santuari Digital & Jaringan Doa Katolik Global',
  vi: 'Đền Thánh Số & Mạng Lưới Cầu Nguyện Công Giáo Toàn Cầu',
  ko: '디지털 성소 & 글로벌 가톨릭 기도 네트워크',
  ml: 'ഡിജിറ്റൽ ദൈവാലയവും ആഗോള കത്തോലിക്കാ പ്രാർത്ഥനാ ശൃംഖലയും',
  sw: 'Patakatifu pa Kidijitali na Mtandao wa Sala wa Kikatoliki Duniani',
  ht: 'Sanktè Dijital ak Rezo Mondyal Lapriyè Katolik',
};

const OUTER_CROSS_PATH = 'M 88 20 H 112 V 84 H 180 V 108 H 112 V 260 H 88 V 108 H 20 V 84 H 88 Z';
const INNER_CROSS_PATH = 'M 93 25 H 107 V 89 H 175 V 103 H 107 V 255 H 93 V 103 H 25 V 89 H 93 Z';

const PURE_CROSS_SVG = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280" width="200" height="280" fill="none">
  <path d="${OUTER_CROSS_PATH}" stroke="#D4AF37" stroke-width="1.75" stroke-linejoin="miter" />
  <path d="${INNER_CROSS_PATH}" stroke="#D4AF37" stroke-width="1" stroke-opacity="0.85" stroke-linejoin="miter" />
</svg>
`;

/**
 * Pure architectural Latin cross rendered with double thin #D4AF37 fillets.
 */
function ArchitecturalCross({ height }: { height: number }) {
  const width = Math.round(height * (200 / 280));
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 280"
      fill="none"
      style={{ display: 'flex', flexShrink: 0 }}
    >
      <path
        d={OUTER_CROSS_PATH}
        fill="rgba(39, 39, 42, 0.35)"
        stroke="#D4AF37"
        strokeWidth="1.75"
        strokeLinejoin="miter"
      />
      <path
        d={INNER_CROSS_PATH}
        stroke="#D4AF37"
        strokeWidth="1"
        strokeOpacity="0.85"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/**
 * Concentric double thin gold perimeter frame for editorial banner formats.
 */
function DoublePerimeterFrame({
  outerInset,
  innerInset,
}: {
  outerInset: number;
  innerInset: number;
}) {
  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: outerInset,
          left: outerInset,
          right: outerInset,
          bottom: outerInset,
          display: 'flex',
          border: '1px solid rgba(212,175,55,0.35)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: innerInset,
          left: innerInset,
          right: innerInset,
          bottom: innerInset,
          display: 'flex',
          border: '1px solid rgba(212,175,55,0.35)',
        }}
      />
    </>
  );
}

/**
 * Compute fluid subtitle font sizing and line height across all 15 scripts
 * to prevent overflow or diacritic/ligature clipping in ml, ko, vi, and de.
 */
function getSubtitleTypography(
  subtitle: string,
  locale: SupportedLocale,
  baseSize: number
): { fontSize: number; lineHeight: number; letterSpacing: number } {
  const longestWord = subtitle
    .trim()
    .split(/\s+/)
    .reduce((max, word) => Math.max(max, word.length), 0);

  let scale = 1;
  if (locale === 'ml') {
    scale = 0.78;
  } else if (locale === 'ko') {
    scale = 0.88;
  } else if (locale === 'vi') {
    scale = 0.88;
  } else if (locale === 'de') {
    scale = 0.9;
  }

  if (subtitle.length > 58) {
    scale *= 0.92;
  }
  if (longestWord > 15) {
    scale *= 0.92;
  }

  const lineHeight =
    locale === 'ml'
      ? 1.48
      : locale === 'vi'
        ? 1.44
        : locale === 'ko'
          ? 1.42
          : 1.32;

  const letterSpacing =
    locale === 'ml' || locale === 'ko'
      ? 0
      : locale === 'vi'
        ? 0.4
        : 0.8;

  return {
    fontSize: Math.max(18, Math.round(baseSize * scale)),
    lineHeight,
    letterSpacing,
  };
}

function getBrandElement(asset: Exclude<BrandAsset, 'cross-svg'>, locale: SupportedLocale, hasFonts: boolean) {
  const subtitle = LOCALIZED_SUBTITLES[locale] || LOCALIZED_SUBTITLES.es;
  const fontFamily = hasFonts ? 'Cormorant Garamond, sans-serif, serif' : 'sans-serif, serif';
  const sansFallback = 'sans-serif, serif';

  if (asset === 'avatar') {
    return (
      <div
        style={{
          width: 1080,
          height: 1080,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#121214',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            backgroundImage:
              'radial-gradient(circle at 50% 25%, rgba(212,175,55,0.12) 0%, rgba(18,18,20,0) 72%)',
          }}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <ArchitecturalCross height={605} />
        </div>
      </div>
    );
  }

  if (asset === 'x-header') {
    const subTypo = getSubtitleTypography(subtitle, locale, 28);
    return (
      <div
        style={{
          width: 1500,
          height: 500,
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#121214',
          position: 'relative',
          overflow: 'hidden',
          fontFamily,
          paddingLeft: 430,
          paddingRight: 72,
          paddingTop: 48,
          paddingBottom: 48,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            backgroundImage:
              'radial-gradient(circle at 68% 42%, rgba(212,175,55,0.09) 0%, rgba(18,18,20,0) 70%)',
          }}
        />
        <DoublePerimeterFrame outerInset={20} innerInset={28} />

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
            width: '100%',
            gap: 44,
            zIndex: 10,
          }}
        >
          <ArchitecturalCross height={210} />

          <div
            style={{
              width: 1,
              height: 170,
              display: 'flex',
              backgroundColor: 'rgba(212,175,55,0.35)',
              flexShrink: 0,
            }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              flex: 1,
              minWidth: 0,
              gap: 12,
            }}
          >
            <div
              style={{
                display: 'flex',
                color: '#F4F4F5',
                fontSize: 82,
                fontWeight: 600,
                lineHeight: 1.08,
                letterSpacing: 2,
              }}
            >
              LumenPax
            </div>

            <div
              style={{
                display: 'flex',
                color: '#E4E4E7',
                fontSize: subTypo.fontSize,
                lineHeight: subTypo.lineHeight,
                letterSpacing: subTypo.letterSpacing,
                fontWeight: 500,
                maxWidth: '100%',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
              }}
            >
              {subtitle}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                marginTop: 4,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 1,
                  display: 'flex',
                  backgroundColor: '#27272A',
                }}
              />
              <span
                style={{
                  color: '#D4AF37',
                  fontSize: 19,
                  fontFamily: sansFallback,
                  fontWeight: 600,
                  letterSpacing: 3.5,
                }}
              >
                www.lumenpax.org
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (asset === 'facebook-cover') {
    const subTypo = getSubtitleTypography(subtitle, locale, 30);
    return (
      <div
        style={{
          width: 1640,
          height: 624,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#121214',
          position: 'relative',
          overflow: 'hidden',
          fontFamily,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            backgroundImage:
              'radial-gradient(circle at 50% 35%, rgba(212,175,55,0.1) 0%, rgba(18,18,20,0) 70%)',
          }}
        />
        <DoublePerimeterFrame outerInset={22} innerInset={32} />

        {/* 1200px central safe zone to avoid mobile edge cropping */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            maxWidth: 1120,
            paddingLeft: 40,
            paddingRight: 40,
            zIndex: 10,
            gap: 14,
          }}
        >
          <ArchitecturalCross height={164} />

          <div
            style={{
              display: 'flex',
              color: '#F4F4F5',
              fontSize: 78,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: 2.5,
            }}
          >
            LumenPax
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div style={{ width: 64, height: 1, display: 'flex', backgroundColor: '#27272A' }} />
            <div
              style={{
                width: 6,
                height: 6,
                display: 'flex',
                borderRadius: 9999,
                backgroundColor: '#D4AF37',
              }}
            />
            <div style={{ width: 64, height: 1, display: 'flex', backgroundColor: '#27272A' }} />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              textAlign: 'center',
              color: '#E4E4E7',
              fontSize: subTypo.fontSize,
              lineHeight: subTypo.lineHeight,
              letterSpacing: subTypo.letterSpacing,
              fontWeight: 500,
              maxWidth: 1040,
              wordBreak: 'break-word',
              overflowWrap: 'break-word',
            }}
          >
            {subtitle}
          </div>

          <div
            style={{
              display: 'flex',
              color: '#D4AF37',
              fontSize: 20,
              fontFamily: sansFallback,
              fontWeight: 600,
              letterSpacing: 4,
              marginTop: 4,
            }}
          >
            www.lumenpax.org
          </div>
        </div>
      </div>
    );
  }

  // pinterest-cover (1600x900)
  const subTypo = getSubtitleTypography(subtitle, locale, 36);
  return (
    <div
      style={{
        width: 1600,
        height: 900,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#121214',
        position: 'relative',
        overflow: 'hidden',
        fontFamily,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          backgroundImage:
            'radial-gradient(circle at 50% 34%, rgba(212,175,55,0.1) 0%, rgba(18,18,20,0) 70%)',
        }}
      />
      <DoublePerimeterFrame outerInset={32} innerInset={44} />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          maxWidth: 1280,
          paddingLeft: 80,
          paddingRight: 80,
          zIndex: 10,
          gap: 20,
        }}
      >
        <ArchitecturalCross height={240} />

        <div
          style={{
            display: 'flex',
            color: '#F4F4F5',
            fontSize: 106,
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: 3,
          }}
        >
          LumenPax
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div style={{ width: 90, height: 1, display: 'flex', backgroundColor: '#27272A' }} />
          <div
            style={{
              width: 7,
              height: 7,
              display: 'flex',
              borderRadius: 9999,
              backgroundColor: '#D4AF37',
            }}
          />
          <div style={{ width: 90, height: 1, display: 'flex', backgroundColor: '#27272A' }} />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            textAlign: 'center',
            color: '#E4E4E7',
            fontSize: subTypo.fontSize,
            lineHeight: subTypo.lineHeight,
            letterSpacing: subTypo.letterSpacing,
            fontWeight: 500,
            maxWidth: 1120,
            wordBreak: 'break-word',
            overflowWrap: 'break-word',
          }}
        >
          {subtitle}
        </div>

        <div
          style={{
            display: 'flex',
            color: '#D4AF37',
            fontSize: 24,
            fontFamily: sansFallback,
            fontWeight: 600,
            letterSpacing: 4.5,
            marginTop: 6,
          }}
        >
          www.lumenpax.org
        </div>
      </div>
    </div>
  );
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const rawAsset = (searchParams.get('asset') || 'avatar').toLowerCase();
    const asset: BrandAsset = ASSET_ALIASES[rawAsset] || 'avatar';

    const rawLocale = (searchParams.get('locale') || 'es').toLowerCase();
    const locale: SupportedLocale = (SUPPORTED_LOCALES as readonly string[]).includes(rawLocale)
      ? (rawLocale as SupportedLocale)
      : 'es';

    const isDownload =
      searchParams.get('download') === '1' || searchParams.get('download') === 'true';

    if (asset === 'cross-svg') {
      const disposition = isDownload
        ? 'attachment; filename="lumenpax-cross.svg"'
        : 'inline; filename="lumenpax-cross.svg"';

      return new NextResponse(PURE_CROSS_SVG, {
        status: 200,
        headers: {
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Content-Disposition': disposition,
          'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        },
      });
    }

    const fontData = await fontsPromise;

    const dimensions: Record<Exclude<BrandAsset, 'cross-svg'>, { width: number; height: number }> = {
      avatar: { width: 1080, height: 1080 },
      'x-header': { width: 1500, height: 500 },
      'facebook-cover': { width: 1640, height: 624 },
      'pinterest-cover': { width: 1600, height: 900 },
    };

    const filenames: Record<Exclude<BrandAsset, 'cross-svg'>, string> = {
      avatar: 'lumenpax-avatar-1080x1080.png',
      'x-header': `lumenpax-x-header-1500x500-${locale}.png`,
      'facebook-cover': `lumenpax-facebook-cover-1640x624-${locale}.png`,
      'pinterest-cover': `lumenpax-pinterest-cover-1600x900-${locale}.png`,
    };

    const { width, height } = dimensions[asset];
    const filename = filenames[asset];

    return new ImageResponse(getBrandElement(asset, locale, Boolean(fontData)), {
      width,
      height,
      fonts: fontData
        ? [
            { name: 'Cormorant Garamond', data: fontData[0], weight: 600, style: 'normal' },
            { name: 'Cormorant Garamond', data: fontData[1], weight: 600, style: 'normal' },
            { name: 'Cormorant Garamond', data: fontData[2], weight: 500, style: 'italic' },
          ]
        : undefined,
      headers: {
        'Content-Type': 'image/png',
        'Access-Control-Allow-Origin': '*',
        ...(isDownload
          ? {
              'Content-Disposition': `attachment; filename="${filename}"`,
              'Cache-Control': 'no-store, max-age=0',
            }
          : {
              'Cache-Control': 'public, max-age=86400, s-maxage=86400',
            }),
      },
    });
  } catch (err) {
    console.error('[api/og/brand] Error generando activo visual de marca; retornando Fallback Sacro HTTP 200:', err);
    return new ImageResponse(getBrandElement('avatar', 'es', false), {
      width: 1080,
      height: 1080,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=3600',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }
}
