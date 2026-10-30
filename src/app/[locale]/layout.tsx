import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "../globals.css";
import BottomNav from "@/components/BottomNav";
import AppState from "@/components/AppState";
import AppleExperienceBanner from "@/components/AppleExperienceBanner";
import { ThemeProvider } from "@/components/ThemeProvider";
import { getDictionary } from "./dictionaries";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LumenPax | Altar Litúrgico Digital",
  description: "Altar digital y devocional católico libre de algoritmos, publicidad y rastreo.",
  manifest: "/manifest.json",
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
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#121214",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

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
      <head />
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
