import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SchemaOrg from "@/components/seo/SchemaOrg";
import ServiceCard from "@/components/ui/ServiceCard";
import CTASection from "@/components/ui/CTASection";
import { secondaryExpertises, services } from "@/data/services";
import { generatePageMetadata } from "@/lib/metadata";
import { webPageSchema } from "@/lib/schemas";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Services Growth, SEO & Web - I TEC WEB",
    description:
      "Decouvrez nos 10 services principaux : audit SEO, SEO local, technique, netlinking, Google Ads, CRO, GEO, sites web, SaaS et CRM.",
    keywords: [
      "services SEO maroc",
      "services growth marketing rabat",
      "audit seo google ads cro",
      "services agence digitale premium",
    ],
    slug: "services",
    ogImage: "/og/home-og.jpg",
    ogImageAlt: "Services growth, SEO et plateformes digitales par I TEC WEB",
  });
}

const deliveryPrinciples = [
  "Chaque offre est reliee a un KPI business clair : trafic qualifie, leads, taux de conversion, ROAS ou revenu pilote.",
  "Nous priorisons toujours les quick wins avant les chantiers lourds pour generer de la traction rapidement.",
  "Le tracking et le reporting sont integres des le depart pour piloter les decisions, pas les intuitions.",
  "Notre execution relie SEO, paid, CRO, contenu et systemes digitaux au lieu de traiter chaque levier en silo.",
];

const groupedServices = [
  {
    key: "acquisition-visibilite",
    title: "Acquisition & visibilite",
    heading: "Les leviers qui augmentent votre demande qualifiee",
    intro:
      "Pour gagner en trafic qualifie, augmenter votre part de voix et transformer les surfaces Google ou IA en canal de croissance.",
    items: services.filter((service) => service.category === "Acquisition & Visibilite"),
  },
  {
    key: "plateformes-systems",
    title: "Plateformes & systems",
    heading: "Les plateformes qui soutiennent votre croissance long terme",
    intro:
      "Pour soutenir l'acquisition avec des actifs solides : site, produit SaaS, CRM et infrastructure digitale plus rentable.",
    items: services.filter((service) => service.category === "Plateformes & Systems"),
  },
];

export default function ServicesPage() {
  return (
    <>
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net/services",
          name: "Services I TEC WEB - SEO, acquisition, web, SaaS et CRM",
          description:
            "Hub services I TEC WEB : 10 offres principales structurees autour du SEO, de l'acquisition, de la conversion et des plateformes digitales.",
        })}
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0E172A] to-[#111827] pb-20 pt-24 md:pb-24 md:pt-32">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.3)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="container-max relative">
          <span className="section-label mb-5 inline-flex text-white/70">
            <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
            Service Architecture
          </span>
          <h1 className="mb-6 max-w-4xl font-heading text-4xl font-black leading-tight text-white md:text-6xl">
            10 services principaux pour transformer votre site en actif de croissance.
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
            Nous avons simplifie l&apos;offre pour rendre votre site plus clair, plus premium et plus
            performant commercialement : moins de dispersion, plus de lisibilite, plus de preuves.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary px-7 py-3.5">
              Reserver un audit strategique
            </Link>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white/90 transition-colors hover:bg-white/10"
            >
              Voir nos resultats
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="acquisition-visibilite-heading">
        <div className="container-max space-y-16">
          {groupedServices.map((group) => (
            <div key={group.key} className="space-y-8">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                  {group.title}
                </p>
                <h2
                  id={`${group.key}-heading`}
                  className="mt-3 font-heading text-3xl font-bold text-dark md:text-4xl"
                >
                  {group.heading}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{group.intro}</p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {group.items.map((service, index) => (
                  <ServiceCard
                    key={service.id}
                    title={service.shortTitle}
                    description={service.description}
                    slug={service.slug}
                    icon={service.icon}
                    index={index}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding bg-surface" aria-labelledby="delivery-principles-heading">
        <div className="container-max">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Pourquoi cette architecture marche
              </span>
              <h2
                id="delivery-principles-heading"
                className="font-heading text-3xl font-bold text-dark md:text-4xl"
              >
                Un catalogue plus court, plus credible et plus facile a convertir.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Nous avons retire les offres trop dispersantes pour garder un systeme lisible :
                acquisition, conversion, plateformes et pilotage.
              </p>
            </div>
            <ul className="space-y-3">
              {deliveryPrinciples.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4 text-sm leading-relaxed text-slate-600"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="secondary-expertises-heading">
        <div className="container-max">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Expertises complementaires
              </span>
              <h2
                id="secondary-expertises-heading"
                className="font-heading text-3xl font-bold text-dark md:text-4xl"
              >
                Nous gardons aussi des briques utiles pour accelerer l&apos;execution.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Ces expertises ne sont pas le coeur de la promesse, mais elles renforcent la
                performance des missions principales quand le contexte le demande.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {secondaryExpertises.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm font-medium text-slate-700"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <CTASection
            title="Vous voulez identifier le bon mix SEO, Ads, CRO et plateforme ?"
            subtitle="Reserve un audit strategique. Nous revenons avec les priorites, le niveau d'urgence et le plan d'actions le plus rentable pour votre contexte."
            primaryCTA="Planifier un audit"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20audit%20de%20mes%20services%20digitaux."
            showForm
          />
        </div>
      </section>
    </>
  );
}
