import { services } from "@/data/services";

// JSON-LD Schema Library for I TEC WEB
// All schemas validated against schema.org specifications

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": "https://itecweb.net/#organization",
  "name": "I TEC WEB",
  "legalName": "I TEC WEB",
  "description":
    "Agence de transformation digitale 360° à Rabat – création de sites web, développement SaaS et CRM sur mesure, marketing digital orienté ROI",
  "url": "https://itecweb.net",
  "logo": {
    "@type": "ImageObject",
    "url": "https://itecweb.net/logo.svg",
    "width": 900,
    "height": 243,
  },
  "image": "https://itecweb.net/og/home-og.jpg",
  "telephone": "+212660454557",
  "email": "support@itecweb.net",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "sales",
      "telephone": "+212660454557",
      "email": "support@itecweb.net",
      "availableLanguage": ["French", "English", "Arabic"],
      "areaServed": ["MA", "FR", "BE", "US"],
    },
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "32, Rue Ibn Abdoune, Quartier Les Orangers",
    "addressLocality": "Rabat",
    "postalCode": "10000",
    "addressCountry": "MA",
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 34.0209, "longitude": -6.8416 },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
    "opens": "09:00", "closes": "18:30",
  }],
  "priceRange": "$$",
  "currenciesAccepted": "MAD, EUR, USD",
  "areaServed": [
    { "@type": "Country", "name": "Maroc" },
    { "@type": "Country", "name": "France" },
    { "@type": "Country", "name": "Belgique" },
    { "@type": "Country", "name": "États-Unis" },
  ],
  "knowsLanguage": ["fr", "ar", "en"],
  "founder": {
    "@type": "Person",
    "name": "Ezzahraoui Ayoub",
    "jobTitle": "Fondateur & Expert en Transformation Digitale",
    "url": "https://itecweb.net/a-propos",
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services I TEC WEB",
    "itemListElement": services.map((service) => ({
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": service.title,
        "url": `https://itecweb.net/${service.slug}`,
        "description": service.metaDescription,
      },
    })),
  },
  "sameAs": [
    "https://web.facebook.com/itecwebs/",
    "https://www.instagram.com/itecwebs",
  ],
};

export const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://itecweb.net/#website",
  url: "https://itecweb.net",
  name: "I TEC WEB",
  description:
    "Agence growth et digital systems à Rabat – SEO, Google Ads, CRO, sites web premium, SaaS et CRM sur mesure.",
  publisher: {
    "@id": "https://itecweb.net/#organization",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://itecweb.net/blog?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
  inLanguage: ["fr-MA", "fr-FR", "en"],
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://itecweb.net/a-propos#person",
  name: "Ezzahraoui Ayoub",
  jobTitle: "Fondateur & Expert en Transformation Digitale",
  description:
    "Fondateur de I TEC WEB, expert en transformation digitale avec plus de 10 ans d'expérience en développement web, SaaS et marketing digital.",
  url: "https://itecweb.net/a-propos",
  worksFor: {
    "@id": "https://itecweb.net/#organization",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rabat",
    addressCountry: "MA",
  },
  sameAs: ["https://itecweb.net"],
  knowsAbout: [
    "Développement Web",
    "SaaS",
    "Marketing Digital",
    "SEO",
    "Transformation Digitale",
  ],
};

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function articleSchema(post: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  modifiedAt?: string;
  image?: string;
  author?: string;
}) {
  const imageUrl = post.image?.startsWith("http")
    ? post.image
    : post.image
      ? `https://itecweb.net${post.image}`
      : "https://itecweb.net/og/blog-og.jpg";

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `https://itecweb.net/blog/${post.slug}#article`,
    headline: post.title,
    description: post.description,
    url: `https://itecweb.net/blog/${post.slug}`,
    datePublished: post.publishedAt,
    dateModified: post.modifiedAt || post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author || "I TEC WEB Editorial Team",
      url: "https://itecweb.net/blog",
    },
    publisher: {
      "@type": "Organization",
      name: "I TEC WEB",
      logo: {
        "@type": "ImageObject",
        url: "https://itecweb.net/logo.svg",
      },
    },
    image: imageUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://itecweb.net/blog/${post.slug}`,
    },
    inLanguage: "fr-MA",
  };
}

export function serviceSchema(service: {
  name: string;
  description: string;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${service.url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: service.url,
    provider: {
      "@id": "https://itecweb.net/#organization",
    },
    areaServed: [
      { "@type": "Country", name: "Maroc" },
      { "@type": "Country", name: "France" },
      { "@type": "Country", name: "Belgique" },
    ],
    image: service.image,
    offers: {
      "@type": "Offer",
      priceCurrency: "MAD",
      availability: "https://schema.org/InStock",
    },
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://itecweb.net/contact#contact",
    url: "https://itecweb.net/contact",
    name: "Contact I TEC WEB",
    mainEntity: {
      "@id": "https://itecweb.net/#organization",
    },
    inLanguage: "fr-MA",
  };
}

export function webPageSchema({
  url,
  name,
  description,
  inLanguage = "fr-MA",
}: {
  url: string;
  name: string;
  description: string;
  inLanguage?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage,
    isPartOf: {
      "@id": "https://itecweb.net/#website",
    },
  };
}
