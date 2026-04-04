import { blogPosts as localPosts } from "@/data/blog-posts";
import { sanityFetch } from "@/lib/sanity/client";
import {
  SANITY_POST_BY_SLUG_QUERY,
  SANITY_POST_SLUGS_QUERY,
  SANITY_POSTS_QUERY,
} from "@/lib/sanity/queries";
import type { SanityFaqItem, SanityImage, SanityPost } from "@/lib/sanity/types";

export interface ManagedBlogPost {
  id: string;
  slug: string;
  title: string;
  h1: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  modifiedAt?: string;
  category: string;
  tags: string[];
  readingTime: number;
  image?: string;
  featured?: boolean;
  source: "local" | "sanity";
  body?: unknown[];
  mainImage?: SanityImage;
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

function mapSanityPost(post: SanityPost): ManagedBlogPost {
  return {
    id: post._id,
    slug: post.slug,
    title: post.title,
    h1: post.h1 || post.title,
    excerpt: post.excerpt,
    author: post.author || "I TEC WEB",
    publishedAt: post.publishedAt,
    modifiedAt: post.updatedAt,
    category: post.category || "SEO & Marketing",
    tags: post.tags || [],
    readingTime: post.readingTime || 8,
    image: undefined,
    featured: Boolean(post.featured),
    source: "sanity",
    body: post.body,
    mainImage: post.mainImage,
    faq: post.faq,
    cta: post.cta,
    seo: post.seo,
  };
}

function mapLocalPost(post: (typeof localPosts)[number]): ManagedBlogPost {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    h1: post.h1,
    excerpt: post.excerpt,
    author: post.author,
    publishedAt: post.publishedAt,
    modifiedAt: post.modifiedAt,
    category: post.category,
    tags: post.tags,
    readingTime: post.readingTime,
    image: post.image,
    featured: post.featured,
    source: "local",
  };
}

function sortByDateDesc(posts: ManagedBlogPost[]) {
  return [...posts].sort(
    (a, b) =>
      new Date(b.modifiedAt || b.publishedAt).getTime() -
      new Date(a.modifiedAt || a.publishedAt).getTime(),
  );
}

export async function getSanityPosts(): Promise<ManagedBlogPost[]> {
  const data = await sanityFetch<SanityPost[]>(SANITY_POSTS_QUERY);
  if (!data) return [];
  return data.map(mapSanityPost);
}

export async function getAllBlogPosts(): Promise<ManagedBlogPost[]> {
  const [sanity, local] = await Promise.all([
    getSanityPosts(),
    Promise.resolve(localPosts.map(mapLocalPost)),
  ]);

  const sanitySlugs = new Set(sanity.map((post) => post.slug));
  const merged = [...sanity, ...local.filter((post) => !sanitySlugs.has(post.slug))];

  return sortByDateDesc(merged);
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<ManagedBlogPost | null> {
  const sanityPost = await sanityFetch<SanityPost>(SANITY_POST_BY_SLUG_QUERY, { slug });
  if (sanityPost) return mapSanityPost(sanityPost);

  const localPost = localPosts.find((post) => post.slug === slug);
  return localPost ? mapLocalPost(localPost) : null;
}

export async function getBlogSlugs(): Promise<string[]> {
  const sanitySlugs = await sanityFetch<Array<{ slug: string }>>(SANITY_POST_SLUGS_QUERY);
  const localSlugs = localPosts.map((post) => post.slug);

  const merged = new Set([
    ...(sanitySlugs || []).map((item) => item.slug),
    ...localSlugs,
  ]);

  return Array.from(merged);
}
