import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ChartColumnBig,
  CheckCircle2,
  Gauge,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";
import TestimonialCard from "@/components/ui/TestimonialCard";
import CTASection from "@/components/ui/CTASection";
import FAQSection from "@/components/seo/FAQSection";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { caseStudies } from "@/data/case-studies";
import { homeFaqs } from "@/data/faqs";
import { generatePageMetadata } from "@/lib/metadata";
import { webPageSchema } from "@/lib/schemas";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Agence SEO & Growth Rabat - I TEC WEB",
    description:
      "I TEC WEB aide les entreprises au Maroc a generer plus de trafic qualifie, plus de leads et plus de revenu avec une execution SEO, Ads, CRO et web premium.",
    keywords: [
      "agence seo rabat",
      "agence digitale maroc",
      "agence seo casablanca",
      "agence growth marketing maroc",
      "agence seo marrakech",
    ],
    ogImage: "/og/home-og.jpg",
    ogImageAlt: "I TEC WEB - Agence SEO et growth premium au Maroc",
  });
}

const heroStats = [
  { value: "+120%", label: "trafic SEO en 90 jours" },
  { value: "-31%", label: "cout moyen par lead" },
  { value: "24h", label: "pour recevoir un plan initial" },
];

const trustNumbers = [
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

const painPoints = [
  "Votre site recoit des visites mais peu de demandes serieuses.",
  "Votre trafic depend trop du bouche-a-oreille ou d'un budget pub instable.",
  "Votre message manque de clarte et vos pages ne donnent pas confiance assez vite.",
  "Votre CRM, votre tracking ou vos campagnes ne travaillent pas ensemble.",
];

const strategicPillars = [
  {
    icon: Search,
    eyebrow: "Acquisition",
    title: "Attirez une demande plus qualifiee",
    description:
      "SEO, Google Ads, SEO local et visibilite IA alignes sur les requetes qui ont une vraie valeur commerciale.",
    result: "Plus de trafic utile, moins de dependance a des canaux fragiles.",
    links: [
      "audit-seo-maroc",
      "seo-local-rabat",
      "seo-technique-maroc",
      "agence-google-ads-maroc",
      "geo-aeo-maroc",
    ],
  },
  {
    icon: Gauge,
    eyebrow: "Conversion",
    title: "Convertissez l'attention plus vite",
    description:
      "Landing pages, structure de message, design de confiance et CRO pour transformer les clics en rendez-vous utiles.",
    result: "Plus de formulaires qualifies, d'appels et de prises de contact exploitables.",
    links: ["landing-pages-cro-maroc", "creation-site-web-rabat", "design-graphique-rabat"],
  },
  {
    icon: Workflow,
    eyebrow: "Systems",
    title: "Pilotez votre croissance avec plus de controle",
    description:
      "Sites premium, SaaS et CRM sur mesure pour faire travailler acquisition, conversion et operations dans le meme sens.",
    result: "Moins de friction interne, plus de lisibilite sur ce qui genere du revenu.",
    links: ["creation-site-web-rabat", "developpement-saas-maroc", "crm-sur-mesure-maroc"],
  },
];

const benefitBlocks = [
  {
    icon: Target,
    title: "Une offre plus claire",
    text: "Vos pages parlent enfin a la bonne audience, avec le bon niveau de preuve.",
  },
  {
    icon: ChartColumnBig,
    title: "Des KPI lisibles",
    text: "Trafic qualifie, CPL, conversion et pipeline deviennent pilotables sans flou.",
  },
  {
    icon: ShieldCheck,
    title: "Une execution plus credible",
    text: "Design, SEO, tracking et performance technique elevant la confiance des premiers clics.",
  },
  {
    icon: Building2,
    title: "Une base plus solide",
    text: "Des assets web et systemes capables de soutenir la croissance sans dette inutile.",
  },
];

const citySignals = [
  {
    city: "Rabat",
    title: "Agence SEO Rabat",
    text: "Pour PME, cabinets, startups et marques qui veulent capter une demande locale plus rentable.",
    href: "/agence-web-rabat",
  },
  {
    city: "Casablanca",
    title: "Agence digitale Casablanca",
    text: "Pour les equipes qui ont besoin de plus de structure entre acquisition, conversion et suivi commercial.",
    href: "/contact",
  },
  {
    city: "Marrakech",
    title: "Agence growth Marrakech",
    text: "Pour les entreprises qui veulent une presence premium capable de generer plus de leads qualifies.",
    href: "/contact",
  },
];

const process = [
  {
    step: "01",
    title: "Audit gratuit",
    text: "Nous identifions rapidement les fuites de trafic, les blocages de conversion et les priorites business.",
  },
  {
    step: "02",
    title: "Plan de croissance",
    text: "Vous recevez une lecture claire de ce qu'il faut lancer, corriger, tester ou couper.",
  },
  {
    step: "03",
    title: "Execution senior",
    text: "Nous activons SEO, paid, pages, design et tracking dans un ordre qui fait sens.",
  },
  {
    step: "04",
    title: "Optimisation continue",
    text: "Nous renforcons ce qui convertit et nous eliminons le bruit qui ralentit la croissance.",
  },
];

const quickProof = [
  "Reponse en 24h avec premiere lecture strategique",
  "Approche centree leads, ROAS, conversion et revenu",
  "Accompagnement Maroc, France, Belgique et USA",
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
          name: "I TEC WEB - Agence SEO et growth a Rabat",
          description:
            "Agence SEO, growth et digital systems a Rabat pour entreprises ambitieuses au Maroc.",
        })}
      />

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#0B1220_0%,#0E172A_60%,#131C31_100%)] pb-20 pt-24 md:pb-28 md:pt-32">
        <div
          className="absolute left-1/2 top-[-180px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.22)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="absolute right-[-100px] top-24 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-5xl">
              <span className="section-label mb-5 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Agence SEO & Growth - Rabat, Maroc
              </span>
              <h1 className="max-w-5xl font-heading text-4xl font-black leading-[0.98] text-white md:text-6xl">
                Plus de trafic qualifie. Plus de leads. Un systeme digital qui convertit vraiment.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-xl">
                I TEC WEB aide les entreprises a Rabat, Casablanca et Marrakech a transformer leur
                visibilite en revenu avec une execution SEO, Google Ads, CRO, web premium, SaaS et
                CRM orientee resultats.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/contact" className="btn-primary justify-center px-7 py-4 text-base">
                  Obtenir mon audit gratuit
                </Link>
                <Link
                  href="/realisations"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-4 font-semibold text-white/90 transition-colors hover:bg-white/10"
                >
                  Voir etudes de cas
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {quickProof.map((item) => (
                  <span
                    key={item}
                    className="inline-flex min-h-[40px] items-center rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/75"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {heroStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.25rem] border border-white/10 bg-white/[0.04] px-4 py-4"
                  >
                    <p className="font-heading text-2xl font-black text-white">{item.value}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-slate-300">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-5 shadow-[0_36px_80px_-50px_rgba(7,12,20,0.92)] md:p-7">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                    Growth snapshot
                  </p>
                  <p className="font-heading text-xl font-bold text-white">Signals that matter</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  <Gauge className="h-4 w-4" aria-hidden="true" />
                  Live KPI
                </span>
              </div>

              <div className="grid gap-3">
                {[
                  { label: "Trafic SEO qualifie", value: "+120%" },
                  { label: "Leads commerciaux", value: "+64%" },
                  { label: "Cout par lead", value: "-31%" },
                  { label: "Roadmap envoyee", value: "<24h" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-dark/35 px-4 py-3"
                  >
                    <span className="text-sm text-slate-300">{row.label}</span>
                    <strong className="text-sm text-white">{row.value}</strong>
                  </div>
                ))}
              </div>

              <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-white/10">
                <Image
                  src="/images/hero.webp"
                  alt="Dashboard de performance SEO et conversion pour agence growth au Maroc"
                  width={720}
                  height={520}
                  priority
                  fetchPriority="high"
                  className="h-auto w-full object-cover"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white py-7">
        <div className="container-max">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                Trust signals
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-dark md:text-3xl">
                Une agence orientee performance, pas simplement production.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {trustNumbers.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-4">
                  <p className="font-heading text-2xl font-black text-dark">{item.value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {trustLogos.map((logo) => (
              <div
                key={logo.name}
                className="flex h-24 items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50 px-5"
              >
                <Image
                  src={logo.src}
                  alt={`Logo client ${logo.name}`}
                  width={logo.width}
                  height={logo.height}
                  className="h-auto max-h-12 w-auto object-contain opacity-80 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                  loading="lazy"
                />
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
              Ce qui bloque souvent
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Beaucoup d'entreprises investissent deja dans le digital sans obtenir un vrai levier
              de croissance.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {painPoints.map((item) => (
              <article
                key={item}
                className="rounded-[1.6rem] border border-slate-200/80 bg-white p-6 shadow-[0_18px_40px_-34px_rgba(15,23,42,0.12)]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-sm leading-relaxed text-slate-700">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Nos solutions
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Trois piliers pour attirer, convertir et piloter votre croissance.
            </h2>
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            {strategicPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="flex h-full flex-col rounded-[1.9rem] border border-slate-200/80 bg-slate-50 p-7 shadow-[0_22px_50px_-34px_rgba(15,23,42,0.16)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-primary">
                    {pillar.eyebrow}
                  </p>
                  <h3 className="mt-3 font-heading text-2xl font-bold text-dark">{pillar.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{pillar.description}</p>

                  <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-slate-400">
                      Gain client
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{pillar.result}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {pillar.links.map((slug) => {
                      const service = serviceMap.get(slug);
                      if (!service) return null;

                      return (
                        <Link
                          key={slug}
                          href={`/${slug}`}
                          className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-slate-700 transition-colors hover:border-primary/35 hover:text-primary"
                        >
                          {service.shortTitle}
                        </Link>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Ce que vous gagnez
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Une croissance plus rapide a comprendre, a piloter et a rentabiliser.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {benefitBlocks.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="card">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-dark">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Etudes de cas
              </span>
              <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                Des exemples structures pour rassurer avant meme le premier appel.
              </h2>
            </div>
            <Link href="/realisations" className="btn-secondary w-fit">
              Voir toutes les etudes de cas
            </Link>
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            {featuredStudies.map((study, index) => (
              <article
                key={study.id}
                className={`rounded-[1.9rem] border p-7 shadow-[0_24px_54px_-36px_rgba(15,23,42,0.16)] ${
                  index === 0
                    ? "border-primary/15 bg-primary/[0.03]"
                    : "border-slate-200/80 bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                    {study.sector}
                  </p>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {study.duration}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-2xl font-bold leading-snug text-dark">
                  {study.title}
                </h3>

                <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
                  <p>
                    <strong className="text-dark">Challenge :</strong> {study.challenge}
                  </p>
                  <p>
                    <strong className="text-dark">Solution :</strong> {study.solution}
                  </p>
                </div>

                <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-emerald-700">
                    Resultat
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-950">{study.result}</p>
                </div>

                <Link
                  href={`/realisations/${study.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                >
                  Voir le detail
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Villes cibles
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Une logique SEO et growth pensee pour les entreprises au Maroc.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {citySignals.map((item) => (
              <article key={item.city} className="card">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-slate-400">
                  {item.city}
                </p>
                <h3 className="mt-3 font-heading text-2xl font-bold text-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                >
                  En savoir plus
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Ce qu'en disent nos clients
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              De la confiance visible avant meme de demander un audit.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {featuredTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Process simple
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Un parcours de decision court, clair et sans friction inutile.
            </h2>
          </div>

          <ol className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {process.map((item) => (
              <li key={item.step} className="card">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-primary">
                  Step {item.step}
                </p>
                <h3 className="mt-3 font-heading text-xl font-bold text-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <FAQSection faqs={homeFaqs} title="FAQ - Agence SEO, growth et digitale au Maroc" />
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <CTASection
            title="Obtenir mon audit gratuit et voir ou votre croissance fuit aujourd'hui."
            subtitle="Expliquez votre contexte en quelques lignes. Nous revenons sous 24h avec une premiere lecture, les priorites visibles et la meilleure suite logique."
            primaryCTA="Obtenir mon audit gratuit"
            primaryCTAHref="/contact"
            secondaryCTA="Booster mon trafic maintenant"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20audit%20gratuit%20pour%20booster%20mon%20trafic."
            showForm
          />
        </div>
      </section>
    </>
  );
}
