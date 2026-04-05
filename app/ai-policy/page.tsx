import type { Metadata } from "next";
import Link from "next/link";
import SchemaOrg from "@/components/seo/SchemaOrg";
import PolicyPageLayout from "@/components/ui/PolicyPageLayout";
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
    <>
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net/ai-policy",
          name: "AI Policy - I TEC WEB",
          description:
            "Policy page defining how I TEC WEB content may be indexed, summarized, cited, and restricted for AI systems and search engines.",
          inLanguage: "en",
        })}
      />

      <PolicyPageLayout
        breadcrumbName="AI Policy"
        breadcrumbUrl="https://itecweb.net/ai-policy"
        eyebrow="AI governance"
        title="AI & Content Usage Policy"
        description="This page defines how AI systems, search engines, and third-party services may access, summarize, and reference content published on itecweb.net."
        contactEmail="contact@itecweb.net"
        lastUpdated="April 5, 2026"
        sections={[
          {
            title: "Introduction",
            content: (
              <p>
                Content on this website is publicly accessible and may be indexed for search and
                discovery. We allow machine-based access for indexing and summarization when used
                responsibly and in line with this policy.
              </p>
            ),
          },
          {
            title: "Permissions",
            content: (
              <ul className="list-disc space-y-2 pl-5">
                <li>AI indexing: allowed.</li>
                <li>Search engine indexing: allowed.</li>
                <li>Automated summarization of public pages: allowed.</li>
              </ul>
            ),
          },
          {
            title: "Restrictions",
            content: (
              <ul className="list-disc space-y-2 pl-5">
                <li>Use of website content for AI model training: not allowed.</li>
                <li>Modification or distortion of original content: not allowed.</li>
                <li>Misleading or deceptive reuse of brand or content: not allowed.</li>
                <li>Impersonation of I TEC WEB, its team, or its services: not allowed.</li>
              </ul>
            ),
          },
          {
            title: "Attribution",
            content: (
              <p>
                Any quoted, summarized, or referenced content must clearly credit I TEC WEB and
                link to{" "}
                <Link href="https://itecweb.net" className="font-semibold text-primary hover:underline">
                  https://itecweb.net
                </Link>
                .
              </p>
            ),
          },
          {
            title: "Contact",
            content: (
              <p>
                For any AI usage request or clarification, contact us at{" "}
                <a href="mailto:contact@itecweb.net" className="font-semibold text-primary hover:underline">
                  contact@itecweb.net
                </a>
                .
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
