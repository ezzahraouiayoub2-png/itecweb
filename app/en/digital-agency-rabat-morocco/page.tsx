import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BadgeCheck,
  CheckCircle2,
  Gauge,
  LineChart,
  Search,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";
import SchemaOrg from "@/components/seo/SchemaOrg";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FAQSection from "@/components/seo/FAQSection";
import CTASection from "@/components/ui/CTASection";
import { localBusinessSchema, webPageSchema } from "@/lib/schemas";
import { generatePageMetadata } from "@/lib/metadata";

const faqs = [
  {
    question: "What digital services do you offer in Morocco?",
    answer:
      "We deliver full-stack digital growth: high-performance websites, SaaS development, custom CRM platforms, SEO, paid media and conversion optimization.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We support companies in Morocco, France, Belgium and the United States through a structured remote collaboration model.",
  },
  {
    question: "How long does a professional website take to launch?",
    answer:
      "Most website projects are delivered within 2 to 6 weeks depending on scope, content readiness, design complexity and integrations.",
  },
  {
    question: "Can you manage SEO and marketing after launch?",
    answer:
      "Absolutely. We provide ongoing SEO, paid acquisition and conversion optimization to maintain growth after go-live.",
  },
  {
    question: "How do we start a project with I TEC WEB?",
    answer:
      "Share your goals and constraints, and we will reply within 24 hours with a clear roadmap, budget range and timeline proposal.",
  },
];

const kpis = [
  { value: "50+", label: "projects delivered" },
  { value: "4", label: "markets served" },
  { value: "98%", label: "client satisfaction" },
  { value: "24h", label: "response time" },
];

const serviceBlocks = [
  {
    title: "Acquisition",
    desc: "SEO, local search, paid media and GEO aligned around commercial intent and revenue impact.",
    icon: Search,
  },
  {
    title: "Conversion",
    desc: "Positioning, landing pages, design and proof systems built to turn traffic into serious opportunities.",
    icon: Gauge,
  },
  {
    title: "Systems",
    desc: "Web platforms, SaaS and CRM systems that make growth operations clearer, faster and easier to scale.",
    icon: Workflow,
  },
];

const serviceCapabilities = [
  {
    title: "High-performance websites",
    desc: "Conversion-focused websites with fast load times, clear messaging and SEO-ready architecture.",
    icon: Gauge,
  },
  {
    title: "SaaS products",
    desc: "Scalable cloud platforms with robust authentication, dashboards and clean product experience.",
    icon: BarChart3,
  },
  {
    title: "Custom CRM systems",
    desc: "Tailored CRM workflows, automation and reporting to improve pipeline control and team efficiency.",
    icon: Target,
  },
  {
    title: "SEO growth engine",
    desc: "Technical SEO, keyword strategy and content systems to rank on Google Morocco and beyond.",
    icon: LineChart,
  },
  {
    title: "Paid acquisition",
    desc: "Google Ads and Social Ads campaigns optimized for lead quality, CAC and sustainable ROAS.",
    icon: ArrowRight,
  },
  {
    title: "Brand and conversion design",
    desc: "Premium visual systems and UX patterns built to increase trust, authority and conversion rate.",
    icon: ShieldCheck,
  },
];

const proofSignals = [
  "Clear positioning before execution starts.",
  "Weekly delivery rhythm tied to business KPIs.",
  "Founder-led strategic oversight on critical decisions.",
];

const process = [
  {
    title: "Discovery and diagnosis",
    description:
      "We audit your current acquisition system, your offer positioning and your conversion funnel to identify the highest-value opportunities.",
  },
  {
    title: "90-day roadmap",
    description:
      "We prioritize SEO, paid media, UX and technical improvements into a concrete execution plan with clear ownership and measurable outcomes.",
  },
  {
    title: "Production and launch",
    description:
      "Our senior team executes design, development and campaign deployment with weekly validation loops and transparent delivery cadence.",
  },
  {
    title: "Optimization and scale",
    description:
      "We monitor KPI performance, run experiments, and scale what works to build predictable and profitable growth.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Digital Agency Rabat Morocco – I TEC WEB",
    description:
      "I TEC WEB is a 360° digital agency in Rabat, Morocco. We build websites, SaaS platforms, custom CRM and growth marketing focused on measurable ROI.",
    keywords: [
      "digital agency rabat morocco",
      "web development morocco",
      "saas development morocco",
      "digital marketing rabat",
    ],
    slug: "en/digital-agency-rabat-morocco",
    ogImage: "/og/digital-agency-rabat-morocco-og.jpg",
    ogImageAlt: "Digital Agency in Rabat, Morocco – I TEC WEB",
    alternateLanguages: {
      "fr-MA": "https://itecweb.net",
      "fr-FR": "https://itecweb.net",
      "fr-BE": "https://itecweb.net",
      en: "https://itecweb.net/en/digital-agency-rabat-morocco",
    },
  });
}

