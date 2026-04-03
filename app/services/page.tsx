import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import ServiceCard from "@/components/ui/ServiceCard";
import CTASection from "@/components/ui/CTASection";
import { services } from "@/data/services";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Services Growth Marketing Rabat – I TEC WEB",
    description:
      "Découvrez nos services growth: création web, SEO, Google Ads, SaaS, CRM et design graphique. Approche orientée KPI et ROI.",
    keywords: [
      "services agence web rabat",
      "services growth marketing maroc",
      "seo ads crm saas rabat",
      "acquisition digitale",
    ],
    slug: "services",
    ogImage: "/og/home-og.jpg",
    ogImageAlt: "Services Growth Marketing et web par I TEC WEB",
  });
}

const deliveryPrinciples = [
  "Roadmap stratégique claire dès le démarrage",
  "Pilotage hebdomadaire par KPI business",
  "Production senior, QA et standards techniques premium",
  "Reporting transparent orienté ROI et décisions",
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0E172A] to-[#111827] pb-20 pt-24 md:pb-24 md:pt-32">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.3)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="container-max relative">
          <span className="section-label mb-5 inline-flex text-white/70">
            <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
            Service Hub
          </span>
          <h1 className="mb-6 max-w-4xl font-heading text-4xl font-black leading-tight text-white md:text-6xl">
            Nos services pour construire un système de croissance durable.
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
            Nous combinons stratégie, exécution et optimisation continue pour transformer
            votre acquisition digitale en performance mesurable.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary px-7 py-3.5">
              Demander un audit
            </Link>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white/90 transition-colors hover:bg-white/10"
            >
              Voir nos résultats
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="services-grid-heading">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <h2 id="services-grid-heading" className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Offres structurées par levier de croissance
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Chaque service est conçu pour agir à un moment précis du funnel, avec un objectif clair
              de génération de revenus.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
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
      </section>

      <section className="section-padding bg-surface" aria-labelledby="delivery-principles-heading">
        <div className="container-max">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Méthode d'exécution
              </span>
              <h2 id="delivery-principles-heading" className="font-heading text-3xl font-bold text-dark md:text-4xl">
                Ce qui garantit la qualité de nos livrables
              </h2>
            </div>
            <ul className="space-y-3">
              {deliveryPrinciples.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4 text-sm leading-relaxed text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <CTASection
            title="Vous voulez identifier le bon mix SEO, Ads, CRO et Produit ?"
            subtitle="Réservez un audit stratégique. Nous revenons avec des priorités claires et un plan d'actions concret sous 24h."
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
