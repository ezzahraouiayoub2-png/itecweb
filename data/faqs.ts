export interface FAQ {
  question: string;
  answer: string;
}

export const homeFaqs: FAQ[] = [
  {
    question: "Quels types de projets digitaux réalisez-vous ?",
    answer:
      "I TEC WEB réalise tous types de projets digitaux : sites vitrines, sites e-commerce, applications SaaS, CRM sur mesure, campagnes marketing SEO/SEA, et design graphique. Nous accompagnons les entreprises de toutes tailles, des startups aux PME, au Maroc et à l'international.",
  },
  {
    question:
      "Combien coûte la création d'un site web professionnel au Maroc ?",
    answer:
      "Les tarifs varient selon la complexité du projet. Un site vitrine démarre autour de 3 000 MAD et un site e-commerce se situe généralement entre 8 000 et 25 000 MAD. Les plateformes SaaS ou CRM peuvent dépasser 50 000 MAD selon les fonctionnalités. Contactez-nous pour un devis gratuit sous 24h.",
  },
  {
    question: "Travaillez-vous avec des entreprises en dehors du Maroc ?",
    answer:
      "Oui, I TEC WEB travaille avec des clients en France, en Belgique et aux États-Unis. Notre processus de collaboration à distance est rodé : réunions en visio, outils de gestion de projet collaboratifs et communication transparente garantissent un résultat optimal quelle que soit la localisation.",
  },
  {
    question: "Quel est votre délai de livraison pour un site web ?",
    answer:
      "Un site vitrine est livré en 2 à 3 semaines. Un site e-commerce nécessite 3 à 6 semaines. Les projets SaaS ou CRM complexes sont planifiés en sprints selon le périmètre fonctionnel. Nous respectons toujours les délais convenus et vous informons à chaque étape.",
  },
  {
    question: "Proposez-vous un accompagnement après la livraison ?",
    answer:
      "Absolument. Nous proposons des contrats de maintenance mensuelle, d'évolution continue et de gestion SEO. Après la livraison, vous bénéficiez d'une période de garantie et d'un support réactif. Notre objectif est un partenariat long terme, pas une simple prestation ponctuelle.",
  },
];

export const seoFaqs: FAQ[] = [
  {
    question:
      "Combien de temps faut-il pour voir les résultats d'une stratégie SEO ?",
    answer:
      "Les premiers résultats SEO sont généralement visibles entre 2 et 4 mois après le début de la stratégie. Un positionnement durable sur les mots-clés compétitifs nécessite 6 à 12 mois. Le SEO est un investissement long terme qui génère un trafic organique gratuit et durable contrairement aux campagnes publicitaires.",
  },
  {
    question: "Référencez-vous uniquement au Maroc ou aussi en France ?",
    answer:
      "I TEC WEB gère des stratégies SEO pour le Maroc (Google.ma), la France (Google.fr), la Belgique et les marchés anglophones. Nous adaptons la stratégie de mots-clés, le contenu et le netlinking à chaque marché cible.",
  },
  {
    question:
      "Quelle est la différence entre SEO et Google Ads pour mon business ?",
    answer:
      "Le SEO génère du trafic organique gratuit sur le long terme mais demande patience et régularité. Google Ads offre une visibilité immédiate mais payante : dès l'arrêt du budget, le trafic cesse. Nous recommandons souvent une approche combinée : Ads pour les résultats rapides, SEO pour la croissance durable.",
  },
  {
    question: "Réalisez-vous des audits SEO pour des sites existants ?",
    answer:
      "Oui, nous réalisons des audits SEO techniques, de contenu et de popularité pour tout site existant. L'audit identifie les points bloquants, les opportunités de positionnement et les actions prioritaires. Contactez-nous pour bénéficier d'un audit SEO gratuit.",
  },
  {
    question: "Travaillez-vous avec des contrats d'engagement minimum ?",
    answer:
      "Nos missions SEO démarrent sur une période minimale de 3 mois pour observer les premiers effets. Les engagements de 6 à 12 mois permettent d'atteindre des objectifs ambitieux de positionnement. Nous proposons des rapports mensuels détaillés avec les positions, le trafic et les actions réalisées.",
  },
];

