import type { Metadata } from "next";
import ServicePageLayout from "@/components/ui/ServicePageLayout";
import { getServicePage } from "@/data/service-pages";
import { generatePageMetadata } from "@/lib/metadata";

const pageData = getServicePage("developpement-saas-maroc");

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: pageData.metaTitle,
    description: pageData.metaDescription,
    keywords: pageData.keywords,
    slug: pageData.slug,
    ogImage: pageData.ogImage,
    ogImageAlt: pageData.ogAlt,
  });
}

export default function Page() {
  return <ServicePageLayout data={pageData} />;
}
