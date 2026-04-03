import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarClock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import SchemaOrg from "@/components/seo/SchemaOrg";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ContactForm from "@/components/ui/ContactForm";
import CTASection from "@/components/ui/CTASection";
import { contactPageSchema } from "@/lib/schemas";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Contact I TEC WEB – Devis Gratuit Sous 24h Rabat",
    description:
      "Contactez I TEC WEB à Rabat pour un devis gratuit sous 24h. Sites web, SaaS, CRM et marketing digital orienté ROI avec accompagnement stratégique.",
    keywords: [
      "contact agence web rabat",
      "devis site web Maroc",
      "agence digitale rabat contact",
      "I TEC WEB contact",
    ],
    slug: "contact",
    ogImage: "/og/contact-og.jpg",
    ogImageAlt: "Contact I TEC WEB – Devis gratuit à Rabat",
  });
}

const process = [
  {
    title: "Vous envoyez votre brief",
    description: "Décrivez votre projet, vos objectifs et votre délai via le formulaire.",
  },
  {
    title: "Diagnostic rapide",
    description: "Nous analysons vos besoins et revenons avec des recommandations initiales.",
  },
  {
    title: "Appel de cadrage",
    description: "30 minutes pour valider le périmètre, la priorité business et le budget.",
  },
  {
    title: "Proposition personnalisée",
    description: "Vous recevez une proposition claire avec planning, livrables et objectifs.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-light">
      <SchemaOrg schema={contactPageSchema()} />

      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.32)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="container-max relative">
          <Breadcrumb items={[{ name: "Contact", url: "https://itecweb.net/contact" }]} />
          <div className="mt-8 max-w-4xl">
            <span className="section-label mb-6 inline-flex text-white/70">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Devis gratuit sous 24h
            </span>
            <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-6xl">
              Contactez I TEC WEB – Devis Gratuit à Rabat
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
              Parlez-nous de votre projet digital. Nous vous répondons rapidement avec un plan
              d'action clair, un budget estimatif et un calendrier réaliste.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/80">
              <a
                href="tel:+212660454557"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 px-4 py-2 hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                +212 6 60 45 45 57
              </a>
              <a
                href="mailto:support@itecweb.net"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 px-4 py-2 hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                support@itecweb.net
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="card p-6 md:p-8">
                <h2 className="mb-2 font-heading text-2xl font-bold text-dark">Parlez-nous de votre projet</h2>
                <p className="mb-6 text-sm text-muted">
                  Plus votre brief est précis, plus notre réponse sera utile dès le premier échange.
                </p>
                <ContactForm />
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-2">
              <div className="card">
                <h2 className="mb-5 font-heading text-lg font-bold text-dark">Coordonnées</h2>
                <ul className="space-y-4 text-sm">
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
                      Écrire sur WhatsApp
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

              <div className="card">
                <h2 className="mb-4 font-heading text-lg font-bold text-dark">Notre process de prise en charge</h2>
                <ol className="space-y-3">
                  {process.map((item, index) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-dark">{item.title}</p>
                        <p className="text-xs text-slate-500">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_18px_45px_-35px_rgba(15,23,42,0.4)]">
                <iframe
                  title="Localisation I TEC WEB – Rabat Les Orangers"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.6012345678!2d-6.8416!3d34.0209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAxJzE1LjIiTiA2wrA1MCcyOS44Ilc!5e0!3m2!1sfr!2sma!4v1710000000000!5m2!1sfr!2sma"
                  className="h-[240px] w-full border-0"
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
          <CTASection
            title="Vous préférez un échange rapide avant le brief complet ?"
            subtitle="Réservez un créneau de 30 minutes pour valider vos priorités et repartir avec un plan d'action immédiat."
            primaryCTA="Réserver un audit stratégique"
            primaryCTAHref="/contact"
            secondaryCTA="Parler sur WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20planifier%20un%20audit%20strat%C3%A9gique."
          />

          <p className="mt-6 text-center text-sm text-muted">
            Besoin de voir des exemples concrets avant de décider ?
            <Link href="/realisations" className="ml-1 font-semibold text-primary hover:underline">
              Consultez nos réalisations.
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