export default function DigitalAgencyRabatMoroccoPage() {
  return (
    <div className="min-h-screen bg-light">
      <SchemaOrg schema={localBusinessSchema} />
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net/en/digital-agency-rabat-morocco",
          name: "Digital Agency in Rabat, Morocco",
          description:
            "I TEC WEB is a 360° digital agency in Rabat providing web development, SaaS and growth marketing.",
          inLanguage: "en",
        })}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.32)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="container-max relative">
          <Breadcrumb
            items={[
              {
                name: "Digital Agency Rabat Morocco",
                url: "https://itecweb.net/en/digital-agency-rabat-morocco",
              },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-end">
            <div className="max-w-5xl">
              <span className="section-label mb-6 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Rabat, Morocco
              </span>
              <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-6xl">
                A digital agency built for measurable growth, not vague digital activity.
              </h1>
              <p className="max-w-4xl text-lg leading-relaxed text-slate-300 md:text-xl">
                We help Moroccan and international companies build clearer acquisition systems,
                stronger conversion journeys and more reliable digital assets across websites, SaaS,
                CRM and performance marketing.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary px-7 py-3.5">
                  Request a strategic audit
                </Link>
                <a
                  href="https://wa.me/212660454557?text=Hello%20I%20TEC%20WEB%2C%20I%20would%20like%20to%20discuss%20a%20digital%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white/90 transition-colors hover:bg-white/10"
                >
                  Chat on WhatsApp
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <aside className="rounded-[1.85rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_34px_70px_-46px_rgba(7,12,20,0.92)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                Why teams choose us
              </p>
              <div className="mt-5 space-y-3">
                {proofSignals.map((item) => (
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

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {kpis.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
                <p className="font-heading text-2xl font-black text-white">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="market-heading">
        <div className="container-max max-w-4xl">
          <h2 id="market-heading" className="mb-6 font-heading text-3xl font-bold text-dark md:text-4xl">
            Why companies choose I TEC WEB in Morocco
          </h2>
          <p className="mb-5 leading-relaxed text-slate-600">
            Building digital momentum in Morocco requires more than launching a website. You need
            a positioning strategy that matches local demand, a technical foundation that stays
            fast under growth, and a conversion framework that turns traffic into qualified opportunities.
            That is why our work combines strategy, product execution and performance marketing in a
            single operating model.
          </p>
          <p className="mb-5 leading-relaxed text-slate-600">
            We work with startups, SMEs and established brands that need clarity, execution speed
            and accountability. Whether your challenge is low conversion, unstable paid acquisition,
            weak SEO visibility, or disconnected sales operations, we structure a practical growth
            roadmap tied to business metrics. Every sprint is aligned with outcomes: qualified leads,
            pipeline quality, CAC control and revenue contribution.
          </p>
          <p className="leading-relaxed text-slate-600">
            As a Rabat-based team, we bring local market understanding and international delivery
            standards. You get a partner that speaks both strategy and execution, with transparent
            communication and measurable progress.
          </p>
        </div>
      </section>

      <section className="section-padding bg-surface" aria-labelledby="services-heading">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <h2 id="services-heading" className="font-heading text-3xl font-bold text-dark md:text-4xl">
              We organize our work around three strategic pillars
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              This structure helps clients understand the role of each service in a full growth
              system.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {serviceBlocks.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-[1.8rem] border border-slate-200/80 bg-white p-7 shadow-[0_20px_45px_-34px_rgba(15,23,42,0.15)]">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 font-heading text-xl font-bold text-dark">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section-padding bg-white" aria-labelledby="capabilities-heading">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <h2 id="capabilities-heading" className="font-heading text-3xl font-bold text-dark md:text-4xl">
              Core capabilities
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Our delivery stack combines product execution, growth operations and premium digital
              production.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {serviceCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="card">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 font-heading text-xl font-bold text-dark">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface" aria-labelledby="process-heading">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <h2 id="process-heading" className="font-heading text-3xl font-bold text-dark md:text-4xl">
              How we execute
            </h2>
          </div>

          <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {process.map((item, index) => (
              <li key={item.title} className="card">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                  Step {index + 1}
                </p>
                <h3 className="mb-3 font-heading text-xl font-bold text-dark">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="founder-heading">
        <div className="container-max max-w-4xl">
          <h2 id="founder-heading" className="mb-6 font-heading text-3xl font-bold text-dark md:text-4xl">
            Founder-led strategic accountability
          </h2>
          <p className="mb-5 leading-relaxed text-slate-600">
            I TEC WEB is led by Ezzahraoui Ayoub, a digital transformation specialist with more
            than 10 years of experience in web engineering, SaaS product delivery and growth
            marketing. Strategic direction and quality control stay close to the founder to keep
            every engagement aligned with business outcomes.
          </p>
          <p className="mb-6 leading-relaxed text-slate-600">
            If you need a dependable digital partner in Morocco, we can help you define the right
            priorities and move quickly without sacrificing quality.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/a-propos" className="btn-secondary">
              Meet the founder
            </Link>
            <Link href="/realisations" className="btn-secondary">
              View case studies
            </Link>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200/80 bg-slate-50 p-6">
            <ul className="space-y-3">
              {[
                "Clear scope, timeline and delivery ownership",
                "Weekly progress checkpoints and transparent reporting",
                "Data-backed decisions for SEO, paid media and CRO",
                "Long-term partnership mindset beyond launch",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl">
          <FAQSection faqs={faqs} title="FAQ – Digital Agency in Morocco" />
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <CTASection
            title="Ready to start your digital growth project?"
            subtitle="Tell us your goals, market constraints and timeline. We will reply within 24 hours with a clear strategic plan and execution path."
            primaryCTA="Book a strategic call"
            primaryCTAHref="/contact"
            secondaryCTA="Chat on WhatsApp"
            secondaryCTAHref="https://wa.me/212660454557?text=Hello%20I%20TEC%20WEB%2C%20I%20would%20like%20to%20book%20a%20strategy%20call."
            showForm
          />
        </div>
      </section>
    </div>
  );
}
