import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import {
  ArrowRight,
  ArrowLeft,
  BadgeCheck,
  Calendar,
  Clock,
  MessageCircle,
  Tag,
  User,
} from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import SchemaOrg from "@/components/seo/SchemaOrg";
import {
  expertLocalArticleMeta,
  ExpertLocalArticleContent,
} from "@/components/blog/ExpertLocalArticles";
import { faqSchema, articleSchema, breadcrumbSchema } from "@/lib/schemas";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { urlForImage } from "@/lib/sanity/image";
import { generatePageMetadata } from "@/lib/metadata";

// ─── Static Params ────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug);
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
    "geo-maroc-2026": {
      title: "GEO Maroc 2026 : ranker dans les moteurs IA | I TEC WEB",
      description:
        "Guide GEO au Maroc : méthode pour apparaître dans ChatGPT, Gemini et Perplexity en combinant SEO technique, E-E-A-T et stratégie éditoriale orientée business.",
    },
    "seo-maroc-180-facteurs-2026": {
      title: "SEO Maroc 2026 : 180 facteurs Google | I TEC WEB",
      description:
        "Guide expert des 180 facteurs SEO pour le Maroc : technique, contenu, autorité, local SEO, GEO et conversion. Plan actionnable pour dominer Google.",
    },
    ...expertLocalArticleMeta,
  };

  const meta = metaMap[params.slug] ?? {
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
  };
  const base = generatePageMetadata({
    title: meta.title,
    description: meta.description,
    slug: `blog/${params.slug}`,
    ogImage:
      (post.seo?.ogImage
        ? urlForImage(post.seo.ogImage)?.width(1200).height(630).url()
        : null) ||
      (post.mainImage
        ? urlForImage(post.mainImage)?.width(1200).height(630).url()
        : null) ||
      post.image ||
      "/og/blog-og.jpg",
    ogImageAlt: post.title,
    type: "article",
  });

  return {
    ...base,
    alternates: post.seo?.canonicalUrl
      ? {
          ...base.alternates,
          canonical: post.seo.canonicalUrl,
        }
      : base.alternates,
    openGraph: {
      ...base.openGraph,
      type: "article",
      url: `https://itecweb.net/blog/${params.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.modifiedAt,
      authors: [post.author],
    },
    robots:
      post.seo?.noIndex === true
        ? {
            index: false,
            follow: false,
            googleBot: { index: false, follow: false },
          }
        : base.robots,
  };
}

const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      const image = urlForImage(value)
        ?.width(1400)
        .height(840)
        .fit("max")
        .url();

      if (!image) return null;

      return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <Image
            src={image}
            alt={value.alt || "Illustration d'article"}
            width={1400}
            height={840}
            className="h-auto w-full"
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 880px"
          />
          {value.caption && (
            <figcaption className="px-4 py-3 text-sm text-slate-600">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    h2: ({ children }) => (
      <h2 className="mt-10 text-2xl font-heading font-bold text-dark">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 text-xl font-heading font-semibold text-dark">{children}</h3>
    ),
    normal: ({ children }) => (
      <p className="text-gray-700 leading-relaxed mb-4">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 rounded-r-xl border-l-4 border-primary bg-primary-50 px-5 py-4 italic text-slate-700">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-6 ml-6 list-disc space-y-2 text-gray-700">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mb-6 ml-6 list-decimal space-y-2 text-gray-700">{children}</ol>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const href = value?.href || "#";
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          className="text-primary font-medium underline underline-offset-4 hover:text-primary-700"
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  },
};

function SanityArticleContent({
  body,
  faq,
  mainImage,
}: {
  body: unknown[];
  faq?: { question: string; answer: string }[];
  mainImage?: { alt?: string };
}) {
  const coverImage = urlForImage(mainImage)
    ?.width(1400)
    .height(840)
    .fit("max")
    .url();

  return (
    <div className="prose-content">
      {coverImage && (
        <figure className="my-2 mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <Image
            src={coverImage}
            alt={mainImage?.alt || "Image de couverture de l'article"}
            width={1400}
            height={840}
            className="h-auto w-full"
            priority
            sizes="(max-width: 1024px) 100vw, 880px"
          />
        </figure>
      )}
      <PortableText value={body as never} components={portableTextComponents} />
      {faq && faq.length > 0 && (
        <>
          <h2>FAQ - Questions frequentes</h2>
          <div className="space-y-5 my-6">
            {faq.map((item) => (
              <div
                key={item.question}
                className="bg-gray-50 rounded-xl p-5 border border-gray-200"
              >
                <h3 className="font-semibold text-dark mb-2 text-base">{item.question}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function LocalArticleContent({
  slug,
  image,
  title,
}: {
  slug: string;
  image?: string;
  title: string;
}) {
  return (
    <>
      {image && (
        <figure className="my-2 mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <Image
            src={image}
            alt={title}
            width={1200}
            height={630}
            className="h-auto w-full"
            priority
            sizes="(max-width: 1024px) 100vw, 880px"
          />
        </figure>
      )}
      <ArticleContent slug={slug} />
    </>
  );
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



function GeoMarocContent() {
  return (
    <div className="prose-content">
      <p className="lead">
        En 2026, le SEO au Maroc ne se joue plus uniquement sur Google Search. Vos clients
        posent désormais leurs questions à ChatGPT, Gemini, Perplexity et aux expériences de
        recherche assistées par l&apos;IA. Si votre marque n&apos;apparaît pas dans ces réponses, vous
        perdez une partie croissante de la demande qualifiée.
      </p>
      <p>
        C&apos;est là que le GEO (Generative Engine Optimization) devient stratégique. Le GEO ne
        remplace pas le SEO: il l&apos;étend. L&apos;objectif est de structurer votre site pour être cité
        comme source fiable dans les réponses générées par l&apos;IA. Pour le marché marocain,
        cela signifie combiner signaux de confiance locale, expertise métier réelle et contenu
        actionnable.
      </p>

      <h2>GEO au Maroc: définition simple et impact business</h2>
      <p>
        Le GEO consiste à optimiser vos contenus pour deux usages simultanés: le classement
        dans les SERP classiques et la citation dans les réponses IA. Concrètement, vous devez
        publier des pages claires, vérifiables, bien structurées et reliées à des preuves (cas
        clients, données, sources, auteur identifié).
      </p>
      <p>
        Pour une entreprise marocaine, le bénéfice est direct: vous devenez visible plus tôt dans
        le parcours de décision. Au lieu d&apos;être découvert uniquement après un clic Google,
        vous pouvez être recommandé directement dans la réponse IA quand un prospect cherche
        une agence SEO à Rabat, un prestataire SaaS au Maroc ou une stratégie d&apos;acquisition.
      </p>

      <h2>Ce que nous apprend la référence des 180 facteurs (09/2025)</h2>
      <p>
        Le document <strong>Google&apos;s Top 180 Facteurs de Classement (09/2025)</strong> rappelle
        un principe clé: il faut prioriser les leviers qui influencent la qualité perçue, pas les
        anciennes tactiques isolées.
      </p>
      <ul>
        <li><strong>#56 Contenu utile:</strong> priorité absolue pour répondre précisément à l&apos;intention.</li>
        <li><strong>#18 Vitesse et Core Web Vitals:</strong> expérience fluide = meilleure performance globale.</li>
        <li><strong>#35 Maillage interne:</strong> les liens internes hiérarchisent vos pages business.</li>
        <li><strong>#57 Informations de contact:</strong> signal de confiance déterminant pour les services.</li>
        <li><strong>#10 Title pertinent:</strong> impact fort sur la compréhension thématique et le CTR.</li>
      </ul>
      <p>
        En GEO, ces facteurs deviennent encore plus critiques: les moteurs IA privilégient les
        contenus compréhensibles, sourcés et cohérents sur l&apos;ensemble du site.
      </p>

      <h2>Le framework GEO + SEO pour ranker au Maroc</h2>
      <h3>1. Clarifier l&apos;intention réelle derrière chaque requête</h3>
      <p>
        Une requête comme &quot;agence web Rabat&quot; n&apos;a pas la même intention que
        &quot;prix site web Maroc&quot; ou &quot;SaaS vs sur mesure&quot;. Créez une page dédiée par intention,
        avec une promesse claire, des preuves et une CTA unique.
      </p>

      <h3>2. Structurer le contenu pour humains + IA</h3>
      <p>
        Utilisez une hiérarchie propre (H1, H2, H3), des listes courtes, des définitions nettes,
        des tableaux comparatifs et des FAQ concrètes. Les modèles IA extraient mieux les
        réponses quand la structure est explicite et logique.
      </p>

      <h3>3. Renforcer l&apos;E-E-A-T local</h3>
      <p>
        Ajoutez un auteur identifié, une page À propos crédible, une adresse vérifiable, des cas
        clients marocains et des résultats chiffrés. Sans preuve, votre contenu peut être lu mais
        rarement recommandé par les moteurs IA.
      </p>

      <h3>4. Travailler les entités et le maillage thématique</h3>
      <p>
        Reliez vos pages entre elles de façon intelligente: services, études de cas, blog, FAQ,
        contact. Exemple: un article GEO doit renvoyer vers votre page
        <Link href="/agence-seo-rabat"> agence SEO Rabat</Link>, puis vers
        <Link href="/realisations"> vos réalisations</Link> et votre
        <Link href="/contact"> page de conversion</Link>.
      </p>

      <h2>Plan d&apos;action 90 jours pour une entreprise marocaine</h2>
      <h3>Jours 1-30: fondations</h3>
      <ul>
        <li>Audit technique (indexation, vitesse, duplication, erreurs de structure)</li>
        <li>Mapping des requêtes business par intention</li>
        <li>Optimisation des pages services les plus rentables</li>
      </ul>

      <h3>Jours 31-60: publication orientée décision</h3>
      <ul>
        <li>Création de contenus pilier (guides, comparatifs, FAQ avancées)</li>
        <li>Ajout de micro-cas clients avec résultats chiffrés</li>
        <li>Déploiement de données structurées adaptées (Organization, Service, FAQ, Article)</li>
      </ul>

      <h3>Jours 61-90: autorité et conversion</h3>
      <ul>
        <li>Acquisition de backlinks pertinents (qualité locale et sectorielle)</li>
        <li>Optimisation du CTR sur titles/meta des pages en page 2</li>
        <li>Amélioration CRO des pages qui reçoivent le trafic organique</li>
      </ul>

      <h2>Erreurs GEO fréquentes au Maroc</h2>
      <ul>
        <li>Publier du contenu long sans angle business clair</li>
        <li>Copier des articles concurrents sans données propres</li>
        <li>Multiplier les pages locales quasi dupliquées</li>
        <li>Négliger la preuve (avis, résultats, auteur, contact)</li>
        <li>Oublier l&apos;objectif final: transformer la visibilité en leads</li>
      </ul>

      <h2>KPI à suivre pour mesurer votre GEO</h2>
      <p>Suivez un tableau de bord simple et orienté revenus:</p>
      <ul>
        <li>Trafic organique qualifié par page d&apos;entrée</li>
        <li>CTR des requêtes business prioritaires</li>
        <li>Nombre de leads organiques par source</li>
        <li>Taux de conversion des pages services</li>
        <li>Mentions de marque et citations externes</li>
      </ul>

      <h2>FAQ - GEO Maroc 2026</h2>
      <div className="space-y-5 my-6">
        {[
          {
            q: "Le GEO remplace-t-il le SEO classique ?",
            a: "Non. Le GEO complète le SEO. Vous devez conserver des fondations techniques solides, un contenu utile et une stratégie de liens pertinente. Le GEO ajoute une couche d'optimisation pour les réponses génératives.",
          },
          {
            q: "Combien de temps pour voir des résultats GEO ?",
            a: "Les premiers signaux apparaissent souvent en 6 à 12 semaines, surtout si votre site a déjà une base SEO correcte. Les résultats stables se consolident généralement entre 3 et 6 mois.",
          },
          {
            q: "Quelles pages optimiser en premier ?",
            a: "Commencez par les pages qui influencent directement le chiffre d'affaires: pages services, cas clients et page contact. Ensuite, déployez des contenus d'autorité qui soutiennent ces pages par maillage interne.",
          },
          {
            q: "Une PME marocaine peut-elle concurrencer de grandes marques ?",
            a: "Oui, si elle est plus spécifique, plus claire et plus crédible sur son segment. Les moteurs IA valorisent de plus en plus la pertinence contextuelle et la qualité de réponse, pas uniquement la taille de la marque.",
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
        Le GEO au Maroc est une opportunité majeure pour les marques qui veulent prendre de
        l&apos;avance. En combinant SEO technique, contenu de qualité, signaux de confiance et
        architecture orientée conversion, vous pouvez devenir une référence citée à la fois par
        Google et par les moteurs IA.
      </p>
      <p>
        Si vous voulez un plan concret adapté à votre secteur, découvrez notre
        <Link href="/agence-seo-rabat"> accompagnement SEO &amp; Growth</Link> ou
        demandez un audit via notre <Link href="/contact">page contact</Link>.
      </p>
    </div>
  );
}



function SeoMaroc180FacteursContent() {
  const sections = [
    {
      title: "Pilier 1 - Domaine, marque, confiance (1-18)",
      start: 1,
      items: [
        "Choisir un domaine propre avec un historique sans spam.",
        "Analyser l'historique du domaine avant toute migration.",
        "Eviter les changements de domaine non necessaires.",
        "Mettre en place des redirections 301 propres en cas de migration.",
        "Uniformiser le nom de marque sur tous les canaux.",
        "Publier une page A propos solide avec expertise reelle.",
        "Afficher adresse, telephone et email professionnel visibles.",
        "Maintenir des pages legales completes et a jour.",
        "Consolider les profils sociaux officiels de la marque.",
        "Travailler la reputation de marque avec des preuves concretes.",
        "Renforcer la coherence visuelle et editoriale du site.",
        "Eviter les promesses marketing non verifiables.",
        "Montrer des cas clients avec contexte, action et resultat.",
        "Mettre a jour regulierement les informations d'entreprise.",
        "Maintenir une politique de securite et confidentialite claire.",
        "Construire une demande de marque (brand search) sur la duree.",
        "Rendre le positionnement de marque immediatement compréhensible.",
        "Prioriser la confiance percue avant l'agressivite commerciale.",
      ],
    },
    {
      title: "Pilier 2 - Intentions de recherche et architecture (19-36)",
      start: 19,
      items: [
        "Mapper les mots-cles par intention (info, commerciale, transactionnelle).",
        "Associer une page a une intention principale.",
        "Eviter la cannibalisation entre pages proches.",
        "Structurer le site en clusters thematiques.",
        "Definir pages pilier et pages support.",
        "Reduire la profondeur de clic des pages business.",
        "Utiliser des slugs courts et lisibles.",
        "Construire une taxonomie stable et coherente.",
        "Planifier un maillage interne strategique.",
        "Relier chaque article a une page service pertinente.",
        "Utiliser des ancres naturelles et contextuelles.",
        "Supprimer les pages orphelines.",
        "Renforcer la page hub des services.",
        "Eviter les pages locales quasi dupliquees.",
        "Creer des landings locales vraiment utiles.",
        "Maintenir un sitemap XML propre et actualise.",
        "Prioriser l'indexation des pages a forte valeur commerciale.",
        "Verifier la coherence globale de l'arborescence.",
      ],
    },
    {
      title: "Pilier 3 - On-page SEO semantique (37-54)",
      start: 37,
      items: [
        "Rédiger un title unique et clair pour chaque page.",
        "Optimiser le title pour l'intention et le CTR.",
        "Conserver des titles lisibles sans suroptimisation.",
        "Ecrire des meta descriptions orientees benefice.",
        "Utiliser un H1 unique et naturel.",
        "Structurer le contenu avec des H2 et H3 logiques.",
        "Donner la reponse principale des le debut de page.",
        "Utiliser des variantes semantiques pertinentes.",
        "Eviter le keyword stuffing.",
        "Ameliorer la scannabilite avec listes et sous-titres.",
        "Ajouter des tableaux comparatifs quand utile.",
        "Favoriser des paragraphes courts et precis.",
        "Renforcer la lisibilite mobile.",
        "Ajouter des liens sortants vers des sources fiables.",
        "Maintenir la coherence title, H1 et corps de contenu.",
        "Utiliser des snippets FAQ quand ils apportent une vraie valeur.",
        "Optimiser les medias pour soutenir le message principal.",
        "Aligner totalement la page avec l'intention utilisateur.",
      ],
    },
    {
      title: "Pilier 4 - Qualite editoriale, E-E-A-T, preuves (55-72)",
      start: 55,
      items: [
        "Publier du contenu utile avant tout.",
        "Repondre a un probleme reel du lecteur.",
        "Identifier clairement l'auteur et son expertise.",
        "Afficher bio, experience et specialite.",
        "Utiliser des exemples terrains marocains.",
        "Montrer des resultats chiffres et verifiables.",
        "Distinguer faits, analyse et opinion.",
        "Ajouter date de publication et de mise a jour.",
        "Actualiser les contenus strategiques regulierement.",
        "Eviter les contenus generiques sans profondeur.",
        "Citer des references credibles.",
        "Creer un angle editorial original.",
        "Couvrir le sujet de maniere complete sans dilution.",
        "Ajouter des FAQ orientees objections business.",
        "Injecter des preuves dans chaque page cle.",
        "Employer un ton expert, clair et credible.",
        "Aider le lecteur a prendre une decision concrete.",
        "Mesurer l'impact business du contenu publie.",
      ],
    },
    {
      title: "Pilier 5 - Technique, crawl, indexation, performance (73-90)",
      start: 73,
      items: [
        "Verifier l'indexabilite reelle des pages cibles.",
        "Corriger les erreurs 4xx et 5xx prioritaires.",
        "Nettoyer les redirections en chaine.",
        "Standardiser les versions URL (www/non-www).",
        "Forcer HTTPS sur l'ensemble du site.",
        "Configurer des canonicals corrects.",
        "Controler les parametres URL indexables.",
        "Optimiser le crawl budget.",
        "Minifier CSS et JS de maniere sure.",
        "Ameliorer le LCP des pages critiques.",
        "Maintenir un CLS stable proche de zero.",
        "Ameliorer l'INP pour une interaction fluide.",
        "Optimiser toutes les images (format, taille, poids).",
        "Activer lazy loading hors zone visible.",
        "Reduire les scripts tiers non essentiels.",
        "Configurer cache navigateur et serveur.",
        "Precharger uniquement les ressources critiques.",
        "Tester en priorite l'experience mobile reelle.",
      ],
    },
    {
      title: "Pilier 6 - UX, persuasion et conversion (91-108)",
      start: 91,
      items: [
        "Afficher une proposition de valeur claire au premier ecran.",
        "Definir un CTA principal par section cle.",
        "Placer les CTA aux points de decision.",
        "Maintenir la coherence texte bouton et promesse.",
        "Positionner des preuves pres des CTA.",
        "Reduire les frictions negatives dans les formulaires.",
        "Conserver des formulaires courts et qualifies.",
        "Proposer plusieurs canaux de contact (WhatsApp, appel, email).",
        "Garantir une lisibilite mobile excellente.",
        "Respecter un contraste visuel fort.",
        "Construire une hierarchie visuelle evidente.",
        "Eviter popups et interstitiels intrusifs.",
        "Uniformiser les styles de boutons sur tout le site.",
        "Rassurer avec microcopy claire (delai de reponse, engagement).",
        "Expliquer les prochaines etapes apres conversion.",
        "Clarifier budgets, delais et perimetre du service.",
        "Mesurer la conversion par page d'entree SEO.",
        "Optimiser en continu les pages a fort trafic mais faible conversion.",
      ],
    },
    {
      title: "Pilier 7 - Donnees structurees, entites et GEO (109-126)",
      start: 109,
      items: [
        "Implémenter Organization ou LocalBusiness schema proprement.",
        "Ajouter Service schema sur chaque page service.",
        "Ajouter Article schema sur les articles de blog.",
        "Ajouter FAQ schema si la FAQ est visible.",
        "Mettre en place Breadcrumb schema.",
        "Valider tous les JSON-LD sans erreur.",
        "Maintenir coherence NAP sur tout l'ecosysteme.",
        "Declarer clairement les zones desservies.",
        "Relier l'auteur a une identite credible.",
        "Structurer les pages pour extraction par moteurs IA.",
        "Favoriser definitions courtes et precises.",
        "Utiliser tableaux comparatifs lisibles.",
        "Relier services, cas, FAQ et articles via maillage entites.",
        "Publier des politiques IA claires (ai-policy, ai.txt).",
        "Rendre le contenu facilement citable.",
        "Renforcer la coherence semantique site-wide.",
        "Combiner GEO et SEO classique dans une seule strategie.",
        "Mesurer la visibilite conversationnelle de la marque.",
      ],
    },
    {
      title: "Pilier 8 - Autorite, backlinks et digital PR (127-144)",
      start: 127,
      items: [
        "Prioriser la qualite des domaines referents.",
        "Chercher la pertinence thematique avant le volume.",
        "Chercher la pertinence geographique pour le Maroc.",
        "Diversifier les types de sources.",
        "Eviter les reseaux de liens artificiels.",
        "Maintenir un profil d'ancres naturel.",
        "Limiter les ancres exact match aggressives.",
        "Obtenir des liens vers pages business cle.",
        "Creer des actifs linkables (guides, etudes, outils).",
        "Activer des relations presse sectorielles.",
        "Transformer les partenariats en mentions qualifiees.",
        "Recuperer les mentions non liees.",
        "Auditer les liens toxiques regulierement.",
        "Suivre la croissance nette des domaines referents.",
        "Reparer les liens entrants casses.",
        "Travailler l'autorite sur un horizon long terme.",
        "Mesurer l'effet netlinking sur positions et leads.",
        "Documenter un process netlinking durable.",
      ],
    },
    {
      title: "Pilier 9 - Local SEO Maroc (145-162)",
      start: 145,
      items: [
        "Optimiser Google Business Profile a 100%.",
        "Choisir des categories GBP precises.",
        "Uniformiser NAP sur site, GBP et annuaires.",
        "Ajouter des photos locales authentiques.",
        "Publier regulierement sur GBP.",
        "Collecter des avis clients detailles.",
        "Repondre systematiquement aux avis.",
        "Creer des pages locales reellement utiles.",
        "Adapter le discours au contexte marocain.",
        "Afficher des preuves locales concretes.",
        "Maintenir des citations locales coherentes.",
        "Obtenir des liens de l'ecosysteme local.",
        "Afficher carte, itineraire et contacts clairs.",
        "Communiquer des horaires verifiables.",
        "Cibler les requetes service + ville + intention.",
        "Suivre appels, clics et demandes d'itineraire.",
        "Distinguer SEO local et SEO national.",
        "Piloter le local SEO avec des KPI business.",
      ],
    },
    {
      title: "Pilier 10 - Anti-spam, gouvernance et pilotage continu (163-180)",
      start: 163,
      items: [
        "Eviter les pages satellites sans valeur.",
        "Eviter le contenu duplique massif.",
        "Bannir texte cache et cloaking.",
        "Eviter achats de liens toxiques.",
        "Eviter automatisation aveugle du contenu.",
        "Mettre en place un process editorial qualite.",
        "Definir roles SEO clairs dans l'equipe.",
        "Prioriser backlog selon impact business.",
        "Executer des sprints SEO courts.",
        "Suivre positions sur requetes strategiques.",
        "Suivre CTR des requetes business.",
        "Suivre trafic organique qualifie.",
        "Suivre leads organiques et MQL/SQL.",
        "Suivre conversion par template de page.",
        "Suivre revenu attribuable au SEO.",
        "Reprioriser mensuellement selon les donnees.",
        "Documenter les tests SEO et CRO.",
        "Installer une boucle d'amelioration continue.",
      ],
    },
  ];

  return (
    <div className="prose-content">
      <p className="lead">
        Le vrai SEO en 2026 ne se resume plus a placer des mots-cles. Au Maroc, les
        entreprises qui dominent Google combinent pertinence, confiance, performance technique
        et logique business. Ce guide transforme les 180 facteurs en plan d'action executif.
      </p>
      <p>
        L'objectif n'est pas d'empiler des astuces. L'objectif est de construire un systeme SEO
        qui ranke durablement et convertit en leads qualifies.
      </p>

      <h2>Comment lire ce guide</h2>
      <ul>
        <li><strong>Priorite A:</strong> contenu utile, architecture, technique, conversion.</li>
        <li><strong>Priorite B:</strong> autorite, SEO local, schema et GEO.</li>
        <li><strong>Priorite C:</strong> gouvernance, automatisation intelligente, scale.</li>
      </ul>

      <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <Image
          src="/images/blog/seo-maroc-180-facteurs-dashboard.jpg"
          alt="Tableau de bord SEO Maroc 2026 avec indicateurs de croissance organique et conversion"
          width={1280}
          height={720}
          className="h-auto w-full"
          sizes="(max-width: 1024px) 100vw, 880px"
        />
        <figcaption className="px-4 py-3 text-sm text-slate-600">
          SEO Maroc haute performance: aligner visibilite, vitesse et conversion sur les pages business.
        </figcaption>
      </figure>

      {sections.map((section) => (
        <section key={section.title} className="my-8">
          <h2>{section.title}</h2>
          <ol start={section.start} className="list-decimal pl-6 space-y-2">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          {section.start === 55 && (
            <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <Image
                src="/images/blog/seo-maroc-eeat-expert.jpg"
                alt="Expert SEO au Maroc en analyse E-E-A-T, contenu utile et facteurs de classement Google"
                width={1280}
                height={720}
                className="h-auto w-full"
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 880px"
              />
              <figcaption className="px-4 py-3 text-sm text-slate-600">
                E-E-A-T en pratique: expertise visible, preuves reelles et contenu oriente decision.
              </figcaption>
            </figure>
          )}
          {section.start === 127 && (
            <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <Image
                src="/images/blog/seo-maroc-social-proof-client.jpg"
                alt="Illustration de collaboration client agence SEO Maroc pour strategie d'acquisition organique"
                width={1280}
                height={720}
                className="h-auto w-full"
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 880px"
              />
              <figcaption className="px-4 py-3 text-sm text-slate-600">
                Autorite et confiance: netlinking pertinent, preuve sociale et execution continue.
              </figcaption>
            </figure>
          )}
        </section>
      ))}

      <h2>Matrice de priorite</h2>
      <p>
        <strong>0-30 jours:</strong> piliers 2, 3, 4, 5 et 6. Ce sont les leviers qui changent le
        plus vite la trajectoire SEO et conversion.
      </p>
      <p>
        <strong>30-90 jours:</strong> piliers 7, 8 et 9 pour renforcer entites, autorite et presence
        locale marocaine.
      </p>
      <p>
        <strong>90+ jours:</strong> pilier 10 pour industrialiser execution, mesure et optimisation.
      </p>

      <h2>FAQ - SEO Maroc 2026</h2>
      <div className="space-y-5 my-6">
        {[
          {
            q: "Les 180 facteurs ont-ils tous le meme poids ?",
            a: "Non. Une minorite de facteurs structurants genere la majorite des resultats. C'est pour cela que la priorisation est cruciale.",
          },
          {
            q: "Le SEO local est-il indispensable au Maroc ?",
            a: "Oui pour les entreprises de service. Le local SEO permet de capter une demande transactionnelle avec intention forte.",
          },
          {
            q: "Le GEO remplace-t-il le SEO classique ?",
            a: "Non. Le GEO complete le SEO pour les moteurs de reponse IA. Les fondamentaux techniques et editoriaux restent non negociables.",
          },
          {
            q: "Combien de temps pour des resultats stables ?",
            a: "Les premiers signaux apparaissent souvent entre 6 et 12 semaines. Une dynamique solide se construit sur 3 a 6 mois selon le niveau de concurrence.",
          },
          {
            q: "Quel est le levier le plus sous-estime ?",
            a: "Le trio contenu utile, maillage interne et optimisation conversion des pages SEO. Beaucoup de sites travaillent la visibilite sans travailler la transformation.",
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
        Le SEO gagnant au Maroc en 2026 est un systeme: utile, rapide, credible, localise et
        orienté conversion. Si vous appliquez ces 180 facteurs dans le bon ordre, vous ne faites
        pas seulement du referencement, vous construisez un canal d'acquisition rentable.
      </p>
      <p>
        Pour passer a l'execution, consultez notre <Link href="/agence-seo-rabat">service SEO</Link>,
        puis demandez une roadmap via la <Link href="/contact">page contact</Link>.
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
    case "geo-maroc-2026":
      return <GeoMarocContent />;
    case "seo-maroc-180-facteurs-2026":
      return <SeoMaroc180FacteursContent />;
    default:
      return <ExpertLocalArticleContent slug={slug} />;
  }
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const [post, allPosts] = await Promise.all([
    getBlogPostBySlug(params.slug),
    getAllBlogPosts(),
  ]);
  if (!post) notFound();

  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 4);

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
    author: post.author,
    publishedAt: post.publishedAt,
    modifiedAt: post.modifiedAt,
    image:
      (post.seo?.ogImage
        ? urlForImage(post.seo.ogImage)?.width(1200).height(630).url()
        : null) ||
      (post.mainImage
        ? urlForImage(post.mainImage)?.width(1200).height(630).url()
        : null) ||
      post.image,
  });

  const faqItems = post.faq?.filter((item) => item.question && item.answer) || [];
  const articleSignals = [
    "Contenu ecrit pour aider a arbitrer, pas seulement pour generer du trafic.",
    "Liens utiles vers les offres et cas clients associes au sujet.",
    "Lecture orientee action, avec contexte, methode et prochaine etape.",
  ];

  return (
    <div className="min-h-screen bg-light">
      <SchemaOrg schema={schema} />
      <SchemaOrg schema={breadcrumbSchema(breadcrumbItems)} />
      {faqItems.length > 0 && <SchemaOrg schema={faqSchema(faqItems)} />}

      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.3)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="absolute right-[-90px] top-20 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.14)_0%,transparent_72%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <Breadcrumb
            items={[
              { name: "Blog", url: "https://itecweb.net/blog" },
              { name: post.category, url: "https://itecweb.net/blog" },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-end">
            <div className="max-w-4xl">
              <span className="section-label mb-6 inline-flex text-white/70">
                <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
                Insight editorial
              </span>
              <div className="mb-5">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white/85">
                  {post.category}
                </span>
              </div>
              <h1 className="font-heading text-3xl font-black text-white md:text-5xl lg:text-6xl mb-5 leading-[1.05]">
                {post.h1}
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-gray-300 md:text-xl">
                {post.excerpt}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-gray-400">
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
                    Mis a jour le{" "}
                    {new Date(post.modifiedAt).toLocaleDateString("fr-MA", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                )}
              </div>
            </div>

            <aside className="rounded-[1.85rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_34px_70px_-46px_rgba(7,12,20,0.92)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                Pourquoi lire cet article
              </p>
              <div className="mt-5 space-y-3">
                {articleSignals.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-dark/35 px-4 py-4"
                  >
                    <BadgeCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-max lg:flex lg:gap-12">
          <article className="min-w-0 lg:flex-1">
            <div className="rounded-[1.9rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_54px_-38px_rgba(15,23,42,0.18)] md:p-10 lg:p-12">
              {post.source === "sanity" && post.body ? (
                <SanityArticleContent
                  body={post.body}
                  faq={faqItems}
                  mainImage={post.mainImage}
                />
              ) : (
                <LocalArticleContent slug={post.slug} image={post.image} title={post.title} />
              )}
            </div>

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

            <div className="mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              >
                <ArrowLeft className="w-4 h-4" /> Retour au blog
              </Link>
            </div>
          </article>

          <aside className="mt-8 space-y-6 lg:mt-0 lg:w-80">
            <div className="rounded-[1.8rem] border border-slate-200/80 bg-white p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.14)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                Contact rapide
              </p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-dark">
                Vous voulez appliquer ce cadre a votre business ?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Nous pouvons transformer ce sujet en roadmap concrete adaptee a votre acquisition,
                vos pages et votre niveau de maturite.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
                >
                  Demander un audit
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20audit%20strategique."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition-colors hover:border-primary/35 hover:text-primary"
                >
                  Parler sur WhatsApp
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="rounded-[1.8rem] border border-slate-200/80 bg-white p-5 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.14)]">
              <h3 className="font-heading font-bold text-dark text-base mb-4">
                Articles similaires
              </h3>
              <div className="space-y-4">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="block rounded-2xl border border-slate-200/80 bg-slate-50 p-4 transition-colors hover:border-primary/25 hover:bg-white"
                  >
                    <p className="text-[0.65rem] text-primary font-semibold uppercase tracking-[0.25em] mb-1">
                      {related.category}
                    </p>
                    <p className="text-sm font-semibold text-dark leading-snug transition-colors hover:text-primary">
                      {related.h1}
                    </p>
                    <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {related.readingTime} min
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-[1.8rem] border border-slate-200/80 bg-white p-5 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.14)]">
              <h3 className="font-heading font-bold text-dark text-base mb-4">Nos services</h3>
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

      <section className="bg-gradient-to-r from-dark via-[#0B1220] to-[#111827] py-14">
        <div className="container-max max-w-5xl">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center md:p-10">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
              Pret a transformer ces insights en execution concrete ?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Contactez I TEC WEB pour un audit strategique, un plan d'action priorise et une
              reponse claire sous 24h.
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
                Voir nos realisations
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
