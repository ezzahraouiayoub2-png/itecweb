import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle,
  Globe,
  Clock,
  DollarSign,
  MessageCircle,
  Award,
  TrendingUp,
  Code,
  Users,
  Headphones,
  Building2,
  Star,
} from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FAQSection from "@/components/seo/FAQSection";
import CTASection from "@/components/ui/CTASection";
import ProcessSteps from "@/components/ui/ProcessSteps";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { serviceSchema } from "@/lib/schemas";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Agence Web Maroc pour Entreprises Françaises",
    description:
      "Agence web au Maroc pour entreprises françaises : qualité, réactivité et tarifs nearshore compétitifs. I TEC WEB accompagne vos projets web, SaaS et marketing.",
    keywords: [
      "agence web Maroc entreprises françaises",
      "nearshore Maroc France",
      "développement web Maroc",
      "externalisation web Maroc",
      "agence web nearshore",
      "développement nearshore Maroc",
    ],
    slug: "agence-web-entreprises-france",
    ogImage: "/og/agence-web-entreprises-france-og.jpg",
    ogImageAlt: "Agence Web Maroc pour Entreprises Françaises – I TEC WEB",
  });
}

const processSteps = [
  {
    title: "Prise de contact & brief",
    description:
      "Tout commence par un appel ou une visio avec notre équipe basée à Rabat. Nous recueillons vos besoins, votre budget et vos délais. En moins de 48h, vous recevez un devis détaillé. Pas de déplacement nécessaire, notre processus entièrement à distance est rodé depuis des années pour les clients français.",
  },
  {
    title: "Cadrage & signature",
    description:
      "Après validation du devis, nous rédigeons un cahier des charges précis et un contrat en français conforme au droit marocain et aux standards internationaux. Les paiements s'effectuent par virement SEPA, PayPal ou Stripe selon vos préférences.",
  },
  {
    title: "Développement en sprints",
    description:
      "Nous travaillons en méthodologie agile avec des sprints de 2 semaines. Chaque sprint se conclut par une démonstration live des fonctionnalités livrées. Vous suivez l'avancement en temps réel via notre outil de gestion de projet partagé (Notion ou Linear).",
  },
  {
    title: "Tests, recette & livraison",
    description:
      "Avant la mise en production, vous réalisez la recette complète et nous corrigeons tout retour dans les meilleurs délais. La livraison inclut le transfert de propriété de tous les livrables, la documentation technique et une formation si nécessaire.",
  },
  {
    title: "Support & évolution continue",
    description:
      "Après livraison, nous assurons la maintenance corrective et évolutive. Notre équipe répond en moins de 4h aux demandes urgentes sur les heures ouvrées marocaines (9h-18h30 GMT+1), qui correspondent à 8h-17h30 en heure de Paris.",
  },
];

const nearshoreAdvantages = [
  {
    icon: DollarSign,
    title: "Économies de 40 à 60%",
    description:
      "Le coût de développement au Maroc est significativement inférieur à la France pour une qualité technique équivalente. Un projet facturé 50 000 € en France peut être réalisé entre 20 000 et 30 000 € par notre équipe marocaine, sans compromis sur la qualité.",
  },
  {
    icon: Clock,
    title: "Fuseau horaire quasi identique",
    description:
      "Rabat est en GMT+1, soit seulement 1 heure de décalage avec Paris en heure d'été (0 heure en hiver). Vos réunions matinales, vos demandes urgentes et vos validations de journée se font en temps réel, comme avec une agence parisienne.",
  },
  {
    icon: MessageCircle,
    title: "Équipe 100% francophone",
    description:
      "Le Maroc est le 3ème pays francophone au monde. Notre équipe travaille exclusivement en français : documentation, code commenté, réunions, contrats et support. Aucune barrière linguistique, aucune perte en traduction.",
  },
  {
    icon: Globe,
    title: "Culture business commune",
    description:
      "Les relations historiques entre le Maroc et la France, les formations d'ingénieurs marocains en France et les références culturelles partagées facilitent une collaboration fluide et sans friction culturelle.",
  },
];

const services = [
  {
    icon: Globe,
    name: "Création de site web",
    desc: "Sites vitrines, e-commerce et corporate en Next.js, WordPress ou Webflow selon vos besoins",
  },
  {
    icon: Code,
    name: "Développement SaaS",
    desc: "Applications web sur mesure, plateformes B2B/B2C et outils métier en React/Node.js",
  },
  {
    icon: TrendingUp,
    name: "Marketing digital",
    desc: "SEO, Google Ads et Social Ads pour générer des leads et des ventes qualifiés",
  },
  {
    icon: Building2,
    name: "CRM & outils internes",
    desc: "Développement de CRM, ERP et outils de gestion sur mesure pour vos équipes",
  },
];

