import { FilePenLine } from "lucide-react";
import type { Template } from "sanity";

export const sanityTemplates: Template[] = [
  {
    id: "post-seo-defaults",
    title: "Nouvel article SEO",
    schemaType: "post",
    icon: FilePenLine,
    value: {
      title: "",
      h1: "",
      excerpt: "",
      readingTime: 8,
      featured: false,
      publishedAt: new Date().toISOString(),
      tags: [],
      faq: [],
      cta: {
        title: "Besoin d'une strategie adaptee a votre marche ?",
        text: "Nous transformons vos contenus SEO en actif business avec une roadmap claire, des priorites nettes et un pilotage oriente ROI.",
        primaryLabel: "Demander un audit",
        primaryHref: "/contact",
        secondaryLabel: "Voir nos realisations",
        secondaryHref: "/realisations",
      },
      seo: {
        metaTitle: "",
        metaDescription: "",
        noIndex: false,
      },
    },
  },
];
