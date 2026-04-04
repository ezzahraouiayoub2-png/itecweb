import fs from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const idx = line.indexOf("=");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile(path.join(process.cwd(), ".env.local"));

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN || process.env.SANITY_API_READ_TOKEN;

if (!projectId) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local");
  process.exit(1);
}

if (!token) {
  console.error("Missing SANITY_API_WRITE_TOKEN or SANITY_API_READ_TOKEN in .env.local");
  console.error("Create a token in Sanity Manage > API > Tokens with Editor or Write permission.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  useCdn: false,
  apiVersion: "2024-08-01",
});

const authorId = "author-ezzahraoui-ayoub";
const postId = "post-seo-maroc-180-facteurs-2026";

const authorDoc = {
  _id: authorId,
  _type: "author",
  name: "Ezzahraoui Ayoub",
  slug: { _type: "slug", current: "ezzahraoui-ayoub" },
  role: "Fondateur & Expert SEO/Growth",
  bio: "Fondateur de I TEC WEB. Expert en SEO, GEO et systemes de croissance digitale au Maroc.",
};

const categoryDocs = [
  {
    _id: "category-seo-marketing",
    _type: "category",
    title: "SEO & Marketing",
    slug: { _type: "slug", current: "seo-marketing" },
  },
  {
    _id: "category-growth-local",
    _type: "category",
    title: "Growth Local",
    slug: { _type: "slug", current: "growth-local" },
  },
  {
    _id: "category-saas-produit",
    _type: "category",
    title: "SaaS & Produit",
    slug: { _type: "slug", current: "saas-produit" },
  },
  {
    _id: "category-cas-clients",
    _type: "category",
    title: "Cas clients",
    slug: { _type: "slug", current: "cas-clients" },
  },
];

function block(key, text, style = "normal") {
  return {
    _key: key,
    _type: "block",
    style,
    markDefs: [],
    children: [
      {
        _key: `${key}-span`,
        _type: "span",
        marks: [],
        text,
      },
    ],
  };
}

const postDoc = {
  _id: postId,
  _type: "post",
  title: "SEO Maroc 2026 : le guide ultime des 180 facteurs pour ranker et convertir",
  h1: "SEO Maroc 2026 : Le guide ultime des 180 facteurs qui font ranker (et convertir)",
  slug: { _type: "slug", current: "seo-maroc-180-facteurs-2026" },
  excerpt:
    "Guide expert des 180 facteurs SEO pour le Maroc : technique, contenu, autorite, local SEO, GEO et conversion. Plan actionnable pour dominer Google.",
  body: [
    block("intro-1", "Le SEO en 2026 ne se limite plus aux mots-cles. Au Maroc, les marques qui gagnent combinent pertinence, confiance, performance technique et conversion business."),
    block("intro-2", "Ce guide vous donne une vision claire des 180 facteurs a prioriser pour ranker durablement sur Google et transformer le trafic en leads qualifies."),
    block("h2-1", "Methode High IQ : prioriser avant d'executer", "h2"),
    block("p-1", "Tous les facteurs n'ont pas le meme poids. Commencez par les fondations : architecture, contenu utile, Core Web Vitals, maillage interne et pages de conversion solides."),
    block("h2-2", "Les 10 piliers a deployer", "h2"),
    block("p-2", "Pilier 1 : Domaine et confiance. Pilier 2 : Intentions et architecture. Pilier 3 : On-page semantique. Pilier 4 : E-E-A-T. Pilier 5 : Technique. Pilier 6 : UX/CRO. Pilier 7 : Schema/GEO. Pilier 8 : Backlinks. Pilier 9 : Local SEO Maroc. Pilier 10 : Gouvernance et pilotage."),
    block("h2-3", "Plan 90 jours", "h2"),
    block("p-3", "Jours 1-30 : corriger technique et structure. Jours 31-60 : publier contenus business + cas clients. Jours 61-90 : autorite externe, CRO et scale."),
    block("h2-4", "Conclusion", "h2"),
    block("p-4", "Le SEO gagnant en 2026 est un systeme complet. Si vous voulez dominer votre niche au Maroc, executez dans le bon ordre et mesurez uniquement ce qui impacte le revenu."),
  ],
  faq: [
    {
      _key: "faq1",
      question: "Les 180 facteurs ont-ils tous le meme poids ?",
      answer: "Non. Une minorite de facteurs structurants produit la majorite des resultats SEO.",
    },
    {
      _key: "faq2",
      question: "Le SEO local est-il indispensable au Maroc ?",
      answer: "Oui, surtout pour les services. Il capte une demande locale a forte intention d'achat.",
    },
  ],
  author: { _type: "reference", _ref: authorId },
  category: { _type: "reference", _ref: "category-seo-marketing" },
  tags: ["seo maroc", "facteurs classement google", "geo maroc", "seo local rabat"],
  readingTime: 18,
  featured: true,
  publishedAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  cta: {
    title: "Besoin d'une roadmap SEO adaptee a votre marche ?",
    text: "Nous construisons des plans SEO, GEO et CRO qui transforment le trafic en pipeline commercial mesurable.",
    primaryLabel: "Demander un audit",
    primaryHref: "/contact",
    secondaryLabel: "Voir nos realisations",
    secondaryHref: "/realisations",
  },
  seo: {
    metaTitle: "SEO Maroc 2026 : 180 facteurs Google | I TEC WEB",
    metaDescription:
      "Guide expert des 180 facteurs SEO pour le Maroc : technique, contenu, autorite, local SEO, GEO et conversion.",
    canonicalUrl: "https://itecweb.net/blog/seo-maroc-180-facteurs-2026",
    noIndex: false,
  },
};

async function run() {
  await client.createOrReplace(authorDoc);
  for (const categoryDoc of categoryDocs) {
    await client.createOrReplace(categoryDoc);
  }
  await client.createOrReplace(postDoc);

  console.log("Seed completed.");
  console.log("Author:", authorDoc.name);
  console.log(
    "Categories:",
    categoryDocs.map((item) => item.title).join(", "),
  );
  console.log("Starter post:", postDoc.title);
  console.log("Open Studio:", `https://${projectId}.sanity.studio`);
  console.log("Or local:", "http://localhost:3000/studio");
}

run().catch((error) => {
  console.error("Seed failed:", error.message || error);
  process.exit(1);
});
