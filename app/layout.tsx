import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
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

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const hasValidGaMeasurementId =
  Boolean(GA_MEASUREMENT_ID) && !GA_MEASUREMENT_ID?.includes("XXXX");

export const metadata: Metadata = {
  metadataBase: new URL("https://itecweb.net"),
  title: {
    default: "Agence Web & Digitale 360° Rabat – I TEC WEB",
  },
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
    icon: [{ url: "/logo-mark.png", type: "image/png" }],
    shortcut: "/logo-mark.png",
    apple: [{ url: "/logo-mark.png", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@itecweb",
    creator: "@itecweb",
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
        {hasValidGaMeasurementId && (
          <link rel="preconnect" href="https://www.googletagmanager.com" />
        )}
        <SchemaOrg schema={localBusinessSchema} />
        <SchemaOrg schema={webSiteSchema} />
      </head>
      <body className="font-sans bg-white text-dark">
        {hasValidGaMeasurementId && GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script
              id="ga-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}', { page_path: window.location.pathname });
                `,
              }}
            />
          </>
        )}
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
