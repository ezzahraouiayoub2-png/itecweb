import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FAQSection from "@/components/seo/FAQSection";
import CTASection from "@/components/ui/CTASection";
import ProcessSteps from "@/components/ui/ProcessSteps";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { serviceSchema, webPageSchema } from "@/lib/schemas";
import type { ServicePageData } from "@/data/service-pages";

const differentiatorIcons = [ShieldCheck, Target, Rocket];

interface ServicePageLayoutProps {
  data: ServicePageData;
}

export default function ServicePageLayout({ data }: ServicePageLayoutProps) {
  const heroEyebrow = data.heroEyebrow ?? data.serviceLabelCapitalized;
  const heroSubtitle =
    data.heroSubtitle ??
    `Nous structurons votre ${data.serviceLabel} comme un levier business: strategie claire, execution rigoureuse et optimisation continue.`;
  const kpis =
    data.kpis ?? [
      { value: "24h", label: "reponse commerciale" },
      { value: `${data.steps.length} etapes`, label: "processus maitrise" },
      { value: "ROI", label: "pilotage oriente resultat" },
    ];
  const quickHighlights = data.includes.slice(0, 4);
  const heroImageSrc = data.heroImage ?? `/images/services/${data.slug}.svg`;
  const heroImageAlt =
    data.heroImageAlt ??
    `${data.serviceLabelCapitalized} au Maroc - illustration strategique I TEC WEB`;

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
      <SchemaOrg
        schema={webPageSchema({
          url: `https://itecweb.net/${data.slug}`,
          name: data.h1,
          description: data.metaDescription,
        })}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0E172A] to-[#111827] pb-20 pt-24 md:pb-24 md:pt-32">
        <div
          className="absolute -top-44 left-1/3 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.3)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.18)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <Breadcrumb
            items={[{ name: data.serviceLabelCapitalized, url: `https://itecweb.net/${data.slug}` }]}
          />

          <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <span className="section-label mb-5 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                {heroEyebrow}
              </span>
              <h1 className="mb-6 max-w-4xl font-heading text-4xl font-black leading-[1.05] text-white md:text-5xl">
                {data.h1}
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-slate-300">{heroSubtitle}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary px-7 py-3.5">
                  Reserver un audit strategique
                </Link>
                <Link
                  href="/realisations"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white/90 transition-colors hover:bg-white/10"
                >
                  Voir nos realisations
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {kpis.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4"
                  >
                    <p className="font-heading text-2xl font-black text-white">{metric.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-300">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="grid gap-5">
              <div className="overflow-hidden rounded-[1.85rem] border border-white/10 bg-white/[0.05] shadow-[0_30px_60px_-45px_rgba(15,23,42,0.82)] backdrop-blur-sm">
                <div className="border-b border-white/10 px-6 py-4">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Visual snapshot
                  </p>
                  <p className="mt-1 font-heading text-xl font-bold text-white">
                    Une vision claire du levier active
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
                      priority={false}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_30px_60px_-45px_rgba(15,23,42,0.82)] backdrop-blur-sm">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                      Ce que vous gagnez
                    </p>
                    <p className="font-heading text-xl font-bold text-white">Livrables a fort impact</p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {quickHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-dark/30 px-4 py-3"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-relaxed text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[1.75rem] border border-slate-200/70 bg-white p-6 shadow-[0_24px_50px_-36px_rgba(15,23,42,0.35)]">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Navigation utile
                </p>
                <div className="mt-4 space-y-3">
                  <Link
                    href={data.relatedServices[0].href}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-dark transition-colors hover:border-primary/30 hover:text-primary"
                  >
                    {data.relatedServices[0].label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={data.relatedBlog.href}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-dark transition-colors hover:border-primary/30 hover:text-primary"
                  >
                    {data.relatedBlog.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="flex items-center justify-between rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
                  >
                    Demander un devis gratuit
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="space-y-5 text-lg leading-relaxed text-slate-300">
              {data.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 42)}>{paragraph}</p>
              ))}
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                Pourquoi maintenant
              </p>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300">
                <p>
                  Cette page est pensee pour vous aider a transformer une intention SEO en decision
                  business claire, avec plus de preuve, moins de friction et une execution
                  pilotable.
                </p>
                <p>
                  Nous relions toujours le service a vos priorites concretes : acquisition,
                  conversion, visibilite, rentabilite ou structuration produit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Scope d'intervention
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Ce que comprend notre service {data.serviceLabel}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Chaque mission est structuree autour de livrables concrets, relies a vos objectifs de
              croissance et a votre niveau de maturite digitale.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {data.includes.map((item, index) => (
              <article
                key={item}
                className="rounded-[1.5rem] border border-slate-200/80 bg-white p-5 shadow-[0_18px_36px_-30px_rgba(15,23,42,0.18)]"
              >
                <p className="mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  {(index + 1).toString().padStart(2, "0")}
                </p>
                <p className="text-sm leading-relaxed text-slate-700">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-dark via-[#0E172A] to-[#131E33]">
        <div className="container-max">
          <ProcessSteps steps={data.steps} title={`Notre processus en ${data.steps.length} etapes`} />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Differenciation
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Pourquoi choisir I TEC WEB pour {data.serviceLabel} ?
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {data.differentiators.map((item, index) => {
              const Icon = differentiatorIcons[index % differentiatorIcons.length];
              return (
                <article
                  key={item.title}
                  className="rounded-[1.65rem] border border-slate-200/80 bg-slate-50 p-6 shadow-[0_18px_36px_-30px_rgba(15,23,42,0.18)]"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mb-3 font-heading text-lg font-bold text-dark">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Preuve
              </span>
              <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                Nos realisations en {data.serviceLabel}
              </h2>
            </div>
            <Link href="/realisations" className="text-sm font-semibold text-primary hover:text-primary-700">
              Voir toutes les realisations
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {data.caseStudies.map((study) => (
              <article
                key={study.title}
                className="rounded-[1.75rem] border border-slate-200/80 bg-white p-7 shadow-[0_20px_44px_-34px_rgba(15,23,42,0.18)]"
              >
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-primary">
                    {study.sector}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                    Resultat measurable
                  </span>
                </div>
                <h3 className="mb-4 font-heading text-2xl font-bold leading-snug text-dark">
                  {study.title}
                </h3>
                <div className="space-y-4 text-sm leading-relaxed text-slate-600">
                  <p>
                    <span className="font-semibold text-dark">Challenge :</span> {study.challenge}
                  </p>
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-4 text-emerald-900">
                    <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-emerald-700">
                      Impact
                    </span>
                    <p className="mt-2 text-sm leading-relaxed">{study.result}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-[1.75rem] border border-slate-200/80 bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-[0_18px_36px_-30px_rgba(15,23,42,0.16)]">
            Pour aller plus loin, explorez{" "}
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
              demandez un devis gratuit
            </Link>
            .
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <FAQSection faqs={data.faqs} title={`FAQ - ${data.serviceLabelCapitalized} au Maroc`} />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <CTASection
            title={`Demarrez votre projet ${data.projectLabel}`}
            subtitle="Parlez-nous de votre objectif. Nous revenons sous 24h avec un plan d'action concret, un budget estimatif et un calendrier realiste."
            primaryCTA="Lancer mon projet"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20demarrer%20un%20projet."
            showForm
          />
        </div>
      </section>
    </>
  );
}
