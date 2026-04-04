import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Calendar, ChevronRight, Clock } from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { caseStudies } from "@/data/case-studies";
import { generatePageMetadata } from "@/lib/metadata";
import { webPageSchema } from "@/lib/schemas";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const study = caseStudies.find((item) => item.slug === params.slug);
  if (!study) return {};

  return generatePageMetadata({
    title: `${study.title} | I TEC WEB`,
    description: study.result,
    keywords: [
      "realisation web",
      "case study",
      "projet digital maroc",
      study.sector.toLowerCase(),
    ],
    slug: `realisations/${study.slug}`,
    ogImage: "/og/realisations-og.jpg",
    ogImageAlt: study.title,
  });
}

export default function RealisationPage({ params }: { params: { slug: string } }) {
  const study = caseStudies.find((item) => item.slug === params.slug);
  if (!study) notFound();

  const relatedStudies = caseStudies.filter((item) => item.slug !== study.slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-light">
      <SchemaOrg
        schema={webPageSchema({
          url: `https://itecweb.net/realisations/${study.slug}`,
          name: study.title,
          description: study.result,
        })}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.3)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="container-max relative max-w-6xl">
          <Breadcrumb
            items={[
              { name: "Realisations", url: "https://itecweb.net/realisations" },
              { name: study.title, url: `https://itecweb.net/realisations/${study.slug}` },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-end">
            <div>
              <span className="section-label mb-6 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                {study.sector}
              </span>
              <h1 className="mb-6 font-heading text-3xl font-black leading-tight text-white md:text-5xl">
                {study.title}
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-slate-300">
                {study.solution}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Duree : {study.duration}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {study.client}
                </span>
              </div>
            </div>

            <aside className="rounded-[1.8rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_34px_70px_-46px_rgba(7,12,20,0.92)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                Impact cle
              </p>
              <div className="mt-5 rounded-2xl border border-emerald-300/20 bg-emerald-400/10 px-5 py-5 text-emerald-50">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-emerald-200">
                  Resultat business
                </p>
                <p className="mt-3 text-base leading-relaxed">{study.result}</p>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  "Probleme identifie clairement avant execution",
                  "Solution structuree autour de la rentabilite",
                  "Pilotage par KPI et resultats observables",
                ].map((item) => (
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
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-8">
              <article className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-7 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.14)]">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                  Challenge
                </p>
                <h2 className="mb-4 font-heading text-2xl font-bold text-dark md:text-3xl">
                  Le probleme a resoudre
                </h2>
                <p className="text-base leading-relaxed text-slate-600">{study.challenge}</p>
              </article>

              <article className="rounded-[1.75rem] border border-slate-200/80 bg-white p-7 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.14)]">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                  Solution
                </p>
                <h2 className="mb-4 font-heading text-2xl font-bold text-dark md:text-3xl">
                  Ce que nous avons mis en place
                </h2>
                <p className="text-base leading-relaxed text-slate-600">{study.solution}</p>
              </article>

              <article className="rounded-[1.75rem] border border-emerald-100 bg-emerald-50 p-7 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.1)]">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                  Resultat
                </p>
                <h2 className="mb-4 font-heading text-2xl font-bold text-emerald-950 md:text-3xl">
                  L'impact obtenu
                </h2>
                <p className="text-base leading-relaxed text-emerald-900">{study.result}</p>
              </article>
            </div>

            <aside className="space-y-6">
              <div className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.14)]">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Tech stack
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {study.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.14)]">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  A retenir
                </p>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                  <p>
                    Ce cas montre comment une execution bien cadree permet de transformer un besoin
                    digital en resultat mesurable.
                  </p>
                  <p>
                    Le point cle n'est pas seulement la production, mais l'alignement entre
                    strategie, priorites et systeme de suivi.
                  </p>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-primary/15 bg-primary/5 p-6">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-primary">
                  Next move
                </p>
                <h3 className="mt-3 font-heading text-2xl font-bold text-dark">
                  Vous voulez obtenir une trajectoire similaire ?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Parlons de votre contexte et construisons un plan d'action adapte a vos objectifs,
                  vos contraintes et votre niveau de maturite.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Link href="/contact" className="btn-primary justify-center">
                    Demander un audit strategique
                  </Link>
                  <Link href="/realisations" className="btn-secondary justify-center">
                    Retour aux realisations
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                Cas lies
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-dark md:text-4xl">
                Autres projets a explorer
              </h2>
            </div>
            <Link href="/realisations" className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3">
              Voir tout le portfolio
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {relatedStudies.map((item) => (
              <article
                key={item.slug}
                className="rounded-[1.75rem] border border-slate-200/80 bg-white p-7 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.14)]"
              >
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                  {item.sector}
                </p>
                <h3 className="mb-4 font-heading text-2xl font-bold leading-snug text-dark">
                  {item.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-slate-600">
                  <span className="font-semibold text-dark">Impact :</span> {item.result}
                </p>
                <Link
                  href={`/realisations/${item.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                >
                  Voir l'etude de cas
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