export const creationSiteWebFaqs: FAQ[] = [
  {
    question: "Quelles technologies utilisez-vous pour créer des sites web ?",
    answer:
      "Nous utilisons les technologies modernes les plus performantes : Next.js, React, TypeScript pour le frontend ; Node.js, PHP/Laravel pour le backend ; PostgreSQL, MongoDB pour les bases de données. Nous choisissons la stack adaptée à vos besoins spécifiques et à votre budget.",
  },
  {
    question: "Mon site sera-t-il optimisé pour les mobiles ?",
    answer:
      "Absolument. Tous nos sites sont conçus en mobile-first : ils s'adaptent parfaitement aux smartphones, tablettes et desktops. Avec plus de 70% du trafic web marocain provenant des mobiles, c'est une priorité absolue pour votre visibilité et votre taux de conversion.",
  },
  {
    question: "Pourrai-je mettre à jour mon site moi-même ?",
    answer:
      "Oui. Nous intégrons un CMS (WordPress, Sanity, Strapi) adapté à vos besoins, vous permettant de modifier textes, images et actualités sans compétences techniques. Une formation est incluse à la livraison pour vous rendre autonome.",
  },
  {
    question: "Le référencement SEO est-il inclus dans la création du site ?",
    answer:
      "L'optimisation SEO technique de base est incluse : balises meta, structure des URLs, données structurées, performance et accessibilité. Pour une stratégie SEO complète avec création de contenu et link building, nous proposons un accompagnement mensuel dédié.",
  },
  {
    question: "Proposez-vous un hébergement et un nom de domaine ?",
    answer:
      "Oui, nous gérons l'hébergement sur des serveurs performants (Vercel, AWS, OVH) et pouvons enregistrer votre nom de domaine. Nous recommandons des solutions adaptées à votre trafic et à vos besoins en termes de performance et de sécurité.",
  },
];

export const saasFaqs: FAQ[] = [
  {
    question: "Qu'est-ce qu'un SaaS sur mesure et en quoi est-il différent d'un logiciel classique ?",
    answer:
      "Un SaaS (Software as a Service) sur mesure est une application web développée spécifiquement pour votre activité, accessible via un navigateur sans installation. Contrairement aux logiciels standards, il s'adapte exactement à vos processus métier, peut être utilisé par plusieurs clients (multitenancy) et évolue selon vos besoins.",
  },
  {
    question: "Combien coûte le développement d'un SaaS au Maroc ?",
    answer:
      "Le coût d'un SaaS dépend de sa complexité et de ses fonctionnalités. Un MVP (version minimale viable) débute à partir de 30 000 MAD. Une application complète avec tableaux de bord, API et intégrations peut atteindre 150 000 MAD et plus. Nous proposons un devis détaillé après analyse de vos besoins.",
  },
  {
    question: "Combien de temps faut-il pour développer un SaaS ?",
    answer:
      "Un MVP fonctionnel est livrable en 8 à 12 semaines. Une application complète nécessite 3 à 6 mois selon le périmètre fonctionnel. Nous travaillons en méthodologie agile avec des sprints de 2 semaines, vous permettant de voir et valider l'avancement régulièrement.",
  },
  {
    question: "Mon SaaS sera-t-il évolutif (scalable) ?",
    answer:
      "Oui, nous concevons tous nos SaaS avec une architecture scalable dès le départ. Utilisation de microservices, bases de données optimisées, cache et CDN garantissent que votre application supporte la croissance de votre user base sans dégradation de performance.",
  },
  {
    question: "Pouvez-vous reprendre et améliorer un SaaS existant ?",
    answer:
      "Oui, nous réalisons des audits techniques de code existant et prenons en charge l'évolution, la correction de bugs et la migration technologique de SaaS développés par d'autres équipes. Notre expertise couvre les principales architectures et technologies web modernes.",
  },
];

export const crmFaqs: FAQ[] = [
  {
    question: "Pourquoi développer un CRM sur mesure plutôt qu'utiliser Salesforce ou HubSpot ?",
    answer:
      "Un CRM standard comme Salesforce peut coûter plusieurs milliers de dirhams par mois et ne s'adapte pas toujours à vos processus spécifiques. Un CRM sur mesure est développé exactement pour votre activité, sans fonctionnalités inutiles, pour un coût total souvent inférieur sur 2 ans et une adoption utilisateur bien meilleure.",
  },
  {
    question: "Mon équipe sera-t-elle formée pour utiliser le CRM ?",
    answer:
      "Oui, la formation des utilisateurs est incluse dans chaque projet CRM. Nous organisons des sessions de formation en présentiel ou en visio, et fournissons une documentation complète. Un support post-livraison est disponible pour répondre aux questions de votre équipe.",
  },
  {
    question: "Le CRM peut-il s'intégrer à mes outils existants (email, téléphonie, comptabilité) ?",
    answer:
      "Absolument. Nous intégrons votre CRM avec Gmail, Outlook, les centrales téléphoniques VoIP, les logiciels de facturation et comptabilité, ainsi que les plateformes e-commerce. Chaque intégration est développée sur mesure pour garantir une synchronisation des données en temps réel.",
  },
  {
    question: "Mes données clients sont-elles sécurisées dans votre CRM ?",
    answer:
      "La sécurité est au cœur de notre développement : chiffrement des données en transit et au repos, authentification à deux facteurs, gestion fine des droits d'accès, sauvegardes automatiques et conformité RGPD. Vos données clients sont hébergées sur des serveurs sécurisés en Europe.",
  },
  {
    question: "Peut-on accéder au CRM sur mobile ?",
    answer:
      "Oui, tous nos CRM sont développés en responsive design et fonctionnent parfaitement sur smartphones et tablettes. Selon vos besoins, nous pouvons également développer une application mobile native (iOS/Android) pour vos équipes terrain.",
  },
];

