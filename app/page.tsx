import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  ChartNoAxesCombined,
  ChevronRight,
  Gauge,
  ShieldCheck,
  Sparkles,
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
    title: "Agence Growth & Web Rabat - I TEC WEB",
    description:
      "I TEC WEB construit des systemes de croissance orientes ROI : SEO, acquisition, sites web premium, SaaS et CRM pour entreprises ambitieuses.",
    keywords: [
      "agence web rabat",
      "growth marketing maroc",
      "seo rabat",
      "agence digitale premium",
      "systeme acquisition ROI",
    ],
    ogImage: "/og/home-og.jpg",
    ogImageAlt: "I TEC WEB - Agence Growth & Web premium a Rabat",
  });
}

const heroStats = [
  { value: "+320%", label: "croissance e-commerce en 4 mois" },
  { value: "-31%", label: "cout moyen par lead" },
  { value: "24h", label: "delai de reponse commerciale" },
];

const trustKpis = [
  { value: "50+", label: "projets livres" },
  { value: "4", label: "marches accompagnes" },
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
    icon: ChartNoAxesCombined,
    title: "Pilotage data-driven",
    text: "Nous travaillons avec des KPI business lisibles : trafic qualifie, leads, CPL, ROAS, conversion et revenu pilote.",
  },
  {
    icon: Target,
    title: "Clarte strategique",
    text: "Chaque mission est priorisee selon l'impact, l'effort et la valeur commerciale reelle. Pas de dispersion, pas de bruit inutile.",
  },
  {
    icon: ShieldCheck,
    title: "Execution premium",
    text: "SEO, Ads, design, produit et tracking avancent ensemble pour creer un systeme plus solide et plus rentable.",
  },
];

const operatingModel = [
  {
    step: "01",
    title: "Audit & diagnostic",
    text: "Nous identifions les vrais freins : pages faibles, architecture, tracking, message, funnel et acquisition.",
  },
  {
    step: "02",
    title: "Roadmap 90 jours",
    text: "Nous priorisons ce qui doit etre lance maintenant, reporte plus tard ou elimine pour garder un cap clair.",
  },
  {
    step: "03",
    title: "Execution multi-leviers",
    text: "SEO, pages, contenu, paid, produit et CRO sont synchronises dans un rythme d'execution pilote.",
  },
  {
    step: "04",
    title: "Optimisation continue",
    text: "Nous observons les donnees, corrigeons les fuites et renforcons les leviers qui produisent le plus de valeur.",
  },
];

const operatingSignals = [
  "Audit strategique et priorisation rapide",
  "Execution SEO, Ads, CRO et web sans silos",
  "Tracking clair avant toute acceleration budgetaire",
];

