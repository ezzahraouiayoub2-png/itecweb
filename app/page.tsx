import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Gauge,
  LineChart,
  ShieldCheck,
  Target,
} from "lucide-react";
import ServiceCard from "@/components/ui/ServiceCard";
import TestimonialCard from "@/components/ui/TestimonialCard";
import CTASection from "@/components/ui/CTASection";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { caseStudies } from "@/data/case-studies";
import { generatePageMetadata } from "@/lib/metadata";
import { webPageSchema } from "@/lib/schemas";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Agence Growth & Web Rabat – I TEC WEB",
    description:
      "I TEC WEB construit des systèmes de croissance orientés ROI : web, SEO, acquisition payante, SaaS et CRM pour entreprises ambitieuses.",
    keywords: [
      "agence web rabat",
      "growth marketing maroc",
      "seo rabat",
      "agence digitale premium",
      "système acquisition ROI",
    ],
    ogImage: "/og/home-og.jpg",
    ogImageAlt: "I TEC WEB - Agence Growth & Web premium à Rabat",
  });
}

const heroStats = [
  { value: "+320%", label: "croissance e-commerce en 4 mois" },
  { value: "-31%", label: "coût moyen par lead" },
  { value: "24h", label: "délai de réponse commerciale" },
];

const trustKpis = [
  { value: "50+", label: "projets livrés" },
  { value: "4", label: "marchés accompagnés" },
  { value: "98%", label: "satisfaction client" },
  { value: "+15", label: "ans d'expertise" },
];

const trustLogos = [
  { name: "PPS", src: "/clients/pps.png", width: 96, height: 96 },
  { name: "PH", src: "/clients/ph.png", width: 100, height: 95 },
  { name: "NATV", src: "/clients/natv.webp", width: 96, height: 96 },
  { name: "ECO SOCC", src: "/clients/ecosocc.png", width: 200, height: 54 },
];

const valueBlocks = [
  {
    icon: LineChart,
    title: "Data-driven execution",
    text: "Nous pilotons vos décisions par KPI business: MQL, SQL, CAC, ROAS et conversion, pas par vanity metrics.",
  },
  {
    icon: Target,
    title: "Clarté stratégique",
    text: "Roadmap 90 jours priorisée, budgets cadrés, objectifs mesurables et arbitrages transparents à chaque sprint.",
  },
  {
    icon: ShieldCheck,
    title: "Qualité durable",
    text: "Architecture web solide, standards SEO techniques et production senior pour éviter les dettes qui cassent la croissance.",
  },
];

const process = [
  {
    step: "01",
    title: "Audit & diagnostic",
    text: "Analyse complète de votre acquisition, votre offre et votre funnel pour détecter les fuites de revenu.",
  },
  {
    step: "02",
    title: "Roadmap 90 jours",
    text: "Plan d'actions priorisé selon impact business: SEO, ads, landing pages, tracking et automatisations.",
  },
  {
    step: "03",
    title: "Exécution multi-leviers",
    text: "Production rapide avec standards premium design/dev et rituels de validation hebdomadaire.",
  },
  {
    step: "04",
    title: "Optimisation continue",
    text: "Pilotage des performances, itérations et scale progressif sur les leviers les plus rentables.",
  },
];

