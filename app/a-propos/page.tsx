import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  ChartNoAxesCombined,
  Globe,
  Handshake,
  Heart,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import CTASection from "@/components/ui/CTASection";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { personSchema, webPageSchema } from "@/lib/schemas";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "A Propos I TEC WEB - Fondateur Ezzahraoui Ayoub",
    description:
      "Decouvrez I TEC WEB, l'agence growth et digitale fondee par Ezzahraoui Ayoub a Rabat. Vision, methode, expertise et accompagnement premium des entreprises ambitieuses.",
    keywords: [
      "I TEC WEB",
      "Ezzahraoui Ayoub",
      "agence digitale Rabat",
      "fondateur agence web Maroc",
      "a propos I TEC WEB",
    ],
    slug: "a-propos",
    ogImage: "/og/a-propos-og.jpg",
    ogImageAlt: "A Propos I TEC WEB - Ezzahraoui Ayoub",
  });
}

const storyTimeline = [
  {
    year: "2016",
    title: "Lancement de I TEC WEB",
    description:
      "Creation de l'agence a Rabat avec une conviction forte : donner aux PME marocaines acces a une execution digitale plus serieuse, plus claire et plus orientee resultat.",
  },
  {
    year: "2018",
    title: "Validation du modele",
    description:
      "Les premiers clients recurrents confirment la valeur de l'approche : moins de jargon, plus de rigueur, plus d'impact business sur des projets web, identite et acquisition.",
  },
  {
    year: "2020",
    title: "Montee en gamme",
    description:
      "L'agence structure ses methodes, integre davantage de SEO, de performance et de pilotage data, puis developpe ses projets SaaS et CRM sur mesure.",
  },
  {
    year: "2023",
    title: "Ouverture internationale",
    description:
      "Des entreprises en France et en Belgique confient a I TEC WEB des projets web, SEO et produit, validant la qualite de delivery au-dela du marche marocain.",
  },
  {
    year: "2026",
    title: "Growth & Digital Systems",
    description:
      "Le positionnement evolue vers un modele plus premium : SEO, acquisition, CRO, sites web premium, SaaS, CRM et visibilite IA dans une logique systemique.",
  },
];

const values = [
  {
    icon: Award,
    title: "Exigence de delivery",
    description:
      "Nous ne cherchons pas a livrer vite pour livrer vite. Nous cherchons a produire des actifs solides, lisibles et defensables dans le temps.",
  },
  {
    icon: Heart,
    title: "Transparence utile",
    description:
      "Nous disons ce qui doit etre fait, ce qui peut attendre et ce qu'il vaut mieux supprimer. La clarte vaut plus que l'effet d'annonce.",
  },
  {
    icon: Target,
    title: "Impact mesurable",
    description:
      "Nos recommandations sont reliees a des KPI concrets : leads, revenu, conversion, adoption produit, vitesse d'execution ou visibilite strategique.",
  },
  {
    icon: Handshake,
    title: "Logique de partenariat",
    description:
      "Nous voulons etre utiles a votre trajectoire, pas seulement a un livrable. C'est ce qui rend la relation plus saine et les projets plus rentables.",
  },
];

const pillars = [
  {
    icon: ChartNoAxesCombined,
    title: "Strategie",
    text: "Nous cadrons l'objectif, les priorites et les vraies opportunites avant d'activer des leviers.",
  },
  {
    icon: ShieldCheck,
    title: "Execution",
    text: "Nous produisons avec une logique de qualite premium : SEO, design, code, tracking et experience utilisateur.",
  },
  {
    icon: Users,
    title: "Pilotage",
    text: "Nous suivons la performance de ce qui est mis en ligne pour faire evoluer le systeme, pas juste le livrer.",
  },
];

const keyStats = [
  { value: "+15", label: "ans d'experience cumulee" },
  { value: "50+", label: "projets livres" },
  { value: "4", label: "marches servis" },
  { value: "98%", label: "clients satisfaits" },
];

const serviceLinks = [
  { label: "Audit SEO", href: "/audit-seo-maroc" },
  { label: "SEO Local", href: "/seo-local-rabat" },
  { label: "SEO Technique", href: "/seo-technique-maroc" },
  { label: "Google Ads", href: "/agence-google-ads-maroc" },
  { label: "Sites web premium", href: "/creation-site-web-rabat" },
  { label: "SaaS & CRM", href: "/developpement-saas-maroc" },
];

