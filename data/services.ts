export interface Service {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  slug: string;
  icon: string;
  features: string[];
  metaTitle: string;
  metaDescription: string;
}

export const services: Service[] = [
  {
    id: "creation-site-web",
    title: "Création de Site Web Professionnel",
    shortTitle: "Création de sites web",
    description:
      "Sites vitrines, e-commerce et portails sur mesure, optimisés pour le référencement et la conversion.",
    slug: "creation-site-web-rabat",
    icon: "Globe",
    features: [
      "Design responsive mobile-first",
      "Optimisation SEO on-page",
      "Performances Core Web Vitals",
      "Intégration CMS headless",
      "Sécurité SSL et HTTPS",
      "Analytics et suivi conversions",
    ],
    metaTitle: "Création Site Web Rabat – Pro, SEO & Rapide",
    metaDescription:
      "Création de site web professionnel à Rabat par I TEC WEB. Sites vitrines, e-commerce et SaaS optimisés SEO. Devis gratuit sous 24h. Livraison 2-6 semaines.",
  },
  {
    id: "developpement-saas",
    title: "Développement SaaS Sur Mesure",
    shortTitle: "Développement SaaS",
    description:
      "Applications SaaS scalables, multitenant et sécurisées pour startups et PME au Maroc et à l'international.",
    slug: "developpement-saas-maroc",
    icon: "Cloud",
    features: [
      "Architecture multitenant scalable",
      "API REST et GraphQL",
      "Authentification et gestion des rôles",
      "Tableaux de bord et reporting",
      "Intégrations tierces (Stripe, Mailchimp, etc.)",
      "Déploiement cloud (AWS, Vercel, Heroku)",
    ],
    metaTitle: "Développement SaaS Maroc – Sur Mesure & Scalable",
    metaDescription:
      "Développement SaaS sur mesure au Maroc par I TEC WEB. Applications cloud scalables, API robustes et interfaces modernes. Expertise Next.js, Node.js, PostgreSQL.",
  },
  {
    id: "crm-sur-mesure",
    title: "CRM Sur Mesure",
    shortTitle: "CRM sur mesure",
    description:
      "Solutions CRM adaptées à votre secteur d'activité pour gérer vos clients, prospects et équipes commerciales.",
    slug: "crm-sur-mesure-maroc",
    icon: "Users",
    features: [
      "Gestion des contacts et leads",
      "Pipeline de vente visuel",
      "Automatisation des relances",
      "Rapports et KPIs en temps réel",
      "Intégration email et téléphonie",
      "Application mobile incluse",
    ],
    metaTitle: "CRM Sur Mesure Maroc – Gérez Vos Clients",
    metaDescription:
      "CRM sur mesure au Maroc par I TEC WEB. Solution de gestion client adaptée à votre activité. Pipeline de vente, automatisation et reporting en temps réel.",
  },
  {
    id: "agence-seo",
    title: "Référencement SEO & Marketing Digital",
    shortTitle: "Agence SEO & Marketing",
    description:
      "Stratégies SEO et marketing digital orientées ROI pour dominer les résultats Google au Maroc et à l'international.",
    slug: "agence-seo-rabat",
    icon: "TrendingUp",
    features: [
      "Audit SEO technique complet",
      "Stratégie de contenu et link building",
      "Optimisation on-page et off-page",
      "Suivi des positions et reporting mensuel",
      "SEO local (Google My Business)",
      "Content marketing et blog",
    ],
    metaTitle: "Agence SEO Rabat – Référencement Google Maroc",
    metaDescription:
      "Agence SEO à Rabat – I TEC WEB. Référencement naturel Google, stratégie de contenu et link building. Résultats mesurables en 3 mois. Audit SEO gratuit.",
  },
  {
    id: "agence-google-ads",
    title: "Google Ads & Social Ads",
    shortTitle: "Google Ads & Social Ads",
    description:
      "Campagnes publicitaires Google Ads, Facebook Ads et Instagram Ads gérées pour un ROI maximal.",
    slug: "agence-google-ads-maroc",
    icon: "BarChart2",
    features: [
      "Création et optimisation des campagnes Google Ads",
      "Facebook Ads et Instagram Ads",
      "Ciblage audience avancé",
      "A/B testing créatifs et messages",
      "Suivi des conversions et ROAS",
      "Rapports de performance hebdomadaires",
    ],
    metaTitle: "Agence Google Ads Maroc – ROI Mesurable",
    metaDescription:
      "Agence Google Ads au Maroc – I TEC WEB. Campagnes Search, Display et Shopping optimisées pour le ROI. Social Ads Facebook et Instagram. Résultats garantis.",
  },
  {
    id: "design-graphique",
    title: "Design Graphique & Identité Visuelle",
    shortTitle: "Design graphique",
    description:
      "Création d'identités visuelles fortes, logos, chartes graphiques et supports de communication professionnels.",
    slug: "design-graphique-rabat",
    icon: "Palette",
    features: [
      "Logo et identité de marque",
      "Charte graphique complète",
      "Design UI/UX pour web et mobile",
      "Supports print (cartes, brochures, affiches)",
      "Motion design et vidéo",
      "Templates réseaux sociaux",
    ],
    metaTitle: "Design Graphique Rabat – Identité Visuelle Forte",
    metaDescription:
      "Design graphique et identité visuelle à Rabat par I TEC WEB. Logo, charte graphique, UI/UX et supports print. Designs professionnels qui convertissent.",
  },
];
