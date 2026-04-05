import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  CreditCard,
  Database,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import SchemaOrg from "@/components/seo/SchemaOrg";
import CTASection from "@/components/ui/CTASection";
import { localBusinessSchema, webPageSchema } from "@/lib/schemas";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "SaaS Development Morocco – I TEC WEB",
    description:
      "I TEC WEB builds scalable SaaS platforms in Morocco: MVPs, multi-tenant architecture, billing, analytics and product execution for growth-focused teams.",
    keywords: [
      "saas development morocco",
      "mvp morocco",
      "software company rabat",
      "custom saas development",
    ],
    slug: "en/saas-development-morocco",
    ogImage: "/og/saas-development-morocco-og.jpg",
    ogImageAlt: "SaaS Development in Morocco – I TEC WEB",
    alternateLanguages: {
      "fr-MA": "https://itecweb.net/developpement-saas-maroc",
      "fr-FR": "https://itecweb.net/developpement-saas-maroc",
      "fr-BE": "https://itecweb.net/developpement-saas-maroc",
      en: "https://itecweb.net/en/saas-development-morocco",
    },
  });
}

const metrics = [
  { value: "8-12", label: "weeks for a focused MVP" },
  { value: "24h", label: "to receive a first roadmap" },
  { value: "Senior", label: "delivery mindset from product to launch" },
];

const productBlocks = [
  {
    icon: Workflow,
    title: "Product framing",
    text: "We align scope, MVP logic, user journeys and activation priorities before engineering starts.",
  },
  {
    icon: Database,
    title: "Scalable architecture",
    text: "Multi-tenant foundations, role management, observability and maintainable code for long-term growth.",
  },
  {
    icon: CreditCard,
    title: "Revenue systems",
    text: "Billing, subscriptions, permissions and operational workflows tied to how the business actually earns money.",
  },
];

const deliverables = [
  "Discovery workshops and product scope definition",
  "MVP planning with clear release priorities",
  "Multi-tenant architecture and secure authentication",
  "Billing, subscription and role-based access flows",
  "Dashboards, activation metrics and reporting layers",
  "QA, deployment, monitoring and post-launch iterations",
];

const process = [
  {
    title: "Product diagnosis",
    description:
      "We identify the strongest business case, product assumptions, user roles and technical constraints before writing code.",
  },
  {
    title: "MVP roadmap",
    description:
      "We prioritize the features that help you validate demand, onboard users faster and avoid expensive overbuilding.",
  },
  {
    title: "Build and release",
    description:
      "Design, development, QA and deployment move in a controlled delivery rhythm with regular checkpoints and demos.",
  },
  {
    title: "Post-launch optimization",
    description:
      "We track usage, fix friction, improve activation and prepare the platform for retention and scale.",
  },
];

export default function SaasDevelopmentMoroccoPage() {
  return (
    <div className="min-h-screen bg-light">
      <SchemaOrg schema={localBusinessSchema} />
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net/en/saas-development-morocco",
          name: "SaaS Development Morocco",
          description:
            "Custom SaaS development in Morocco by I TEC WEB for startups and companies building scalable digital products.",
          inLanguage: "en",
        })}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.32)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="absolute right-[-90px] top-20 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.16)_0%,transparent_72%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <Breadcrumb
            items={[
              {
                name: "SaaS Development Morocco",
                url: "https://itecweb.net/en/saas-development-morocco",
              },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div className="max-w-4xl">
              <span className="section-label mb-6 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Product systems - Morocco
              </span>
              <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-6xl">
                SaaS Development in Morocco for teams that need more than code delivery.
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
                We help founders and operators turn product ambition into a working SaaS platform:
                clear scope, scalable architecture, clean UX and a release plan tied to revenue,
                activation and operational clarity.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary px-7 py-3.5">
                  Request a product audit
                </Link>
                <Link
                  href="/realisations"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white/90 transition-colors hover:bg-white/10"
                >
                  View case studies
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className="rounded-[1.85rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_34px_70px_-46px_rgba(7,12,20,0.92)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                Product delivery snapshot
              </p>
              <div className="mt-5 space-y-3">
                {[
                  "Scope is framed around business logic, not feature inflation.",
                  "Engineering choices are made to support product clarity and long-term maintainability.",
                  "Launch decisions are tied to activation, billing, reporting and operational readiness.",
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

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {metrics.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4"
              >
                <p className="font-heading text-2xl font-black text-white">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              What we solve
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              We turn product complexity into a clearer operating system.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Founders usually do not need more features. They need a better product sequence:
              what to build first, what to delay and what must work before scale.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {productBlocks.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-[1.8rem] border border-slate-200/80 bg-slate-50 p-7 shadow-[0_18px_40px_-32px_rgba(15,23,42,0.14)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-dark">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
            <div>
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Scope of delivery
              </span>
              <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                What you actually get when we build a SaaS platform.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  Our process covers product thinking, architecture, UX, development and release.
                  We build the foundation you need to launch with confidence and iterate with
                  useful data.
                </p>
                <p>
                  This includes user roles, billing logic, analytics, operational dashboards,
                  performance monitoring and the core workflows that keep the product usable and
                  commercially viable.
                </p>
              </div>
            </div>

            <div className="rounded-[1.8rem] border border-slate-200/80 bg-white p-6 shadow-[0_20px_40px_-32px_rgba(15,23,42,0.14)]">
              <ul className="space-y-3">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <span className="section-label mb-4 block">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Delivery model
            </span>
            <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
              How we move from idea to product momentum.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {process.map((item, index) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-6 shadow-[0_18px_40px_-32px_rgba(15,23,42,0.12)]"
              >
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-primary">
                  Step {index + 1}
                </p>
                <h3 className="mt-3 font-heading text-xl font-bold text-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <CTASection
            title="Build your SaaS with a team that thinks product, not just tickets."
            subtitle="Tell us what you are building, where the product stands today and what must happen next. We will reply with a clear roadmap and budget range."
            primaryCTA="Request a strategic audit"
            primaryCTAHref="/contact"
            secondaryCTA="Chat on WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Hello%20I%20TEC%20WEB%2C%20I%20want%20to%20build%20a%20SaaS%20product."
            showForm
          />
        </div>
      </section>
    </div>
  );
}
