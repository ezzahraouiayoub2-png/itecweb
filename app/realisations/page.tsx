import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ChartNoAxesCombined, ChevronRight } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import Breadcrumb from "@/components/seo/Breadcrumb";
import CTASection from "@/components/ui/CTASection";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { generatePageMetadata } from "@/lib/metadata";
import { webPageSchema } from "@/lib/schemas";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Realisations Web, SEO & SaaS - I TEC WEB",
    description:
      "Decouvrez les realisations I TEC WEB : sites web, SEO, SaaS, CRM et strategies d'acquisition avec impacts business mesurables au Maroc et a l'international.",
    keywords: [
      "realisations agence web rabat",
      "projets saas maroc",
      "portfolio agence digitale",
      "cas clients I TEC WEB",
    ],
    slug: "realisations",
    ogImage: "/og/realisations-og.jpg",
    ogImageAlt: "Realisations I TEC WEB",
  });
}

const headlineKpis = [
  { value: "+320%", label: "croissance ventes e-commerce" },
  { value: "200+", label: "entreprises onboardees sur un SaaS RH" },
  { value: "+65%", label: "conversion prospects-clients sur un CRM" },
];

const proofPrinciples = [
  "Chaque etude de cas montre le contexte, la decision strategique et l'impact business obtenu.",
  "Nous privilegions les resultats mesurables : leads, ventes, positions, adoption produit et rendement commercial.",
  "Les projets melangent souvent plusieurs expertises : SEO, CRO, acquisition, design, produit et tracking.",
];

export default function RealisationsPage() {
  const featuredStudies = caseStudies.filter((study) => study.featured);

  return (
    <div className="min-h-screen bg-light">
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net/realisations",
          name: "Realisations I TEC WEB",
          description:
            "Selection de cas clients I TEC WEB : SEO, SaaS, CRM, acquisition et sites web premium avec resultats business mesurables.",
        })}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.32)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="absolute right-[-80px] top-24 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.14)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <Breadcrumb items={[{ name: "Realisations", url: "https://itecweb.net/realisations" }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-end">
            <div className="max-w-4xl">
              <span className="section-label mb-5 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Cas clients verifies
              </span>
              <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-6xl">
                Des realisations qui prouvent la valeur de l'execution, pas seulement du discours.
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
                Nous aidons nos clients a generer plus de revenu, structurer leurs operations et
                rendre leur acquisition plus rentable avec des systemes digitaux mieux pilotes.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary px-7 py-3.5">
                  Discuter de votre projet
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white/90 transition-colors hover:bg-white/10"
                >
                  Explorer les services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className="rounded-[1.8rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_36px_70px_-46px_rgba(7,12,20,0.9)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                Proof system
              </p>
              <div className="mt-5 grid gap-3">
                {proofPrinciples.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-dark/35 px-4 py-4"
                  >
                    <BadgeCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {headlineKpis.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4"
              >
                <p className="font-heading text-2xl font-black text-white">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Etudes de cas selectionnees
              </span>
              <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                Des projets structures autour d'un probleme clair, d'une execution nette et d'un
                impact mesurable.
              </h2>
            </div>
            <Link href="/contact" className="btn-secondary w-fit">
              Demander une roadmap similaire
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {featuredStudies.map((study) => (
              <article
                key={study.id}
                className="flex h-full flex-col rounded-[1.8rem] border border-slate-200/80 bg-slate-50 p-7 shadow-[0_22px_45px_-34px_rgba(15,23,42,0.16)]"
              >
                <div className="mb-5 flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                    {study.sector}
                  </p>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
                    {study.duration}
                  </span>
                </div>

                <h3 className="mb-4 font-heading text-2xl font-bold leading-snug text-dark">
                  {study.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-600">
                  <span className="font-semibold text-dark">Client :</span> {study.client}
                </p>
                <p className="mb-5 text-sm leading-relaxed text-slate-600">
                  <span className="font-semibold text-dark">Challenge :</span> {study.challenge}
                </p>

                <div className="mb-5 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-4 text-sm leading-relaxed text-emerald-900">
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-emerald-700">
                    Impact
                  </span>
                  <p className="mt-2">{study.result}</p>
                </div>

                <div className="mb-6 flex flex-wrap gap-2">
                  {study.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto">
                  <Link
                    href={`/realisations/${study.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                  >
                    Voir l'etude de cas
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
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
              Lecture strategique
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Pourquoi ces cas clients comptent pour votre decision
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Le probleme est explicite",
                text: "Chaque projet commence par une tension business reelle : trafic inutile, process fragile, offre peu lisible ou acquisition trop couteuse.",
              },
              {
                title: "La solution est concretement executable",
                text: "Nous montrons le mix utilise : SEO, Ads, site web, SaaS, CRM, tracking ou CRO. Rien n'est presente comme magie abstraite.",
              },
              {
                title: "Le resultat est measurable",
                text: "Nous valorisons les gains qui comptent : ventes, conversion, adoption, uptime, leads, et temps de traitement.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-[1.7rem] border border-slate-200/80 bg-white p-6 shadow-[0_18px_36px_-30px_rgba(15,23,42,0.12)]"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <ChartNoAxesCombined className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mb-3 font-heading text-xl font-bold text-dark">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.text}</p>
              </article>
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
                  Next step
                </p>
                <h2 className="mt-3 font-heading text-3xl font-bold text-dark md:text-4xl">
                  Vous voulez obtenir une trajectoire similaire avec un systeme plus rentable ?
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
            title="Parlons de votre projet digital"
            subtitle="Expliquez-nous votre besoin : nous vous proposons une strategie claire, un budget et un planning realiste."
            primaryCTA="Demander un audit strategique"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20echanger%20sur%20mon%20projet%20digital."
            showForm
          />
        </div>
      </section>
    </div>
  );
}
