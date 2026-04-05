import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileStickyCTA from "@/components/ui/MobileStickyCTA";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import GoogleAnalyticsTracker from "@/components/analytics/GoogleAnalyticsTracker";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { localBusinessSchema, webSiteSchema } from "@/lib/schemas";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-BMVK05P873";
const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  "jA6hbq08j_BCX2mkqT56-RntDMSe_xpHABCJmGCYtEs";

export const metadata: Metadata = {
  metadataBase: new URL("https://itecweb.net"),
  title: "Agence Web & Digitale 360° Rabat – I TEC WEB",
  description:
    "I TEC WEB, agence digitale 360° à Rabat. Création de sites web, développement SaaS et CRM sur mesure, marketing digital SEO/SEA orienté ROI. Devis gratuit sous 24h.",
  openGraph: {
    siteName: "I TEC WEB",
    locale: "fr_MA",
    type: "website",
  },
  alternates: {
    canonical: "https://itecweb.net",
    languages: {
      "fr-MA": "https://itecweb.net",
      "x-default": "https://itecweb.net",
    },
  },
  icons: {
    icon: [{ url: "/logo-mark.svg", type: "image/svg+xml" }],
    shortcut: "/logo-mark.svg",
    apple: [{ url: "/logo-mark.svg", type: "image/svg+xml" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@itecweb",
    creator: "@itecweb",
  },
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  themeColor: "#1F3EFF",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${syne.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <SchemaOrg schema={localBusinessSchema} />
        <SchemaOrg schema={webSiteSchema} />
      </head>
      <body className="font-sans bg-white text-dark">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
        />
        <Script
          id="ga-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });
            `,
          }}
        />
        <GoogleAnalyticsTracker measurementId={GA_MEASUREMENT_ID} />
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="pb-24 lg:pb-0">
          {children}
        </main>
        <Footer />
        <MobileStickyCTA />
        <WhatsAppButton />
      </body>
    </html>
  );
}
