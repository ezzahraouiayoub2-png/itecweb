import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, ShieldCheck } from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";

interface PolicySection {
  title: string;
  content: ReactNode;
}

interface PolicyPageLayoutProps {
  breadcrumbName: string;
  breadcrumbUrl: string;
  eyebrow: string;
  title: string;
  description: string;
  sections: PolicySection[];
  lastUpdated?: string;
  contactEmail?: string;
}

export default function PolicyPageLayout({
  breadcrumbName,
  breadcrumbUrl,
  eyebrow,
  title,
  description,
  sections,
  lastUpdated = "April 5, 2026",
  contactEmail = "support@itecweb.net",
}: PolicyPageLayoutProps) {
  return (
    <div className="min-h-screen bg-light">
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.28)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="absolute right-[-80px] top-20 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.12)_0%,transparent_72%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <Breadcrumb items={[{ name: breadcrumbName, url: breadcrumbUrl }]} />

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <div className="max-w-4xl">
              <span className="section-label mb-6 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                {eyebrow}
              </span>
              <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-6xl">
                {title}
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
                {description}
              </p>
            </div>

            <aside className="rounded-[1.85rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_34px_70px_-46px_rgba(7,12,20,0.92)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                Governance snapshot
              </p>
              <div className="mt-5 space-y-3">
                {[
                  "Informations redigees pour etre lisibles, traçables et conformes aux attentes de confiance.",
                  "Pages juridiques alignees avec le positionnement premium et les usages reels du site.",
                  "Point de contact direct disponible pour toute question ou demande de clarification.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-dark/35 px-4 py-4"
                  >
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent"
                      aria-hidden="true"
                    />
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
          <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            <article className="space-y-6">
              {sections.map((section) => (
                <section
                  key={section.title}
                  className="rounded-[1.7rem] border border-slate-200/80 bg-slate-50 p-6 shadow-[0_18px_40px_-34px_rgba(15,23,42,0.12)] md:p-8"
                >
                  <h2 className="font-heading text-2xl font-bold text-dark md:text-[1.75rem]">
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
                    {section.content}
                  </div>
                </section>
              ))}
            </article>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-[1.7rem] border border-slate-200/80 bg-white p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.14)]">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Derniere mise a jour
                </p>
                <p className="mt-3 font-heading text-2xl font-bold text-dark">{lastUpdated}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Nous actualisons ces informations quand le site, les usages ou les obligations
                  de clarte evoluent.
                </p>
              </div>

              <div className="rounded-[1.7rem] border border-slate-200/80 bg-white p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.14)]">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Contact
                </p>
                <div className="mt-4 space-y-4 text-sm text-slate-600">
                  <a href={`mailto:${contactEmail}`} className="flex items-center gap-3 text-primary">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {contactEmail}
                  </a>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                    <span>32, Rue Ibn Abdoune, Quartier Les Orangers, Rabat, Maroc</span>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.7rem] border border-primary/15 bg-primary/5 p-6">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-primary">
                  Besoin d'un echange ?
                </p>
                <h2 className="mt-3 font-heading text-2xl font-bold text-dark">
                  Parlons directement si vous avez un doute.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Nous preferons une reponse claire a une zone grise juridique ou operationnelle.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Link href="/contact" className="btn-primary justify-center">
                    Contacter I TEC WEB
                  </Link>
                  <Link href="/services" className="btn-secondary justify-center">
                    Voir les services
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
