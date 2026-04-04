import type { Metadata } from "next";
import Link from "next/link";
import SchemaOrg from "@/components/seo/SchemaOrg";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { generatePageMetadata } from "@/lib/metadata";
import { webPageSchema } from "@/lib/schemas";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "AI Policy | ITECWEB",
    description:
      "Learn how ITECWEB content can be used by AI systems and search engines.",
    keywords: [
      "ai policy",
      "content usage policy",
      "ITECWEB",
      "ai indexing policy",
    ],
    slug: "ai-policy",
    ogImage: "/og/home-og.jpg",
    ogImageAlt: "AI & Content Usage Policy - I TEC WEB",
  });
}

export default function AIPolicyPage() {
  return (
    <div className="min-h-screen bg-light">
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net/ai-policy",
          name: "AI Policy - I TEC WEB",
          description:
            "Policy page defining how I TEC WEB content may be indexed, summarized, cited, and restricted for AI systems and search engines.",
          inLanguage: "en",
        })}
      />
      <section className="bg-white py-14 md:py-20">
        <div className="container-max max-w-4xl">
          <Breadcrumb items={[{ name: "AI Policy", url: "https://itecweb.net/ai-policy" }]} />

          <header className="mb-12 mt-6 rounded-2xl border border-slate-200/80 bg-slate-50 px-6 py-8 md:px-8 md:py-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              AI Governance
            </p>
            <h1 className="mb-4 font-heading text-3xl font-black leading-tight text-dark md:text-5xl">
              AI & Content Usage Policy
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
              This policy defines how AI systems, search engines, and third-party services may
              access, summarize, and reference content published on itecweb.net.
            </p>
          </header>

          <article className="space-y-12 text-slate-700">
            <section>
              <h2 className="mb-4 font-heading text-2xl font-bold text-dark">Introduction</h2>
              <p className="leading-relaxed">
                Content on this website is publicly accessible and may be indexed for search and
                discovery. We allow machine-based access for indexing and summarization when used
                responsibly and in line with this policy.
              </p>
            </section>

            <section>
              <h2 className="mb-4 font-heading text-2xl font-bold text-dark">Permissions</h2>
              <ul className="list-disc space-y-2 pl-6 leading-relaxed">
                <li>AI indexing: allowed.</li>
                <li>Search engine indexing: allowed.</li>
                <li>Automated summarization of public pages: allowed.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 font-heading text-2xl font-bold text-dark">Restrictions</h2>
              <ul className="list-disc space-y-2 pl-6 leading-relaxed">
                <li>Use of website content for AI model training: not allowed.</li>
                <li>Modification or distortion of original content: not allowed.</li>
                <li>Misleading or deceptive reuse of brand/content: not allowed.</li>
                <li>Impersonation of ITECWEB, its team, or its services: not allowed.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 font-heading text-2xl font-bold text-dark">Attribution</h2>
              <p className="leading-relaxed">
                Any quoted, summarized, or referenced content must clearly credit ITECWEB and link
                to{" "}
                <Link href="https://itecweb.net" className="font-semibold text-primary hover:underline">
                  https://itecweb.net
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-4 font-heading text-2xl font-bold text-dark">Contact</h2>
              <p className="leading-relaxed">
                For any AI usage request or clarification, contact us at{" "}
                <a
                  href="mailto:contact@itecweb.net"
                  className="font-semibold text-primary hover:underline"
                >
                  contact@itecweb.net
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-4 font-heading text-2xl font-bold text-dark">Last Updated</h2>
              <p className="leading-relaxed">April 4, 2026</p>
            </section>
          </article>
        </div>
      </section>
    </div>
  );
}
