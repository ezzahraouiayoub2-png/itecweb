import Link from "next/link";
import { ArrowRight, ShieldCheck, Target, Rocket } from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FAQSection from "@/components/seo/FAQSection";
import CTASection from "@/components/ui/CTASection";
import ProcessSteps from "@/components/ui/ProcessSteps";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { serviceSchema } from "@/lib/schemas";
import type { ServicePageData } from "@/data/service-pages";

const differentiatorIcons = [ShieldCheck, Target, Rocket];

interface ServicePageLayoutProps {
  data: ServicePageData;
}

export default function ServicePageLayout({ data }: ServicePageLayoutProps) {
  const heroEyebrow = data.heroEyebrow ?? data.serviceLabelCapitalized;
  const heroSubtitle =
    data.heroSubtitle ??
    `Nous structurons votre ${data.serviceLabel} comme un levier business: stratégie claire, exécution rigoureuse et optimisation continue.`;
  const kpis =
    data.kpis ?? [
      { value: "24h", label: "réponse commerciale" },
      { value: `${data.steps.length} étapes`, label: "processus maîtrisé" },
      { value: "ROI", label: "pilotage orienté résultat" },
    ];

  return (
    <>
      <SchemaOrg
        schema={serviceSchema({
          name: data.serviceLabelCapitalized,
          description: data.metaDescription,
          url: `https://itecweb.net/${data.slug}`,
          image: `https://itecweb.net${data.ogImage}`,
        })}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0E172A] to-[#111827] pt-24 pb-20 md:pt-32 md:pb-24">
        <div
          className="absolute -top-44 left-1/3 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.3)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.2)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <Breadcrumb
            items={[{ name: data.serviceLabelCapitalized, url: `https://itecweb.net/${data.slug}` }]}
          />

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <span className="section-label mb-5 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                {heroEyebrow}
              </span>
              <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-5xl">
                {data.h1}
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-slate-300">{heroSubtitle}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary px-7 py-3.5">
                  Demander un devis gratuit
                </Link>
                <Link
                  href="/realisations"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white/90 transition-colors hover:bg-white/10"
                >
                  Voir nos réalisations
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_30px_60px_-45px_rgba(15,23,42,0.8)]">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-white/60">Service KPI snapshot</p>
              <div className="space-y-3">
                {kpis.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-dark/30 px-4 py-3"
                  >
                    <span className="text-sm text-slate-300">{metric.label}</span>
                    <strong className="font-heading text-lg text-white">{metric.value}</strong>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          <div className="mt-12 max-w-4xl space-y-5 text-lg leading-relaxed text-slate-300">
            {data.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 42)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container-max max-w-5xl">
          <h2 className="mb-8 font-heading text-3xl font-bold text-dark md:text-4xl">
            Ce que comprend notre service {data.serviceLabel}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {data.includes.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white p-4 text-sm text-slate-600">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <ProcessSteps steps={data.steps} title={`Notre processus en ${data.steps.length} étapes`} />
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <h2 className="mb-10 font-heading text-3xl font-bold text-dark md:text-4xl">
            Pourquoi choisir I TEC WEB pour {data.serviceLabel} ?
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {data.differentiators.map((item, index) => {
              const Icon = differentiatorIcons[index % differentiatorIcons.length];
              return (
                <article key={item.title} className="card">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 font-heading text-lg font-bold text-dark">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Nos réalisations en {data.serviceLabel}
            </h2>
            <Link href="/realisations" className="text-sm font-semibold text-primary hover:text-primary-700">
              Voir nos réalisations
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {data.caseStudies.map((study) => (
              <article key={study.title} className="card">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{study.sector}</p>
                <h3 className="mb-3 font-heading text-xl font-bold text-dark">{study.title}</h3>
                <p className="mb-4 text-sm text-slate-600">
                  <span className="font-semibold text-dark">Challenge :</span> {study.challenge}
                </p>
                <p className="text-sm text-slate-600">
                  <span className="font-semibold text-dark">Résultat :</span> {study.result}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-8 text-sm leading-relaxed text-slate-600">
            Pour aller plus loin, découvrez{" "}
            <Link href={data.relatedServices[0].href} className="font-semibold text-primary hover:underline">
              {data.relatedServices[0].label}
            </Link>
            ,{" "}
            <Link href={data.relatedServices[1].href} className="font-semibold text-primary hover:underline">
              {data.relatedServices[1].label}
            </Link>
            ,{" "}
            <Link href={data.relatedBlog.href} className="font-semibold text-primary hover:underline">
              {data.relatedBlog.label}
            </Link>
            , ou{" "}
            <Link href="/contact" className="font-semibold text-primary hover:underline">
              demander un devis gratuit
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <FAQSection faqs={data.faqs} title={`FAQ – ${data.serviceLabelCapitalized} au Maroc`} />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <CTASection
            title={`Démarrez votre projet ${data.projectLabel}`}
            subtitle="Parlez-nous de votre objectif. Nous revenons sous 24h avec un plan d'action concret, un budget estimatif et un calendrier réaliste."
            primaryCTA="Lancer mon projet"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20d%C3%A9marrer%20un%20projet."
            showForm
          />
        </div>
      </section>
    </>
  );
}
