import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { getSiteProfile, getSiteSettings } from "@/lib/data";
import {
  absoluteUrl,
  buildOrganizationSchema,
  buildPersonSchema,
  buildWebSiteSchema,
} from "@/lib/seo";
import { JsonLdScript, MotionProvider } from "@/components/motion/MotionPrimitives";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F8FAFC",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const base = settings.canonicalUrl || "https://salmannizam.in";
  const ogImg = absoluteUrl(settings.defaultOgImage || "/opengraph-image", base);

  return {
    metadataBase: new URL(base),
    title: {
      default: settings.defaultSeoTitle,
      template: "%s | Salman Nizam",
    },
    description: settings.defaultSeoDescription,
    applicationName: settings.siteName,
    authors: [{ name: "Salman Nizam", url: base }],
    creator: "Salman Nizam",
    publisher: "Salman Nizam",
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    },
    alternates: {
      canonical: base,
    },
    verification: settings.googleSiteVerification
      ? { google: settings.googleSiteVerification }
      : undefined,
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: base,
      siteName: settings.siteName,
      title: settings.defaultSeoTitle,
      description: settings.defaultSeoDescription,
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: settings.defaultSeoTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.defaultSeoTitle,
      description: settings.defaultSeoDescription,
      images: [ogImg],
      ...(settings.twitterHandle ? { creator: settings.twitterHandle } : {}),
    },
    robots: settings.robotsIndex
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : { index: false, follow: false },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [profile, settings] = await Promise.all([getSiteProfile(), getSiteSettings()]);
  const gaId = settings.gaMeasurementId?.trim();

  const graphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonSchema(profile, settings),
      buildWebSiteSchema(settings),
      buildOrganizationSchema(profile),
    ],
  };

  const themeInitScript = `(function(){try{var t=localStorage.getItem('sn-theme');if(t==='dark'){document.documentElement.dataset.theme='dark';document.documentElement.classList.add('dark');}else{document.documentElement.dataset.theme='light';document.documentElement.classList.remove('dark');}}catch(e){}})();`;

  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${bricolage.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <JsonLdScript data={graphSchema} />
        {gaId && /^G-[A-Z0-9]+$/i.test(gaId) ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
