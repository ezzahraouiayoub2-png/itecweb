export interface Service {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  slug: string;
  icon: string;
  category: "Acquisition & Visibilite" | "Plateformes & Systems";
  menuDescription: string;
  features: string[];
  metaTitle: string;
  metaDescription: string;
}

export const services: Service[] = [
  {
    id: "audit-seo",
    title: "Audit SEO & Roadmap de croissance",
    shortTitle: "Audit SEO",
    description:
      "Audit complet de vos pages, contenus, performance et positions pour prioriser les actions qui generent du trafic qualifie et des leads.",
    slug: "audit-seo-maroc",
    icon: "Search",
    category: "Acquisition & Visibilite",
    menuDescription: "Diagnostic priorise, quick wins et plan 90 jours",
    features: [
      "Audit technique et editorial",
      "Analyse des intentions et ecarts concurrents",
      "Plan de correction priorise par impact",
      "Roadmap 90 jours orientee business",
      "Quick wins SEO et CRO",
      "Support d'arbitrage budgetaire",
    ],
    metaTitle: "Audit SEO Maroc – Diagnostic & Roadmap ROI",
    metaDescription:
      "Audit SEO au Maroc par I TEC WEB : technique, contenu, maillage, conversion et roadmap priorisee pour accelerer votre croissance organique.",
  },
  {
    id: "seo-local",
    title: "Referencement Local a Rabat & au Maroc",
    shortTitle: "SEO Local",
    description:
      "Google Business Profile, pages locales, avis et signaux de proximite pour capter les recherches geolocalisees a forte intention.",
    slug: "seo-local-rabat",
    icon: "MapPin",
    category: "Acquisition & Visibilite",
    menuDescription: "Visibilite locale, Google Maps et leads geolocalises",
    features: [
      "Optimisation Google Business Profile",
      "Pages locales et maillage geo",
      "Strategie avis clients",
      "Citations locales coherentes",
      "Schema LocalBusiness",
      "Reporting appels, clics et itineraires",
    ],
    metaTitle: "SEO Local Rabat – Google Maps & Leads Locaux",
    metaDescription:
      "SEO local a Rabat par I TEC WEB : Google Business Profile, pages locales, avis et contenu geolocalise pour generer plus de demandes qualifiees.",
  },
  {
    id: "seo-technique",
    title: "SEO Technique & Performance",
    shortTitle: "SEO Technique",
    description:
      "Core Web Vitals, structure HTML, indexation et architecture pour debloquer le potentiel SEO des sites a forte ambition.",
    slug: "seo-technique-maroc",
    icon: "Cpu",
    category: "Acquisition & Visibilite",
    menuDescription: "Vitesse, crawl, indexation et architecture propre",
    features: [
      "Audit Core Web Vitals et rendu",
      "Correction crawl, indexation et canonicals",
      "Architecture technique SEO-friendly",
      "Schema markup et donnees structurees",
      "Optimisation mobile et performance",
      "Suivi des correctifs et validation",
    ],
    metaTitle: "SEO Technique Maroc – Performance & Indexation",
    metaDescription:
      "SEO technique au Maroc : vitesse, indexation, architecture et donnees structurees. I TEC WEB corrige les freins qui limitent votre visibilite Google.",
  },
  {
    id: "netlinking",
    title: "Netlinking & Autorite de marque",
    shortTitle: "Netlinking",
    description:
      "Acquisition de liens pertinents, digital PR et renforcement d'autorite pour soutenir vos pages money et votre notoriete.",
    slug: "netlinking-maroc",
    icon: "Link2",
    category: "Acquisition & Visibilite",
    menuDescription: "Liens qualitatifs, mentions et autorite thematique",
    features: [
      "Audit du profil de liens",
      "Strategie ancres et pages cibles",
      "Digital PR et outreach qualifie",
      "Liens thematiques et locaux",
      "Recuperation de mentions non liees",
      "Mesure d'impact sur pages business",
    ],
    metaTitle: "Netlinking Maroc – Autorite SEO & Digital PR",
    metaDescription:
      "Netlinking au Maroc par I TEC WEB : strategie de liens, digital PR et autorite thematique pour renforcer vos positions Google de maniere durable.",
  },
  {
    id: "google-ads",
    title: "Google Ads & Acquisition payante",
    shortTitle: "Google Ads",
    description:
      "Campagnes Search, Display et remarketing pilotees au ROAS avec tracking propre, landing pages et optimisation continue.",
    slug: "agence-google-ads-maroc",
    icon: "BarChart2",
    category: "Acquisition & Visibilite",
    menuDescription: "Search, remarketing et acquisition pilotee au ROAS",
    features: [
      "Audit compte et tracking",
      "Structuration campagnes et mots-cles",
      "Creation annonces et extensions",
      "Optimisation CPC, CPA et ROAS",
      "Remarketing multi-canal",
      "Reporting de performance hebdomadaire",
    ],
    metaTitle: "Agence Google Ads Maroc – ROI Mesurable",
    metaDescription:
      "Agence Google Ads au Maroc – I TEC WEB. Campagnes Search, Display et remarketing optimisees pour les leads, ventes et ROAS.",
  },
  {
    id: "landing-pages-cro",
    title: "Landing Pages & Optimisation de conversion",
    shortTitle: "Landing Pages & CRO",
    description:
      "Pages d'atterrissage concues pour convertir, avec hierarchy de message, preuve, tracking et tests d'amelioration continue.",
    slug: "landing-pages-cro-maroc",
    icon: "LayoutTemplate",
    category: "Acquisition & Visibilite",
    menuDescription: "Pages qui transforment le trafic en demandes qualifiees",
    features: [
      "Conception de landing pages sur mesure",
      "Message-market fit et offre clarifiee",
      "Structure CRO et preuves de confiance",
      "Tracking des micro-conversions",
      "A/B testing et optimisation continue",
      "Integration CRM et automatisations",
    ],
    metaTitle: "Landing Pages CRO Maroc – Conversion & Leads",
    metaDescription:
      "Landing pages et CRO au Maroc : pages de conversion, message, preuve, tracking et optimisation continue pour augmenter vos leads et ventes.",
  },
  {
    id: "geo-aeo",
    title: "GEO / AEO / Visibilite IA",
    shortTitle: "GEO / AEO",
    description:
      "Optimisation pour moteurs generatifs, AI Overviews et answer engines afin d'augmenter votre presence dans les reponses assistees par IA.",
    slug: "geo-aeo-maroc",
    icon: "Bot",
    category: "Acquisition & Visibilite",
    menuDescription: "Presence sur IA generative, reponses et citations de marque",
    features: [
      "Audit GEO et contenus extractibles",
      "Structuration FAQ, schema et entites",
      "Optimisation AEO pour requetes reponse",
      "LLM visibility et citations de marque",
      "Mise en place AI policy et signaux confiance",
      "Suivi de visibilite generative",
    ],
    metaTitle: "GEO AEO Maroc – Visibilite IA & Answer Engines",
    metaDescription:
      "GEO et AEO au Maroc par I TEC WEB : optimisez votre site pour l'IA generative, les answer engines et les nouvelles surfaces de visibilite.",
  },
  {
    id: "creation-site-web",
    title: "Creation de sites web premium",
    shortTitle: "Creation de sites web",
    description:
      "Sites vitrines, corporate et e-commerce concus pour convaincre, charger vite et transformer vos visites en opportunites business.",
    slug: "creation-site-web-rabat",
    icon: "Globe",
    category: "Plateformes & Systems",
    menuDescription: "Sites premium, rapides et centres conversion",
    features: [
      "Design premium et mobile-first",
      "SEO on-page integre",
      "Performances Core Web Vitals",
      "CMS et autonomie equipe",
      "Tracking des conversions",
      "Maintenance et evolutions",
    ],
    metaTitle: "Creation Site Web Rabat – Pro, SEO & Rapide",
    metaDescription:
      "Creation de site web professionnel a Rabat par I TEC WEB. Sites premium, rapides et optimises SEO pour convertir plus de visiteurs.",
  },
  {
    id: "developpement-saas",
    title: "Developpement SaaS sur mesure",
    shortTitle: "Developpement SaaS",
    description:
      "Produits cloud evolutifs, interfaces claires et architecture robuste pour lancer ou scaler une offre SaaS ambitieuse.",
    slug: "developpement-saas-maroc",
    icon: "Cloud",
    category: "Plateformes & Systems",
    menuDescription: "Produits cloud evolutifs et securises",
    features: [
      "Cadrage MVP et roadmap produit",
      "Architecture scalable multitenant",
      "UX produit et tableaux de bord",
      "Paiement, abonnements et roles",
      "Monitoring, QA et securite",
      "Support au lancement et scale",
    ],
    metaTitle: "Developpement SaaS Maroc – Sur Mesure & Scalable",
    metaDescription:
      "Developpement SaaS sur mesure au Maroc par I TEC WEB. Produits cloud rapides, securises et prets a soutenir votre croissance.",
  },
  {
    id: "crm-sur-mesure",
    title: "CRM sur mesure & automatisation",
    shortTitle: "CRM sur mesure",
    description:
      "Pipeline, relances, reporting et workflows adaptes a votre cycle de vente pour mieux piloter votre revenu.",
    slug: "crm-sur-mesure-maroc",
    icon: "Users",
    category: "Plateformes & Systems",
    menuDescription: "Pipeline, automatisations et reporting commercial",
    features: [
      "Cartographie du cycle commercial",
      "Pipeline et scoring de leads",
      "Automatisations et rappels",
      "Dashboards de pilotage",
      "Integrations email, telephonie et ads",
      "Formation equipe et adoption",
    ],
    metaTitle: "CRM Sur Mesure Maroc – Gerez Vos Clients",
    metaDescription:
      "CRM sur mesure au Maroc par I TEC WEB. Pipeline, automatisation, reporting et visibilite commerciale en temps reel pour vos equipes.",
  },
];

export const secondaryExpertises = [
  "Analyse des mots-cles & architecture editoriale",
  "Tracking, analytics et reporting executive",
  "A/B testing et experimentation CRO",
  "Refonte de site internet orientee SEO",
  "Maintenance, securite et performance web",
  "Design UI/UX, logo et charte graphique",
];
