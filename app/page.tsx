import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  ChartNoAxesCombined,
  Gauge,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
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
    text: "Nous priorisons les leviers selon l'impact business et non selon la mode ou le volume de production.",
  },
  {
    icon: ShieldCheck,
    title: "Execution premium",
    text: "SEO, Ads, design, web et tracking sont alignes pour creer un actif plus credible, plus rapide et plus rentable.",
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

const strategicPillars = [
  {
    key: "acquisition",
    eyebrow: "Acquisition",
    title: "Captez une demande plus qualifiee sans surpayer votre acquisition.",
    description:
      "Nous structurons votre visibilite organique, locale, payante et generative autour des requetes qui ont une vraie valeur commerciale.",
    problem:
      "Trop d'entreprises cumulent trafic peu utile, dependance aux recommandations et campagnes payantes mal pilotees.",
    solution:
      "Nous clarifions la demande, les surfaces a gagner et les pages qui doivent porter l'acquisition.",
    outcome:
      "Plus de leads pertinents, un cout d'acquisition mieux controle et une visibilite moins fragile.",
    serviceSlugs: [
      "audit-seo-maroc",
      "seo-local-rabat",
      "seo-technique-maroc",
      "netlinking-maroc",
      "agence-google-ads-maroc",
      "geo-aeo-maroc",
    ],
  },
  {
    key: "conversion",
    eyebrow: "Conversion",
    title: "Transformez votre trafic en demandes serieuses et en opportunites commerciales.",
    description:
      "Le trafic n'a aucune valeur si l'offre, la page, la preuve et le parcours ne transforment pas l'interet en action.",
    problem:
      "Beaucoup de sites ont des visites mais trop peu de messages, d'appels ou de demandes de devis qualifiees.",
    solution:
      "Nous retravaillons la promesse, la hierarchie, les landing pages, la preuve et les CTA pour reduire la friction.",
    outcome:
      "Une meilleure conversion sans forcement augmenter le budget media ou produire plus de bruit.",
    serviceSlugs: ["landing-pages-cro-maroc", "creation-site-web-rabat", "design-graphique-rabat"],
  },
  {
    key: "systems",
    eyebrow: "Systems",
    title: "Construisez les plateformes et workflows qui soutiennent votre croissance sur la duree.",
    description:
      "Quand l'acquisition commence a fonctionner, il faut des actifs solides pour piloter, automatiser et scaler proprement.",
    problem:
      "Un CRM flou, un site fragile ou un produit mal cadre ralentissent la croissance et creent de la dette executionnelle.",
    solution:
      "Nous concevons des sites premium, des produits SaaS et des CRM sur mesure relies a vos priorites business.",
    outcome:
      "Plus de controle sur vos operations, une meilleure adoption et une base plus robuste pour scaler.",
    serviceSlugs: ["creation-site-web-rabat", "developpement-saas-maroc", "crm-sur-mesure-maroc"],
  },
];

const contactChannels = [
  {
    icon: Phone,
    title: "Par telephone",
    detail: "+212 6 60 45 45 57",
    href: "tel:+212660454557",
    helper: "Pour valider rapidement le contexte et l'urgence.",
  },
  {
    icon: MessageCircle,
    title: "Sur WhatsApp",
    detail: "Discussion rapide et fluide",
    href: "https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20demarrer%20un%20projet%20digital.",
    helper: "Pratique si vous voulez envoyer votre besoin sans friction.",
  },
  {
    icon: Mail,
    title: "Par email",
    detail: "support@itecweb.net",
    href: "mailto:support@itecweb.net",
    helper: "Ideal pour partager un brief ou une demande detaillee.",
  },
  {
    icon: MapPin,
    title: "Depuis Rabat",
    detail: "Les Orangers, Rabat",
    href: "/contact",
    helper: "Accompagnement local et delivery sur Maroc, France, Belgique et USA.",
  },
];

export default function HomePage() {
  const featuredTestimonials = testimonials.slice(0, 3);
  const featuredStudies = caseStudies.slice(0, 3);
  const serviceMap = new Map(services.map((service) => [service.slug, service]));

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
          <div className="grid gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
            <div>
              <span className="section-label mb-6 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Growth & Digital Systems - Rabat
              </span>
              <h1 className="mb-6 max-w-5xl font-heading text-4xl font-black leading-[1.02] text-white md:text-6xl">
                Nous construisons des systemes digitaux qui rendent votre croissance plus lisible,
                plus fiable et plus rentable.
              </h1>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
                SEO, Google Ads, CRO, sites web premium, SaaS et CRM : I TEC WEB structure vos
                leviers pour transformer la visibilite en pipeline commercial clair, mesurable et
                defendable.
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

              <div className="rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-5">
                <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Ce que nous apportons des le depart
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
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Confiance immediate
              </span>
              <h2
                id="trust-strip-heading"
                className="mb-4 font-heading text-3xl font-black leading-tight text-dark md:text-4xl"
              >
                Une agence compacte, mais pensee comme un veritable dispositif de croissance.
              </h2>
              <p className="mb-6 max-w-2xl text-lg leading-relaxed text-muted">
                Nous combinons execution SEO, acquisition, pages de conversion, produit et tracking
                pour que votre site cesse d'etre une presence digitale passive et devienne une
                machine de decision commerciale.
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

            <div className="rounded-[1.8rem] border border-slate-200/80 bg-slate-50 p-6 shadow-[0_24px_50px_-36px_rgba(15,23,42,0.16)]">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Selected brands
                  </p>
                  <p className="mt-2 font-heading text-2xl font-bold text-dark">
                    Des structures qui nous confient des enjeux concrets.
                  </p>
                </div>
                <span className="hidden rounded-full border border-slate-200 bg-white px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-500 sm:inline-flex">
                  Maroc + International
                </span>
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
        </div>
      </section>

      <section className="section-padding bg-light" aria-labelledby="value-heading">
        <div className="container-max">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <div>
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Positionnement
              </span>
              <h2 id="value-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
                Nous ne vendons pas des prestations. Nous dessinons un systeme de croissance plus net.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Notre difference n'est pas d'empiler des canaux. Elle est de relier acquisition,
                message, preuve, conversion et pilotage dans une architecture simple a executer.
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
        </div>
      </section>

      <section id="services" className="section-padding bg-white" aria-labelledby="services-heading">
        <div className="container-max">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Strategic pillars
              </span>
              <h2
                id="services-heading"
                className="mb-4 font-heading text-4xl font-black leading-tight text-dark md:text-5xl"
              >
                Trois piliers pour faire de votre site un actif commercial, pas une vitrine passive.
              </h2>
              <p className="text-lg leading-relaxed text-muted">
                Nous avons reorganise l'offre autour de ce qui compte vraiment pour une entreprise
                ambitieuse : attirer la bonne demande, mieux convertir et construire des systemes
                qui soutiennent la croissance.
              </p>
            </div>
            <Link href="/services" className="btn-secondary w-fit">
              Voir les 10 services
            </Link>
          </div>

          <div className="space-y-6">
            {strategicPillars.map((pillar, index) => (
              <article
                key={pillar.key}
                className={`grid gap-6 overflow-hidden rounded-[2rem] border border-slate-200/80 p-7 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)] lg:grid-cols-[0.9fr_1.1fr] lg:p-8 ${
                  index % 2 === 0 ? "bg-slate-50" : "bg-white"
                }`}
              >
                <div className="flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-primary">
                      {pillar.eyebrow}
                    </p>
                    <h3 className="mt-3 font-heading text-3xl font-bold leading-tight text-dark md:text-[2rem]">
                      {pillar.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-muted">{pillar.description}</p>
                  </div>

                  <div className="rounded-[1.5rem] border border-slate-200/80 bg-white px-5 py-5">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                      Resultat vise
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{pillar.outcome}</p>
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-[1fr_0.92fr]">
                  <div className="space-y-4">
                    <div className="rounded-[1.5rem] border border-slate-200/80 bg-white px-5 py-5">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                        Probleme client
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-700">{pillar.problem}</p>
                    </div>
                    <div className="rounded-[1.5rem] border border-slate-200/80 bg-dark px-5 py-5 text-white">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/55">
                        Notre reponse
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">{pillar.solution}</p>
                    </div>
                  </div>

                  <div className="rounded-[1.5rem] border border-slate-200/80 bg-white px-5 py-5">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Workflow className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                          Services relies
                        </p>
                        <p className="text-sm font-semibold text-dark">Activation du pilier</p>
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      {pillar.serviceSlugs.map((slug) => {
                        const service = serviceMap.get(slug);
                        if (!service) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/${slug}`}
                            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-dark transition-colors hover:border-primary/30 hover:text-primary"
                          >
                            {service.shortTitle}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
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
                Case studies
              </span>
              <h2 id="results-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
                Des cas clients plus proches d'une preuve business que d'une simple belle histoire.
              </h2>
            </div>
            <Link href="/realisations" className="btn-secondary w-fit">
              Voir toutes les realisations
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            {featuredStudies[0] ? (
              <article className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_24px_60px_-40px_rgba(15,23,42,0.18)]">
                <div className="grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
                  <div className="bg-gradient-to-br from-dark via-[#10203A] to-[#17366A] p-8 text-white">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/55">
                      {featuredStudies[0].sector}
                    </p>
                    <h3 className="mt-4 font-heading text-3xl font-bold leading-tight">
                      {featuredStudies[0].title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-slate-300">
                      {featuredStudies[0].client}
                    </p>
                    <div className="mt-8 rounded-[1.4rem] border border-white/10 bg-white/[0.06] p-5">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/55">
                        Impact cle
                      </p>
                      <p className="mt-3 text-lg font-semibold leading-relaxed text-white">
                        {featuredStudies[0].result}
                      </p>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-[1.4rem] border border-slate-200/80 bg-slate-50 p-5">
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                          Challenge
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-700">
                          {featuredStudies[0].challenge}
                        </p>
                      </div>
                      <div className="rounded-[1.4rem] border border-slate-200/80 bg-white p-5">
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                          Solution
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-700">
                          {featuredStudies[0].solution}
                        </p>
                      </div>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {featuredStudies[0].techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-slate-200 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-500"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/realisations/${featuredStudies[0].slug}`}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                    >
                      Voir l'etude complete
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ) : null}

            <div className="grid gap-6">
              {featuredStudies.slice(1).map((study) => (
                <article
                  key={study.id}
                  className="flex h-full flex-col gap-5 rounded-[1.8rem] border border-slate-200/80 bg-white p-7 shadow-[0_20px_44px_-34px_rgba(15,23,42,0.16)]"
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
                  <p className="text-sm leading-relaxed text-muted">
                    <span className="font-semibold text-dark">Solution :</span> {study.solution}
                  </p>
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-4 text-sm leading-relaxed text-emerald-900">
                    <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-emerald-700">
                      Impact
                    </span>
                    <p className="mt-2">{study.result}</p>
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
              Un process assez structure pour tenir la route, assez simple pour rester executable.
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
                Des clients qui confirment surtout une chose : quand le cadre est clair, la performance suit.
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
          <CTASection
            title="Pret a transformer votre acquisition en moteur de croissance vraiment pilotable ?"
            subtitle="Nous auditons votre situation actuelle, identifions les chantiers qui comptent vraiment et vous proposons une roadmap concrete avec budget, niveau d'urgence et priorites d'execution."
            primaryCTA="Reserver mon audit strategique"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20audit%20strategique."
            showForm
          />
        </div>
      </section>

      <section className="section-padding bg-surface" aria-labelledby="contact-heading">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Contact direct
            </span>
            <h2 id="contact-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
              Vous pouvez aussi nous joindre de la maniere la plus simple pour vous.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Si vous preferez aller droit au but, nous avons garde un canal direct, rapide et sans
              friction pour les prises de contact serieuses.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {contactChannels.map((channel) => {
                const Icon = channel.icon;
                const isExternal = channel.href.startsWith("http") || channel.href.startsWith("mailto") || channel.href.startsWith("tel");
                const content = (
                  <>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                      {channel.title}
                    </p>
                    <p className="mt-3 font-heading text-xl font-bold text-dark">{channel.detail}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{channel.helper}</p>
                  </>
                );

                return isExternal ? (
                  <a
                    key={channel.title}
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="rounded-[1.7rem] border border-slate-200/80 bg-white p-6 shadow-[0_18px_40px_-34px_rgba(15,23,42,0.14)] transition-all hover:-translate-y-1 hover:border-primary/30"
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    key={channel.title}
                    href={channel.href}
                    className="rounded-[1.7rem] border border-slate-200/80 bg-white p-6 shadow-[0_18px_40px_-34px_rgba(15,23,42,0.14)] transition-all hover:-translate-y-1 hover:border-primary/30"
                  >
                    {content}
                  </Link>
                );
              })}
            </div>

            <div className="rounded-[1.9rem] border border-slate-200/80 bg-dark p-8 text-white shadow-[0_30px_70px_-42px_rgba(15,23,42,0.42)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/55">
                Pourquoi nous contacter maintenant
              </p>
              <h3 className="mt-4 font-heading text-3xl font-bold leading-tight">
                Si votre site attire, mais convertit mal, le cout cache devient tres vite important.
              </h3>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
                <p>
                  Chaque mois de flou sur votre offre, vos pages ou votre tracking ralentit votre
                  croissance et rend vos arbitrages marketing moins fiables.
                </p>
                <p>
                  Un premier echange utile permet souvent de clarifier ce qu'il faut lancer,
                  corriger ou supprimer avant d'investir plus de temps ou de budget.
                </p>
              </div>
              <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5">
                <div className="flex items-start gap-3">
                  <BadgeCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-slate-300">
                    Reponse sous 24h, cadrage rapide du besoin et lecture plus strategique que
                    commerciale.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
