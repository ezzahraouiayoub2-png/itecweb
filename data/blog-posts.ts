export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  h1: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  modifiedAt?: string;
  category: string;
  tags: string[];
  readingTime: number;
  image?: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "choisir-agence-web-rabat",
    slug: "choisir-agence-web-rabat",
    title: "Comment choisir son agence web à Rabat en 2026 : guide complet",
    h1: "Choisir une Agence Web à Rabat en 2026 : Le Guide Complet",
    excerpt:
      "Trouver la bonne agence web à Rabat est une décision stratégique. Découvrez les critères essentiels pour choisir un partenaire digital fiable et compétent.",
    content: ``,
    author: "Ezzahraoui Ayoub",
    publishedAt: "2026-03-01",
    modifiedAt: "2026-04-01",
    category: "Conseils Digitaux",
    tags: [
      "agence web Rabat",
      "création site web",
      "choisir agence digitale",
    ],
    readingTime: 8,
    image: "/og/blog-agence-web-og.jpg",
    featured: true,
  },
  {
    id: "cout-creation-site-web-maroc",
    slug: "cout-creation-site-web-maroc",
    title: "Combien coûte la création d'un site web au Maroc en 2026 ?",
    h1: "Prix d'un Site Web au Maroc en 2026 – Guide des Tarifs",
    excerpt:
      "Découvrez les vrais coûts de la création de site web au Maroc en 2026 : site vitrine, e-commerce, SaaS et CRM. Tarifs transparents et conseils pour choisir.",
    content: ``,
    author: "Ezzahraoui Ayoub",
    publishedAt: "2026-03-15",
    modifiedAt: "2026-04-01",
    category: "Tarifs & Budget",
    tags: ["prix site web Maroc", "coût création site", "tarifs agence web"],
    readingTime: 7,
    image: "/og/blog-prix-og.jpg",
    featured: true,
  },
  {
    id: "saas-vs-logiciel-sur-mesure-maroc",
    slug: "saas-vs-logiciel-sur-mesure-maroc",
    title: "SaaS vs Logiciel sur Mesure au Maroc : Comment Choisir ?",
    h1: "SaaS ou Logiciel Sur Mesure ? Guide pour Entreprises Marocaines",
    excerpt:
      "SaaS ou développement sur mesure ? Ce guide compare les deux approches pour les entreprises marocaines et vous aide à faire le bon choix selon votre situation.",
    content: ``,
    author: "Ezzahraoui Ayoub",
    publishedAt: "2026-03-22",
    modifiedAt: "2026-04-01",
    category: "Développement",
    tags: ["SaaS Maroc", "logiciel sur mesure", "développement SaaS"],
    readingTime: 9,
    image: "/og/blog-saas-og.jpg",
    featured: true,
  },
  {
    id: "seo-local-rabat-2026",
    slug: "seo-local-rabat-2026",
    title: "SEO local à Rabat en 2026 : méthode complète pour générer plus de leads",
    h1: "SEO Local à Rabat en 2026 : Le Plan d'Action Complet",
    excerpt:
      "Découvrez une méthode SEO local claire pour améliorer votre visibilité à Rabat : Google Business Profile, pages locales, avis clients et stratégie de liens.",
    content: ``,
    author: "Ezzahraoui Ayoub",
    publishedAt: "2026-04-04",
    modifiedAt: "2026-04-04",
    category: "SEO Local",
    tags: ["seo local rabat", "google business profile", "référencement local"],
    readingTime: 10,
    image: "/og/blog-og.jpg",
    featured: false,
  },
  {
    id: "geo-maroc-2026",
    slug: "geo-maroc-2026",
    title: "GEO au Maroc en 2026 : comment ranker dans ChatGPT, Gemini et Perplexity",
    h1: "GEO au Maroc en 2026 : le guide stratégique pour dominer les moteurs IA",
    excerpt:
      "Découvrez comment combiner SEO classique et GEO pour apparaître dans les réponses IA au Maroc : structure de contenu, preuves d'expertise, schémas et plan 90 jours.",
    content: ``,
    author: "Ezzahraoui Ayoub",
    publishedAt: "2026-04-04",
    modifiedAt: "2026-04-04",
    category: "SEO & Marketing",
    tags: ["geo maroc", "seo ia", "chatgpt référencement", "ai search"],
    readingTime: 12,
    image: "/og/blog-og.jpg",
    featured: false,
  },
  {
    id: "seo-maroc-180-facteurs-2026",
    slug: "seo-maroc-180-facteurs-2026",
    title: "SEO Maroc 2026 : le guide ultime des 180 facteurs pour ranker et convertir",
    h1: "SEO Maroc 2026 : Le guide ultime des 180 facteurs qui font ranker (et convertir)",
    excerpt:
      "Guide expert des 180 facteurs SEO pour le Maroc : technique, contenu, autorité, local SEO, GEO et conversion. Plan actionnable pour dominer Google en 2026.",
    content: ``,
    author: "Ezzahraoui Ayoub",
    publishedAt: "2026-04-04",
    modifiedAt: "2026-04-04",
    category: "SEO & Marketing",
    tags: [
      "seo maroc",
      "facteurs classement google",
      "geo maroc",
      "seo local rabat",
    ],
    readingTime: 18,
    image: "/og/blog-og.jpg",
    featured: true,
  },
];
