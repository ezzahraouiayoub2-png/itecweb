import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ChartNoAxesCombined,
  Gauge,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import SchemaOrg from "@/components/seo/SchemaOrg";
import CTASection from "@/components/ui/CTASection";
import ServiceCard from "@/components/ui/ServiceCard";
import { secondaryExpertises, services } from "@/data/services";
import { generatePageMetadata } from "@/lib/metadata";
import { webPageSchema } from "@/lib/schemas";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Services Growth, SEO & Systems - I TEC WEB",
    description:
      "Decouvrez les services premium de I TEC WEB : audit SEO, Google Ads, CRO, visibilite IA, sites web, SaaS et CRM pour accelerer une croissance plus rentable.",
    keywords: [
      "services agence seo maroc",
      "services growth marketing rabat",
      "audit seo maroc",
      "google ads maroc",
      "creation site web rabat",
      "crm sur mesure maroc",
    ],
    slug: "services",
    ogImage: "/og/services-og.jpg",
    ogImageAlt: "Services premium I TEC WEB - growth, SEO, acquisition et systems",
  });
}

const premiumSignals = [
  { value: "10", label: "offres principales structurees par impact" },
  { value: "3", label: "piliers pour aligner acquisition, conversion et systems" },
  { value: "24h", label: "pour recevoir une premiere orientation" },
];

const strategicPillars = [
  {
    icon: Search,
    eyebrow: "Acquisition",
    title: "Gagner la bonne visibilite, sur les surfaces qui ont une vraie valeur commerciale.",
    text:
      "SEO, local, paid et GEO sont penses comme un seul systeme d'acquisition. Nous privilegions les requetes, campagnes et pages qui rapprochent vraiment du revenu.",
    problem:
      "Trafic diffus, dependance a quelques canaux et manque de clarte sur les pages qui doivent porter la demande.",
    outcome:
      "Plus de leads qualifies, un cout d'acquisition mieux maitrise et une visibilite moins fragile dans le temps.",
    services: [
      "audit-seo-maroc",
      "seo-local-rabat",
      "seo-technique-maroc",
      "netlinking-maroc",
      "agence-google-ads-maroc",
      "geo-aeo-maroc",
    ],
  },
  {
    icon: Gauge,
    eyebrow: "Conversion",
    title: "Transformer l'attention en demandes serieuses, pas juste en clics.",
    text:
      "Nous clarifions la promesse, la preuve, le message et la structure des pages pour reduire la friction et augmenter la qualite des leads captes.",
    problem:
      "Trop de pages generent de la visite mais trop peu d'appels, de formulaires qualifies ou de rendez-vous utiles.",
    outcome:
      "Une meilleure conversion sans necessairement augmenter le budget media ni surcharger les equipes commerciales.",
    services: ["landing-pages-cro-maroc", "creation-site-web-rabat", "design-graphique-rabat"],
  },
  {
    icon: Workflow,
    eyebrow: "Systems",
    title: "Mettre en place les actifs et workflows qui soutiennent la croissance dans la duree.",
    text:
      "Quand la demande augmente, il faut une base robuste. Nous concevons des sites, produits et CRM qui rendent l'operation plus lisible, plus rapide et plus pilotable.",
    problem:
      "Sites fragiles, outils disperses et process flous ralentissent la croissance et creent de la dette executionnelle.",
    outcome:
      "Des actifs plus solides, une meilleure coordination interne et une croissance plus defendable a mesure que le volume augmente.",
    services: ["creation-site-web-rabat", "developpement-saas-maroc", "crm-sur-mesure-maroc"],
  },
];

const deliveryPrinciples = [
  {
    icon: ChartNoAxesCombined,
    title: "Des leviers relies a vos KPI business",
    text:
      "Chaque mission est rattachee a des indicateurs utiles: leads qualifies, CAC, ROAS, taux de conversion, pipeline ou adoption produit.",
  },
  {
    icon: ShieldCheck,
    title: "Une execution premium, pas une accumulation de taches",
    text:
      "Nous evitons le bruit, les livrables decoratifs et les hacks isoles. L'objectif est une execution defendable, performante et durable.",
  },
  {
    icon: Sparkles,
    title: "Un niveau de clarte qui facilite la decision",
    text:
      "Nous transformons des sujets techniques complexes en roadmap lisible pour le dirigeant, le marketing et les equipes operationnelles.",
  },
];

