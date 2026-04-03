import type { Metadata } from "next";
import LocalAreaPage from "@/components/ui/LocalAreaPage";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Agence Web Temara - Creation Sites & SEO",
    description:
      "Agence web a Temara : creation de sites web, SEO et marketing digital. I TEC WEB accompagne les entreprises locales avec des solutions performantes.",
    keywords: [
      "agence web temara",
      "creation site web temara",
      "agence digitale temara",
      "seo temara",
    ],
    slug: "agence-web-temara",
    ogImage: "/og/agence-web-temara-og.jpg",
    ogImageAlt: "Agence web Temara - I TEC WEB",
  });
}

export default function AgenceWebTemaraPage() {
  return (
    <LocalAreaPage
      areaName="Temara"
      breadcrumbName="Agence web Temara"
      breadcrumbUrl="https://itecweb.net/agence-web-temara"
      heroEyebrow="Temara - Maroc"
      heroTitle="Agence Web a Temara - Sites efficaces et visibilite locale"
      heroSubtitle="I TEC WEB accompagne les entreprises de Temara avec des sites web rapides, un SEO local solide et des strategies d'acquisition rentables."
      introTitle="Une agence web proche de Temara"
      introParagraphs={[
        "Temara se developpe rapidement et les entreprises locales ont besoin d'une presence digitale forte. Nous construisons des sites web performants et des campagnes marketing adaptees a votre marche.",
        "Notre equipe a Rabat reste disponible pour des points d'avancement rapides et un accompagnement durable.",
      ]}
      faqTitle="FAQ - Agence web Temara"
      ctaTitle="Demarrez votre projet digital a Temara"
      ctaSubtitle="Recevez un devis clair et un accompagnement personnalise, oriente croissance et rentabilite."
    />
  );
}