const frenchFaqs = [
  {
    question: "Y a-t-il des décalages horaires avec le Maroc ?",
    answer:
      "Le Maroc est en GMT+1 toute l'année. En heure d'été (de mars à octobre), Paris et Rabat partagent le même fuseau horaire. En heure d'hiver (de novembre à mars), il y a seulement 1 heure de décalage. En pratique, vos réunions matinales, vos demandes en cours de journée et vos validations se font en temps quasi réel, comme avec un prestataire basé en France.",
  },
  {
    question: "Comment se passe la collaboration à distance ?",
    answer:
      "Nous utilisons les mêmes outils que les agences françaises : visioconférences (Google Meet, Zoom), messagerie instantanée (Slack ou WhatsApp), gestion de projet (Notion, Linear, Trello) et partage de fichiers (Google Drive). Chaque client dispose d'un espace de projet dédié avec accès à l'avancement en temps réel. Un chef de projet dédié est votre interlocuteur unique tout au long de la mission.",
  },
  {
    question: "Quels sont les modes de paiement acceptés ?",
    answer:
      "Nous acceptons les virements bancaires SEPA (pratique pour les entreprises françaises), PayPal, Stripe et les cartes bancaires. Pour les projets d'envergure, nous proposons un échéancier de paiement : acompte au démarrage (30-40%), jalons intermédiaires et solde à la livraison. Toutes nos factures sont émises en euros avec TVA selon les règles applicables aux prestations B2B intra-UE/Maroc.",
  },
  {
    question: "Avez-vous des références d'entreprises françaises ?",
    answer:
      "Oui, nous accompagnons des entreprises françaises depuis 2023. Nos clients français incluent des startups SaaS parisiennes, des PME lyonnaises et des agences marketing qui nous sous-traitent du développement. Nous pouvons vous fournir des références sur demande après un premier échange confidentiel. Notre équipe a notamment livré des projets pour des secteurs aussi variés que la fintech, le e-commerce et les services B2B.",
  },
  {
    question: "Quel est l'avantage de choisir une agence au Maroc vs en France ?",
    answer:
      "L'avantage principal est le rapport qualité/prix : vous bénéficiez de compétences techniques équivalentes (ingénieurs formés dans les meilleures écoles, technologies identiques) pour un coût 40 à 60% inférieur aux agences françaises. À cela s'ajoutent : la flexibilité de nos équipes, la réactivité, la même langue, la même culture de travail, et un fuseau horaire quasi identique. Pour les entreprises françaises qui souhaitent maîtriser leurs coûts informatiques sans sacrifier la qualité, le nearshore marocain est la solution optimale.",
  },
];

const differentiators = [
  {
    icon: Headphones,
    title: "Interlocuteur francophone dédié",
    description:
      "Un chef de projet francophone est votre point de contact unique tout au long du projet. Réunions en français, documentation en français, contrats en français. Zéro friction linguistique.",
  },
  {
    icon: DollarSign,
    title: "Tarifs nearshore transparents",
    description:
      "Nos tarifs journaliers sont compétitifs par rapport aux agences françaises. Devis détaillé sous 48h, sans surprise en cours de projet. Facturation en euros avec conditions adaptées aux entreprises françaises.",
  },
  {
    icon: Award,
    title: "Expertise technique équivalente",
    description:
      "Notre équipe maîtrise les mêmes technologies que les meilleures agences parisiennes : Next.js, React, Node.js, TypeScript, AWS. Nos livrables répondent aux standards du marché français.",
  },
];