const categoryNarratives: Record<
  "Acquisition & Visibilite" | "Plateformes & Systems",
  {
    eyebrow: string;
    title: string;
    description: string;
    outcomes: string[];
  }
> = {
  "Acquisition & Visibilite": {
    eyebrow: "Pillar 01",
    title: "Acquisition & Visibilite",
    description:
      "Pour les entreprises qui veulent plus de demande qualifiee, un meilleur controle du cout d'acquisition et une presence plus forte sur Google, Maps et les nouvelles surfaces IA.",
    outcomes: [
      "Priorisation SEO et paid par intention business",
      "Pages et campagnes qui visent la demande la plus rentable",
      "Tracking plus propre pour arbitrer les budgets sans flou",
    ],
  },
  "Plateformes & Systems": {
    eyebrow: "Pillar 02",
    title: "Plateformes & Systems",
    description:
      "Pour les marques qui ont besoin d'actifs solides: site premium, CRM clair, application SaaS ou infrastructure de conversion capable de soutenir la croissance.",
    outcomes: [
      "Parcours plus lisibles pour les utilisateurs et les equipes",
      "Actifs techniques plus rapides, plus credibles et plus simples a faire evoluer",
      "Operations commerciales et produit mieux pilotees dans le temps",
    ],
  },
};

const serviceGroups = {
  "Acquisition & Visibilite": services.filter(
    (service) => service.category === "Acquisition & Visibilite",
  ),
  "Plateformes & Systems": services.filter(
    (service) => service.category === "Plateformes & Systems",
  ),
} as const;

