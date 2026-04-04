import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { getAllBlogPosts } from "@/lib/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const blogPosts = await getAllBlogPosts();

  const staticPagesBase = [
    { url: "https://itecweb.net", changeFrequency: "weekly", priority: 1.0 },
    { url: "https://itecweb.net/services", priority: 0.95 },
    { url: "https://itecweb.net/audit-seo-maroc", priority: 0.9 },
    { url: "https://itecweb.net/seo-local-rabat", priority: 0.9 },
    { url: "https://itecweb.net/seo-technique-maroc", priority: 0.9 },
    { url: "https://itecweb.net/netlinking-maroc", priority: 0.85 },
    { url: "https://itecweb.net/landing-pages-cro-maroc", priority: 0.85 },
    { url: "https://itecweb.net/geo-aeo-maroc", priority: 0.85 },
    { url: "https://itecweb.net/agence-web-rabat", priority: 1.0 },
    { url: "https://itecweb.net/creation-site-web-rabat", priority: 0.9 },
    { url: "https://itecweb.net/developpement-saas-maroc", priority: 0.9 },
    { url: "https://itecweb.net/crm-sur-mesure-maroc", priority: 0.9 },
    { url: "https://itecweb.net/agence-seo-rabat", priority: 0.9 },
    { url: "https://itecweb.net/agence-google-ads-maroc", priority: 0.8 },
    { url: "https://itecweb.net/design-graphique-rabat", priority: 0.8 },
    { url: "https://itecweb.net/agence-web-entreprises-france", priority: 0.8 },
    { url: "https://itecweb.net/en/digital-agency-rabat-morocco", priority: 0.8 },
    { url: "https://itecweb.net/en/saas-development-morocco", priority: 0.7 },
    { url: "https://itecweb.net/realisations", priority: 0.8 },
    { url: "https://itecweb.net/a-propos", priority: 0.7 },
    { url: "https://itecweb.net/blog", priority: 0.7 },
    { url: "https://itecweb.net/contact", priority: 0.9 },
    { url: "https://itecweb.net/faq-agence-web-rabat", priority: 0.6 },
    { url: "https://itecweb.net/agence-web-agdal-rabat", priority: 0.6 },
    { url: "https://itecweb.net/agence-web-hay-riad-rabat", priority: 0.6 },
    { url: "https://itecweb.net/agence-web-sale", priority: 0.6 },
    { url: "https://itecweb.net/agence-web-temara", priority: 0.6 },
    { url: "https://itecweb.net/mentions-legales", priority: 0.4 },
    { url: "https://itecweb.net/politique-de-confidentialite", priority: 0.4 },
    { url: "https://itecweb.net/cgu", priority: 0.4 },
    { url: "https://itecweb.net/ai-policy", priority: 0.5 },
  ] satisfies Array<Omit<MetadataRoute.Sitemap[number], "lastModified">>;

  const staticPages: MetadataRoute.Sitemap = staticPagesBase.map((page) => ({
    lastModified: now,
    changeFrequency: page.changeFrequency ?? "monthly",
    ...page,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `https://itecweb.net/blog/${post.slug}`,
    lastModified: new Date(post.modifiedAt ?? post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const caseEntries: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: `https://itecweb.net/realisations/${study.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...blogEntries, ...caseEntries];
}