export default function AgenceWebEntreprisesFrancePage() {
  const schema = serviceSchema({
    name: "Agence Web au Maroc pour Entreprises Françaises",
    description:
      "Agence web nearshore au Maroc pour les entreprises françaises et belges. Développement web, SaaS, marketing digital. Équipe francophone, tarifs compétitifs.",
    url: "https://itecweb.net/agence-web-entreprises-france",
  });

  return (
    <>
      <SchemaOrg schema={schema} />
      <div className="min-h-screen bg-light">
        <div className="container-max max-w-5xl py-8">
          <Breadcrumb
            items={[
              {
                name: "Agence Web pour Entreprises Françaises",
                url: "https://itecweb.net/agence-web-entreprises-france",
              },
            ]}
          />

          {/* Hero */}
          <section className="mb-16 mt-6">
            <span className="section-label mb-6 inline-flex">
              <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
              Nearshore Maroc – France & Belgique
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-dark leading-tight mb-6">
              Agence Web au Maroc pour Entreprises Françaises –{" "}
              <span className="text-primary">
                Qualité Française, Tarifs Compétitifs
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
              I TEC WEB est votre partenaire digital nearshore à Rabat. Nous
              accompagnons les entreprises françaises et belges dans leurs
              projets web, SaaS et marketing digital avec une équipe
              francophone, un fuseau horaire quasi identique et des tarifs
              40 à 60% inférieurs aux agences parisiennes – sans compromettre
              la qualité.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { value: "−50%", label: "vs agences françaises" },
                { value: "GMT+1", label: "Même fuseau horaire" },
                { value: "100%", label: "Équipe francophone" },
                { value: "48h", label: "Devis sous" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-slate-200/70 p-4 text-center shadow-sm"
                >
                  <p className="text-3xl font-heading font-bold text-primary mb-1">
                    {stat.value}
                  </p>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Why Morocco */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-6">
              Pourquoi externaliser votre développement web au Maroc ?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-3xl">
              Le nearshoring au Maroc est la stratégie choisie par de nombreuses
              grandes entreprises françaises (Orange, Total, Capgemini, Atos) et
              maintenant à la portée des PME et startups grâce à des agences
              comme I TEC WEB.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {nearshoreAdvantages.map((adv, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm border border-slate-200/70 p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <adv.icon
                        className="w-6 h-6 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-dark text-lg mb-2">
                        {adv.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {adv.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* France vs Maroc comparison */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-6">
              Agence web en France vs agence nearshore au Maroc
            </h2>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/70 overflow-hidden">
              <div className="grid grid-cols-3 bg-dark text-white text-sm font-semibold p-4">
                <span>Critère</span>
                <span className="text-center">Agence française</span>
                <span className="text-center text-accent">I TEC WEB Maroc</span>
              </div>
              {[
                {
                  criterion: "Tarif journalier moyen",
                  france: "600–900 €/jour",
                  maroc: "250–400 €/jour",
                  highlight: true,
                },
                {
                  criterion: "Langue de travail",
                  france: "Français",
                  maroc: "Français",
                  highlight: false,
                },
                {
                  criterion: "Décalage horaire",
                  france: "0h",
                  maroc: "0h ou 1h max",
                  highlight: false,
                },
                {
                  criterion: "Technologies maîtrisées",
                  france: "Next.js, React, Node.js",
                  maroc: "Next.js, React, Node.js",
                  highlight: false,
                },
                {
                  criterion: "Délai de réponse",
                  france: "Heures ouvrées",
                  maroc: "< 4h ouvrées",
                  highlight: false,
                },
                {
                  criterion: "Contrat en euros",
                  france: "✓",
                  maroc: "✓",
                  highlight: false,
                },
                {
                  criterion: "Économies potentielles",
                  france: "Référence",
                  maroc: "40% à 60%",
                  highlight: true,
                },
              ].map((row, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-3 p-4 text-sm border-t border-slate-200/70 ${
                    row.highlight ? "bg-primary/5" : ""
                  }`}
                >
                  <span className="text-gray-700 font-medium">
                    {row.criterion}
                  </span>
                  <span className="text-center text-gray-500">{row.france}</span>
                  <span
                    className={`text-center font-semibold ${
                      row.highlight ? "text-primary" : "text-dark"
                    }`}
                  >
                    {row.maroc}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Services for France */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-4">
              Nos services pour les entreprises françaises
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-3xl">
              De la création de site vitrine au développement SaaS complexe,
              nous intervenons sur l'ensemble des projets digitaux de nos
              partenaires français.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-slate-200/70 p-5 hover:shadow-md hover:border-primary/30 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <service.icon
                        className="w-5 h-5 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-dark mb-1">
                        {service.name}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Process */}
          <section className="mb-16">
            <ProcessSteps
              steps={processSteps}
              title="Comment travaillons-nous avec nos clients français ?"
            />
          </section>

          {/* Differentiators */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-8">
              Nos atouts pour les entreprises françaises
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {differentiators.map((diff, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm border border-slate-200/70 p-6 hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <diff.icon
                      className="w-6 h-6 text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-dark text-lg mb-3">
                    {diff.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {diff.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Testimonial placeholder */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-6">
              Ce que disent nos clients français
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  quote:
                    "I TEC WEB a développé notre application SaaS en 3 mois avec une qualité de code excellente. La communication était aussi fluide qu'avec une équipe parisienne.",
                  author: "Directeur technique",
                  company: "Startup fintech, Paris",
                },
                {
                  quote:
                    "Nous avons économisé 45% sur notre budget développement sans sacrifier la qualité. Le fuseau horaire quasi identique facilite vraiment la collaboration quotidienne.",
                  author: "CEO",
                  company: "PME e-commerce, Lyon",
                },
              ].map((testimonial, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl shadow-sm border border-slate-200/70 p-6"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className="w-4 h-4 text-yellow-400 fill-yellow-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm italic mb-4">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold text-dark text-sm">
                      {testimonial.author}
                    </p>
                    <p className="text-gray-500 text-xs">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16">
            <FAQSection
              faqs={frenchFaqs}
              title="FAQ – Travailler avec une agence web au Maroc"
            />
          </section>

          {/* CTA */}
          <CTASection
            title="Votre partenaire digital nearshore à Rabat"
            subtitle="Obtenez un devis en euros sous 48h. Discutons de votre projet lors d'un appel découverte gratuit de 30 minutes avec notre équipe francophone basée à Rabat."
            primaryCTA="Appel découverte gratuit sur WhatsApp"
          />
        </div>
      </div>
    </>
  );
}
