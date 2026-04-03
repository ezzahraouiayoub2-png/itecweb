import type { Metadata } from "next";
import LocalAreaPage from "@/components/ui/LocalAreaPage";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Agence Web Agdal Rabat - Sites Pro & SEO",
    description:
      "Agence web a Agdal Rabat : creation de sites web, SEO et marketing digital. I TEC WEB accompagne les entreprises locales avec des solutions performantes.",
    keywords: [
      "agence web agdal rabat",
      "creation site web agdal",
      "agence digitale agdal",
      "seo agdal rabat",
    ],
    slug: "agence-web-agdal-rabat",
    ogImage: "/og/agence-web-agdal-rabat-og.jpg",
    ogImageAlt: "Agence web Agdal Rabat - I TEC WEB",
  });
}

export default function AgenceWebAgdalRabatPage() {
  return (
    <LocalAreaPage
      areaName="Agdal Rabat"
      breadcrumbName="Agence web Agdal"
      breadcrumbUrl="https://itecweb.net/agence-web-agdal-rabat"
      heroEyebrow="Agdal - Rabat"
      heroTitle="Agence Web a Agdal Rabat - Sites performants et SEO"
      heroSubtitle="I TEC WEB accompagne les entreprises d'Agdal avec des sites modernes, un referencement solide et des strategies d'acquisition orientees ROI."
      introTitle="Votre agence digitale de proximite a Agdal"
      introParagraphs={[
        "Quartier dynamique de Rabat, Agdal regroupe de nombreuses entreprises, cabinets et commerces ayant besoin d'une visibilite digitale forte. Nous construisons des actifs web qui inspirent confiance et convertissent.",
        "Notre equipe basee a Rabat vous accompagne en presentiel ou a distance avec un suivi transparent et des resultats mesurables.",
      ]}
      faqTitle="FAQ - Agence web Agdal Rabat"
      ctaTitle="Demarrez votre projet digital a Agdal"
      ctaSubtitle="Expliquez vos objectifs. Nous revenons avec une proposition claire, un budget et un calendrier realiste."
    />
  );
}
