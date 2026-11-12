import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "../globals.css";
import BottomNav from "@/components/BottomNav";
import AppState from "@/components/AppState";
import AppleExperienceBanner from "@/components/AppleExperienceBanner";
import { ThemeProvider } from "@/components/ThemeProvider";
import { getDictionary } from "./dictionaries";
import { SUPPORTED_LOCALES } from "@/i18n";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const METADATA_BY_LOCALE: Record<string, { title: string; description: string }> = {
  es: {
    title: "LumenPax | Altar Litúrgico Digital",
    description: "Altar digital y devocional católico libre de algoritmos, publicidad y rastreo.",
  },
  en: {
    title: "LumenPax | Digital Liturgical Altar",
    description: "Digital altar and Catholic devotional free from algorithms, ads, and tracking.",
  },
  pt: {
    title: "LumenPax | Altar Litúrgico Digital",
    description: "Altar digital e devocionário católico livre de algoritmos, anúncios e rastreamento.",
  },
  it: {
    title: "LumenPax | Altare Liturgico Digitale",
    description: "Altare digitale e devozionale cattolico libero da algoritmi, pubblicità e tracciamento.",
  },
  fr: {
    title: "LumenPax | Autel Liturgique Numérique",
    description: "Autel numérique et dévotionnaire catholique sans algorithmes, publicités ni traçage.",
  },
  pl: {
    title: "LumenPax | Cyfrowy Ołtarz Liturgiczny",
    description: "Cyfrowy ołtarz i katolicki modlitewnik wolny od algorytmów, reklam i śledzenia.",
  },
  de: {
    title: "LumenPax | Digitaler Liturgischer Altar",
    description: "Digitaler Altar und katholisches Andachtsbuch frei von Algorithmen, Werbung und Tracking.",
  },
  tl: {
    title: "LumenPax | Digital na Altar na Liturhikal",
    description: "Digital na altar at debosyonal na Katoliko na malaya sa mga algorithm, ad, at pagsubaybay.",
  },
  ko: {
    title: "LumenPax | 디지털 전례 제대",
    description: "알고리즘, 광고 및 추적이 없는 디지털 제대와 가톨릭 기도서.",
  },
  vi: {
    title: "LumenPax | Bàn Thờ Phụng Vụ Kỹ Thuật Số",
    description: "Bàn thờ kỹ thuật số và sách kinh Công giáo không có thuật toán, quảng cáo và theo dõi.",
  },
  ml: {
    title: "LumenPax | ഡിജിറ്റൽ ആരാധനാക്രമ ബലിപീഠം",
    description: "അൽഗോരിതങ്ങൾ, പരസ്യങ്ങൾ, ട്രാക്കിംഗ് എന്നിവയില്ലാത്ത ഡിജിറ്റൽ ബലിപീഠവും കത്തോലിക്കാ ഭക്തിയും.",
  },
  id: {
    title: "LumenPax | Altar Liturgis Digital",
    description: "Altar digital dan devosional Katolik bebas dari algoritma, iklan, dan pelacakan.",
  },
  sw: {
    title: "LumenPax | Madhabahu ya Liturujia ya Kidijitali",
    description: "Madhabahu ya kidijitali na ibada ya Kikatoliki isiyo na algoriti, matangazo, na ufuatiliaji.",
  },
  hr: {
    title: "LumenPax | Digitalni Liturgijski Oltar",
    description: "Digitalni oltar i katolički molitvenik bez algoritama, oglasa i praćenja.",
  },
  ht: {
    title: "LumenPax | Lotèl Litijik Dijital",
    description: "Lotèl dijital ak liv lapriyè katolik san algoritm, piblisite, ak trasaj.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = METADATA_BY_LOCALE[locale] || METADATA_BY_LOCALE.es;

  const hreflangLanguages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    hreflangLanguages[loc] = `https://www.lumenpax.org/${loc}`;
  }
  hreflangLanguages["x-default"] = "https://www.lumenpax.org/es";

  return {
    metadataBase: new URL("https://www.lumenpax.org"),
    title: meta.title,
    description: meta.description,
    manifest: "/manifest.json",
    alternates: {
      canonical: `https://www.lumenpax.org/${locale}`,
      languages: hreflangLanguages,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `https://www.lumenpax.org/${locale}`,
      siteName: "LumenPax",
      locale: locale,
      type: "website",
      images: [
        {
          url: "/icons/icon-512.png",
          width: 512,
          height: 512,
          alt: "LumenPax — Altar Litúrgico Católico Digital",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/icons/icon-512.png"],
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    appleWebApp: {
      capable: true,
      title: "LumenPax",
      statusBarStyle: "black-translucent",
    },
    other: {
      "mobile-web-app-capable": "yes",
      "apple-mobile-web-app-capable": "yes",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#121214",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

import { getDailyLiturgy } from "@/lib/liturgy";

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [dict, liturgy] = await Promise.all([
    getDictionary(locale),
    getDailyLiturgy(locale).catch(() => null),
  ]);

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <head>
        <meta httpEquiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
        <meta httpEquiv="Pragma" content="no-cache" />
        <meta httpEquiv="Expires" content="0" />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-text-main transition-colors duration-300 pt-[env(safe-area-inset-top)]">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange={false}
        >
          <AppState />
          <AppleExperienceBanner locale={locale} />
          <BottomNav locale={locale} dict={dict.Nav || dict.nav} settingsDict={dict.Settings} liturgy={liturgy}>
            {children}
          </BottomNav>
        </ThemeProvider>
      </body>
    </html>
  );
}
