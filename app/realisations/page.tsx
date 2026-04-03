import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import Breadcrumb from "@/components/seo/Breadcrumb";
import CTASection from "@/components/ui/CTASection";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Réalisations Web & SaaS – Projets I TEC WEB",
    description:
      "Découvrez les réalisations I TEC WEB : sites web, SaaS, CRM et stratégies marketing avec résultats mesurables livrés au Maroc et à l'international.",
    keywords: [
      "réalisations agence web Rabat",
      "projets SaaS Maroc",
      "portfolio agence digitale",
      "cas clients I TEC WEB",
    ],
    slug: "realisations",
    ogImage: "/og/realisations-og.jpg",
    ogImageAlt: "Réalisations I TEC WEB",
  });
}

const headlineKpis = [
  { value: "+320%", label: "croissance ventes e-commerce" },
  { value: "-38%", label: "CPA sur campagnes ads" },
  { value: "99.9%", label: "stabilité SaaS cible" },
];

export default function RealisationsPage() {
  return (
    <div className="min-h-screen bg-light">
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.32)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="container-max relative">
          <Breadcrumb items={[{ name: "Réalisations", url: "https://itecweb.net/realisations" }]} />
          <div className="mt-8 max-w-4xl">
            <span className="section-label mb-5 inline-flex text-white/70">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Cas clients vérifiés
            </span>
            <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-6xl">
              Nos réalisations digitales orientées performance
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
              Voici comment nous aidons nos clients à générer plus de leads, automatiser leurs
              opérations et augmenter leur rentabilité grâce à un système digital maîtrisé.
            </p>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {headlineKpis.map((item) => (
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
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                Études de cas sélectionnées
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Chaque projet détaille le contexte, la stratégie déployée et les impacts business obtenus.
              </p>
            </div>
            <Link href="/contact" className="btn-secondary w-fit">
              Discuter de votre projet
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <article key={study.id} className="card flex flex-col">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {study.sector}
                </p>
                <h2 className="mb-3 font-heading text-lg font-bold leading-snug text-dark">{study.title}</h2>

                <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  Durée: {study.duration}
                </div>

                <p className="mb-4 text-sm text-slate-600">
                  <span className="font-semibold text-dark">Challenge :</span> {study.challenge}
                </p>
                <p className="mb-5 text-sm text-slate-600">
                  <span className="font-semibold text-dark">Résultat :</span> {study.result}
                </p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {study.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto">
                  <Link
                    href={`/realisations/${study.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                  >
                    Voir l'étude de cas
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
          <CTASection
            title="Parlons de votre projet digital"
            subtitle="Expliquez-nous votre besoin : nous vous proposons une stratégie claire, un budget et un planning réaliste."
            primaryCTA="Demander un audit stratégique"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20%C3%A9changer%20sur%20mon%20projet%20digital."
            showForm
          />
        </div>
      </section>
    </div>
  );
}
