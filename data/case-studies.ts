export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  sector: string;
  challenge: string;
  solution: string;
  result: string;
  techStack: string[];
  image?: string;
  duration: string;
  featured?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "ecommerce-mode-maroc",
    slug: "ecommerce-mode-maroc",
    title: "Boutique E-commerce Mode – +320% de Ventes en 4 Mois",
    client: "Marque de Mode Marocaine",
    sector: "E-commerce / Mode",
    challenge:
      "Une marque de mode marocaine avec un site vitrine statique générant moins de 10 ventes/mois. Absence de boutique en ligne fonctionnelle et aucune présence SEO.",
    solution:
      "Création d'une boutique e-commerce Next.js avec paiement CMI, optimisation SEO complète, et campagnes Google Shopping + Instagram Ads.",
    result:
      "320% d'augmentation des ventes en 4 mois, 180% de croissance du trafic organique, 4.8% de taux de conversion (vs 1.2% secteur).",
    techStack: ["Next.js", "Stripe", "Sanity CMS", "TailwindCSS"],
    duration: "6 semaines",
    featured: true,
  },
  {
    id: "saas-rh-casablanca",
    slug: "saas-rh-casablanca",
    title: "SaaS RH – Gestion des Équipes pour 200+ Entreprises",
    client: "Startup RH, Casablanca",
    sector: "SaaS / Ressources Humaines",
    challenge:
      "Une startup RH souhaitait digitaliser la gestion des congés, fiches de paie et évaluations pour les PME marocaines. Aucun outil adapté au contexte légal marocain n'existait.",
    solution:
      "Développement d'un SaaS multitenants avec modules congés, paie, évaluation et onboarding. Architecture scalable Next.js/Node.js/PostgreSQL.",
    result:
      "200+ entreprises clientes en 8 mois, 99.9% d'uptime, valorisation de la startup multipliée par 4 après levée de fonds.",
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Redis", "AWS"],
    duration: "12 semaines",
    featured: true,
  },
  {
    id: "crm-immobilier-rabat",
    slug: "crm-immobilier-rabat",
    title: "CRM Immobilier – Pipeline Commercial Automatisé",
    client: "Agence Immobilière, Rabat",
    sector: "Immobilier",
    challenge:
      "Une agence immobilière à Rabat gérait ses prospects via des fichiers Excel, perdant des opportunités commerciales et sans visibilité sur son pipeline de vente.",
    solution:
      "Développement d'un CRM sur mesure avec pipeline visuel, relances automatiques, intégration WhatsApp Business API et tableau de bord KPIs en temps réel.",
    result:
      "40% de réduction du temps de suivi, +65% de taux de conversion prospects-clients, 0 opportunité perdue grâce aux relances automatiques.",
    techStack: ["React", "Node.js", "MongoDB", "WhatsApp API"],
    duration: "8 semaines",
    featured: true,
  },
  {
    id: "seo-cabinet-conseil",
    slug: "seo-cabinet-conseil",
    title: "SEO Cabinet Conseil – Page 1 Google en 90 Jours",
    client: "Cabinet de Conseil, Maroc",
    sector: "Conseil & Formation",
    challenge:
      "Un cabinet de conseil en management absent des résultats Google pour ses mots-clés cibles. Concurrence forte de grandes firmes internationales.",
    solution:
      "Audit SEO complet, refonte de l'architecture du site, création de 24 articles optimisés et campagne de link building qualifié sur 3 mois.",
    result:
      "Page 1 Google pour 8 mots-clés stratégiques, +250% de trafic organique, 35 leads qualifiés/mois générés via le blog.",
    techStack: ["WordPress", "Yoast SEO", "Google Search Console", "Ahrefs"],
    duration: "3 mois",
    featured: false,
  },
];