export default function ServicesPage() {
  return (
    <>
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net/services",
          name: "Services I TEC WEB - Growth, SEO & Systems",
          description:
            "Hub services I TEC WEB : acquisition, conversion et systems pour rendre la croissance plus lisible, plus credible et plus rentable.",
        })}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#10192D] to-[#1C1A4A] pb-24 pt-24 md:pb-32 md:pt-32">
        <div
          className="absolute left-[12%] top-10 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.18)_0%,transparent_72%)]"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 right-[-80px] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.14)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <span className="section-label mb-6 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Services premium I TEC WEB
              </span>
              <h1 className="max-w-5xl font-heading text-4xl font-black leading-[1.02] text-white md:text-6xl">
                Des services concus comme un systeme de croissance, pas comme un catalogue
                d'options.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
                Nous organisons nos offres autour de trois enjeux concrets: gagner la bonne
                visibilite, mieux convertir l'attention et construire les actifs qui soutiennent
                votre croissance sur la duree.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary px-8 py-4 text-base">
                  Reserver un audit strategique
                </Link>
                <Link
                  href="/realisations"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-4 font-semibold text-white/90 transition-colors hover:bg-white/10"
                >
                  Voir nos realisations
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_30px_70px_-45px_rgba(15,23,42,0.8)] backdrop-blur-sm">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-slate-400">
                Operating framework
              </p>
              <div className="mt-5 grid gap-4">
                {strategicPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <article
                      key={pillar.eyebrow}
                      className="rounded-[1.5rem] border border-white/10 bg-dark/30 p-5"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-slate-400">
                            {pillar.eyebrow}
                          </p>
                          <h2 className="mt-2 font-heading text-xl font-bold text-white">
                            {pillar.title}
                          </h2>
                          <p className="mt-2 text-sm leading-relaxed text-slate-300">
                            {pillar.text}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {premiumSignals.map((signal) => (
              <div
                key={signal.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-5"
              >
                <p className="font-heading text-2xl font-black text-white">{signal.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-300">
                  {signal.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Strategic pillars
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Nous cadrons chaque mission autour d'un probleme, d'une reponse et d'un resultat.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Cette logique evite l'effet catalogue. Elle aide vos equipes a comprendre pourquoi un
              service existe, ce qu'il corrige et ce qu'il doit produire en retour.
            </p>
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            {strategicPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.eyebrow}
                  className="flex h-full flex-col rounded-[1.85rem] border border-slate-200/80 bg-white p-7 shadow-[0_22px_50px_-34px_rgba(15,23,42,0.22)]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-slate-400">
                        {pillar.eyebrow}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl font-bold text-dark">{pillar.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{pillar.text}</p>

                  <div className="mt-6 rounded-[1.4rem] bg-slate-50 p-5">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                      Le probleme
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{pillar.problem}</p>
                  </div>

                  <div className="mt-4 rounded-[1.4rem] border border-slate-200 p-5">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                      Le resultat vise
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{pillar.outcome}</p>
                  </div>

                  <div className="mt-4 rounded-[1.4rem] border border-slate-200 p-5">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                      Services relies
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {pillar.services.map((slug) => {
                        const service = services.find((item) => item.slug === slug);
                        if (!service) return null;

                        return (
                          <Link
                            key={slug}
                            href={`/${slug}`}
                            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-primary/35 hover:text-primary"
                          >
                            {service.shortTitle}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {(
        Object.entries(serviceGroups) as [
          "Acquisition & Visibilite" | "Plateformes & Systems",
          typeof services,
        ][]
      ).map(([category, groupedServices], index) => {
        const narrative = categoryNarratives[category];
        const isDark = index % 2 === 1;

        return (
          <section
            key={category}
            className={isDark ? "section-padding bg-dark text-white" : "section-padding bg-white"}
          >
            <div className="container-max">
              <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                <div className="lg:sticky lg:top-28">
                  <span
                    className={`section-label mb-4 block ${isDark ? "text-white/70" : ""}`}
                  >
                    <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                    {narrative.eyebrow}
                  </span>
                  <h2
                    className={`font-heading text-3xl font-bold md:text-4xl ${isDark ? "text-white" : "text-dark"}`}
                  >
                    {narrative.title}
                  </h2>
                  <p
                    className={`mt-4 text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-muted"}`}
                  >
                    {narrative.description}
                  </p>

                  <div
                    className={`mt-8 rounded-[1.75rem] border p-6 ${
                      isDark
                        ? "border-white/10 bg-white/[0.04]"
                        : "border-slate-200/80 bg-slate-50"
                    }`}
                  >
                    <p
                      className={`text-[0.65rem] font-semibold uppercase tracking-[0.24em] ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      Ce que cela change
                    </p>
                    <ul className="mt-4 space-y-3">
                      {narrative.outcomes.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <BadgeCheck
                            className={`mt-0.5 h-4 w-4 flex-shrink-0 ${
                              isDark ? "text-accent" : "text-primary"
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={`text-sm leading-relaxed ${
                              isDark ? "text-slate-300" : "text-slate-700"
                            }`}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {groupedServices.map((service, cardIndex) => (
                    <ServiceCard
                      key={service.id}
                      title={service.title}
                      description={service.description}
                      slug={service.slug}
                      icon={service.icon}
                      index={cardIndex}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="section-padding bg-light">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Delivery principles
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Ce que vous achetez vraiment, au-dela du nom du service.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {deliveryPrinciples.map((principle) => {
              const Icon = principle.icon;
              return (
                <article
                  key={principle.title}
                  className="rounded-[1.75rem] border border-slate-200/80 bg-white p-7 shadow-[0_20px_44px_-34px_rgba(15,23,42,0.18)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-dark">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{principle.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Expertises complementaires
              </span>
              <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                Des expertises transverses pour renforcer les missions principales.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Nous ne les mettons pas toutes en avant au meme niveau pour garder une offre claire,
                mais elles permettent d'augmenter la qualite d'execution quand le contexte le
                demande.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {secondaryExpertises.map((expertise) => (
                <article
                  key={expertise}
                  className="rounded-[1.5rem] border border-slate-200/80 bg-slate-50 p-5"
                >
                  <p className="text-sm font-semibold leading-relaxed text-slate-800">{expertise}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container-max">
          <CTASection
            title="Vous ne savez pas encore quel service prioriser ?"
            subtitle="Commencez par un audit strategique. Nous clarifions vos enjeux, les quick wins et la meilleure sequence d'execution selon votre stade de croissance."
            primaryCTA="Reserver un audit strategique"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20audit%20strategique."
            showForm
          />
        </div>
      </section>
    </>
  );
}
