export interface ServicePageData {
  slug: string;
  h1: string;
  serviceLabel: string;
  serviceLabelCapitalized: string;
  projectLabel: string;
  heroEyebrow?: string;
  heroSubtitle?: string;
  kpis?: { value: string; label: string }[];
  intro: string[];
  includes: string[];
  steps: { title: string; description: string }[];
  differentiators: { title: string; description: string }[];
  caseStudies: { title: string; sector: string; challenge: string; result: string }[];
  faqs: { question: string; answer: string }[];
  relatedServices: { label: string; href: string }[];
  relatedBlog: { label: string; href: string };
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  ogImage: string;
  ogAlt: string;
  heroImage?: string;
  heroImageAlt?: string;
}

export const servicePages: ServicePageData[] = [
  {
    slug: "creation-site-web-rabat",
    h1: "Création de Site Web Professionnel à Rabat",
    serviceLabel: "création de site web",
    serviceLabelCapitalized: "Création de site web",
    projectLabel: "de création de site web",
    heroEyebrow: "Création de site web",
    heroSubtitle:
      "Sites rapides, crédibles et pensés pour transformer les visites en demandes qualifiées.",
    kpis: [
      { value: "90+", label: "score performance cible" },
      { value: "2-6", label: "semaines de delivery" },
      { value: "+55%", label: "conversion mobile moyenne" },
    ],
    intro: [
      "À Rabat, un site web est bien plus qu'une vitrine : c'est votre meilleur commercial disponible 24h/24. Il doit convaincre rapidement, rassurer, et transformer les visites en demandes de devis. Dans un marché marocain très concurrentiel, un site lent ou mal conçu fait perdre des opportunités précieuses. Nous créons des sites qui allient design premium, performance technique et référencement naturel pour capter une audience qualifiée.",
      "Chez I TEC WEB, chaque site est pensé pour servir vos objectifs business. Nous analysons votre secteur, vos concurrents et vos cibles pour structurer les pages, les messages et les appels à l'action. L'expérience utilisateur est optimisée pour mobile, car c'est là que se joue la majorité des décisions d'achat. Résultat : un site fluide, moderne et optimisé pour Google.",
      "Notre approche est 100 % sur mesure. Que vous ayez besoin d'un site vitrine, d'un site e-commerce ou d'un portail métier, nous livrons une solution fiable, sécurisée et évolutive. Vous gardez la main sur votre contenu via un CMS simple, et nous restons à vos côtés pour l'évolution, le SEO et la maintenance."
    ],
    includes: [
      "Audit de votre positionnement et définition des objectifs de conversion",
      "Arborescence, wireframes et UX centrée utilisateur",
      "Design sur mesure et responsive pour tous les écrans",
      "Développement Next.js performant (LCP optimisé)",
      "SEO technique complet : balises, schema, sitemap",
      "Intégration CMS et formation à la mise à jour",
      "Sécurité, sauvegardes et conformité RGPD",
      "Suivi analytics et recommandations d'amélioration",
    ],
    steps: [
      {
        title: "Découverte & stratégie",
        description:
          "Nous clarifions vos objectifs, votre cible et vos priorités business. Cette étape fixe la structure du site, les parcours clés et les messages qui génèrent des conversions."
      },
      {
        title: "UX & design",
        description:
          "Création de maquettes modernes et cohérentes avec votre identité visuelle. Nous validons l'ergonomie avant le développement pour limiter les retours et accélérer le projet."
      },
      {
        title: "Développement & intégrations",
        description:
          "Nous développons votre site avec une base technique solide, optimisée pour la vitesse et le SEO. Intégration des formulaires, CRM, outils marketing et analytics."
      },
      {
        title: "Optimisation & tests",
        description:
          "Tests multi-écrans, performance Core Web Vitals, accessibilité et sécurité. Nous corrigeons chaque détail pour garantir une expérience irréprochable."
      },
      {
        title: "Mise en ligne & accompagnement",
        description:
          "Déploiement, configuration SEO, formation et support. Vous êtes autonome sur le contenu tout en bénéficiant de notre suivi continu."
      }
    ],
    differentiators: [
      {
        title: "Performance qui convertit",
        description:
          "Nous visons des scores Lighthouse supérieurs à 90, pour un site rapide qui améliore le référencement et réduit le taux de rebond."
      },
      {
        title: "SEO intégré dès le départ",
        description:
          "Structure, contenu, balisage et données structurées sont pensés pour Google dès la phase de conception."
      },
      {
        title: "Accompagnement local à Rabat",
        description:
          "Vous bénéficiez d'un suivi transparent, de réunions régulières et d'une équipe qui comprend votre marché."
      }
    ],
    caseStudies: [
      {
        title: "Cabinet d'architecture à Rabat",
        sector: "Services professionnels",
        challenge:
          "Le cabinet disposait d'un site vitrine daté, sans formulaire efficace ni référencement local. Les demandes de devis étaient faibles.",
        result:
          "+240 % de demandes de devis en 3 mois, et positionnement en top 3 sur \"agence architecture Rabat\".",
      },
      {
        title: "E-commerce artisanat marocain",
        sector: "Commerce en ligne",
        challenge:
          "La boutique souffrait d'un temps de chargement lent et d'un taux d'abandon élevé sur mobile.",
        result:
          "Temps de chargement divisé par 3, taux de conversion mobile +55 %, panier moyen +22 %."
      }
    ],
    faqs: [
      {
        question: "Quelles technologies utilisez-vous pour créer un site web ?",
        answer:
          "Nous travaillons principalement avec Next.js et React pour des sites rapides, sécurisés et évolutifs. Selon les besoins, nous intégrons des CMS comme Sanity ou Strapi pour faciliter la gestion du contenu."
      },
      {
        question: "Mon site sera-t-il optimisé pour mobile ?",
        answer:
          "Oui, chaque site est conçu en mobile-first. Nous testons tous les écrans afin de garantir une navigation fluide et des conversions élevées sur smartphone."
      },
      {
        question: "Le SEO est-il inclus ?",
        answer:
          "L'optimisation SEO technique est incluse dans la création : balises, structure, performance et données structurées. Une stratégie SEO complète peut être ajoutée en accompagnement."
      },
      {
        question: "Quel budget prévoir pour un site professionnel à Rabat ?",
        answer:
          "Les projets démarrent à partir de 3 000 MAD pour un site vitrine simple et peuvent dépasser 50 000 MAD pour des plateformes avancées. Nous proposons un devis détaillé sous 24h."
      },
      {
        question: "Proposez-vous la maintenance et l'évolution du site ?",
        answer:
          "Oui, nous proposons un suivi mensuel incluant mises à jour, sécurité, optimisations SEO et améliorations continues."
      }
    ],
    relatedServices: [
      { label: "Agence SEO à Rabat", href: "/agence-seo-rabat" },
      { label: "Développement SaaS au Maroc", href: "/developpement-saas-maroc" }
    ],
    relatedBlog: {
      label: "Comment choisir son agence web à Rabat en 2026",
      href: "/blog/choisir-agence-web-rabat"
    },
    metaTitle: "Création Site Web Rabat – Pro, SEO & Rapide",
    metaDescription:
      "Création de site web à Rabat par I TEC WEB : design premium, SEO, performance et conversion. Devis gratuit sous 24h pour entreprises marocaines.",
    keywords: [
      "création site web Rabat",
      "site web professionnel Maroc",
      "agence web Rabat",
      "développement web Rabat",
      "site vitrine Rabat",
    ],
    ogImage: "/og/creation-site-web-rabat-og.jpg",
    ogAlt: "Création de site web professionnel à Rabat – I TEC WEB"
  },
  {
    slug: "developpement-saas-maroc",
    h1: "Développement SaaS Sur Mesure au Maroc",
    serviceLabel: "développement SaaS",
    serviceLabelCapitalized: "Développement SaaS",
    projectLabel: "de développement SaaS",
    heroEyebrow: "Développement SaaS",
    heroSubtitle:
      "Plateformes SaaS scalables, sécurisées et prêtes à industrialiser votre croissance.",
    kpis: [
      { value: "MVP 6-10", label: "semaines" },
      { value: "99,9%", label: "stabilité cible" },
      { value: "x3", label: "accélération time-to-market" },
    ],
    intro: [
      "Le SaaS est aujourd'hui l'un des modèles les plus rentables pour digitaliser un service et le scaler rapidement. Au Maroc comme à l'international, vos utilisateurs attendent une expérience fluide, sécurisée et accessible partout. Un SaaS réussi repose sur une architecture robuste, une UX claire et une vision produit orientée croissance.",
      "I TEC WEB conçoit des plateformes SaaS sur mesure, adaptées à votre marché et à vos utilisateurs. Nous construisons des produits multitenant, sécurisés et optimisés pour la performance. Notre équipe intervient du cadrage fonctionnel au déploiement cloud, avec une méthodologie agile qui vous permet de valider chaque étape.",
      "Que vous lanciez un MVP ou que vous développiez une solution complète, nous vous aidons à structurer votre roadmap, à prioriser les fonctionnalités et à mettre en place une base technique scalable. Objectif : un SaaS stable, évolutif et prêt à convaincre vos investisseurs et vos clients."
    ],
    includes: [
      "Ateliers produit et définition du MVP",
      "Architecture cloud scalable et multitenant",
      "Design UX/UI des parcours clés",
      "Développement front-end et back-end sécurisé",
      "Systèmes d'abonnement, paiement et facturation",
      "Tableaux de bord, analytics et reporting",
      "Tests qualité, performance et sécurité",
      "Déploiement, monitoring et maintenance",
    ],
    steps: [
      {
        title: "Vision & roadmap produit",
        description:
          "Nous clarifions votre proposition de valeur, votre marché cible et votre modèle économique pour bâtir un MVP aligné sur vos objectifs."
      },
      {
        title: "UX, prototypage et validation",
        description:
          "Création de maquettes interactives pour tester les flux clés auprès d'utilisateurs et ajuster l'expérience avant développement."
      },
      {
        title: "Développement agile",
        description:
          "Sprints courts, démos régulières et priorisation des fonctionnalités à fort impact. Vous suivez l'avancement en toute transparence."
      },
      {
        title: "Qualité & sécurité",
        description:
          "Tests automatisés, revue de code et sécurisation des données pour garantir un produit fiable et conforme aux bonnes pratiques."
      },
      {
        title: "Lancement & scale",
        description:
          "Mise en production, monitoring et optimisation continue pour accompagner la montée en charge et la croissance commerciale."
      }
    ],
    differentiators: [
      {
        title: "Approche produit & business",
        description:
          "Nous ne codons pas seulement : nous structurons votre SaaS pour atteindre vos KPIs (MRR, activation, rétention)."
      },
      {
        title: "Architecture scalable",
        description:
          "Nous anticipons la croissance avec une infrastructure pensée pour supporter des milliers d'utilisateurs sans dégradation."
      },
      {
        title: "Sécurité & conformité",
        description:
          "Gestion des accès, chiffrement, sauvegardes et conformité RGPD pour protéger votre activité et vos clients."
      }
    ],
    caseStudies: [
      {
        title: "SaaS RH pour PME marocaines",
        sector: "Ressources humaines",
        challenge:
          "La startup devait lancer un MVP en 10 semaines tout en intégrant des spécificités légales locales.",
        result:
          "MVP livré en 9 semaines, 200+ entreprises clientes en 8 mois et 99,9 % d'uptime."
      },
      {
        title: "Plateforme de gestion commerciale",
        sector: "B2B & distribution",
        challenge:
          "L'entreprise utilisait Excel et cherchait un SaaS accessible aux équipes terrain.",
        result:
          "Automatisation de 70 % des tâches administratives et réduction du cycle de vente de 35 %."
      }
    ],
    faqs: [
      {
        question: "Combien coûte le développement d'un SaaS au Maroc ?",
        answer:
          "Un MVP démarre autour de 30 000 MAD. Les plateformes complètes avec facturation, API et intégrations peuvent dépasser 150 000 MAD selon le périmètre."
      },
      {
        question: "Quel est le délai de livraison d'un SaaS ?",
        answer:
          "Un MVP peut être livré en 8 à 12 semaines. Un SaaS complet nécessite 3 à 6 mois selon les fonctionnalités."
      },
      {
        question: "Mon SaaS sera-t-il évolutif ?",
        answer:
          "Oui, nous construisons des architectures scalables et monitorées pour accompagner votre croissance sans refonte majeure."
      },
      {
        question: "Pouvez-vous reprendre un SaaS existant ?",
        answer:
          "Oui, nous réalisons un audit technique et pouvons améliorer les performances, corriger les bugs et faire évoluer les fonctionnalités."
      },
      {
        question: "Proposez-vous un accompagnement après lancement ?",
        answer:
          "Nous assurons maintenance, support et évolutions produit pour garder votre SaaS stable et compétitif."
      }
    ],
    relatedServices: [
      { label: "CRM sur mesure au Maroc", href: "/crm-sur-mesure-maroc" },
      { label: "Création de site web à Rabat", href: "/creation-site-web-rabat" }
    ],
    relatedBlog: {
      label: "SaaS vs logiciel sur mesure : comment choisir",
      href: "/blog/saas-vs-logiciel-sur-mesure-maroc"
    },
    metaTitle: "Développement SaaS Maroc – Sur Mesure & Scalable",
    metaDescription:
      "Développement SaaS sur mesure au Maroc : MVP rapide, architecture scalable, sécurité et UX premium. I TEC WEB accompagne startups et PME.",
    keywords: [
      "développement SaaS Maroc",
      "agence SaaS Rabat",
      "application SaaS sur mesure",
      "MVP SaaS",
      "plateforme cloud Maroc",
    ],
    ogImage: "/og/developpement-saas-maroc-og.jpg",
    ogAlt: "Développement SaaS sur mesure au Maroc – I TEC WEB"
  },
  {
    slug: "crm-sur-mesure-maroc",
    h1: "CRM Sur Mesure au Maroc – Pilotez Votre Activité",
    serviceLabel: "CRM sur mesure",
    serviceLabelCapitalized: "CRM sur mesure",
    projectLabel: "de CRM sur mesure",
    heroEyebrow: "CRM sur mesure",
    heroSubtitle:
      "Automatisez le pipeline, centralisez vos données et donnez à vos équipes une visibilité totale.",
    kpis: [
      { value: "-35%", label: "temps administratif" },
      { value: "+28%", label: "taux de conversion" },
      { value: "100%", label: "workflow personnalisé" },
    ],
    intro: [
      "Un CRM standard ne reflète pas toujours la réalité de votre entreprise. Pour suivre vos prospects, automatiser vos relances et piloter la performance commerciale, un CRM sur mesure est souvent la solution la plus efficace. Au Maroc, les équipes ont besoin d'outils simples, adaptés à leurs processus et accessibles sur mobile.",
      "I TEC WEB conçoit des CRM personnalisés qui centralisent vos données clients, automatisent les tâches répétitives et offrent une visibilité en temps réel sur votre pipeline. Chaque module est adapté à votre secteur : immobilier, industrie, services, e-commerce ou B2B. Résultat : une meilleure organisation et plus de ventes.",
      "Notre objectif est de créer un outil que vos équipes adoptent facilement. Nous impliquons les utilisateurs clés dès le début, pour garantir un CRM intuitif, rapide et efficace. Vous gagnez du temps, réduisez les erreurs et améliorez l'expérience client à chaque étape."
    ],
    includes: [
      "Cartographie de votre processus commercial",
      "Gestion des contacts, leads et opportunités",
      "Pipeline visuel et étapes personnalisées",
      "Relances automatiques et notifications",
      "Tableaux de bord KPI et reporting",
      "Intégrations email, téléphonie et facturation",
      "Accès mobile et multi-utilisateurs",
      "Sécurité, rôles et sauvegardes",
    ],
    steps: [
      {
        title: "Analyse métier",
        description:
          "Nous étudions votre cycle de vente, vos équipes et vos priorités pour construire un CRM réellement utile au quotidien."
      },
      {
        title: "Prototype et validation",
        description:
          "Nous concevons un prototype de vos écrans clés pour valider l'ergonomie et éviter les frictions d'adoption."
      },
      {
        title: "Développement sur mesure",
        description:
          "Création des modules, automatisations et intégrations nécessaires à votre activité, avec un focus sur la simplicité d'usage."
      },
      {
        title: "Tests & formation",
        description:
          "Nous testons le CRM avec vos équipes et assurons la formation pour garantir une adoption rapide."
      },
      {
        title: "Lancement & optimisation",
        description:
          "Déploiement sécurisé, suivi des performances et amélioration continue selon vos retours terrain."
      }
    ],
    differentiators: [
      {
        title: "Aligné sur vos processus métiers",
        description:
          "Chaque fonctionnalité est construite à partir de votre réalité opérationnelle, pas d'un modèle générique."
      },
      {
        title: "Adoption rapide des équipes",
        description:
          "Interface claire, formation incluse et automatisations utiles pour une prise en main immédiate."
      },
      {
        title: "Sécurité & contrôle total",
        description:
          "Vos données sont protégées, sauvegardées et hébergées sur des serveurs fiables, avec une gestion fine des accès."
      }
    ],
    caseStudies: [
      {
        title: "Agence immobilière à Rabat",
        sector: "Immobilier",
        challenge:
          "Les leads étaient suivis sur Excel, entraînant des pertes d'opportunités et un manque de visibilité commerciale.",
        result:
          "+65 % de conversion prospects-clients et 40 % de gain de temps sur les relances."
      },
      {
        title: "Société de distribution B2B",
        sector: "Industrie",
        challenge:
          "Absence de suivi unifié entre les commerciaux terrain et le back-office.",
        result:
          "Centralisation des données, reporting automatisé et cycle de vente réduit de 30 %."
      }
    ],
    faqs: [
      {
        question: "Pourquoi choisir un CRM sur mesure plutôt qu'une solution SaaS ?",
        answer:
          "Un CRM sur mesure s'adapte exactement à vos processus, sans fonctionnalités inutiles. Il facilite l'adoption et réduit les coûts à long terme."
      },
      {
        question: "Le CRM est-il accessible sur mobile ?",
        answer:
          "Oui, nous développons des interfaces responsives et, si nécessaire, des applications mobiles dédiées pour vos équipes terrain."
      },
      {
        question: "Puis-je intégrer mon CRM à mes outils existants ?",
        answer:
          "Oui, nous intégrons email, téléphonie, facturation, ERP ou e-commerce pour une vision client unifiée."
      },
      {
        question: "Mes données sont-elles sécurisées ?",
        answer:
          "Nous appliquons les meilleures pratiques de sécurité : chiffrement, sauvegardes et gestion des droits d'accès."
      },
      {
        question: "Combien de temps faut-il pour développer un CRM ?",
        answer:
          "Un CRM sur mesure est généralement livré en 8 à 12 semaines selon le périmètre et les intégrations requises."
      }
    ],
    relatedServices: [
      { label: "Développement SaaS au Maroc", href: "/developpement-saas-maroc" },
      { label: "Agence Google Ads Maroc", href: "/agence-google-ads-maroc" }
    ],
    relatedBlog: {
      label: "Combien coûte la création d'un site web au Maroc ?",
      href: "/blog/cout-creation-site-web-maroc"
    },
    metaTitle: "CRM Sur Mesure Maroc – Gérez Vos Clients",
    metaDescription:
      "CRM sur mesure au Maroc : pipeline, automatisations, reporting et intégrations. I TEC WEB crée des CRM adaptés à votre activité.",
    keywords: [
      "CRM sur mesure Maroc",
      "CRM Rabat",
      "logiciel CRM personnalisé",
      "gestion clients Maroc",
      "CRM entreprise",
    ],
    ogImage: "/og/crm-sur-mesure-maroc-og.jpg",
    ogAlt: "CRM sur mesure au Maroc – I TEC WEB"
  },
  {
    slug: "agence-seo-rabat",
    h1: "Agence SEO à Rabat – Dominez Google au Maroc",
    serviceLabel: "SEO",
    serviceLabelCapitalized: "SEO",
    projectLabel: "SEO",
    intro: [
      "Le SEO est l'investissement le plus rentable pour générer des leads qualifiés sur le long terme. À Rabat, les entreprises qui dominent Google captent l'essentiel de la demande. Mais atteindre la première page exige une stratégie complète : technique, contenu, popularité et optimisation locale.",
      "I TEC WEB déploie des stratégies SEO orientées résultats. Nous commençons par un audit approfondi, puis nous construisons une feuille de route claire pour améliorer votre positionnement. Chaque action est mesurée : mots-clés, trafic organique, taux de conversion, et impact business.",
      "Notre équipe produit du contenu expert, optimise vos pages et développe votre autorité grâce à un netlinking de qualité. Objectif : générer un trafic durable qui réduit votre dépendance à la publicité et améliore la rentabilité de votre acquisition."
    ],
    includes: [
      "Audit SEO technique complet",
      "Recherche de mots-clés et stratégie de contenu",
      "Optimisation on-page (balises, structure, vitesse)",
      "Optimisation SEO local (Google Business Profile)",
      "Création d'articles optimisés et landing pages",
      "Netlinking et autorité de domaine",
      "Suivi des positions et reporting mensuel",
      "Optimisations continues orientées conversion",
    ],
    steps: [
      {
        title: "Audit & diagnostic",
        description:
          "Nous analysons votre site, vos concurrents et vos opportunités SEO pour définir des priorités à fort impact."
      },
      {
        title: "Stratégie & plan d'action",
        description:
          "Définition des mots-clés cibles, architecture des pages et plan éditorial pour capter un trafic qualifié."
      },
      {
        title: "Optimisation technique",
        description:
          "Amélioration de la vitesse, des balises, du maillage interne et des données structurées pour rendre le site lisible par Google."
      },
      {
        title: "Contenu & netlinking",
        description:
          "Production de contenus experts et acquisition de liens de qualité pour renforcer votre autorité."
      },
      {
        title: "Suivi & croissance",
        description:
          "Reporting transparent, ajustements mensuels et optimisation continue pour sécuriser les positions."
      }
    ],
    differentiators: [
      {
        title: "Expertise locale Maroc",
        description:
          "Nous maîtrisons les requêtes locales et les spécificités de Google.ma pour un SEO adapté à Rabat et au Maroc."
      },
      {
        title: "Contenu orienté conversion",
        description:
          "Nos contenus ne sont pas seulement optimisés SEO : ils sont conçus pour convaincre et générer des leads."
      },
      {
        title: "Transparence des résultats",
        description:
          "Vous recevez des rapports clairs avec les actions réalisées, les positions gagnées et l'impact business."
      }
    ],
    caseStudies: [
      {
        title: "Cabinet de conseil Rabat",
        sector: "Conseil & formation",
        challenge:
          "Le cabinet était invisible sur les mots-clés concurrentiels liés au management et à la transformation digitale.",
        result:
          "Top 3 Google sur 8 mots-clés stratégiques et +250 % de trafic organique en 4 mois."
      },
      {
        title: "Clinique esthétique",
        sector: "Santé",
        challenge:
          "La clinique souhaitait plus de rendez-vous locaux mais n'apparaissait pas sur Google Maps.",
        result:
          "+180 % d'appels via le référencement local et visibilité accrue sur les requêtes géolocalisées."
      }
    ],
    faqs: [
      {
        question: "En combien de temps voit-on les résultats SEO ?",
        answer:
          "Les premiers résultats apparaissent généralement entre 2 et 4 mois. Pour des mots-clés très concurrentiels, il faut 6 à 12 mois."
      },
      {
        question: "Travaillez-vous uniquement le SEO au Maroc ?",
        answer:
          "Non, nous optimisons aussi pour la France, la Belgique et les marchés anglophones selon vos objectifs."
      },
      {
        question: "SEO ou Google Ads : que choisir ?",
        answer:
          "Le SEO est durable et rentable à long terme, Google Ads apporte des résultats rapides. La combinaison des deux est souvent idéale."
      },
      {
        question: "Réalisez-vous des audits SEO ?",
        answer:
          "Oui, nous proposons des audits techniques et sémantiques pour identifier les actions prioritaires."
      },
      {
        question: "Y a-t-il un engagement minimum ?",
        answer:
          "Nous recommandons un minimum de 3 mois pour observer les résultats, et 6 à 12 mois pour des objectifs ambitieux."
      }
    ],
    relatedServices: [
      { label: "Création de site web à Rabat", href: "/creation-site-web-rabat" },
      { label: "Agence Google Ads Maroc", href: "/agence-google-ads-maroc" }
    ],
    relatedBlog: {
      label: "Comment choisir son agence web à Rabat",
      href: "/blog/choisir-agence-web-rabat"
    },
    metaTitle: "Agence SEO Rabat – Référencement Google Maroc",
    metaDescription:
      "Agence SEO à Rabat : audit, contenu, netlinking et SEO local pour dominer Google.ma. I TEC WEB booste votre visibilité et vos leads qualifiés.",
    keywords: [
      "agence SEO Rabat",
      "référencement naturel Maroc",
      "SEO Google Maroc",
      "audit SEO Rabat",
      "SEO local Rabat",
    ],
    ogImage: "/og/agence-seo-rabat-og.jpg",
    ogAlt: "Agence SEO à Rabat – I TEC WEB"
  },
  {
    slug: "agence-google-ads-maroc",
    h1: "Agence Google Ads au Maroc – Campagnes à ROI Élevé",
    serviceLabel: "Google Ads",
    serviceLabelCapitalized: "Google Ads",
    projectLabel: "Google Ads",
    intro: [
      "Google Ads est le levier le plus rapide pour générer des leads qualifiés au Maroc. Mais sans une stratégie rigoureuse, le budget peut se perdre très vite. L'enjeu : attirer les bons prospects, au bon coût, avec des messages qui convertissent.",
      "I TEC WEB conçoit des campagnes Google Ads orientées performance. Nous mettons en place une structure claire, un ciblage précis et un suivi complet des conversions. Chaque annonce est testée, optimisée et alignée avec vos objectifs business : appels, devis, ventes ou inscriptions.",
      "Notre approche combine data et créativité. Nous analysons vos coûts d'acquisition, votre ROAS et les segments les plus rentables pour ajuster les campagnes en continu. Le résultat : un ROI mesurable, des leads qualifiés et une croissance rapide."
    ],
    includes: [
      "Audit de votre compte Google Ads ou stratégie de lancement",
      "Structure de campagnes Search, Display et Performance Max",
      "Rédaction d'annonces persuasives et extensions",
      "Suivi des conversions GA4 et Tag Manager",
      "Optimisation des landing pages pour améliorer le Quality Score",
      "A/B tests sur mots-clés et messages",
      "Optimisation du coût par lead et du ROAS",
      "Reporting clair et recommandations hebdomadaires",
    ],
    steps: [
      {
        title: "Audit & objectifs",
        description:
          "Nous analysons votre marché, vos marges et vos objectifs pour définir un budget et des KPIs réalistes."
      },
      {
        title: "Structuration des campagnes",
        description:
          "Création de campagnes segmentées par intention de recherche, avec des groupes d'annonces pertinents."
      },
      {
        title: "Création des annonces",
        description:
          "Rédaction d'annonces persuasives et mise en place des extensions pour maximiser le taux de clic."
      },
      {
        title: "Tracking & optimisation",
        description:
          "Mise en place du suivi des conversions, tests A/B et optimisation des enchères."
      },
      {
        title: "Scale & rentabilité",
        description:
          "Une fois les campagnes rentables, nous augmentons progressivement le budget pour amplifier les résultats."
      }
    ],
    differentiators: [
      {
        title: "ROI avant tout",
        description:
          "Nous optimisons vos campagnes pour générer des leads rentables, pas seulement des clics."
      },
      {
        title: "Suivi des conversions précis",
        description:
          "GA4 et Tag Manager nous permettent de mesurer chaque action et d'optimiser sur des données fiables."
      },
      {
        title: "Approche multicanal",
        description:
          "Nous combinons Google Ads avec Social Ads pour multiplier les points de contact et améliorer la conversion."
      }
    ],
    caseStudies: [
      {
        title: "E-commerce électronique",
        sector: "Commerce en ligne",
        challenge:
          "Le coût par achat était trop élevé et le compte Ads manquait de structure.",
        result:
          "CPA réduit de 38 % et ROAS multiplié par 2,6 en 10 semaines."
      },
      {
        title: "Cabinet juridique",
        sector: "Services",
        challenge:
          "Générer plus d'appels qualifiés dans un secteur très concurrentiel.",
        result:
          "+120 % d'appels en 2 mois et coût par lead divisé par 2."
      }
    ],
    faqs: [
      {
        question: "Quel budget minimum recommandez-vous ?",
        answer:
          "Nous recommandons un budget publicitaire minimum de 3 000 MAD par mois pour tester et optimiser efficacement."
      },
      {
        question: "Quand verrai-je les premiers résultats ?",
        answer:
          "Les premières conversions arrivent dès la mise en ligne. Les 30 premiers jours servent à stabiliser et optimiser."
      },
      {
        question: "Gérez-vous aussi Facebook et Instagram Ads ?",
        answer:
          "Oui, nous gérons les Social Ads pour amplifier vos campagnes et augmenter les conversions."
      },
      {
        question: "Le compte Ads m'appartient-il ?",
        answer:
          "Oui, nous travaillons directement sur votre compte. Vous conservez l'historique et les données."
      },
      {
        question: "Comment mesurez-vous le ROI ?",
        answer:
          "Nous suivons les conversions via GA4 et Tag Manager et calculons le coût par lead, le ROAS et la rentabilité."
      }
    ],
    relatedServices: [
      { label: "Agence SEO à Rabat", href: "/agence-seo-rabat" },
      { label: "Création de site web à Rabat", href: "/creation-site-web-rabat" }
    ],
    relatedBlog: {
      label: "Combien coûte la création d'un site web au Maroc ?",
      href: "/blog/cout-creation-site-web-maroc"
    },
    metaTitle: "Agence Google Ads Maroc – ROI Mesurable",
    metaDescription:
      "Agence Google Ads au Maroc : campagnes Search, Display et Performance Max optimisées pour un ROI mesurable. I TEC WEB booste vos leads.",
    keywords: [
      "agence Google Ads Maroc",
      "publicité Google Rabat",
      "SEA Maroc",
      "campagne Google Ads",
      "ROAS Maroc",
    ],
    ogImage: "/og/agence-google-ads-maroc-og.jpg",
    ogAlt: "Agence Google Ads au Maroc – I TEC WEB"
  },
  {
    slug: "design-graphique-rabat",
    h1: "Design Graphique & Identité Visuelle à Rabat",
    serviceLabel: "design graphique",
    serviceLabelCapitalized: "Design graphique",
    projectLabel: "de design graphique",
    intro: [
      "Une identité visuelle forte est un avantage concurrentiel majeur. Elle permet de se différencier, de gagner en crédibilité et de renforcer la confiance des clients. À Rabat, les marques qui investissent dans leur image sont celles qui marquent durablement leur audience.",
      "I TEC WEB conçoit des identités visuelles cohérentes et mémorables : logo, charte graphique, supports print et design digital. Notre approche combine créativité et stratégie afin de traduire vos valeurs en un univers graphique clair, professionnel et adapté à vos canaux.",
      "Nous travaillons main dans la main avec vous pour garantir un résultat qui vous ressemble. Chaque livrable est pensé pour être déployé facilement sur le web, les réseaux sociaux, les documents commerciaux et les campagnes marketing."
    ],
    includes: [
      "Workshop de positionnement et d'univers de marque",
      "Création de logo et déclinaisons",
      "Charte graphique complète (couleurs, typographies, usages)",
      "Design UI/UX pour sites et applications",
      "Supports print : cartes, brochures, affiches",
      "Templates réseaux sociaux et campagnes",
      "Motion design léger pour animations",
      "Livraison de fichiers prêts pour le web et l'impression",
    ],
    steps: [
      {
        title: "Immersion & stratégie de marque",
        description:
          "Nous analysons votre marché, vos concurrents et votre audience pour définir un positionnement visuel pertinent."
      },
      {
        title: "Création & exploration",
        description:
          "Propositions graphiques variées, moodboards et directions créatives pour valider le style."
      },
      {
        title: "Design & itérations",
        description:
          "Nous affinons les designs choisis et créons les déclinaisons nécessaires selon vos supports."
      },
      {
        title: "Validation & livraison",
        description:
          "Remise d'un dossier complet prêt pour l'usage web, print et réseaux sociaux."
      },
      {
        title: "Accompagnement",
        description:
          "Nous vous accompagnons dans l'application de la charte et les futures évolutions."
      }
    ],
    differentiators: [
      {
        title: "Design aligné business",
        description:
          "Nous créons une identité qui soutient vos objectifs commerciaux, pas seulement un visuel esthétique."
      },
      {
        title: "Cohérence multi-support",
        description:
          "Du site web aux brochures, votre image reste homogène et reconnaissable partout."
      },
      {
        title: "Créativité + méthode",
        description:
          "Nous allions inspiration, recherche et itérations pour obtenir un résultat solide et intemporel."
      }
    ],
    caseStudies: [
      {
        title: "Restaurant gastronomique à Rabat",
        sector: "Restauration",
        challenge:
          "L'établissement souhaitait moderniser son image sans perdre son positionnement premium.",
        result:
          "Nouvelle identité visuelle, hausse de 45 % des réservations via Instagram et meilleure reconnaissance de marque."
      },
      {
        title: "Startup SaaS fintech",
        sector: "Tech",
        challenge:
          "Besoin d'une identité crédible pour convaincre des partenaires internationaux.",
        result:
          "Charte graphique complète, pitch deck aligné, et levée de fonds sécurisée en 6 mois."
      }
    ],
    faqs: [
      {
        question: "Combien de concepts de logo proposez-vous ?",
        answer:
          "Nous proposons généralement 3 directions créatives distinctes, puis nous affinons la meilleure selon vos retours."
      },
      {
        question: "Quels fichiers vais-je recevoir ?",
        answer:
          "Vous recevez les fichiers vectoriels (SVG, PDF) et bitmap (PNG) ainsi qu'une charte graphique claire."
      },
      {
        question: "Pouvez-vous moderniser une identité existante ?",
        answer:
          "Oui, nous faisons des refontes en respectant l'ADN de votre marque tout en la rendant plus moderne."
      },
      {
        question: "Proposez-vous du design pour les réseaux sociaux ?",
        answer:
          "Oui, nous fournissons des templates pour Instagram, Facebook et TikTok afin de garder une cohérence visuelle."
      },
      {
        question: "Combien de temps prend un projet d'identité visuelle ?",
        answer:
          "En moyenne 2 à 4 semaines selon le périmètre et le nombre de supports."
      }
    ],
    relatedServices: [
      { label: "Création de site web à Rabat", href: "/creation-site-web-rabat" },
      { label: "Agence SEO à Rabat", href: "/agence-seo-rabat" }
    ],
    relatedBlog: {
      label: "Comment choisir son agence web à Rabat",
      href: "/blog/choisir-agence-web-rabat"
    },
    metaTitle: "Design Graphique Rabat – Identité Visuelle Forte",
    metaDescription:
      "Design graphique à Rabat : logo, charte graphique, UI/UX et supports print. I TEC WEB crée des identités visuelles fortes et cohérentes.",
    keywords: [
      "design graphique Rabat",
      "identité visuelle Maroc",
      "création logo Rabat",
      "charte graphique Maroc",
      "UI UX Rabat",
    ],
    ogImage: "/og/design-graphique-rabat-og.jpg",
    ogAlt: "Design graphique à Rabat – I TEC WEB"
  }
  ,
  {
    slug: "audit-seo-maroc",
    h1: "Audit SEO au Maroc - Diagnostic, priorites et roadmap 90 jours",
    serviceLabel: "audit SEO",
    serviceLabelCapitalized: "Audit SEO",
    projectLabel: "d'audit SEO",
    heroEyebrow: "Audit SEO & roadmap",
    heroSubtitle:
      "Nous identifions les freins qui bloquent votre croissance organique puis nous priorisons les actions qui ont un vrai impact business.",
    kpis: [
      { value: "7 j", label: "delai moyen d'audit" },
      { value: "90 j", label: "roadmap priorisee" },
      { value: "ROI", label: "vision orientee revenu" },
    ],
    intro: [
      "Un audit SEO utile ne doit pas vous noyer sous une checklist de 120 pages. Il doit clarifier ou vous perdez de la visibilite, quelles pages doivent etre corrigees en premier et quels quick wins peuvent accelerer vos leads. Au Maroc, beaucoup d'entreprises investissent dans du contenu ou du netlinking alors que les blocages les plus critiques se trouvent souvent dans l'architecture, les pages business, le maillage et le tracking.",
      "Chez I TEC WEB, nous realisons des audits SEO relies a vos objectifs commerciaux. Nous analysons la technique, le contenu, l'intention de recherche, la concurrence, le CTR, les conversions et la qualite de vos pages money. L'objectif n'est pas de lister des erreurs, mais de transformer vos constats SEO en plan d'action executable par priorite.",
      "Vous repartez avec une vision claire : ce qu'il faut corriger immediatement, ce qu'il faut planifier sur 90 jours et ce qu'il faut ignorer pour ne pas disperser vos budgets. C'est la bonne base si vous voulez prendre de meilleures decisions avant une refonte, une campagne de contenu ou une mission de netlinking."
    ],
    includes: [
      "Audit technique : indexation, crawl, performances et Core Web Vitals",
      "Analyse des pages qui generent ou devraient generer les leads",
      "Lecture des intentions de recherche et ecarts concurrentiels",
      "Diagnostic du maillage interne et des clusters de contenu",
      "Audit CTR, titles, metas et qualite des snippets",
      "Revue du tracking, des formulaires et des points de friction",
      "Priorisation quick wins, chantiers structurants et chantiers a differer",
      "Roadmap 90 jours avec niveau d'impact et effort estime",
    ],
    steps: [
      {
        title: "Cadrage business",
        description:
          "Nous alignons l'audit sur vos objectifs : leads, prises de rendez-vous, ecommerce, demandes locales ou croissance de marque."
      },
      {
        title: "Collecte et exploration",
        description:
          "Nous explorons votre site, vos templates, vos donnees Search Console, vos pages strategiques et votre environnement concurrentiel."
      },
      {
        title: "Lecture des blocages",
        description:
          "Nous isolons ce qui freine vraiment la visibilite : technique, architecture, contenus, maillage ou conversion."
      },
      {
        title: "Priorisation 90 jours",
        description:
          "Chaque recommandation est classee selon l'impact estime, la complexite de mise en oeuvre et la valeur business."
      },
      {
        title: "Restitution actionnable",
        description:
          "Vous recevez une feuille de route claire, exploitable par votre equipe ou notre studio d'execution."
      }
    ],
    differentiators: [
      {
        title: "Audit relie a vos revenus",
        description:
          "Nous evaluons d'abord les pages et requetes qui influencent votre pipeline commercial, pas les vanity metrics."
      },
      {
        title: "Plan lisible, pas jargon technique",
        description:
          "Chaque recommandation est formulee pour etre comprise, arbitree et executee rapidement par une equipe dirigeante ou marketing."
      },
      {
        title: "Vision SEO + CRO",
        description:
          "Nous regardons aussi comment vos pages transforment le trafic en opportunites, car ranker sans convertir reste insuffisant."
      }
    ],
    caseStudies: [
      {
        title: "Cabinet B2B Rabat",
        sector: "Services B2B",
        challenge:
          "Le site attirait peu de leads malgre plusieurs articles publies. Les pages service n'avaient pas de priorite claire.",
        result:
          "Roadmap executee en 60 jours, +74 % de clics organiques et 2,1x plus de formulaires qualifies."
      },
      {
        title: "E-commerce niche Maroc",
        sector: "E-commerce",
        challenge:
          "Le budget SEO etait disperse entre articles, campagnes et optimisations mineures sans vision commune.",
        result:
          "Audit recentre sur les pages categories et fiches prioritaires, +29 % de revenu organique en 3 mois."
      }
    ],
    faqs: [
      {
        question: "A qui s'adresse un audit SEO ?",
        answer:
          "Aux entreprises qui veulent comprendre pourquoi elles ne rankent pas assez, pourquoi le trafic convertit mal, ou quelles actions prioriser avant d'investir davantage."
      },
      {
        question: "Combien de temps prend un audit SEO complet ?",
        answer:
          "En moyenne 5 a 7 jours ouvres selon le nombre de pages, la complexite du site et l'acces aux donnees analytics et Search Console."
      },
      {
        question: "L'audit inclut-il la concurrence ?",
        answer:
          "Oui. Nous comparons votre structure, vos contenus, vos pages fortes et votre couverture thematique face aux concurrents les mieux places."
      },
      {
        question: "Recevons-nous une roadmap exploitable ?",
        answer:
          "Oui. Le livrable inclut une priorisation claire avec quick wins, chantiers structurants et ordre d'execution recommande."
      },
      {
        question: "Pouvez-vous executer ensuite les recommandations ?",
        answer:
          "Oui. Nous pouvons prendre en charge l'execution SEO, contenu, CRO, developpement ou coordination avec votre equipe interne."
      }
    ],
    relatedServices: [
      { label: "SEO Technique au Maroc", href: "/seo-technique-maroc" },
      { label: "Netlinking au Maroc", href: "/netlinking-maroc" }
    ],
    relatedBlog: {
      label: "Audit SEO Maroc 2026 : comment identifier les vraies priorites",
      href: "/blog/audit-seo-maroc-2026"
    },
    metaTitle: "Audit SEO Maroc - Diagnostic & Roadmap 90 jours",
    metaDescription:
      "Audit SEO au Maroc par I TEC WEB : diagnostic technique, editorial et conversion avec roadmap 90 jours priorisee selon votre impact business.",
    keywords: [
      "audit SEO maroc",
      "audit referencement maroc",
      "audit seo rabat",
      "roadmap seo 90 jours",
      "diagnostic seo maroc",
    ],
    ogImage: "/og/audit-seo-maroc-og.svg",
    ogAlt: "Audit SEO au Maroc par I TEC WEB"
  },
  {
    slug: "seo-local-rabat",
    h1: "SEO Local a Rabat - Google Maps, avis et demandes qualifiees",
    serviceLabel: "SEO local",
    serviceLabelCapitalized: "SEO local",
    projectLabel: "de SEO local",
    heroEyebrow: "Referencement local",
    heroSubtitle:
      "Nous renforcons votre visibilite locale sur Google Search et Maps pour capter les recherches proches de l'acte d'achat.",
    kpis: [
      { value: "Top 3", label: "objectif pack local" },
      { value: "+ appels", label: "leads geolocalises" },
      { value: "Maps", label: "surface strategique" },
    ],
    intro: [
      "Quand un prospect tape un service avec une ville, il ne compare pas cinquante options : il clique sur les entreprises les plus visibles, les mieux notees et les plus rassurantes. C'est exactement la logique du SEO local. Pour une entreprise basee a Rabat, Salé, Temara ou Casablanca, la visibilite locale influence directement les appels, les messages WhatsApp et les demandes de devis.",
      "Le SEO local ne se limite pas a ouvrir une fiche Google Business Profile. Il faut aussi travailler les pages locales, les avis, les contenus geolocalises, les citations coherentes et les signaux de confiance qui aident Google a comprendre votre zone de service. Nous construisons cet ecosysteme de maniere rigoureuse pour que votre entreprise ressorte aux bons endroits, sur les bonnes requetes.",
      "Notre approche vise les requetes transactionnelles les plus rentables. Nous optimisons votre presence locale pour capter plus de leads, mieux qualifier l'intention et renforcer votre credibilite au moment exact ou le client cherche une solution dans votre zone geographique."
    ],
    includes: [
      "Audit et optimisation complete de votre Google Business Profile",
      "Strategie de categories, services, photos et posts locaux",
      "Pages locales optimisees pour Rabat et zones prioritaires",
      "Mise en place des signaux de confiance et schema LocalBusiness",
      "Strategie d'acquisition et de gestion des avis clients",
      "Citations locales coherentes sur annuaires et references utiles",
      "Maillage interne entre pages services, villes et contact",
      "Reporting des appels, clics, demandes d'itineraire et leads",
    ],
    steps: [
      {
        title: "Audit de visibilite locale",
        description:
          "Nous analysons votre fiche, vos pages locales, vos avis et votre positionnement sur les requetes prioritaires de votre zone."
      },
      {
        title: "Optimisation GBP",
        description:
          "Categories, services, FAQ, posts, photos, zones desservies et coherence NAP sont travailles en profondeur."
      },
      {
        title: "Renforcement on-site",
        description:
          "Nous structurons les pages locales, les preuves, le maillage et la conversion pour soutenir la fiche Google."
      },
      {
        title: "Avis et citations",
        description:
          "Nous mettons en place un systeme pour collecter plus d'avis et maintenir des citations locales propres."
      },
      {
        title: "Pilotage local",
        description:
          "Nous suivons appels, clics, messages et mots-cles locaux pour ajuster l'execution."
      }
    ],
    differentiators: [
      {
        title: "Vision Maps + site",
        description:
          "Nous ne traitons pas la fiche Google de facon isolee : votre site et votre presence locale travaillent ensemble."
      },
      {
        title: "Approche orientee leads",
        description:
          "Nous visons les requetes qui declenchent appels, rendez-vous et demandes locales, pas seulement la visibilite pour la visibilite."
      },
      {
        title: "Execution adaptee au Maroc",
        description:
          "Nous integrons les habitudes de recherche locales, les zones desservies et les preuves attendues par les clients marocains."
      }
    ],
    caseStudies: [
      {
        title: "Clinique a Rabat",
        sector: "Sante",
        challenge:
          "La fiche Google etait peu optimisee, les avis anciens et les pages locales inexistantes.",
        result:
          "+63 % d'appels depuis Google en 90 jours et forte progression sur les recherches locales prioritaires."
      },
      {
        title: "Societe de services B2B",
        sector: "B2B",
        challenge:
          "Visibilite faible sur les recherches a Rabat alors que l'entreprise etait bien implantee hors ligne.",
        result:
          "Top 3 local pack sur plusieurs requetes business et hausse nette des demandes entrantes."
      }
    ],
    faqs: [
      {
        question: "Le SEO local fonctionne-t-il pour une entreprise de services ?",
        answer:
          "Oui, surtout si vos prospects cherchent un prestataire dans une ville ou une zone precise. C'est l'un des leviers les plus rentables pour les services locaux."
      },
      {
        question: "Faut-il une fiche Google Business Profile ?",
        answer:
          "Oui. C'est la base de la presence locale sur Google Maps et un signal de confiance majeur pour le referencement local."
      },
      {
        question: "Peut-on cibler plusieurs zones autour de Rabat ?",
        answer:
          "Oui, a condition de le faire proprement avec des pages utiles, une logique de service area et sans duplication abusive."
      },
      {
        question: "Les avis ont-ils un impact reel ?",
        answer:
          "Oui. Ils renforcent le taux de clic, la confiance et la qualite percue de votre presence locale."
      },
      {
        question: "En combien de temps voit-on des effets ?",
        answer:
          "Des signaux peuvent apparaitre en quelques semaines, mais une presence locale solide se construit sur 2 a 4 mois selon la concurrence."
      }
    ],
    relatedServices: [
      { label: "Audit SEO au Maroc", href: "/audit-seo-maroc" },
      { label: "Agence Google Ads au Maroc", href: "/agence-google-ads-maroc" }
    ],
    relatedBlog: {
      label: "Google Business Profile Rabat 2026",
      href: "/blog/google-business-profile-rabat-2026"
    },
    metaTitle: "SEO Local Rabat - Google Maps & Leads Locaux",
    metaDescription:
      "SEO local a Rabat par I TEC WEB : Google Business Profile, pages locales, avis et strategie Maps pour augmenter vos appels et demandes qualifiees.",
    keywords: [
      "seo local rabat",
      "referencement local rabat",
      "google maps rabat",
      "google business profile maroc",
      "seo local maroc",
    ],
    ogImage: "/og/seo-local-rabat-og.svg",
    ogAlt: "SEO local a Rabat par I TEC WEB"
  },
  {
    slug: "seo-technique-maroc",
    h1: "SEO Technique au Maroc - Performance, indexation et architecture saine",
    serviceLabel: "SEO technique",
    serviceLabelCapitalized: "SEO technique",
    projectLabel: "de SEO technique",
    heroEyebrow: "SEO technique & performance",
    heroSubtitle:
      "Nous corrigeons les blocages invisibles qui limitent vos positions : vitesse, rendu, crawl, indexation, structure et donnees techniques.",
    kpis: [
      { value: "CWV", label: "focus performance" },
      { value: "0 blocage", label: "objectif indexation" },
      { value: "mobile", label: "priorite execution" },
    ],
    intro: [
      "Un site peut sembler beau et pourtant sous-performer severement sur Google. La cause est souvent technique : rendu lent, fichiers trop lourds, architecture confuse, duplication, erreurs d'indexation, mauvais canonicals ou structure HTML insuffisante. Ces problemes restent invisibles pour un dirigeant, mais ils peuvent freiner fortement votre visibilite organique.",
      "Chez I TEC WEB, nous traitons le SEO technique comme une infrastructure de croissance. Nous analysons les Core Web Vitals, la sante du crawl, la structure des templates, le maillage technique, les donnees structurees et la compatibilite mobile. Nous cherchons ce qui empeche votre site de donner a Google un signal clair de qualite et de pertinence.",
      "Le resultat n'est pas seulement un site plus rapide. C'est un site plus facile a explorer, mieux compris par les moteurs, plus stable sur mobile et plus efficace pour soutenir vos pages business. Ce travail est particulierement critique avant une phase de contenu, de netlinking ou de scale payant."
    ],
    includes: [
      "Audit performances, LCP, CLS, INP et rendu des templates",
      "Analyse crawl, indexation, robots, sitemaps et canonicals",
      "Correction des erreurs structurelles et doublons techniques",
      "Optimisation images, scripts tiers, cache et chargement critique",
      "Revue mobile-first et stabilite visuelle des pages clees",
      "Implementation ou correction des donnees structurees",
      "Verification du maillage technique et de la profondeur de clic",
      "Plan de correctifs priorises avec validation post-deploiement",
    ],
    steps: [
      {
        title: "Audit technique",
        description:
          "Nous analysons la performance reelle, le comportement du crawl et la qualite structurelle des pages les plus importantes."
      },
      {
        title: "Cartographie des blocages",
        description:
          "Chaque probleme est relie a son impact potentiel : indexation, positionnement, UX mobile ou vitesse de chargement."
      },
      {
        title: "Execution des correctifs",
        description:
          "Nous corrigions ou pilotons les correctifs prioritaires sur le code, les templates et la configuration SEO."
      },
      {
        title: "Validation terrain",
        description:
          "Nous re-testons apres correction pour verifier l'amelioration des signaux techniques et l'absence d'effets secondaires."
      },
      {
        title: "Transmission et monitoring",
        description:
          "Vous obtenez une base technique plus saine et un suivi des points sensibles a maintenir dans le temps."
      }
    ],
    differentiators: [
      {
        title: "Technique reliee a la croissance",
        description:
          "Nous ne corrigeons pas des scores abstraits : nous traitons ce qui renforce les pages strategiques et la conversion mobile."
      },
      {
        title: "Execution senior sur Next.js et stacks modernes",
        description:
          "Notre equipe sait intervenir sur des bases techniques reelles, pas seulement produire des recommandations theoriques."
      },
      {
        title: "Vision SEO + UX",
        description:
          "La performance n'est pas seulement une question de ranking, elle conditionne aussi la confiance, la lisibilite et le taux de conversion."
      }
    ],
    caseStudies: [
      {
        title: "Refonte corporate B2B",
        sector: "Services B2B",
        challenge:
          "Site lent, lourd et avec multiples doublons indexables apres migration.",
        result:
          "Core Web Vitals redresses, indexation nettoyee et progression organique sur les pages services en moins de 10 semaines."
      },
      {
        title: "Media de niche",
        sector: "Contenu & publication",
        challenge:
          "Problemes de rendu mobile et de profondeur de navigation qui limitaient la decouverte du contenu.",
        result:
          "Temps de chargement reduit de plus de 40 % et meilleure exploration des clusters clefs."
      }
    ],
    faqs: [
      {
        question: "Le SEO technique est-il utile sur un petit site ?",
        answer:
          "Oui. Meme sur un site compact, des problemes de vitesse, d'indexation ou de structure peuvent bloquer votre progression."
      },
      {
        question: "Travaillez-vous sur Next.js, WordPress ou autres CMS ?",
        answer:
          "Oui. Nous adaptons l'analyse et les correctifs a votre stack, avec une preference forte pour les architectures modernes et performantes."
      },
      {
        question: "Le SEO technique suffit-il a lui seul ?",
        answer:
          "Non. Il debloque le potentiel, mais doit ensuite etre relie a une strategie de pages, de contenus et de conversion."
      },
      {
        question: "Quand faut-il faire ce chantier ?",
        answer:
          "Avant une acceleration SEO, avant une refonte ou quand vous constatez que votre site plafonne malgre des efforts editoriaux."
      },
      {
        question: "Mesure-t-on l'impact apres correction ?",
        answer:
          "Oui. Nous validons les gains techniques puis suivons leur effet sur le crawl, l'UX et les pages prioritaires."
      }
    ],
    relatedServices: [
      { label: "Audit SEO au Maroc", href: "/audit-seo-maroc" },
      { label: "Creation de site web a Rabat", href: "/creation-site-web-rabat" }
    ],
    relatedBlog: {
      label: "Refonte de site web et SEO au Maroc",
      href: "/blog/refonte-site-web-seo-maroc"
    },
    metaTitle: "SEO Technique Maroc - Performance & Indexation",
    metaDescription:
      "SEO technique au Maroc par I TEC WEB : vitesse, indexation, architecture, mobile et schema pour corriger les freins qui bloquent vos positions.",
    keywords: [
      "seo technique maroc",
      "performance site web maroc",
      "core web vitals maroc",
      "indexation google maroc",
      "agence seo technique maroc",
    ],
    ogImage: "/og/seo-technique-maroc-og.svg",
    ogAlt: "SEO technique au Maroc par I TEC WEB"
  },
  {
    slug: "netlinking-maroc",
    h1: "Netlinking au Maroc - Autorite SEO et liens qui renforcent vos pages business",
    serviceLabel: "netlinking",
    serviceLabelCapitalized: "Netlinking",
    projectLabel: "de netlinking",
    heroEyebrow: "Netlinking & autorite",
    heroSubtitle:
      "Nous construisons une autorite utile, reliee a vos pages les plus rentables et a votre reputation de marque.",
    kpis: [
      { value: "+ autorite", label: "signal thematique" },
      { value: "pages money", label: "focus business" },
      { value: "qualite", label: "priorite absolue" },
    ],
    intro: [
      "Le netlinking reste un levier puissant, mais mal pilote il devient vite du budget gaspille. Des dizaines de liens sans pertinence, des ancres forcees ou des pages cibles mal choisies n'ameliorent ni votre autorite reelle ni vos conversions. Ce qui compte, c'est la coherence entre les liens obtenus, la thematique du site, la page cible et l'objectif business poursuivi.",
      "Chez I TEC WEB, nous utilisons le netlinking comme un accelerateur d'autorite pour les pages qui meritent d'etre poussees : pages services, pages categories, cas clients et contenus piliers. Nous regardons aussi votre profil de liens actuel, vos ancres, vos mentions non liees et les opportunites d'assets linkables ou de digital PR.",
      "Notre approche vise la durabilite. Nous privilegions les liens credibles, thematiques et geographiquement utiles quand c'est pertinent, afin de soutenir vos positions sans construire un profil artificiel. Vous gagnez une autorite plus saine et des pages business mieux armees pour ranker."
    ],
    includes: [
      "Audit du profil de backlinks et des risques de sur-optimisation",
      "Selection des pages cibles les plus strategiques",
      "Strategie d'ancres naturelle et diversifiee",
      "Recherche de sites, medias et partenaires pertinents",
      "Outreach qualifie et digital PR selective",
      "Recuperation de mentions de marque non liees",
      "Suivi de l'impact des liens sur les pages prioritaires",
      "Reporting mensuel oriente qualite, pas volume brut",
    ],
    steps: [
      {
        title: "Audit d'autorite",
        description:
          "Nous analysons votre profil de liens, vos ancres, vos pages ciblees et les opportunites les plus credibles."
      },
      {
        title: "Selection des priorites",
        description:
          "Nous choisissons les pages a pousser selon leur potentiel SEO et leur valeur commerciale."
      },
      {
        title: "Sourcing et outreach",
        description:
          "Nous identifions des sources pertinentes et menons une acquisition de liens structuree et selective."
      },
      {
        title: "Consolidation du profil",
        description:
          "Nous veillons a la coherence des ancres, a la diversification et a l'equilibre entre marque, URL et ancres descriptives."
      },
      {
        title: "Mesure d'impact",
        description:
          "Nous suivons les mouvements de visibilite et l'effet sur les pages business plutot que de compter seulement les domaines."
      }
    ],
    differentiators: [
      {
        title: "Netlinking relie aux pages qui convertissent",
        description:
          "Nous evitons les campagnes abstraites et concentrons l'autorite sur les actifs qui soutiennent vos leads et vos revenus."
      },
      {
        title: "Qualite avant volume",
        description:
          "Nous preferons moins de liens, mais plus credibles, plus thematiques et plus utiles a votre marque."
      },
      {
        title: "Pilotage editorial et PR",
        description:
          "Nous combinons contenus, assets, outreach et digital PR pour construire une autorite plus naturelle."
      }
    ],
    caseStudies: [
      {
        title: "Marque ecommerce premium",
        sector: "E-commerce",
        challenge:
          "Le site etait bien optimise on-page mais manquait d'autorite pour depasser les leaders du secteur.",
        result:
          "Renforcement des categories business et progression de plusieurs requetes transactionnelles en top 5."
      },
      {
        title: "Editeur SaaS B2B",
        sector: "SaaS",
        challenge:
          "Le contenu existait, mais aucun actif n'etait suffisamment soutenu par des liens de qualite.",
        result:
          "Autorite thematique renforcee, meilleures positions sur les pages solutions et hausse des demos demandees."
      }
    ],
    faqs: [
      {
        question: "Le netlinking est-il encore important en 2026 ?",
        answer:
          "Oui, a condition d'etre propre, pertinent et relie a des pages de qualite. L'autorite reste un signal important pour Google."
      },
      {
        question: "Achetez-vous des liens en masse ?",
        answer:
          "Non. Nous privilegions une logique selective, thematique et durable plutot qu'une logique de volume a faible valeur."
      },
      {
        question: "Peut-on faire du netlinking sans contenu ?",
        answer:
          "C'est moins efficace. Les meilleurs resultats viennent quand les liens renforcent deja une bonne structure et des pages solides."
      },
      {
        question: "Sur quelles pages faut-il envoyer les liens ?",
        answer:
          "Sur les pages qui ont un vrai potentiel business : services, categories, pages solutions ou contenus piliers bien choisis."
      },
      {
        question: "Comment mesurez-vous la qualite ?",
        answer:
          "Nous regardons la pertinence thematique, la coherence d'ancre, la credibilite de la source et l'impact reel sur les pages ciblees."
      }
    ],
    relatedServices: [
      { label: "Audit SEO au Maroc", href: "/audit-seo-maroc" },
      { label: "SEO Technique au Maroc", href: "/seo-technique-maroc" }
    ],
    relatedBlog: {
      label: "Netlinking Maroc 2026 : ce qui fonctionne encore",
      href: "/blog/netlinking-maroc-2026"
    },
    metaTitle: "Netlinking Maroc - Autorite SEO & Digital PR",
    metaDescription:
      "Netlinking au Maroc par I TEC WEB : liens qualitatifs, digital PR et strategie d'autorite pour soutenir vos pages business et vos positions Google.",
    keywords: [
      "netlinking maroc",
      "backlinks maroc",
      "autorite seo maroc",
      "digital pr maroc",
      "liens seo maroc",
    ],
    ogImage: "/og/netlinking-maroc-og.svg",
    ogAlt: "Netlinking au Maroc par I TEC WEB"
  },
  {
    slug: "landing-pages-cro-maroc",
    h1: "Landing Pages & CRO au Maroc - Plus de leads a trafic egal",
    serviceLabel: "landing pages et CRO",
    serviceLabelCapitalized: "Landing pages et CRO",
    projectLabel: "de landing pages et CRO",
    heroEyebrow: "Landing pages & conversion",
    heroSubtitle:
      "Nous concevons des pages qui clarifient l'offre, rassurent vite et transforment mieux le trafic SEO ou Ads en demandes qualifiees.",
    kpis: [
      { value: "+ conv.", label: "objectif principal" },
      { value: "A/B", label: "logique de test" },
      { value: "tracking", label: "pilotage data" },
    ],
    intro: [
      "Beaucoup d'entreprises pensent avoir un probleme de trafic alors que la vraie fuite se situe sur la page de destination. Le message n'est pas clair, la preuve sociale arrive trop tard, l'offre n'est pas assez concrete ou le formulaire demande trop d'effort. Dans ce contexte, augmenter le budget SEO ou Ads revient souvent a amplifier une page qui convertit mal.",
      "Nous concevons des landing pages orientees decision. Structure du message, hierarchy visuelle, preuves, objections, friction, CTA, tracking et logique mobile sont travailles ensemble pour simplifier le choix de l'utilisateur. Nous cherchons la clarte avant l'esthetique decorative.",
      "Cette offre est ideale si vous investissez deja en SEO ou Google Ads et que vous voulez rentabiliser davantage le trafic. L'objectif est simple : faire progresser vos taux de conversion, augmenter la qualite des leads et donner a votre acquisition un support plus performant."
    ],
    includes: [
      "Audit de la page actuelle et des fuites de conversion",
      "Clarification de l'offre, des promesses et des CTA",
      "Wireframe et structure CRO adaptes a votre funnel",
      "Copywriting de conversion et microcopy rassurante",
      "Design mobile-first et hiarchie visuelle premium",
      "Integration du tracking, des events et du CRM",
      "Mise en place de tests A/B ou hypotheses d'optimisation",
      "Lecture des performances et recommandations iteratives",
    ],
    steps: [
      {
        title: "Diagnostic conversion",
        description:
          "Nous analysons la page, les donnees et les points de friction qui freinent les soumissions ou les prises de contact."
      },
      {
        title: "Positionnement du message",
        description:
          "Nous reformulons l'offre, l'angle et la promesse pour rendre la valeur plus immediate et plus credible."
      },
      {
        title: "Design et architecture",
        description:
          "Nous construisons une page claire, orientee preuve, lisible sur mobile et centree sur une seule action principale."
      },
      {
        title: "Tracking et lancement",
        description:
          "Les events, formulaires, integrations et sources sont correctement suivis avant mise en ligne."
      },
      {
        title: "Optimisation continue",
        description:
          "Nous observons les comportements, testons des variantes et affinons la page selon les donnees reelles."
      }
    ],
    differentiators: [
      {
        title: "CRO relie a votre acquisition",
        description:
          "Nous pensons la page comme un maillon entre la promesse de l'annonce ou de la requete et la conversion finale."
      },
      {
        title: "Design qui sert le message",
        description:
          "Nous evitons les layouts generiques et privilegions une composition lisible, rassurante et strategique."
      },
      {
        title: "Tracking avant intuition",
        description:
          "Chaque page est instrumentee pour comprendre ce qui bloque, ce qui convainc et ce qui doit etre reteste."
      }
    ],
    caseStudies: [
      {
        title: "Campagne Google Ads B2B",
        sector: "Lead generation",
        challenge:
          "Bon trafic payant mais faible taux de prise de rendez-vous sur une page trop generaliste.",
        result:
          "Taux de conversion multiplie par 1,8 apres refonte du message, des preuves et du formulaire."
      },
      {
        title: "Offre premium ecommerce",
        sector: "E-commerce & acquisition",
        challenge:
          "La page de campagne ne differenciait pas assez l'offre et la preuve sociale etait quasi absente.",
        result:
          "Baisse du cout par lead et hausse nette de la qualite des demandes entrantes."
      }
    ],
    faqs: [
      {
        question: "Quelle difference entre une landing page et une page service ?",
        answer:
          "La landing page est concue pour une campagne ou une intention plus ciblee, avec une seule action principale et un discours plus direct."
      },
      {
        question: "Le CRO concerne-t-il aussi le trafic SEO ?",
        answer:
          "Oui. Une page SEO peut tres bien ranker mais convertir faiblement. Le CRO aide a mieux monetiser ce trafic organique."
      },
      {
        question: "Faut-il toujours faire des tests A/B ?",
        answer:
          "Pas necessairement des le premier jour, mais il faut au minimum poser des hypotheses de test et suivre les donnees correctement."
      },
      {
        question: "Pouvez-vous brancher la page a notre CRM ?",
        answer:
          "Oui. Nous integrons formulaires, CRM, pixels, events et outils d'automatisation selon votre stack."
      },
      {
        question: "En combien de temps peut-on lancer ?",
        answer:
          "Une landing page peut etre concue et mise en ligne rapidement, souvent en 1 a 3 semaines selon les integrations requises."
      }
    ],
    relatedServices: [
      { label: "Agence Google Ads au Maroc", href: "/agence-google-ads-maroc" },
      { label: "Audit SEO au Maroc", href: "/audit-seo-maroc" }
    ],
    relatedBlog: {
      label: "Landing page conversion Maroc",
      href: "/blog/landing-page-conversion-maroc"
    },
    metaTitle: "Landing Pages CRO Maroc - Conversion & Leads",
    metaDescription:
      "Landing pages et CRO au Maroc par I TEC WEB : message, preuve, tracking et optimisation continue pour augmenter vos leads et votre rendement d'acquisition.",
    keywords: [
      "landing page maroc",
      "cro maroc",
      "optimisation conversion maroc",
      "page de vente maroc",
      "landing page rabat",
    ],
    ogImage: "/og/landing-pages-cro-maroc-og.svg",
    ogAlt: "Landing pages et CRO au Maroc par I TEC WEB"
  },
  {
    slug: "geo-aeo-maroc",
    h1: "GEO / AEO au Maroc - Visibilite IA, answer engines et contenus citables",
    serviceLabel: "GEO et AEO",
    serviceLabelCapitalized: "GEO et AEO",
    projectLabel: "de GEO et AEO",
    heroEyebrow: "Visibilite IA",
    heroSubtitle:
      "Nous adaptons votre site aux nouvelles surfaces de decouverte : AI Overviews, moteurs generatifs et answer engines.",
    kpis: [
      { value: "IA", label: "surface emergente" },
      { value: "AEO", label: "reponses directes" },
      { value: "schema", label: "clarte machine" },
    ],
    intro: [
      "Le SEO classique reste central, mais une nouvelle couche de visibilite apparait : AI Overviews, moteurs generatifs, answer engines et agents conversationnels. Les sites qui seront cites demain ne seront pas seulement ceux qui rankent. Ce seront aussi ceux qui presentent une information claire, extractible, credible et facile a relier a une entite forte.",
      "Notre service GEO / AEO aide I TEC WEB et ses clients a preparer cette transition de maniere pragmatique. Nous structurons les contenus pour les rendre plus citables, plus fiables et mieux interpretes par les modeles : schema, FAQ, blocs reponses, architecture semantique, signaux de confiance, entites coherentes et pages policy utiles.",
      "L'enjeu n'est pas de courir apres un mot a la mode. L'enjeu est de rendre votre site plus visible dans les nouvelles interfaces de recherche, sans sacrifier le SEO classique. Nous traitons GEO comme une extension logique d'un site bien pense, bien structure et centre sur la valeur reelle."
    ],
    includes: [
      "Audit des contenus extractibles et des reponses a forte valeur",
      "Structuration AEO : FAQ, definitions, comparatifs et blocs clairs",
      "Schema markup adapte aux services, articles et entites",
      "Renforcement des signaux E-E-A-T et des preuves de confiance",
      "Optimisation des contenus pour citations et reponses synthese",
      "Mise en place de pages policy utiles (AI policy, ai.txt, llms.txt)",
      "Maillage entre services, cas clients, blog et preuves",
      "Suivi de visibilite IA et recommandations evolutives",
    ],
    steps: [
      {
        title: "Audit GEO",
        description:
          "Nous analysons la structure actuelle du site et sa capacite a etre comprise, citee et reutilisee correctement par les moteurs generatifs."
      },
      {
        title: "Priorisation des contenus",
        description:
          "Nous identifions les pages qui doivent devenir vos references citables : services, guides, FAQ et pages de confiance."
      },
      {
        title: "Structuration answer-first",
        description:
          "Nous reformulons les contenus pour mieux repondre, mieux definir et mieux resumer sans perdre la profondeur business."
      },
      {
        title: "Renforcement des signaux entites",
        description:
          "Nous consolidons schema, auteur, marque, preuves, policy et coherence semantique globale."
      },
      {
        title: "Mesure et iteration",
        description:
          "Nous observons l'evolution des citations, des impressions et de la visibilite conversationnelle pour ajuster la strategie."
      }
    ],
    differentiators: [
      {
        title: "Approche pragmatique et non marketing",
        description:
          "Nous appliquons GEO seulement la ou il cree de la valeur reelle, sans vendre de promesses floues."
      },
      {
        title: "Pont entre SEO classique et IA",
        description:
          "Le travail realise renforce aussi votre SEO, votre lisibilite editoriale et votre systeme de confiance global."
      },
      {
        title: "Execution technique et editoriale reunies",
        description:
          "Nous intervenons a la fois sur la structure du site, le balisage et la facon de rediger des contenus plus citables."
      }
    ],
    caseStudies: [
      {
        title: "Site agence premium",
        sector: "Services digitaux",
        challenge:
          "Le site etait visible sur Google mais peu structure pour les reponses generatives et la citation de marque.",
        result:
          "Mise en place d'un socle GEO/AEO avec pages policy, FAQ, schemas et contenus mieux extractibles."
      },
      {
        title: "Editeur expertise B2B",
        sector: "Conseil & expertise",
        challenge:
          "Le contenu long etait riche mais peu synthese et difficilement exploitable par des moteurs answer-first.",
        result:
          "Refonte des contenus piliers avec meilleure clarte, meilleures reponses courtes et meilleure reutilisabilite."
      }
    ],
    faqs: [
      {
        question: "GEO remplace-t-il le SEO classique ?",
        answer:
          "Non. GEO complete le SEO classique. Un site mal structure ou peu fiable ne performera ni sur Google ni sur les surfaces IA."
      },
      {
        question: "Qu'est-ce que l'AEO ?",
        answer:
          "L'Answer Engine Optimization consiste a structurer vos contenus pour repondre plus directement et etre mieux reutilises dans les moteurs de reponses."
      },
      {
        question: "Faut-il reecrire tout le site ?",
        answer:
          "Pas toujours. Nous commencons par les pages a plus forte valeur et les formats qui peuvent le plus facilement devenir citables."
      },
      {
        question: "Comment mesurez-vous la visibilite IA ?",
        answer:
          "Avec une combinaison d'observation des citations, de suivi des contenus, d'analyse des pages sources et de signaux indirects de demande de marque."
      },
      {
        question: "Ce service est-il utile pour une PME ?",
        answer:
          "Oui si elle depend de sa visibilite organique et veut prendre de l'avance sur des concurrents encore peu prepares a ces nouvelles interfaces."
      }
    ],
    relatedServices: [
      { label: "Audit SEO au Maroc", href: "/audit-seo-maroc" },
      { label: "SEO Technique au Maroc", href: "/seo-technique-maroc" }
    ],
    relatedBlog: {
      label: "GEO au Maroc 2026",
      href: "/blog/geo-maroc-2026"
    },
    metaTitle: "GEO AEO Maroc - Visibilite IA & Answer Engines",
    metaDescription:
      "GEO et AEO au Maroc par I TEC WEB : structurez votre site pour les moteurs generatifs, answer engines et nouvelles surfaces de visibilite IA.",
    keywords: [
      "geo maroc",
      "aeo maroc",
      "seo ia maroc",
      "visibilite ia maroc",
      "answer engine optimization maroc",
    ],
    ogImage: "/og/geo-aeo-maroc-og.svg",
    ogAlt: "GEO et AEO au Maroc par I TEC WEB"
  }

];

export function getServicePage(slug: string) {
  const service = servicePages.find((page) => page.slug === slug);
  if (!service) {
    throw new Error(`Service page not found: ${slug}`);
  }
  return service;
}
