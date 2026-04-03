import type { Metadata } from "next";
import Link from "next/link";
import SchemaOrg from "@/components/seo/SchemaOrg";
import CTASection from "@/components/ui/CTASection";
import { localBusinessSchema, webPageSchema } from "@/lib/schemas";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "SaaS Development Morocco – I TEC WEB",
    description:
      "I TEC WEB builds scalable SaaS platforms in Morocco: MVPs, multi-tenant architecture, billing and analytics for growth-focused teams.",
    keywords: ["saas development morocco", "mvp morocco", "software company rabat"],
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

export default function SaasDevelopmentMoroccoPage() {
  return (
    <div className="min-h-screen bg-light">
      <SchemaOrg schema={localBusinessSchema} />
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net/en/saas-development-morocco",
          name: "SaaS Development Morocco",
          description: "Custom SaaS development in Morocco by I TEC WEB.",
          inLanguage: "en",
        })}
      />

      <section className="bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div className="container-max text-center">
          <span className="section-label mb-6 inline-flex">
            <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
            SaaS Development – Morocco
          </span>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mb-5 leading-tight">
            SaaS Development in Morocco – Scalable & Secure Platforms
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            We build SaaS products that scale: MVPs, multi-tenant architecture, secure authentication and analytics to drive growth.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl space-y-6 text-gray-600 leading-relaxed">
          <p>
            Launching a SaaS product requires a strong technical foundation, fast iteration cycles and a clear product roadmap. At I TEC WEB, we help founders and teams in Morocco build cloud-native platforms that are reliable, secure and ready to scale. From MVP to full-featured products, we deliver engineering that supports business growth.
          </p>
          <p>
            Our SaaS development process covers product discovery, UX design, architecture, development and deployment. We implement multi-tenant systems, role-based access control, billing and subscription logic, and analytics to measure activation and retention. Whether you are targeting the Moroccan market or global users, we ensure performance and security at every layer.
          </p>
          <p>
            We also integrate the tools you already use: payment gateways, CRM, marketing automation, and data warehouses. This allows you to operate efficiently, track performance and improve user experience with data-driven insights.
          </p>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-8">What you get</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              "Product workshops and MVP definition",
              "Multi-tenant, scalable architecture",
              "Secure authentication and role management",
              "Subscription billing and payment integration",
              "Dashboards, analytics and reporting",
              "Continuous monitoring and maintenance",
            ].map((item) => (
              <div key={item} className="card">
                <p className="text-gray-600 text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl space-y-6 text-gray-600 leading-relaxed">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark">Why work with I TEC WEB</h2>
          <p>
            We combine product thinking with strong engineering. Our team is based in Rabat and has delivered SaaS platforms for HR, real estate and B2B services. We stay close to your objectives and provide clear weekly updates so you always know where the product stands.
          </p>
          <p>
            Need to start quickly? We can deliver an MVP in 8 to 12 weeks and then iterate based on real user feedback. Our goal is to help you validate, scale and monetize your product efficiently.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              Request a free quote
            </Link>
            <Link href="/realisations" className="btn-secondary">
              View case studies
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <CTASection
            title="Build your SaaS with a trusted team"
            subtitle="Tell us about your product and we will reply within 24 hours with a clear roadmap and estimate."
            primaryCTA="Chat on WhatsApp"
            showForm
          />
        </div>
      </section>
    </div>
  );
}
