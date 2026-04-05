import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  LineChart,
  MapPin,
  ShieldCheck,
  Target,
} from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FAQSection from "@/components/seo/FAQSection";
import CTASection from "@/components/ui/CTASection";
import ServiceCard from "@/components/ui/ServiceCard";
import { services } from "@/data/services";
import { homeFaqs } from "@/data/faqs";

interface LocalAreaPageProps {
  areaName: string;
  breadcrumbName: string;
  breadcrumbUrl: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  introTitle: string;
  introParagraphs: [string, string];
  faqTitle: string;
  ctaTitle: string;
  ctaSubtitle: string;
}

const baseKpis = [
  { value: "50+", label: "projets livres" },
  { value: "24h", label: "reponse commerciale" },
  { value: "98%", label: "satisfaction client" },
  { value: "ROI", label: "pilotage performance" },
];

export default function LocalAreaPage({
  areaName,
  breadcrumbName,
  breadcrumbUrl,
  heroEyebrow,
  heroTitle,
  heroSubtitle,
  introTitle,
  introParagraphs,
  faqTitle,
  ctaTitle,
  ctaSubtitle,
}: LocalAreaPageProps) {
  const areaSlug = breadcrumbUrl.replace("https://itecweb.net/", "");
  const heroImageSrc = `/images/places/${areaSlug}.svg`;
  const heroImageAlt = `${heroTitle} - illustration locale I TEC WEB`;
  const highlightedServices = services.slice(0, 6);
  const differentiators = [
    {
      icon: Target,
      title: `Strategie locale ${areaName}`,
      description:
        "Nous adaptons les messages, l'offre et le funnel a votre contexte terrain pour capter une demande plus qualifiee.",
    },
    {
      icon: LineChart,
      title: "Execution orientee resultats",
      description:
        "Chaque action est mesuree avec des KPI business concrets: leads, conversion, cout d'acquisition et rentabilite.",
    },
    {
      icon: ShieldCheck,
      title: "Qualite premium",
      description:
        "Design, performance technique, SEO et experience utilisateur sont alignes pour renforcer confiance et conversion.",
    },
  ];
  const localSignals = [
    `Pages et messages adaptes a la demande de ${areaName}`,
    "Funnel, SEO local et signaux de confiance traites ensemble",
    "Accompagnement d'une equipe basee a Rabat, avec logique business claire",
  ];

  return (
    <div className="min-h-screen bg-light">
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0E172A] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.32)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="absolute right-[-70px] top-20 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.16)_0%,transparent_72%)]"
          aria-hidden="true"
        />
        <div className="container-max relative">
          <Breadcrumb items={[{ name: breadcrumbName, url: breadcrumbUrl }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-start">
            <div className="max-w-4xl">
              <span className="section-label mb-5 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                {heroEyebrow}
              </span>
              <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-6xl">
                {heroTitle}
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
                {heroSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary px-7 py-3.5">
                  Demander un devis gratuit
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white/90 transition-colors hover:bg-white/10"
                >
                  Voir nos services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className="grid gap-5">
              <div className="overflow-hidden rounded-[1.85rem] border border-white/10 bg-white/[0.05] shadow-[0_30px_60px_-45px_rgba(15,23,42,0.82)] backdrop-blur-sm">
                <div className="border-b border-white/10 px-6 py-4">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Presence locale
                  </p>
                  <p className="mt-1 font-heading text-xl font-bold text-white">
                    Une execution pensee pour {areaName}
                  </p>
                </div>
                <div className="px-4 pb-4 pt-3">
                  <div className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-dark/30">
                    <Image
                      src={heroImageSrc}
                      alt={heroImageAlt}
                      width={960}
                      height={720}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_30px_60px_-45px_rgba(15,23,42,0.82)] backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                      Local proof
                    </p>
                    <p className="font-heading text-xl font-bold text-white">
                      Une presence qui comprend les enjeux terrain
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {localSignals.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-dark/35 px-4 py-4"
                    >
                      <BadgeCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                      <p className="text-sm leading-relaxed text-slate-300">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {baseKpis.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
                <p className="font-heading text-2xl font-black text-white">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
            <div className="max-w-4xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Positionnement local
              </span>
              <h2 className="mb-6 font-heading text-3xl font-bold text-dark md:text-4xl">{introTitle}</h2>
              <p className="mb-5 leading-relaxed text-slate-600">{introParagraphs[0]}</p>
              <p className="leading-relaxed text-slate-600">{introParagraphs[1]}</p>
            </div>

            <aside className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-6 shadow-[0_18px_40px_-32px_rgba(15,23,42,0.14)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                Ce que nous privilegions
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "Une lecture locale de la demande, pas une page geo artificielle.",
                  "Des preuves, CTA et contenus pensés pour convertir dans votre zone.",
                  "Un systeme lisible entre visibilite, contact commercial et suivi.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface" aria-labelledby="local-services-heading">
        <div className="container-max">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Growth scope
              </span>
              <h2 id="local-services-heading" className="font-heading text-3xl font-bold text-dark md:text-4xl">
                Les services les plus utiles pour activer la demande a {areaName}
              </h2>
            </div>
            <Link href="/contact" className="btn-secondary w-fit">
              Demander un audit
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlightedServices.map((service, index) => (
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

      <section className="section-padding bg-white" aria-labelledby="local-why-heading">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Pourquoi nous choisir
            </span>
            <h2 id="local-why-heading" className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Pourquoi choisir I TEC WEB pour {areaName} ?
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {differentiators.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="card">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 font-heading text-xl font-bold text-dark">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-6">
              <ul className="space-y-3">
                {[
                  "Roadmap claire avec priorites business",
                  "Rituels de suivi hebdomadaires",
                  "Reporting transparent et actionnable",
                  "Accompagnement continu post-lancement",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.75rem] border border-primary/15 bg-primary/5 p-6">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-primary">
                Vision d'ensemble
              </p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-dark">
                Un partenaire local qui pense acquisition, conversion et systemes ensemble.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Nous evitons les optimisations isolees. Le but est de faire converger le bon
                trafic, la bonne page et la bonne reponse commerciale pour rendre la croissance plus
                lisible a {areaName}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <FAQSection faqs={homeFaqs} title={faqTitle} />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <CTASection
            title={ctaTitle}
            subtitle={ctaSubtitle}
            primaryCTA="Demander un audit strategique"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref={`https://wa.me/212660454557?text=${encodeURIComponent(
              `Bonjour I TEC WEB, je souhaite demarrer un projet digital a ${areaName}.`,
            )}`}
            showForm
          />
        </div>
      </section>
    </div>
  );
}
