import type { Metadata } from "next";
import LocalAreaPage from "@/components/ui/LocalAreaPage";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Agence Web Hay Riad Rabat - Sites Premium",
    description:
      "Agence web a Hay Riad Rabat : sites premium, SEO local et marketing digital. I TEC WEB accompagne les entreprises et institutions du quartier.",
    keywords: [
      "agence web hay riad",
      "creation site web hay riad",
      "agence digitale hay riad rabat",
      "seo hay riad",
    ],
    slug: "agence-web-hay-riad-rabat",
    ogImage: "/og/agence-web-hay-riad-rabat-og.jpg",
    ogImageAlt: "Agence web Hay Riad Rabat - I TEC WEB",
  });
}

export default function AgenceWebHayRiadPage() {
  return (
    <LocalAreaPage
      areaName="Hay Riad Rabat"
      breadcrumbName="Agence web Hay Riad"
      breadcrumbUrl="https://itecweb.net/agence-web-hay-riad-rabat"
      heroEyebrow="Hay Riad - Rabat"
      heroTitle="Agence Web a Hay Riad Rabat - Sites premium et strategie digitale"
      heroSubtitle="I TEC WEB accompagne les entreprises de Hay Riad avec des solutions digitales haut de gamme, orientees visibilite et conversion."
      introTitle="Une approche sur mesure pour Hay Riad"
      introParagraphs={[
        "Hay Riad regroupe des entreprises ambitieuses, des institutions et des startups en croissance. Nous creons des sites et plateformes qui refletent votre positionnement premium.",
        "Notre equipe a Rabat assure un suivi complet : strategie, design, developpement et marketing digital orientes resultats.",
      ]}
      faqTitle="FAQ - Agence web Hay Riad"
      ctaTitle="Demarrez votre projet digital a Hay Riad"
      ctaSubtitle="Recevez une proposition claire, un budget et un planning realiste sous 24h."
    />
  );
}
