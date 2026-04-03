import type { Metadata } from "next";
import LocalAreaPage from "@/components/ui/LocalAreaPage";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Agence Web Sale - Sites Pro & Marketing",
    description:
      "Agence web a Sale : creation de sites web, SEO et acquisition digitale. I TEC WEB accompagne les entreprises locales avec une approche orientee resultats.",
    keywords: [
      "agence web sale",
      "creation site web sale",
      "agence digitale sale",
      "seo sale",
    ],
    slug: "agence-web-sale",
    ogImage: "/og/agence-web-sale-og.jpg",
    ogImageAlt: "Agence web Sale - I TEC WEB",
  });
}

export default function AgenceWebSalePage() {
  return (
    <LocalAreaPage
      areaName="Sale"
      breadcrumbName="Agence web Sale"
      breadcrumbUrl="https://itecweb.net/agence-web-sale"
      heroEyebrow="Sale - Maroc"
      heroTitle="Agence Web a Sale - Sites performants et acquisition digitale"
      heroSubtitle="I TEC WEB aide les entreprises de Sale a se demarquer avec des sites rapides, un SEO local solide et des campagnes rentables."
      introTitle="Une strategie digitale adaptee a Sale"
      introParagraphs={[
        "Sale dispose d'un tissu economique actif : commerces, services et entreprises B2B. Nous creons des solutions digitales adaptees a votre secteur pour generer des leads et renforcer votre notoriete locale.",
        "Notre equipe basee a Rabat reste proche de vous et assure un accompagnement complet, de la strategie au suivi de performance.",
      ]}
      faqTitle="FAQ - Agence web Sale"
      ctaTitle="Demarrez votre projet digital a Sale"
      ctaSubtitle="Recevez un devis clair, un planning realiste et des priorites d'execution sous 24h."
    />
  );
}