export const googleAdsFaqs: FAQ[] = [
  {
    question: "Quel budget minimum recommandez-vous pour Google Ads au Maroc ?",
    answer:
      "Pour des résultats significatifs, nous recommandons un budget publicitaire minimum de 3 000 MAD par mois. Ce budget permet d'obtenir une visibilité suffisante pour tester et optimiser les campagnes. Nos honoraires de gestion sont en sus et représentent généralement 15 à 20% du budget publicitaire.",
  },
  {
    question: "Comment mesurez-vous le ROI de mes campagnes Google Ads ?",
    answer:
      "Nous installons le suivi des conversions Google Ads et Google Analytics 4 sur votre site, permettant de mesurer précisément les leads, ventes et appels générés par vos campagnes. Chaque mois, vous recevez un rapport détaillé : coût par lead, taux de conversion, ROAS et recommandations d'optimisation.",
  },
  {
    question: "Gérez-vous aussi les publicités sur Facebook et Instagram ?",
    answer:
      "Oui, nous gérons les campagnes Social Ads sur Facebook, Instagram, LinkedIn et TikTok. Nous créons les visuels, rédigeons les textes et ciblons les audiences les plus qualifiées pour votre activité. Une stratégie multicanal Google Ads + Social Ads offre généralement les meilleurs résultats.",
  },
  {
    question: "Combien de temps faut-il pour voir des résultats avec Google Ads ?",
    answer:
      "Google Ads est une solution de génération de leads immédiate : les premières visites et conversions arrivent dès la mise en ligne des campagnes. Les 30 premiers jours servent à collecter des données et optimiser les annonces. Après 60 jours, les campagnes atteignent leur maturité optimale.",
  },
  {
    question: "Que se passe-t-il avec mon compte Google Ads si je cesse de travailler avec vous ?",
    answer:
      "Votre compte Google Ads vous appartient intégralement. Nous travaillons sur votre compte (pas le nôtre), et en cas de fin de mission, vous conservez l'accès à toutes vos campagnes, données historiques et optimisations réalisées. Nous facilitons la transition vers une autre agence si nécessaire.",
  },
];

export const designFaqs: FAQ[] = [
  {
    question: "Combien de révisions sont incluses dans la création d'un logo ?",
    answer:
      "Notre processus de création de logo inclut 3 concepts initiaux différents et 3 rounds de révisions. Après validation du concept, nous livrons les fichiers en tous formats (SVG, PNG, PDF) pour tous usages : web, print, réseaux sociaux. Des révisions supplémentaires sont disponibles sur devis.",
  },
  {
    question: "Quels fichiers recevrai-je à la livraison de mon identité visuelle ?",
    answer:
      "Vous recevez un dossier complet comprenant : logo en versions couleur, noir/blanc et monochrome ; fichiers vectoriels (SVG, AI, PDF) et bitmap (PNG haute résolution) ; charte graphique PDF avec codes couleurs, typographies et règles d'usage ; et templates pour vos réseaux sociaux.",
  },
  {
    question: "Travaillez-vous pour des entreprises dans tous les secteurs ?",
    answer:
      "Oui, notre équipe design a une expérience variée : secteur immobilier, restauration, industrie, santé, tech, e-commerce, consulting et associations. Nous adaptons le style visuel à votre secteur et à vos cibles pour créer une identité à la fois distinctive et cohérente avec vos valeurs.",
  },
  {
    question: "Pouvez-vous moderniser mon identité visuelle existante ?",
    answer:
      "Absolument. Nous réalisons des refontes d'identité visuelle en préservant les éléments de votre marque qui fonctionnent et en modernisant les aspects datés. Une analyse de votre existant et de vos concurrents est réalisée avant toute proposition créative.",
  },
  {
    question: "Proposez-vous du motion design et des vidéos pour les réseaux sociaux ?",
    answer:
      "Oui, nous créons des animations de logo, des vidéos pour les réseaux sociaux, des présentations animées et des motion graphics pour vos campagnes publicitaires. Ces contenus vidéo génèrent en moyenne 6x plus d'engagement que les images statiques.",
  },
];
