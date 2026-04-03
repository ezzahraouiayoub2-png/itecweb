import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  LineChart,
  ShieldCheck,
  Target,
} from "lucide-react";
import ServiceCard from "@/components/ui/ServiceCard";
import CTASection from "@/components/ui/CTASection";
import FAQSection from "@/components/seo/FAQSection";
import { services } from "@/data/services";
import { homeFaqs } from "@/data/faqs";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Agence Web Rabat – Création Sites & Apps | I TEC WEB",
    description:
      "Agence web à Rabat : sites web, SaaS, CRM et marketing digital. I TEC WEB accompagne votre croissance avec une approche 360° et un ROI mesurable.",
    keywords: [
      "agence web rabat",
      "création site web rabat",
      "agence digitale rabat",
      "développement web rabat",
      "marketing digital rabat",
    ],
    slug: "agence-web-rabat",
    ogImage: "/og/agence-web-rabat-og.jpg",
    ogImageAlt: "Agence Web à Rabat – I TEC WEB",
  });
}

const localKpis = [
  { value: "50+", label: "projets livrés" },
  { value: "24h", label: "réponse commerciale" },
  { value: "98%", label: "clients satisfaits" },
  { value: "4", label: "marchés servis" },
];

const differentiators = [
  {
    icon: Target,
    title: "Vision business locale",
    description:
      "Nous comprenons les réalités des entreprises de Rabat : cycles de décision courts, besoin de visibilité locale et ROI rapide.",
  },
  {
    icon: LineChart,
    title: "Pilotage par la donnée",
    description:
      "Chaque action web ou marketing est mesurée via KPI concrets : trafic qualifié, leads, conversion et coût d'acquisition.",
  },
  {
    icon: ShieldCheck,
    title: "Exécution premium",
    description:
      "Design, performance technique, SEO et expérience utilisateur sont traités avec le même niveau d'exigence.",
  },
];

const process = [
  "Audit complet de votre présence digitale et de vos concurrents locaux",
  "Roadmap claire avec objectifs, priorités et budget",
  "Production agile: design, développement, SEO et acquisition",
  "Optimisation continue orientée leads et rentabilité",
];

export default function AgenceWebRabatPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0E172A] to-[#111827] pb-20 pt-24 md:pb-24 md:pt-32">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.32)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="container-max relative">
          <span className="section-label mb-5 inline-flex text-white/70">
            <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
            Agence web locale - Rabat
          </span>
          <h1 className="mb-6 max-w-4xl font-heading text-4xl font-black leading-tight text-white md:text-6xl">
            Agence Web à Rabat – Expertise Digitale Complète
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
            I TEC WEB accompagne les entreprises de Rabat avec des systèmes digitaux orientés
            performance: création de sites web, SEO, campagnes ads, SaaS et CRM sur mesure.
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

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {localKpis.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
                <p className="font-heading text-2xl font-black text-white">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-light" aria-labelledby="why-rabat-heading">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Pourquoi I TEC WEB
            </span>
            <h2 id="why-rabat-heading" className="font-heading text-4xl font-black leading-tight text-dark md:text-5xl">
              Votre partenaire digital local orienté croissance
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
        </div>
      </section>

      <section id="services" className="section-padding bg-white" aria-labelledby="services-heading">
        <div className="container-max">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="services-heading" className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Nos services à Rabat
            </h2>
            <Link href="/contact" className="btn-secondary w-fit">
              Demander un devis
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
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

      <section className="section-padding bg-surface" aria-labelledby="method-heading">
        <div className="container-max max-w-4xl">
          <h2 id="method-heading" className="mb-8 font-heading text-3xl font-bold text-dark md:text-4xl">
            Une méthode orientée croissance
          </h2>
          <ul className="space-y-3">
            {process.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4 text-sm leading-relaxed text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <FAQSection faqs={homeFaqs} title="FAQ – Agence web Rabat" />
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <CTASection
            title="Démarrez votre projet digital à Rabat"
            subtitle="Parlez-nous de vos objectifs business. Nous revenons sous 24h avec une proposition claire, structurée et orientée ROI."
            primaryCTA="Demander un audit stratégique"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20devis%20pour%20mon%20projet%20%C3%A0%20Rabat."
            showForm
          />
        </div>
      </section>
    </>
  );
}
