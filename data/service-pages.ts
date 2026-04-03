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
          "Oui, nous fournissons des templates pour Instagram, Facebook et LinkedIn afin de garder une cohérence visuelle."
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
];

export function getServicePage(slug: string) {
  const service = servicePages.find((page) => page.slug === slug);
  if (!service) {
    throw new Error(`Service page not found: ${slug}`);
  }
  return service;
}
