import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Clock, Calendar, User, Tag } from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { blogPosts } from "@/data/blog-posts";
import { articleSchema, breadcrumbSchema } from "@/lib/schemas";
import { generatePageMetadata } from "@/lib/metadata";

// ─── Static Params ────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};

  const metaMap: Record<string, { title: string; description: string }> = {
    "choisir-agence-web-rabat": {
      title: "Choisir une agence web à Rabat en 2026 | I TEC WEB",
      description:
        "Critères essentiels, questions à poser et grille tarifaire pour choisir la meilleure agence web à Rabat. Guide expert par I TEC WEB.",
    },
    "cout-creation-site-web-maroc": {
      title: "Prix site web Maroc 2026 : guide des tarifs | I TEC WEB",
      description:
        "Tableau complet des coûts de création de site web au Maroc en 2026 : site vitrine, e-commerce, SaaS et CRM. Fourchettes MAD et conseils budget.",
    },
    "saas-vs-logiciel-sur-mesure-maroc": {
      title: "SaaS vs sur mesure au Maroc : guide 2026 | I TEC WEB",
      description:
        "Comparatif complet SaaS vs développement sur mesure pour les entreprises marocaines. Tableau comparatif, coûts, délais et recommandations d'experts.",
    },
    "seo-local-rabat-2026": {
      title: "SEO local Rabat 2026 : plan d'action | I TEC WEB",
      description:
        "Méthode SEO local pour entreprises à Rabat : Google Business Profile, pages locales, avis clients, netlinking et KPI pour générer plus de leads qualifiés.",
    },
  };

  const meta = metaMap[params.slug] ?? {
    title: post.title,
    description: post.excerpt,
  };
  const base = generatePageMetadata({
    title: meta.title,
    description: meta.description,
    slug: `blog/${params.slug}`,
    ogImage: post.image || "/og/blog-og.jpg",
    ogImageAlt: post.title,
    type: "article",
  });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      url: `https://itecweb.net/blog/${params.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.modifiedAt,
      authors: [post.author],
    },
  };
}

// ─── Article Contents ─────────────────────────────────────────────────────────

function AgenceWebRabatContent() {
  return (
    <div className="prose-content">
      <p className="lead">
        Votre présence en ligne est aujourd&apos;hui votre première vitrine commerciale. Avant même qu&apos;un prospect vous appelle ou visite vos locaux, il a déjà consulté votre site web, lu vos avis et évalué votre crédibilité numérique. Choisir une agence web à Rabat n&apos;est donc pas une décision anodine : c&apos;est un investissement stratégique qui conditionne la performance digitale de votre entreprise pour les années à venir.
      </p>
      <p>
        Le marché des agences web à Rabat s&apos;est considérablement développé ces dernières années. On y trouve des structures allant de la micro-agence d&apos;un seul développeur freelance aux agences de taille intermédiaire capables de gérer des projets complexes. Face à cette diversité, comment s&apos;assurer de faire le bon choix ? Ce guide complet vous donne tous les outils pour évaluer, comparer et sélectionner votre partenaire digital en toute confiance.
      </p>

      <h2>Les critères essentiels pour choisir votre agence web</h2>

      <h3>Expertise technique et portfolio</h3>
      <p>
        Le premier indicateur de la compétence d&apos;une agence est la qualité de ses réalisations passées. Demandez systématiquement à consulter un portfolio complet, et pas uniquement les projets mis en avant sur le site de l&apos;agence. Analysez la performance des sites réalisés : sont-ils rapides ? Bien positionnés sur Google ? Adaptés aux mobiles ?
      </p>
      <p>
        Les technologies utilisées sont également révélatrices. Une agence qui travaille encore exclusivement avec des thèmes WordPress prêts-à-l&apos;emploi n&apos;aura pas la même capacité d&apos;innovation qu&apos;une agence qui maîtrise des frameworks modernes comme Next.js, React ou des CMS headless. Assurez-vous que l&apos;agence choisie est à la pointe des standards actuels du développement web.
      </p>

      <h3>Transparence sur les tarifs et processus</h3>
      <p>
        Une agence sérieuse est une agence transparente. Méfiez-vous des agences qui refusent de communiquer une fourchette de prix avant d&apos;avoir signé un bon de commande, ou qui proposent des devis très bas sans détailler ce qui est inclus. Les coûts cachés — hébergement, mises à jour, corrections post-livraison — sont une source fréquente de litiges.
      </p>
      <p>
        Demandez un document détaillant le processus de travail : combien d&apos;itérations sont prévues pour la maquette ? Quelle est la procédure de validation ? Comment sont gérées les demandes de modifications en cours de projet ? Ces éléments révèlent le niveau de professionnalisme de l&apos;agence.
      </p>

      <h3>Références et témoignages clients</h3>
      <p>
        Les avis Google, les témoignages clients et les études de cas publiées sont des sources d&apos;information précieuses. N&apos;hésitez pas à contacter directement d&apos;anciens clients pour obtenir un retour d&apos;expérience authentique. Posez-leur des questions spécifiques : les délais ont-ils été respectés ? Le résultat final correspond-il aux attentes initiales ? Le support post-livraison est-il réactif ?
      </p>

      <h3>Communication et réactivité</h3>
      <p>
        La qualité de la relation client est souvent sous-estimée dans le choix d&apos;une agence. Pourtant, un projet web dure plusieurs semaines et nécessite une collaboration étroite. Évaluez dès les premiers échanges la réactivité de l&apos;agence, la clarté de ses réponses et sa capacité à vulgariser les aspects techniques. Une agence qui vous répond sous 24 heures en phase de prospection sera probablement aussi réactive pendant le projet.
      </p>

      <h3>Accompagnement post-livraison</h3>
      <p>
        Un site web n&apos;est pas un produit livré une fois pour toutes. Il nécessite des mises à jour régulières (sécurité, contenu, performance), une surveillance continue et une évolution au fil de vos besoins. Renseignez-vous sur les contrats de maintenance proposés, les délais d&apos;intervention en cas de bug critique et les modalités d&apos;évolution du site après livraison.
      </p>

      <h2>Les questions à poser avant de signer</h2>
      <p>
        Avant de confier votre projet à une agence web à Rabat, voici huit questions incontournables à poser lors de votre premier entretien :
      </p>
      <ol>
        <li><strong>Qui, dans votre équipe, travaillera concrètement sur mon projet ?</strong> (évitez les agences qui externalisent tout sans vous le dire)</li>
        <li><strong>Quelles technologies utilisez-vous et pourquoi ?</strong> (la réponse révèle le niveau d&apos;expertise et la capacité à adapter la solution à votre besoin)</li>
        <li><strong>Puis-je contacter des clients actuels pour avoir leur avis ?</strong> (une agence confiante dans son travail acceptera sans hésitation)</li>
        <li><strong>Quel est votre délai de livraison garanti et quelles pénalités s&apos;appliquent en cas de retard ?</strong></li>
        <li><strong>À qui appartient le code source une fois le projet livré ?</strong> (vous devez en être l&apos;unique propriétaire)</li>
        <li><strong>Comment gérez-vous les modifications et les dépassements de périmètre ?</strong></li>
        <li><strong>Que comprend exactement votre offre de maintenance ?</strong> (hébergement, mises à jour CMS, sauvegardes, monitoring ?)</li>
        <li><strong>Mon site sera-t-il optimisé pour le référencement naturel dès le départ ?</strong></li>
      </ol>

      <h2>Agence web locale vs agence en ligne : que choisir ?</h2>
      <p>
        L&apos;essor du télétravail et des outils collaboratifs a rendu possible de travailler avec des agences situées à l&apos;autre bout du monde. Pourtant, dans le contexte marocain, travailler avec une agence web locale à Rabat présente des avantages concrets.
      </p>
      <p>
        Une agence locale connaît le marché marocain, ses spécificités culturelles et ses canaux de distribution. Elle peut vous recevoir en présentiel pour les réunions de cadrage ou de validation, ce qui fluidifie considérablement la communication. Elle maîtrise également les aspects réglementaires locaux (RGPD adaptation au droit marocain, passerelles de paiement CMI, etc.).
      </p>
      <p>
        À l&apos;inverse, certaines agences purement en ligne pratiquent des tarifs compétitifs et disposent d&apos;équipes spécialisées. Elles peuvent être pertinentes pour des projets très standardisés (site vitrine simple) mais montrent leurs limites dès que le projet gagne en complexité ou nécessite un accompagnement personnalisé.
      </p>
      <p>
        Notre recommandation : pour tout projet stratégique (e-commerce, SaaS, CRM, refonte complète), privilégiez une agence locale capable de vous accompagner dans la durée.
      </p>

      <h2>Tarifs des agences web à Rabat en 2026</h2>
      <p>
        Le marché des agences web à Rabat est marqué par une forte hétérogénéité des prix. Voici une grille tarifaire représentative du marché en 2026 :
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-primary-600 text-white">
              <th className="p-3 text-left font-semibold">Type de projet</th>
              <th className="p-3 text-left font-semibold">Fourchette (MAD)</th>
              <th className="p-3 text-left font-semibold">Délai moyen</th>
              <th className="p-3 text-left font-semibold">Profil recommandé</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Site vitrine simple (1-5 pages)", "3 000 – 6 000 MAD", "1-2 semaines", "TPE, artisans, professions libérales"],
              ["Site vitrine professionnel", "6 000 – 15 000 MAD", "2-4 semaines", "PME, cabinets, agences"],
              ["Site e-commerce", "10 000 – 30 000 MAD", "4-8 semaines", "Boutiques, marques, distributeurs"],
              ["Application web / SaaS", "30 000 – 150 000 MAD", "2-6 mois", "Startups, entreprises en croissance"],
              ["CRM sur mesure", "20 000 – 80 000 MAD", "2-4 mois", "Équipes commerciales, agences"],
            ].map(([type, price, delay, profile], i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="p-3 font-medium text-dark border-b border-gray-200">{type}</td>
                <td className="p-3 text-primary-700 font-semibold border-b border-gray-200">{price}</td>
                <td className="p-3 text-gray-600 border-b border-gray-200">{delay}</td>
                <td className="p-3 text-gray-600 border-b border-gray-200">{profile}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Ces fourchettes sont indicatives. Le prix final dépend de la complexité des fonctionnalités, du niveau de personnalisation graphique, du nombre de pages et des intégrations tierces (CRM, ERP, passerelles de paiement). Méfiez-vous des offres à moins de 2 000 MAD pour un site professionnel : elles reposent généralement sur des templates non personnalisés et aucun travail SEO.
      </p>

      <h2>Pourquoi choisir I TEC WEB comme agence web à Rabat ?</h2>
      <p>
        I TEC WEB est une agence de transformation digitale 360° basée à Rabat, fondée par Ezzahraoui Ayoub, expert en développement web et marketing digital avec plus de 10 ans d&apos;expérience. Notre approche se distingue sur plusieurs points fondamentaux.
      </p>
      <p>
        <strong>Technologies de pointe :</strong> Nous développons avec Next.js, React et les stacks modernes qui garantissent performance, sécurité et évolutivité. Nos sites obtiennent systématiquement des scores Google PageSpeed supérieurs à 90/100.
      </p>
      <p>
        <strong>Orientation ROI :</strong> Chaque projet est conçu pour générer des résultats mesurables — leads, ventes, positionnements SEO — pas uniquement pour être « joli ». Nous intégrons le référencement naturel dès la phase de conception.
      </p>
      <p>
        <strong>Transparence totale :</strong> Devis détaillé, propriété du code, contrats clairs sans frais cachés. Vous savez exactement ce que vous achetez.
      </p>
      <p>
        <strong>Accompagnement complet :</strong> De la stratégie digitale à la maintenance, en passant par le SEO, les campagnes Google Ads et la création de contenu, nous pouvons gérer l&apos;ensemble de votre présence en ligne.
      </p>

      <h2>FAQ – Choisir une agence web à Rabat</h2>

      <div className="space-y-5 my-6">
        {[
          {
            q: "Combien de temps faut-il pour créer un site web professionnel à Rabat ?",
            a: "Un site vitrine professionnel est généralement livré en 2 à 3 semaines à compter de la validation de la maquette. Un site e-commerce nécessite 4 à 8 semaines. Les projets SaaS ou CRM font l'objet d'une planification détaillée en amont selon la complexité fonctionnelle.",
          },
          {
            q: "L'optimisation SEO est-elle incluse dans la création du site ?",
            a: "Oui, I TEC WEB intègre systématiquement l'optimisation SEO technique de base : structure des URLs, balises meta, données structurées schema.org, performance (Core Web Vitals), accessibilité et plan de site XML. Une stratégie SEO avancée avec création de contenu et netlinking est proposée en accompagnement mensuel séparé.",
          },
          {
            q: "Que se passe-t-il si je ne suis pas satisfait du résultat ?",
            a: "Notre processus prévoit plusieurs points de validation avant la livraison finale : validation de la maquette graphique, validation du développement en environnement de test, puis livraison finale. Des allers-retours illimités sont inclus jusqu'à votre satisfaction complète dans le périmètre validé initialement.",
          },
        ].map(({ q, a }) => (
          <div key={q} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
            <h3 className="font-semibold text-dark mb-2 text-base">{q}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CoutSiteWebContent() {
  return (
    <div className="prose-content">
      <p className="lead">
        Combien coûte vraiment la création d&apos;un site web au Maroc en 2026 ? C&apos;est la question que se posent la quasi-totalité des entreprises avant de lancer leur projet digital. La réponse honnête est : cela dépend. Mais plutôt que de vous renvoyer à un devis, nous allons vous donner ici une vision transparente et détaillée des prix pratiqués sur le marché marocain, pour chaque type de projet.
      </p>
      <p>
        Ce guide a été rédigé à partir de notre expérience de plus de 10 ans dans le développement web au Maroc et de l&apos;analyse du marché des agences digitales à Rabat, Casablanca et au-delà. Notre objectif : vous permettre de budgétiser votre projet en connaissance de cause et d&apos;éviter les mauvaises surprises.
      </p>

      <h2>Tableau des tarifs par type de site</h2>
      <p>Voici les fourchettes de prix observées sur le marché marocain en 2026 :</p>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-primary-600 text-white">
              <th className="p-3 text-left font-semibold">Type de site</th>
              <th className="p-3 text-left font-semibold">Fourchette (MAD)</th>
              <th className="p-3 text-left font-semibold">Délai</th>
              <th className="p-3 text-left font-semibold">Recommandé pour</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Site vitrine", "3 000 – 8 000 MAD", "2-3 semaines", "PME, professions libérales, restaurants, cabinets"],
              ["Site e-commerce", "8 000 – 25 000 MAD", "4-8 semaines", "Boutiques, marques, distributeurs en ligne"],
              ["Site SaaS / Application web", "30 000 – 150 000 MAD", "3-6 mois", "Startups, éditeurs logiciels, scale-ups"],
              ["CRM sur mesure", "20 000 – 80 000 MAD", "2-4 mois", "Équipes commerciales, agences immobilières, GRC"],
              ["Refonte de site existant", "5 000 – 20 000 MAD", "3-6 semaines", "Entreprises avec site vieillissant ou peu performant"],
              ["Site multilingue / international", "8 000 – 30 000 MAD", "3-8 semaines", "Exportateurs, entreprises France/Maroc"],
            ].map(([type, price, delay, reco], i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="p-3 font-semibold text-dark border-b border-gray-200">{type}</td>
                <td className="p-3 text-primary-700 font-bold border-b border-gray-200">{price}</td>
                <td className="p-3 text-gray-600 border-b border-gray-200">{delay}</td>
                <td className="p-3 text-gray-600 border-b border-gray-200">{reco}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Facteurs qui influencent le prix d&apos;un site web</h2>
      <p>
        Ces fourchettes de prix peuvent sembler larges. Plusieurs facteurs expliquent cette dispersion et permettent de comprendre pourquoi deux sites du même type peuvent avoir des prix très différents.
      </p>
      <p>
        <strong>Le nombre de pages et de fonctionnalités</strong> est le premier facteur. Un site vitrine de 5 pages statiques n&apos;a rien à voir avec un site de 30 pages incluant un système de réservation en ligne, un espace client et une intégration avec un CRM.
      </p>
      <p>
        <strong>Le niveau de personnalisation graphique</strong> joue également un rôle majeur. Un site développé à partir d&apos;un template adapté coûte beaucoup moins cher qu&apos;une maquette entièrement créée sur mesure par un designer UI/UX. Un design sur mesure demande 30 à 50% du coût total d&apos;un projet.
      </p>
      <p>
        <strong>Les intégrations tierces</strong> (passerelles de paiement CMI, ERP, logiciels de facturation, CRM, API WhatsApp) représentent un coût de développement significatif qui s&apos;ajoute au projet de base.
      </p>
      <p>
        <strong>La qualité du contenu fourni</strong> par le client impacte aussi le budget. Si vous fournissez des textes rédigés, des photos professionnelles et des visuels de qualité, le coût de production de contenu est réduit. À l&apos;inverse, si l&apos;agence doit rédiger le contenu SEO, créer les visuels et commander des photos, cela représente un budget complémentaire de 2 000 à 10 000 MAD selon le volume.
      </p>
      <p>
        <strong>Le niveau d&apos;optimisation SEO</strong> intégré au projet conditionne également le tarif. Un site livré avec une stratégie SEO avancée (recherche de mots-clés, optimisation de chaque page, données structurées, Core Web Vitals) demande plus de travail qu&apos;un site sans optimisation.
      </p>

      <h2>Agence web vs freelance : différences de prix et de qualité</h2>
      <p>
        La question du choix entre une agence et un freelance revient souvent lors de la budgétisation d&apos;un projet web. Les deux options ont leurs avantages, mais les différences de prix ne reflètent pas toujours des différences de qualité.
      </p>
      <p>
        Un <strong>développeur freelance</strong> propose généralement des tarifs plus bas (car ses frais de structure sont réduits) mais ses ressources sont limitées : il ne peut pas facilement gérer plusieurs aspects d&apos;un projet complexe simultanément (développement, design, SEO, content). Sa disponibilité peut être problématique s&apos;il travaille sur plusieurs projets en parallèle.
      </p>
      <p>
        Une <strong>agence web</strong> dispose d&apos;une équipe pluridisciplinaire (développeurs, designers, experts SEO, chefs de projet) qui garantit une meilleure cohérence du projet et une capacité à gérer des délais serrés. Elle offre aussi un cadre contractuel plus solide et une continuité du service (vous n&apos;êtes pas dépendant d&apos;une seule personne).
      </p>
      <p>
        Notre recommandation : pour un projet simple et un budget limité, un bon freelance peut suffire. Pour tout projet avec des enjeux commerciaux réels, une agence est préférable.
      </p>

      <h2>Comment optimiser son budget pour la création de site web ?</h2>
      <p>
        Voici quatre stratégies concrètes pour maximiser la valeur de votre investissement :
      </p>
      <p>
        <strong>1. Priorisez les fonctionnalités.</strong> Plutôt que de vouloir un site parfait dès le départ, identifiez les fonctionnalités essentielles pour le lancement (MVP) et planifiez les évolutions ultérieures. Cette approche réduit le coût initial tout en laissant la porte ouverte à des améliorations progressives.
      </p>
      <p>
        <strong>2. Préparez vos contenus à l&apos;avance.</strong> Fournir des textes rédigés, des photos professionnelles et un brief graphique clair réduit considérablement le temps de travail de l&apos;agence, et donc le coût du projet.
      </p>
      <p>
        <strong>3. Négociez un contrat de maintenance global.</strong> Un contrat de maintenance annuel incluant hébergement, mises à jour, sauvegardes et petites modifications revient souvent moins cher que des interventions ponctuelles facturées à l&apos;heure.
      </p>
      <p>
        <strong>4. Investissez dans le SEO dès le départ.</strong> Un site optimisé pour le référencement naturel dès sa création génère du trafic organique gratuit sur le long terme. Ce coût initial est rapidement rentabilisé par rapport à un budget publicitaire permanent.
      </p>

      <h2>FAQ tarifs création de site web</h2>
      <div className="space-y-5 my-6">
        {[
          {
            q: "Un site à 1 500 MAD peut-il vraiment être professionnel ?",
            a: "Rarement. À ce tarif, il s'agit généralement d'un template non personnalisé sans travail SEO, sans optimisation mobile sérieuse et sans accompagnement. Pour un usage professionnel générant des leads ou des ventes, le budget minimum recommandé est de 4 000 MAD.",
          },
          {
            q: "Le prix inclut-il l'hébergement et le nom de domaine ?",
            a: "Pas systématiquement. Chez I TEC WEB, nous proposons une offre tout inclus (hébergement haute performance, nom de domaine, SSL) en option. Certaines agences facturent séparément. Vérifiez toujours ce qui est inclus dans le devis.",
          },
          {
            q: "Mon site web sera-t-il propriété de mon entreprise après livraison ?",
            a: "Oui, chez I TEC WEB vous êtes propriétaire intégral du code source, du design et de tous les contenus créés pour votre projet. Nous vous remettons les fichiers sources à la livraison. Cette pratique devrait être la norme — vérifiez-le avec toute agence que vous consultez.",
          },
        ].map(({ q, a }) => (
          <div key={q} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
            <h3 className="font-semibold text-dark mb-2 text-base">{q}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SaasVsSurMesureContent() {
  return (
    <div className="prose-content">
      <p className="lead">
        Votre entreprise a besoin d&apos;un outil de gestion, d&apos;une plateforme de vente, d&apos;un système de suivi clients ou d&apos;une application métier. Deux grandes options s&apos;offrent à vous : adopter un SaaS (Software as a Service) existant comme Salesforce, HubSpot ou Shopify, ou faire développer un logiciel sur mesure adapté exactement à vos processus. Comment choisir ?
      </p>
      <p>
        Cette question est cruciale pour les entreprises marocaines en croissance, qui font face à des spécificités locales souvent mal couvertes par les outils internationaux. Ce guide vous aide à trancher objectivement en analysant les avantages, les inconvénients, les coûts et les cas d&apos;usage de chaque approche.
      </p>

      <h2>Qu&apos;est-ce qu&apos;un SaaS ?</h2>
      <p>
        Un SaaS (Software as a Service) est une application logicielle hébergée dans le cloud et accessible via un navigateur web ou une application mobile, sans installation locale. Vous payez un abonnement mensuel ou annuel pour utiliser le service. Parmi les SaaS les plus connus au monde :
      </p>
      <ul>
        <li><strong>Salesforce</strong> : CRM de référence utilisé par des milliers d&apos;entreprises dans le monde</li>
        <li><strong>Shopify</strong> : plateforme e-commerce en SaaS très populaire pour lancer une boutique en ligne rapidement</li>
        <li><strong>HubSpot</strong> : suite marketing et CRM tout-en-un</li>
        <li><strong>Notion, Monday.com, Trello</strong> : outils de gestion de projet et de collaboration</li>
        <li><strong>QuickBooks, Sage</strong> : logiciels de comptabilité en mode SaaS</li>
        <li><strong>Zoom, Google Workspace</strong> : communication et productivité</li>
      </ul>
      <p>
        Le modèle SaaS présente des avantages indéniables : démarrage rapide, mises à jour automatiques, infrastructure gérée par l&apos;éditeur et coût d&apos;entrée faible. Mais il a aussi des limites importantes que les entreprises marocaines rencontrent régulièrement.
      </p>

      <h2>Qu&apos;est-ce qu&apos;un logiciel sur mesure ?</h2>
      <p>
        Un logiciel sur mesure (ou application sur mesure) est un logiciel développé spécifiquement pour les besoins d&apos;une entreprise particulière. Contrairement à un SaaS généraliste, il est conçu pour s&apos;adapter exactement à vos processus métier, votre vocabulaire sectoriel et vos contraintes spécifiques.
      </p>
      <p>
        Le développement sur mesure est réalisé par une agence web spécialisée (comme I TEC WEB) ou une équipe de développeurs internes. Il peut prendre la forme d&apos;une application web, d&apos;une application mobile, d&apos;un outil de gestion interne ou même d&apos;un SaaS que vous commercialisez à votre tour.
      </p>
      <p>
        Le coût initial est plus élevé qu&apos;un abonnement SaaS, mais la propriété du logiciel et l&apos;absence de frais récurrents importants peuvent rendre cette option plus économique sur le long terme, notamment pour les entreprises avec des besoins spécifiques et des volumes d&apos;utilisation élevés.
      </p>

      <h2>Tableau comparatif SaaS vs Sur Mesure</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-primary-600 text-white">
              <th className="p-3 text-left font-semibold">Critère</th>
              <th className="p-3 text-left font-semibold">SaaS existant</th>
              <th className="p-3 text-left font-semibold">Sur mesure</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Coût initial", "Faible (abonnement)", "Élevé (développement)"],
              ["Coût à long terme", "Abonnement permanent", "Maintenance uniquement"],
              ["Délai de démarrage", "Immédiat", "Quelques semaines à mois"],
              ["Personnalisation", "Limitée aux options disponibles", "Totale"],
              ["Adaptation aux spécificités marocaines", "Souvent insuffisante", "Parfaite"],
              ["Maintenance technique", "Gérée par l'éditeur", "Gérée par votre prestataire"],
              ["Propriété du logiciel", "Vous êtes locataire", "Vous êtes propriétaire"],
              ["Scalabilité", "Dépend de l'éditeur", "Pilotée par vous"],
              ["Intégration avec vos outils", "API standard", "Intégration sur mesure"],
              ["Sécurité des données", "Hébergement étranger souvent", "Hébergement au choix"],
            ].map(([critere, saas, mesure], i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="p-3 font-semibold text-dark border-b border-gray-200">{critere}</td>
                <td className="p-3 text-gray-600 border-b border-gray-200">{saas}</td>
                <td className="p-3 text-gray-600 border-b border-gray-200">{mesure}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Quand choisir un SaaS existant ?</h2>
      <p>
        Le SaaS est la meilleure option dans les cas suivants :
      </p>
      <ul>
        <li>Vous démarrez votre activité et souhaitez tester un marché rapidement sans investissement initial élevé</li>
        <li>Votre besoin est générique et bien couvert par des solutions standard (gestion de projet, email marketing, facturation simple)</li>
        <li>Vous avez besoin de l&apos;outil immédiatement et ne pouvez pas attendre plusieurs semaines ou mois</li>
        <li>Votre budget est limité et vous préférez payer mensuellement</li>
        <li>L&apos;outil bénéficie d&apos;une large communauté et d&apos;un support documenté</li>
      </ul>
      <p>
        Exemples typiques : une startup qui lance un blog avec Ghost, un consultant qui gère ses rendez-vous avec Calendly, une boutique qui débuze avec Shopify en version basique.
      </p>

      <h2>Quand développer un logiciel sur mesure ?</h2>
      <p>
        Le développement sur mesure s&apos;impose dans ces situations :
      </p>
      <ul>
        <li>Vos processus métier sont uniques et ne correspondent à aucun outil standard du marché</li>
        <li>Vous gérez des données sensibles que vous ne souhaitez pas héberger chez un tiers étranger</li>
        <li>Vous avez un fort volume d&apos;utilisation rendant les abonnements SaaS plus coûteux que le développement</li>
        <li>Vous souhaitez créer votre propre SaaS et le commercialiser</li>
        <li>Les intégrations avec vos systèmes existants (ERP, comptabilité) ne sont pas disponibles dans les SaaS standard</li>
        <li>Vous avez besoin d&apos;une conformité réglementaire spécifique (droit marocain, données de santé)</li>
      </ul>

      <h2>Le cas particulier du développement SaaS sur mesure au Maroc</h2>
      <p>
        Le Maroc vit une transformation digitale accélérée, mais de nombreux secteurs économiques locaux restent insuffisamment couverts par les logiciels internationaux. Les agences immobilières marocaines, les cabinets juridiques, les sociétés de transport, les établissements d&apos;enseignement privé — autant de secteurs où les processus locaux (facturation en MAD, droit du travail marocain, intégration avec les banques locales) ne sont pas pris en charge par les SaaS généralistes.
      </p>
      <p>
        C&apos;est précisément dans ce contexte qu&apos;I TEC WEB a développé une expertise forte en développement SaaS sur mesure pour les entreprises marocaines. Nous avons notamment réalisé des plateformes SaaS RH adaptées au code du travail marocain, des CRM immobiliers avec intégration des agences de notation marocaines et des outils de gestion pour des PME industrielles.
      </p>
      <p>
        La particularité du SaaS sur mesure marocain réside aussi dans son potentiel commercial : une fois développé, votre logiciel peut être commercialisé à d&apos;autres entreprises de votre secteur, transformant un coût en source de revenus.
      </p>

      <h2>FAQ – SaaS vs Logiciel sur mesure</h2>
      <div className="space-y-5 my-6">
        {[
          {
            q: "Peut-on commencer avec un SaaS puis migrer vers du sur mesure ?",
            a: "Absolument, et c'est souvent la stratégie recommandée. Commencer avec un SaaS permet de tester et valider votre besoin sans investissement important. Une fois vos processus stabilisés et vos volumes augmentés, la migration vers une solution sur mesure devient justifiée. I TEC WEB peut reprendre vos données et développer une solution adaptée.",
          },
          {
            q: "Quel est le budget minimum pour un SaaS sur mesure au Maroc ?",
            a: "Un MVP (version minimale viable) fonctionnel débute à partir de 30 000 MAD. Ce budget couvre les fonctionnalités essentielles, l'authentification, le tableau de bord principal et l'API de base. Une application complète avec toutes les fonctionnalités souhaitées est généralement entre 60 000 et 150 000 MAD selon la complexité.",
          },
          {
            q: "I TEC WEB peut-il intégrer notre SaaS sur mesure avec nos outils existants (CMC, Sage, etc.) ?",
            a: "Oui. Nous réalisons des intégrations sur mesure avec les principaux outils de comptabilité et de gestion utilisés au Maroc. Chaque intégration est développée via API ou connecteurs spécifiques pour garantir une synchronisation des données en temps réel.",
          },
        ].map(({ q, a }) => (
          <div key={q} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
            <h3 className="font-semibold text-dark mb-2 text-base">{q}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SeoLocalRabatContent() {
  return (
    <div className="prose-content">
      <p className="lead">
        En 2026, être visible sur Google à Rabat ne dépend plus uniquement d&apos;un joli site.
        Les entreprises qui captent le plus de demandes locales sont celles qui combinent
        Google Business Profile, contenu géolocalisé, avis clients et pages de services bien
        structurées. Le SEO local est devenu un levier commercial direct.
      </p>
      <p>
        Que vous soyez une PME, un cabinet, une agence immobilière ou une entreprise B2B, le
        référencement local vous permet d&apos;apparaître devant les bonnes personnes au bon moment.
        L&apos;objectif n&apos;est pas d&apos;obtenir du trafic “générique”, mais d&apos;attirer des prospects
        prêts à passer à l&apos;action dans votre zone de chalandise.
      </p>

      <h2>Pourquoi le SEO local est stratégique à Rabat</h2>
      <p>
        Les recherches avec intention locale augmentent chaque année: “agence web Rabat”,
        “avocat Les Orangers”, “dentiste Agdal”, “CRM sur mesure Maroc”. L&apos;utilisateur veut
        une réponse rapide, crédible, proche et claire. Si votre présence locale est faible, vous
        laissez de la place à vos concurrents, même avec une meilleure offre.
      </p>
      <p>
        À Rabat, la concurrence digitale est forte dans les secteurs services, immobilier, santé,
        formation et technologie. Le SEO local vous donne un avantage durable par rapport à la
        publicité payante: une fois les fondations en place, vous continuez à capter des leads
        qualifiés avec un coût d&apos;acquisition plus stable.
      </p>

      <h2>Étape 1 – Optimiser votre Google Business Profile</h2>
      <p>
        Votre fiche Google est souvent le premier point de contact. Elle doit être complète,
        cohérente et régulièrement mise à jour:
      </p>
      <ul>
        <li>Nom d&apos;entreprise exact et catégorie principale pertinente</li>
        <li>Adresse, zone desservie, téléphone et horaires cohérents avec le site</li>
        <li>Description claire orientée bénéfices clients</li>
        <li>Photos récentes (locaux, équipe, réalisations)</li>
        <li>Publication de posts réguliers (offres, nouveautés, cas clients)</li>
      </ul>
      <p>
        Évitez les pratiques risquées (bourrage de mots-clés dans le nom, fausses localisations).
        En SEO local, la cohérence des signaux est plus puissante que les “astuces” court terme.
      </p>

      <h2>Étape 2 – Créer des pages locales qui répondent à l&apos;intention</h2>
      <p>
        Une erreur fréquente est de publier une seule page “Services” pour tout le Maroc. Pour
        performer localement, chaque intention locale doit avoir sa page dédiée, avec un angle
        concret. Exemple: “Agence web Agdal Rabat”, “Agence web Hay Riad”, “Agence web Salé”.
      </p>
      <p>
        Une bonne page locale inclut:
      </p>
      <ul>
        <li>Un H1 clair avec service + zone ciblée</li>
        <li>Un contenu utile, non dupliqué, orienté problèmes/résultats</li>
        <li>Des preuves: témoignages, chiffres, mini cas clients</li>
        <li>Des CTA visibles (WhatsApp, formulaire, appel)</li>
        <li>Des liens internes vers services et réalisations</li>
      </ul>

      <h2>Étape 3 – Structurer vos avis clients comme un actif SEO</h2>
      <p>
        Les avis influencent à la fois le classement local et la conversion. Mais tous les avis ne
        se valent pas. Encouragez des avis détaillés, contextualisés, avec résultat mesurable.
      </p>
      <p>
        Process recommandé:
      </p>
      <ol>
        <li>Demande d&apos;avis systématique 3 à 10 jours après livraison</li>
        <li>Message court avec lien direct vers la fiche Google</li>
        <li>Réponse personnalisée à chaque avis (positif et négatif)</li>
        <li>Réutilisation des meilleurs avis sur les pages stratégiques du site</li>
      </ol>

      <h2>Étape 4 – Développer l&apos;autorité locale (liens et mentions)</h2>
      <p>
        Le SEO local repose aussi sur les citations externes: annuaires de qualité, médias locaux,
        partenaires métiers, chambres professionnelles, blogs sectoriels. L&apos;objectif n&apos;est pas la
        quantité de liens, mais la pertinence locale et thématique.
      </p>
      <p>
        Construisez des liens avec:
      </p>
      <ul>
        <li>Partenaires commerciaux à Rabat, Salé, Témara</li>
        <li>Écosystèmes entrepreneurs/startups au Maroc</li>
        <li>Études de cas publiées sur des plateformes crédibles</li>
      </ul>

      <h2>KPI à suivre chaque mois</h2>
      <p>
        Pour piloter correctement votre SEO local, suivez un tableau de bord simple:
      </p>
      <ul>
        <li>Impressions locales sur Google Business Profile</li>
        <li>Position moyenne sur mots-clés géolocalisés</li>
        <li>Clics vers site, appels et demandes d&apos;itinéraire</li>
        <li>Taux de conversion des pages locales</li>
        <li>Nombre et qualité des avis reçus</li>
      </ul>
      <p>
        Sans suivi KPI, vous ne savez pas si vos efforts SEO améliorent réellement le pipeline
        commercial.
      </p>

      <h2>FAQ – SEO local à Rabat</h2>
      <div className="space-y-5 my-6">
        {[
          {
            q: "Combien de temps pour voir des résultats en SEO local ?",
            a: "En général, les premiers signaux positifs apparaissent entre 6 et 12 semaines. Des résultats stables sur les requêtes compétitives prennent souvent 3 à 6 mois selon le secteur et la concurrence.",
          },
          {
            q: "Faut-il un blog pour améliorer son SEO local ?",
            a: "Oui, un blog bien structuré accélère votre autorité thématique. Il permet de cibler des requêtes longues traînes locales et de renforcer le maillage interne vers vos pages services.",
          },
          {
            q: "Le SEO local remplace-t-il Google Ads ?",
            a: "Non. Les deux leviers sont complémentaires: Google Ads donne des résultats rapides, le SEO local construit une visibilité durable et réduit la dépendance publicitaire à moyen terme.",
          },
        ].map(({ q, a }) => (
          <div key={q} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
            <h3 className="font-semibold text-dark mb-2 text-base">{q}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
          </div>
        ))}
      </div>

      <h2>Conclusion</h2>
      <p>
        Le SEO local à Rabat est un chantier stratégique, pas une checklist rapide. Les entreprises
        qui gagnent sont celles qui alignent technique, contenu, preuve sociale et exécution
        continue. Si vous structurez correctement ces piliers, vous transformez Google en canal
        d&apos;acquisition prévisible et rentable.
      </p>
      <p>
        Besoin d&apos;un audit concret ? Consultez notre{" "}
        <Link href="/agence-seo-rabat">service d&apos;agence SEO à Rabat</Link>{" "}
        ou demandez une feuille de route personnalisée via notre{" "}
        <Link href="/contact">page contact</Link>.
      </p>
    </div>
  );
}

// ─── Content Router ────────────────────────────────────────────────────────────

function ArticleContent({ slug }: { slug: string }) {
  switch (slug) {
    case "choisir-agence-web-rabat":
      return <AgenceWebRabatContent />;
    case "cout-creation-site-web-maroc":
      return <CoutSiteWebContent />;
    case "saas-vs-logiciel-sur-mesure-maroc":
      return <SaasVsSurMesureContent />;
    case "seo-local-rabat-2026":
      return <SeoLocalRabatContent />;
    default:
      return null;
  }
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug);

  const relatedServices = [
    { label: "Création de site web à Rabat", href: "/creation-site-web-rabat" },
    { label: "Développement SaaS", href: "/developpement-saas-maroc" },
    { label: "CRM sur mesure", href: "/crm-sur-mesure-maroc" },
    { label: "Agence SEO Rabat", href: "/agence-seo-rabat" },
  ];

  const breadcrumbItems = [
    { name: "Blog", url: "https://itecweb.net/blog" },
    { name: post.h1, url: `https://itecweb.net/blog/${post.slug}` },
  ];

  const schema = articleSchema({
    title: post.h1,
    description: post.excerpt,
    slug: post.slug,
    publishedAt: post.publishedAt,
    modifiedAt: post.modifiedAt,
    image: post.image,
  });

  return (
    <div className="min-h-screen bg-light">
      <SchemaOrg schema={schema} />
      <SchemaOrg schema={breadcrumbSchema(breadcrumbItems)} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-14 md:py-20">
        <div className="container-max max-w-4xl">
          <Breadcrumb
            items={[
              { name: "Blog", url: "https://itecweb.net/blog" },
              { name: post.category, url: "https://itecweb.net/blog" },
            ]}
          />
          <div className="mt-6">
            <span className="section-label mb-6 inline-flex">
              <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
              {post.category}
            </span>
            <h1 className="font-heading text-2xl md:text-4xl font-bold text-white mb-5 leading-tight">
              {post.h1}
            </h1>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              {post.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-5 text-sm text-gray-400">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {new Date(post.publishedAt).toLocaleDateString("fr-MA", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {post.readingTime} min de lecture
              </span>
              {post.modifiedAt && (
                <span className="text-gray-500 text-xs">
                  Mis à jour le{" "}
                  {new Date(post.modifiedAt).toLocaleDateString("fr-MA", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container-max lg:flex lg:gap-12">
          {/* Article */}
          <article className="lg:flex-1 min-w-0">
            <div className="card p-6 md:p-10 article-body">
              <ArticleContent slug={post.slug} />
            </div>

            {/* Tags */}
            <div className="mt-6 flex flex-wrap gap-2 items-center">
              <Tag className="w-4 h-4 text-slate-400" />
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-white border border-slate-200/80 text-slate-600 px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Back to blog */}
            <div className="mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              >
                <ArrowLeft className="w-4 h-4" /> Retour au blog
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:w-72 mt-8 lg:mt-0 space-y-6">
            {/* CTA */}
            <div className="bg-gradient-to-br from-primary-700 via-primary-700 to-accent-600 rounded-2xl p-6 text-white shadow-[0_22px_50px_-32px_rgba(37,99,235,0.7)]">
              <h3 className="font-heading font-bold text-lg mb-2">
                Besoin d&apos;un devis ?
              </h3>
              <p className="text-primary-100 text-sm mb-4">
                Obtenez une estimation gratuite pour votre projet sous 24h.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 bg-white text-primary font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-light transition-all w-full justify-center"
              >
                Devis gratuit <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Related posts */}
            <div className="card p-5">
              <h3 className="font-heading font-bold text-dark text-base mb-4">
                Articles similaires
              </h3>
              <div className="space-y-4">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="block group"
                  >
                    <p className="text-[0.65rem] text-primary-600 font-semibold uppercase tracking-[0.25em] mb-1">
                      {related.category}
                    </p>
                    <p className="text-sm font-semibold text-dark group-hover:text-primary transition-colors leading-snug">
                      {related.h1}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {related.readingTime} min
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Related Services */}
            <div className="card p-5">
              <h3 className="font-heading font-bold text-dark text-base mb-4">
                Nos services
              </h3>
              <ul className="space-y-2">
                {relatedServices.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="text-sm text-gray-600 hover:text-primary transition-colors flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-primary" />
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-dark via-[#0B1220] to-[#111827] py-14">
        <div className="container-max max-w-4xl text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Contactez I TEC WEB pour un devis gratuit et personnalisé sous 24h.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-3.5 rounded-xl hover:bg-light transition-all shadow-lg"
            >
              Demander un devis <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 border-2 border-white text-white font-bold px-8 py-3.5 rounded-xl hover:bg-white/10 transition-all"
            >
              Voir nos réalisations
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
