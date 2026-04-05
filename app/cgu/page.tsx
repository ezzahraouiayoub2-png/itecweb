import type { Metadata } from "next";
import PolicyPageLayout from "@/components/ui/PolicyPageLayout";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Conditions Generales d'Utilisation - I TEC WEB",
    description:
      "Conditions generales d'utilisation du site I TEC WEB : acces, responsabilites, propriete intellectuelle, regles d'usage et modalites de contact de l'agence.",
    keywords: ["CGU", "conditions generales", "I TEC WEB"],
    slug: "cgu",
    ogImage: "/og/cgu-og.jpg",
    ogImageAlt: "CGU I TEC WEB",
  });
}

export default function CguPage() {
  return (
    <PolicyPageLayout
      breadcrumbName="CGU"
      breadcrumbUrl="https://itecweb.net/cgu"
      eyebrow="Regles d'usage"
      title="Conditions Generales d'Utilisation"
      description="Ces conditions encadrent l'utilisation du site itecweb.net, l'acces a ses contenus et les limites de responsabilite associees."
      sections={[
        {
          title: "Acces au site",
          content: (
            <p>
              Le site I TEC WEB est accessible gratuitement a tout utilisateur disposant d'un acces
              internet. Nous nous efforcons d'assurer un acces continu, mais nous ne pouvons
              garantir l'absence d'interruptions, d'operations de maintenance ou d'aléas techniques.
            </p>
          ),
        },
        {
          title: "Utilisation des contenus",
          content: (
            <p>
              Les contenus publies sur le site sont proteges par le droit de la propriete
              intellectuelle. Toute reproduction, diffusion, adaptation ou reutilisation sans
              autorisation ecrite prealable est interdite, sauf usage strictement prive ou citation
              conforme aux regles applicables.
            </p>
          ),
        },
        {
          title: "Responsabilite",
          content: (
            <p>
              I TEC WEB ne pourra etre tenue responsable des dommages directs ou indirects lies a
              l'utilisation du site, y compris en cas d'indisponibilite temporaire, d'erreur de
              contenu ou de mauvaise interpretation des informations consultees.
            </p>
          ),
        },
        {
          title: "Contact",
          content: (
            <p>
              Pour toute question concernant ces conditions ou l'utilisation du site, vous pouvez
              nous contacter a support@itecweb.net.
            </p>
          ),
        },
      ]}
      lastUpdated="April 5, 2026"
    />
  );
}
