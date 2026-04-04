export interface SanityImage {
  asset?: {
    _ref?: string;
    url?: string;
  };
  alt?: string;
  caption?: string;
}

export interface SanityFaqItem {
  question: string;
  answer: string;
}

export interface SanityPost {
  _id: string;
  title: string;
  h1?: string;
  slug: string;
  excerpt: string;
  author: string;
  category: string;
  tags?: string[];
  readingTime?: number;
  featured?: boolean;
  publishedAt: string;
  updatedAt?: string;
  mainImage?: SanityImage;
  body?: unknown[];
  faq?: SanityFaqItem[];
  cta?: {
    title?: string;
    text?: string;
    primaryLabel?: string;
    primaryHref?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  };
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    noIndex?: boolean;
    ogImage?: SanityImage;
  };
}
