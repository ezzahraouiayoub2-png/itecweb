import type { Metadata } from "next";
import LocalAreaPage from "@/components/ui/LocalAreaPage";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Agence Web Rabat – Creation Sites & Apps | I TEC WEB",
    description:
      "Agence web a Rabat : SEO, sites web premium, Google Ads, SaaS et CRM. I TEC WEB structure votre croissance avec une execution orientee resultat.",
    keywords: [
      "agence web rabat",
      "creation site web rabat",
      "agence digitale rabat",
      "seo rabat",
      "google ads rabat",
    ],
    slug: "agence-web-rabat",
    ogImage: "/og/agence-web-rabat-og.jpg",
    ogImageAlt: "Agence Web a Rabat – I TEC WEB",
  });
}

export default function AgenceWebRabatPage() {
  return (
    <LocalAreaPage
      areaName="Rabat"
      breadcrumbName="Agence web Rabat"
      breadcrumbUrl="https://itecweb.net/agence-web-rabat"
      heroEyebrow="Agence web premium - Rabat"
      heroTitle="Agence Web a Rabat - Une execution digitale plus claire, plus credible et plus rentable."
      heroSubtitle="I TEC WEB accompagne les entreprises de Rabat avec une logique growth & digital systems : SEO, acquisition, sites web premium, SaaS et CRM dans une meme trajectoire de performance."
      introTitle="Pourquoi une entreprise de Rabat a besoin d'une vraie logique d'execution digitale"
      introParagraphs={[
        "A Rabat, beaucoup d'entreprises disposent deja d'une presence en ligne, mais peu ont un systeme reellement aligne entre visibilite, message, conversion et suivi commercial. Le probleme n'est pas toujours l'absence d'outils, mais le manque de clarte dans la maniere dont ils travaillent ensemble.",
        "Notre approche consiste a transformer votre presence digitale en moteur d'acquisition plus lisible : les bonnes pages, les bons signaux de confiance, les bons leviers d'acquisition et un cadre de pilotage qui aide votre equipe a prendre de meilleures decisions.",
      ]}
      faqTitle="FAQ - Agence web a Rabat"
      ctaTitle="Demarrez votre projet digital a Rabat avec une feuille de route plus nette"
      ctaSubtitle="Expliquez-nous votre contexte. Nous revenons avec un premier cadrage strategique, les priorites visibles et la meilleure suite logique pour votre croissance."
    />
  );
}
