import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, PhoneCall } from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FAQSection from "@/components/seo/FAQSection";
import CTASection from "@/components/ui/CTASection";
import { homeFaqs } from "@/data/faqs";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "FAQ Agence Web Rabat – Reponses I TEC WEB",
    description:
      "FAQ complete sur I TEC WEB : creation de site web, SEO, SaaS, CRM et delais de livraison a Rabat. Reponses claires et rapides.",
    keywords: [
      "faq agence web rabat",
      "questions agence digitale rabat",
      "prix site web maroc",
      "delai creation site web",
    ],
    slug: "faq-agence-web-rabat",
    ogImage: "/og/faq-agence-web-rabat-og.jpg",
    ogImageAlt: "FAQ agence web Rabat – I TEC WEB",
  });
}

const highlights = [
  "Tarifs et delais expliques de maniere transparente",
  "Reponses orientees business et conversion",
  "Support rapide par email, telephone et WhatsApp",
  "Accompagnement local a Rabat et a l'international",
];

const helpCards = [
  {
    title: "Besoin d'une reponse immediate ?",
    text: "Parlez directement avec notre equipe pour clarifier votre projet.",
    href: "tel:+212660454557",
    cta: "+212 6 60 45 45 57",
    icon: PhoneCall,
  },
  {
    title: "Preferer WhatsApp",
    text: "Partagez votre besoin et recevez un retour clair sous 24h.",
    href: "https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20j%27ai%20une%20question%20sur%20vos%20services.",
    cta: "Ouvrir WhatsApp",
    icon: MessageCircle,
  },
];

export default function FaqAgenceWebRabatPage() {
  return (
    <div className="min-h-screen bg-light">
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.3)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <Breadcrumb items={[{ name: "FAQ", url: "https://itecweb.net/faq-agence-web-rabat" }]} />
          <div className="mt-8 max-w-4xl">
            <span className="section-label mb-6 inline-flex text-white/70">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Questions frequentes
            </span>
            <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-6xl">
              FAQ – Agence Web Rabat
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
              Retrouvez ici les reponses aux questions les plus courantes sur nos services,
              nos delais, nos tarifs et notre methode de travail.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 text-sm text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                Reponses les plus demandees
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Nous avons regroupe les questions qui reviennent le plus souvent pour vous aider
                a prendre une decision rapidement.
              </p>
            </div>
            <Link href="/contact" className="btn-secondary w-fit">
              Demander un audit
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-5 md:p-7">
              <FAQSection faqs={homeFaqs} title="Questions frequentes" />
            </div>

            <aside className="space-y-4">
              {helpCards.map((card) => {
                const Icon = card.icon;
                const isExternal = card.href.startsWith("http") || card.href.startsWith("tel:");

                const content = (
                  <>
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 font-heading text-lg font-bold text-dark">{card.title}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-slate-600">{card.text}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      {card.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </>
                );

                if (isExternal) {
                  return (
                    <a
                      key={card.title}
                      href={card.href}
                      target={card.href.startsWith("http") ? "_blank" : undefined}
                      rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="card block"
                    >
                      {content}
                    </a>
                  );
                }

                return (
                  <Link key={card.title} href={card.href} className="card block">
                    {content}
                  </Link>
                );
              })}
            </aside>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <CTASection
            title="Vous avez encore une question sur votre projet digital ?"
            subtitle="Expliquez-nous votre contexte et vos objectifs. Nous revenons sous 24h avec une reponse claire et actionnable."
            primaryCTA="Demander un audit strategique"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20j%27ai%20une%20question%20sur%20mon%20projet%20digital."
            showForm
          />
        </div>
      </section>
    </div>
  );
}