export default function HomePage() {
  const featuredTestimonials = testimonials.slice(0, 3);
  const featuredStudies = caseStudies.slice(0, 3);

  return (
    <>
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net",
          name: "I TEC WEB - Agence Growth & Web à Rabat",
          description:
            "Agence growth et digital systems à Rabat : SEO, Google Ads, CRO, sites web premium, SaaS et CRM sur mesure.",
        })}
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] pb-24 pt-24 md:pb-32 md:pt-32">
        <div
          className="absolute -top-40 left-1/2 h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.28)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <div className="grid gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <span className="section-label mb-6 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Agence Digitale 360° - Rabat
              </span>
              <h1 className="mb-6 font-heading text-4xl font-black leading-[1.03] text-white md:text-6xl">
                Votre Agence Digitale 360° à Rabat – Sites Web, SaaS, CRM & Marketing ROI
              </h1>
              <p className="mb-9 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
                I TEC WEB transforme vos idées en solutions digitales performantes. Création de
                sites web, développement SaaS, CRM sur mesure et marketing digital orienté
                résultats.
              </p>

              <div className="mb-10 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="btn-primary px-8 py-4 text-base">
                  Demander un audit croissance
                </Link>
                <Link
                  href="/realisations"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-4 font-semibold text-white/90 transition-colors hover:bg-white/10"
                >
                  Voir les résultats
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {heroStats.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
                    <p className="font-heading text-2xl font-black text-white">{item.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-300">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="relative">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_30px_70px_-48px_rgba(7,12,20,0.92)] md:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-300">Revenue dashboard</p>
                    <p className="font-heading text-xl font-bold text-white">Performance snapshot</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <Gauge className="h-4 w-4" aria-hidden="true" />
                    LIVE KPI
                  </span>
                </div>

                <div className="mb-6 space-y-3">
                  {[
                    { label: "Leads qualifiés", value: "+64%" },
                    { label: "Coût par lead", value: "-31%" },
                    { label: "Taux de conversion", value: "+2.3 pts" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between rounded-xl border border-white/10 bg-dark/40 px-4 py-3">
                      <span className="text-sm text-slate-300">{row.label}</span>
                      <strong className="text-sm text-white">{row.value}</strong>
                    </div>
                  ))}
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src="/images/hero.webp"
                    alt="Dashboard croissance digitale avec KPI acquisition"
                    width={720}
                    height={520}
                    priority
                    fetchPriority="high"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white py-8" aria-labelledby="trust-strip-heading">
        <div className="container-max">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <h2 id="trust-strip-heading" className="mb-4 font-heading text-2xl font-bold text-dark md:text-3xl">
                Des résultats concrets, pas des promesses vagues.
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {trustKpis.map((kpi) => (
                  <div key={kpi.label} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
                    <p className="font-heading text-2xl font-black text-primary">{kpi.value}</p>
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{kpi.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {trustLogos.map((logo) => (
                <div key={logo.name} className="flex h-20 items-center justify-center rounded-xl border border-slate-200 bg-white p-3">
                  <Image
                    src={logo.src}
                    alt={`Logo client ${logo.name}`}
                    width={logo.width}
                    height={logo.height}
                    loading="lazy"
                    sizes="(max-width: 640px) 96px, 140px"
                    quality={70}
                    className="max-h-10 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light" aria-labelledby="value-heading">
        <div className="container-max">
          <div className="mb-12 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Valeur stratégique
            </span>
            <h2 id="value-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
              Une approche orientée business, pensée pour convertir.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {valueBlocks.map((block) => {
              const Icon = block.icon;
              return (
                <article key={block.title} className="card">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 font-heading text-xl font-bold text-dark">{block.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{block.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="services" className="section-padding bg-white" aria-labelledby="services-heading">
        <div className="container-max">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Services
              </span>
              <h2 id="services-heading" className="mb-4 font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
                Le systeme de services qui aligne visibilite, acquisition et conversion.
              </h2>
              <p className="text-lg leading-relaxed text-muted">
                10 offres principales, structurees pour rendre votre proposition plus claire, plus credible et plus rentable a activer.
              </p>
            </div>
            <Link href="/services" className="btn-secondary w-fit">
              Voir les 10 services
            </Link>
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

      <section className="section-padding bg-surface" aria-labelledby="results-heading">
        <div className="container-max">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Résultats clients
              </span>
              <h2 id="results-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
                Des études de cas qui parlent en chiffres.
              </h2>
            </div>
            <Link href="/realisations" className="btn-secondary w-fit">
              Voir toutes les réalisations
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {featuredStudies.map((study) => (
              <article key={study.id} className="card flex flex-col gap-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">{study.sector}</p>
                <h3 className="font-heading text-xl font-bold leading-snug text-dark">{study.title}</h3>
                <p className="text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-dark">Challenge:</span> {study.challenge}
                </p>
                <p className="text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-dark">Impact:</span> {study.result}
                </p>
                <Link
                  href={`/realisations/${study.slug}`}
                  className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                  aria-label={`Lire l'étude complète : ${study.title}`}
                >
                  Voir le cas {study.sector}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="process-heading">
        <div className="container-max">
          <div className="mb-12 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Méthodologie
            </span>
            <h2 id="process-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
              Un process clair pour accélérer sans se disperser.
            </h2>
          </div>

          <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {process.map((step) => (
              <li key={step.step} className="card">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">Étape {step.step}</p>
                <h3 className="mb-3 font-heading text-xl font-bold text-dark">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding bg-surface" aria-labelledby="testimonials-heading">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Preuve sociale
            </span>
            <h2 id="testimonials-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
              Des partenaires qui valident notre niveau d'exigence.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <CTASection
            title="Prêt à transformer votre acquisition en moteur de croissance rentable ?"
            subtitle="Nous auditons votre situation actuelle et vous proposons une roadmap concrète avec objectifs, budget et priorités d'exécution."
            primaryCTA="Réserver mon audit stratégique"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20audit%20strat%C3%A9gique."
            showForm
          />
          <p className="mt-6 text-center text-sm text-muted">
            Vous préférez valider la qualité avant d'échanger ?
            <Link href="/realisations" className="ml-1 font-semibold text-primary hover:underline">
              Consultez nos études de cas détaillées.
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