const groupedServices = [
  {
    key: "acquisition",
    label: "Acquisition & visibilite",
    title: "Les leviers qui augmentent votre demande qualifiee",
    text: "Des offres pensees pour augmenter votre part de voix, votre trafic utile et vos opportunites commerciales.",
    items: services.filter((service) => service.category === "Acquisition & Visibilite"),
  },
  {
    key: "systems",
    label: "Plateformes & systems",
    title: "Les actifs qui soutiennent votre croissance long terme",
    text: "Des plateformes solides pour convertir, piloter et scaler votre acquisition avec plus de controle.",
    items: services.filter((service) => service.category === "Plateformes & Systems"),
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
          name: "I TEC WEB - Agence Growth & Web a Rabat",
          description:
            "Agence growth et digital systems a Rabat : SEO, Google Ads, CRO, sites web premium, SaaS et CRM sur mesure.",
        })}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#10192D] to-[#1C1A4A] pb-24 pt-24 md:pb-32 md:pt-32">
        <div
          className="absolute left-1/2 top-[-160px] h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.24)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="absolute right-[-120px] top-24 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.16)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <div className="grid gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:items-center">
            <div>
              <span className="section-label mb-6 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Growth & Digital Systems - Rabat
              </span>
              <h1 className="mb-6 max-w-4xl font-heading text-4xl font-black leading-[1.02] text-white md:text-6xl">
                Nous concevons des systemes d&apos;acquisition qui transforment la visibilite en
                revenu.
              </h1>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
                SEO, Google Ads, CRO, sites web premium, SaaS et CRM : I TEC WEB structure votre
                croissance avec une logique plus claire, plus rentable et plus mesurable.
              </p>

              <div className="mb-10 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="btn-primary px-8 py-4 text-base">
                  Reserver un audit strategique
                </Link>
                <Link
                  href="/realisations"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-4 font-semibold text-white/90 transition-colors hover:bg-white/10"
                >
                  Voir les resultats
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mb-10 grid gap-3 sm:grid-cols-3">
                {heroStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4"
                  >
                    <p className="font-heading text-2xl font-black text-white">{item.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-300">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-[1.65rem] border border-white/10 bg-white/[0.04] p-5">
                <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Operating model
                </p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {operatingSignals.map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl bg-dark/25 px-4 py-4">
                      <BadgeCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                      <p className="text-sm leading-relaxed text-slate-300">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="relative">
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_36px_80px_-50px_rgba(7,12,20,0.92)] md:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-300">
                      Growth dashboard
                    </p>
                    <p className="font-heading text-xl font-bold text-white">Performance snapshot</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <Gauge className="h-4 w-4" aria-hidden="true" />
                    ROI LIVE
                  </span>
                </div>

                <div className="mb-6 grid gap-3">
                  {[
                    { label: "Leads qualifies", value: "+64%" },
                    { label: "Cout par lead", value: "-31%" },
                    { label: "Taux de conversion", value: "+2.3 pts" },
                    { label: "Roadmap envoyee", value: "<24h" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-dark/40 px-4 py-3"
                    >
                      <span className="text-sm text-slate-300">{row.label}</span>
                      <strong className="text-sm text-white">{row.value}</strong>
                    </div>
                  ))}
                </div>

                <div className="overflow-hidden rounded-[1.6rem] border border-white/10">
                  <Image
                    src="/images/hero.webp"
                    alt="Dashboard croissance digitale avec KPI acquisition et conversion"
                    width={720}
                    height={520}
                    priority
                    fetchPriority="high"
                    className="h-auto w-full object-cover"
                  />
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                      Focus
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      Des pages, des campagnes et des systemes relies a un objectif business clair.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                      Method
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      Priorisation rapide, execution senior et optimisation continue pilotee par la
                      data.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white py-8" aria-labelledby="trust-strip-heading">
        <div className="container-max">
          <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
            <div>
              <h2
                id="trust-strip-heading"
                className="mb-4 font-heading text-2xl font-bold text-dark md:text-3xl"
              >
                Une agence compacte, mais structuree comme un vrai moteur de croissance.
              </h2>
              <p className="mb-5 max-w-2xl text-base leading-relaxed text-muted">
                Nous combinons execution SEO, acquisition, pages de conversion, produit et tracking
                pour que votre site cesse d&apos;etre une presence digitale passive.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {trustKpis.map((kpi) => (
                  <div key={kpi.label} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                    <p className="font-heading text-2xl font-black text-primary">{kpi.value}</p>
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{kpi.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {trustLogos.map((logo) => (
                <div
                  key={logo.name}
                  className="flex h-24 items-center justify-center rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <Image
                    src={logo.src}
                    alt={`Logo client ${logo.name}`}
                    width={logo.width}
                    height={logo.height}
                    loading="lazy"
                    sizes="(max-width: 640px) 120px, 160px"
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
              Positionnement
            </span>
            <h2 id="value-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
              Nous ne vendons pas des prestations isolees. Nous construisons un systeme de croissance.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Chaque levier est pense comme une piece du meme ensemble : visibilite, preuve, message,
              conversion, tracking et execution.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {valueBlocks.map((block) => {
              const Icon = block.icon;
              return (
                <article
                  key={block.title}
                  className="rounded-[1.75rem] border border-slate-200/80 bg-white p-7 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.18)]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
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
        <div className="container-max space-y-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Services
              </span>
              <h2
                id="services-heading"
                className="mb-4 font-heading text-4xl font-black leading-tight text-dark md:text-5xl"
              >
                Une architecture de services plus claire, plus premium et plus credible.
              </h2>
              <p className="text-lg leading-relaxed text-muted">
                10 offres principales, structurees pour rendre votre proposition plus lisible et
                mieux connecter votre site aux vraies intentions business.
              </p>
            </div>
            <Link href="/services" className="btn-secondary w-fit">
              Voir les 10 services
            </Link>
          </div>

          {groupedServices.map((group) => (
            <div key={group.key} className="space-y-8">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                  {group.label}
                </p>
                <h3 className="mt-3 font-heading text-3xl font-bold text-dark md:text-4xl">
                  {group.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-muted">{group.text}</p>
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

      <section className="section-padding bg-surface" aria-labelledby="results-heading">
        <div className="container-max">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Resultats clients
              </span>
              <h2 id="results-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
                Des cas clients qui prouvent que la strategie n&apos;a de valeur que si elle performe.
              </h2>
            </div>
            <Link href="/realisations" className="btn-secondary w-fit">
              Voir toutes les realisations
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {featuredStudies.map((study) => (
              <article
                key={study.id}
                className="flex h-full flex-col gap-5 rounded-[1.8rem] border border-slate-200/80 bg-white p-7 shadow-[0_20px_44px_-34px_rgba(15,23,42,0.18)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                    {study.sector}
                  </p>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary">
                    {study.duration}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold leading-snug text-dark">{study.title}</h3>
                <p className="text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-dark">Challenge :</span> {study.challenge}
                </p>
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-4 text-sm leading-relaxed text-emerald-900">
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-emerald-700">
                    Impact
                  </span>
                  <p className="mt-2">{study.result}</p>
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  {study.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-500"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/realisations/${study.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                  aria-label={`Lire l'etude complete : ${study.title}`}
                >
                  Voir le cas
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
              Methode
            </span>
            <h2 id="process-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
              Un process lisible pour accelerer sans brouiller les priorites.
            </h2>
          </div>

          <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {operatingModel.map((step) => (
              <li
                key={step.step}
                className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-6 shadow-[0_18px_36px_-30px_rgba(15,23,42,0.12)]"
              >
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                  Etape {step.step}
                </p>
                <h3 className="mb-3 font-heading text-xl font-bold text-dark">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding bg-surface" aria-labelledby="testimonials-heading">
        <div className="container-max">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Preuve sociale
              </span>
              <h2 id="testimonials-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
                Des clients qui valident la clarte, l&apos;execution et les resultats.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              Accompagnement sur Maroc, France, Belgique et USA
            </div>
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
          <div className="mb-8 rounded-[1.8rem] border border-slate-200/80 bg-slate-50 p-6 md:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                  Engagement
                </p>
                <h2 className="mt-3 font-heading text-3xl font-bold text-dark md:text-4xl">
                  Vous ne venez pas chercher “une agence”. Vous venez chercher une trajectoire plus rentable.
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
              >
                Demander un audit strategique
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <CTASection
            title="Pret a transformer votre acquisition en moteur de croissance rentable ?"
            subtitle="Nous auditons votre situation actuelle et vous proposons une roadmap concrete avec objectifs, budget et priorites d'execution."
            primaryCTA="Reserver mon audit strategique"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20audit%20strategique."
            showForm
          />
          <p className="mt-6 text-center text-sm text-muted">
            Vous preferez valider la qualite avant d&apos;echanger ?
            <Link href="/realisations" className="ml-1 font-semibold text-primary hover:underline">
              Consultez nos etudes de cas detaillees.
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