export default function AProposPage() {
  return (
    <>
      <SchemaOrg schema={personSchema} />
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net/a-propos",
          name: "A propos I TEC WEB",
          description:
            "Presentation de I TEC WEB, agence growth et digitale basee a Rabat, et de son fondateur Ezzahraoui Ayoub.",
        })}
      />

      <div className="min-h-screen bg-light">
        <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
          <div
            className="absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.26)_0%,transparent_70%)]"
            aria-hidden="true"
          />

          <div className="container-max">
            <Breadcrumb items={[{ name: "A propos", url: "https://itecweb.net/a-propos" }]} />

            <div className="mt-8 grid gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:items-start">
              <div>
                <span className="section-label mb-6 inline-flex text-white/70">
                  <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                  Growth & Digital Systems - Rabat
                </span>
                <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-6xl">
                  Une agence compacte, exigeante et orientee impact.
                </h1>
                <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
                  I TEC WEB accompagne les entreprises qui veulent plus qu&apos;une presence digitale :
                  un systeme plus clair, plus rentable et mieux pilote entre SEO, acquisition,
                  conversion, web, SaaS et CRM.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/contact" className="btn-primary px-7 py-3.5">
                    Parler de votre projet
                  </Link>
                  <Link
                    href="/realisations"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white/90 transition-colors hover:bg-white/10"
                  >
                    Voir nos realisations
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-10 grid gap-3 sm:grid-cols-4">
                  {keyStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4"
                    >
                      <p className="font-heading text-2xl font-black text-white">{stat.value}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-400">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="grid gap-5">
                <div className="rounded-[1.9rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_34px_70px_-46px_rgba(7,12,20,0.92)]">
                  <div className="mb-5 overflow-hidden rounded-[1.5rem] border border-white/10">
                    <Image
                      src="/images/founder.webp"
                      alt="Ezzahraoui Ayoub, fondateur de I TEC WEB"
                      width={620}
                      height={580}
                      className="h-auto w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Founder note
                  </p>
                  <h2 className="mt-3 font-heading text-2xl font-bold text-white">
                    Ezzahraoui Ayoub
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Fondateur de I TEC WEB, avec une experience construite autour du web, du produit,
                    du SEO, des systemes commerciaux et de la transformation digitale pragmatique.
                  </p>
                </div>

                <div className="rounded-[1.7rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_50px_-34px_rgba(15,23,42,0.18)]">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Contact direct
                  </p>
                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex items-start gap-3 text-slate-600">
                      <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                      <span>32, Rue Ibn Abdoune, Quartier Les Orangers, Rabat, Maroc</span>
                    </div>
                    <a href="tel:+212660454557" className="flex items-center gap-3 font-medium text-primary hover:underline">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      +212 6 60 45 45 57
                    </a>
                    <a href="mailto:support@itecweb.net" className="flex items-center gap-3 font-medium text-primary hover:underline">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      support@itecweb.net
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-max">
            <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
              <div>
                <span className="section-label mb-4 block">
                  <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                  Vision
                </span>
                <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                  I TEC WEB est nee d&apos;un constat simple : beaucoup d&apos;entreprises investissent dans
                  le digital sans disposer d&apos;une structure de decision claire.
                </h2>
                <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-600">
                  <p>
                    Trop de prestataires vendent des livrables, trop peu construisent un systeme.
                    Nous avons cree I TEC WEB pour relier strategie, execution, preuve, tracking et
                    conversion dans un cadre plus lisible pour les PME, startups et entreprises en
                    phase d'acceleration.
                  </p>
                  <p>
                    Notre travail consiste a clarifier ce qui doit etre lance, ce qui doit etre
                    renforce et ce qui doit etre elimine. Cette discipline change autant la qualite
                    des projets que leur rentabilite.
                  </p>
                  <p>
                    Aujourd&apos;hui, nous intervenons sur des projets a forte intensite business :
                    visibilite organique, acquisition payante, pages de conversion, produits SaaS,
                    CRM sur mesure et structuration globale de la presence digitale.
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-1">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <article
                      key={pillar.title}
                      className="rounded-[1.7rem] border border-slate-200/80 bg-slate-50 p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.12)]"
                    >
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mb-3 font-heading text-xl font-bold text-dark">{pillar.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-600">{pillar.text}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-surface">
          <div className="container-max">
            <div className="mb-10 max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Valeurs
              </span>
              <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                Les principes qui guident la maniere dont nous travaillons
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <article
                    key={value.title}
                    className="rounded-[1.75rem] border border-slate-200/80 bg-white p-7 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.12)]"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="mb-3 font-heading text-xl font-bold text-dark">{value.title}</h3>
                        <p className="text-sm leading-relaxed text-slate-600">{value.description}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-max">
            <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <span className="section-label mb-4 block">
                  <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                  Evolution
                </span>
                <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                  Les etapes qui ont faconne notre positionnement
                </h2>
              </div>
              <Link href="/realisations" className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3">
                Voir les resultats
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
              {storyTimeline.map((event) => (
                <article
                  key={event.year}
                  className="rounded-[1.65rem] border border-slate-200/80 bg-slate-50 p-6 shadow-[0_18px_36px_-30px_rgba(15,23,42,0.1)]"
                >
                  <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-primary">
                    {event.year}
                  </p>
                  <h3 className="mb-3 font-heading text-lg font-bold text-dark">{event.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{event.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-surface">
          <div className="container-max">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div>
                <span className="section-label mb-4 block">
                  <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                  Champ d'action
                </span>
                <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                  Les expertises qui composent aujourd&apos;hui notre modele
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">
                  Nous avons volontairement structure l'agence autour d'offres plus claires, plus
                  premium et plus simples a activer pour les entreprises ambitieuses.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {serviceLinks.map((service) => (
                  <Link
                    key={service.label}
                    href={service.href}
                    className="group rounded-[1.5rem] border border-slate-200/80 bg-white px-5 py-5 shadow-[0_16px_32px_-28px_rgba(15,23,42,0.12)] transition-all hover:border-primary/30 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <Globe className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <span className="text-sm font-semibold text-dark transition-colors group-hover:text-primary">
                          {service.label}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition-colors group-hover:text-primary" aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-max">
            <CTASection
              title="Vous cherchez une agence plus claire, plus exigeante et plus utile a votre croissance ?"
              subtitle="Parlez-nous de votre contexte. Nous revenons avec une lecture strategique, des priorites actionnables et un plan de travail credible."
              primaryCTA="Demander un audit strategique"
              primaryCTAHref="/contact"
              secondaryCTA="Voir les realisations"
              secondaryCTAHref="/realisations"
            />
          </div>
        </section>
      </div>
    </>
  );
}
