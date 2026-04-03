import type { Metadata } from "next";

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://itecweb.net").replace(/\/+$/, "");
const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  "jA6hbq08j_BCX2mkqT56-RntDMSe_xpHABCJmGCYtEs";

interface GenerateMetadataOptions {
  title: string;
  description: string;
  keywords?: string[];
  slug?: string;
  ogImage?: string;
  ogImageAlt?: string;
  locale?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  alternateLanguages?: Record<string, string>;
}

export function generatePageMetadata({
  title,
  description,
  keywords = [],
  slug = "",
  ogImage = "/og/home-og.jpg",
  ogImageAlt,
  locale = "fr_MA",
  type = "website",
  noIndex = false,
  alternateLanguages,
}: GenerateMetadataOptions): Metadata {
  const normalizedSlug = slug.replace(/^\/+/, "");
  const canonicalUrl = normalizedSlug ? `${BASE_URL}/${normalizedSlug}` : BASE_URL;
  const defaultAlternates = {
    "fr-MA": canonicalUrl,
    "fr-FR": canonicalUrl,
    "fr-BE": canonicalUrl,
    "x-default": canonicalUrl,
  };

  const metadata: Metadata = {
    title,
    description,
    keywords: [
      ...keywords,
      "agence web Rabat",
      "agence digitale Maroc",
      "I TEC WEB",
    ],
    authors: [
      {
        name: "Ezzahraoui Ayoub",
        url: `${BASE_URL}/a-propos`,
      },
    ],
    creator: "I TEC WEB",
    publisher: "I TEC WEB",
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true },
        },
    alternates: {
      canonical: canonicalUrl,
      languages: alternateLanguages || defaultAlternates,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "I TEC WEB",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogImageAlt || `${title} – I TEC WEB Agence Digitale Rabat`,
        },
      ],
      locale,
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      site: "@itecweb",
      creator: "@itecweb",
    },
    category: "technology",
  };

  if (GOOGLE_SITE_VERIFICATION) {
    metadata.verification = {
      google: GOOGLE_SITE_VERIFICATION,
    };
  }

  return metadata;
}
