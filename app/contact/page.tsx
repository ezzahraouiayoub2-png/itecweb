import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarClock,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import SchemaOrg from "@/components/seo/SchemaOrg";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ContactForm from "@/components/ui/ContactForm";
import CTASection from "@/components/ui/CTASection";
import { contactPageSchema, webPageSchema } from "@/lib/schemas";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Contact I TEC WEB - Devis Gratuit Sous 24h Rabat",
    description:
      "Contactez I TEC WEB a Rabat pour un devis gratuit sous 24h. SEO, sites web, SaaS, CRM et acquisition orientee ROI avec accompagnement strategique.",
    keywords: [
      "contact agence web rabat",
      "devis site web maroc",
      "agence digitale rabat contact",
      "I TEC WEB contact",
    ],
    slug: "contact",
    ogImage: "/og/contact-og.jpg",
    ogImageAlt: "Contact I TEC WEB - Devis gratuit a Rabat",
  });
}

const process = [
  {
    title: "Vous envoyez votre contexte",
    description:
      "Vous partagez votre besoin, votre enjeu business, votre delai et ce que vous attendez de la mission.",
  },
  {
    title: "Nous faisons une lecture rapide",
    description:
      "Nous identifions les points structurants, les priorites visibles et le bon angle d'accompagnement.",
  },
  {
    title: "Nous cadrons un echange utile",
    description:
      "Si le sujet est pertinent, nous organisons un appel pour aligner objectif, perimetre et niveau d'urgence.",
  },
  {
    title: "Vous recevez une proposition claire",
    description:
      "Budget, livrables, logique d'execution et calendrier vous sont presentes sans flou ni promesse decorative.",
  },
];

const trustSignals = [
  "Reponse garantie sous 24h",
  "Lecture strategique du brief avant toute proposition",
  "Approche orientee ROI, pas simple production",
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-light">
      <SchemaOrg schema={contactPageSchema()} />
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net/contact",
          name: "Contact I TEC WEB",
          description:
            "Page de contact I TEC WEB pour demandes de devis, briefs projets et echanges strategiques a Rabat et a l'international.",
        })}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.32)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <Breadcrumb items={[{ name: "Contact", url: "https://itecweb.net/contact" }]} />

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div className="max-w-4xl">
              <span className="section-label mb-6 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Devis gratuit sous 24h
              </span>
              <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-6xl">
                Contactez I TEC WEB - une prise de contact simple, claire et utile.
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
                Expliquez-nous votre projet, votre enjeu ou votre blocage. Nous revenons avec une
                lecture plus strategique, un plan d'action initial et un cadre de discussion clair.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/80">
                <a
                  href="tel:+212660454557"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 px-4 py-2 hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                  +212 6 60 45 45 57
                </a>
                <a
                  href="mailto:support@itecweb.net"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 px-4 py-2 hover:bg-white/10"
                >
                  <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                  support@itecweb.net
                </a>
                <a
                  href="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20devis%20gratuit%20pour%20mon%20projet%20digital."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 px-4 py-2 hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>

            <aside className="rounded-[1.85rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_34px_70px_-46px_rgba(7,12,20,0.92)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                Ce que vous recevez
              </p>
              <div className="mt-5 space-y-3">
                {trustSignals.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-dark/35 px-4 py-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="rounded-[1.9rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_50px_-34px_rgba(15,23,42,0.18)] md:p-8">
                <div className="mb-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                    Formulaire de brief
                  </p>
                  <h2 className="mt-3 font-heading text-3xl font-bold text-dark">
                    Parlez-nous de votre projet
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Plus votre brief est utile, plus notre premiere reponse sera pertinente. Donnez
                    le contexte, l'objectif, le delai et le niveau d'urgence reel.
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-2">
              <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.12)]">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Coordonnees
                </p>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                    <div className="text-slate-600">
                      <p>32, Rue Ibn Abdoune</p>
                      <p>Quartier Les Orangers, Rabat, Maroc</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                    <a href="tel:+212660454557" className="font-medium text-primary hover:text-primary-700">
                      +212 6 60 45 45 57
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                    <a
                      href="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20devis%20gratuit%20pour%20mon%20projet%20digital."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-whatsapp hover:text-green-600"
                    >
                      Ecrire sur WhatsApp
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                    <a href="mailto:support@itecweb.net" className="font-medium text-primary hover:text-primary-700">
                      support@itecweb.net
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-slate-600">
                    <CalendarClock className="h-4 w-4 text-primary" aria-hidden="true" />
                    Lun - Ven : 9h00 - 18h30
                  </li>
                </ul>
              </div>

              <div className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.12)]">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Notre maniere de traiter un brief
                </p>
                <ol className="mt-5 space-y-4">
                  {process.map((item, index) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-dark">{item.title}</p>
                        <p className="text-xs leading-relaxed text-slate-500">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_20px_40px_-32px_rgba(15,23,42,0.12)]">
                <iframe
                  title="Localisation I TEC WEB - Rabat Les Orangers"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.6012345678!2d-6.8416!3d34.0209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAxJzE1LjIiTiA2wrA1MCcyOS44Ilc!5e0!3m2!1sfr!2sma!4v1710000000000!5m2!1sfr!2sma"
                  className="h-[260px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="mb-8 rounded-[1.8rem] border border-slate-200/80 bg-white p-6 md:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                  Avant l'envoi
                </p>
                <h2 className="mt-3 font-heading text-3xl font-bold text-dark md:text-4xl">
                  Vous preferez voir nos preuves avant d&apos;echanger ?
                </h2>
              </div>
              <Link
                href="/realisations"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
              >
                Voir les realisations
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <CTASection
            title="Vous preferez un echange rapide avant le brief complet ?"
            subtitle="Reservez un premier echange pour valider vos priorites, clarifier le probleme a traiter et decider si nous sommes le bon partenaire."
            primaryCTA="Reserver un audit strategique"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20planifier%20un%20audit%20strategique."
          />
        </div>
      </section>
    </div>
  );
}
