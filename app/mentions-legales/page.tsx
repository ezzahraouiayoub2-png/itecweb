import type { Metadata } from "next";
import PolicyPageLayout from "@/components/ui/PolicyPageLayout";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Mentions legales - I TEC WEB",
    description:
      "Mentions legales I TEC WEB : editeur, hebergement, propriete intellectuelle, responsabilites et informations juridiques du site de l'agence basee a Rabat.",
    keywords: ["mentions legales", "I TEC WEB", "agence digitale Rabat"],
    slug: "mentions-legales",
    ogImage: "/og/mentions-legales-og.jpg",
    ogImageAlt: "Mentions legales I TEC WEB",
  });
}

export default function MentionsLegalesPage() {
  return (
    <PolicyPageLayout
      breadcrumbName="Mentions legales"
      breadcrumbUrl="https://itecweb.net/mentions-legales"
      eyebrow="Informations juridiques"
      title="Mentions legales"
      description="Retrouvez ici les informations d'identification, d'hebergement et de responsabilite liees au site itecweb.net."
      sections={[
        {
          title: "Editeur du site",
          content: (
            <>
              <p>
                <strong>I TEC WEB</strong>
              </p>
              <p>32, Rue Ibn Abdoune, Quartier Les Orangers, Rabat, Maroc</p>
              <p>Telephone : +212 6 60 45 45 57</p>
              <p>Email : support@itecweb.net</p>
              <p>Directeur de publication : Ezzahraoui Ayoub</p>
            </>
          ),
        },
        {
          title: "Hebergement",
          content: (
            <>
              <p>Le site est heberge par Vercel Inc.</p>
              <p>440 N Barranca Ave, Covina, CA 91723, USA</p>
              <p>Site web : vercel.com</p>
            </>
          ),
        },
        {
          title: "Propriete intellectuelle",
          content: (
            <p>
              L'ensemble des contenus publies sur ce site, notamment les textes, visuels,
              graphismes, logos, schemas, et compositions, est la propriete de I TEC WEB sauf
              mention contraire. Toute reproduction, diffusion, adaptation ou reutilisation sans
              autorisation ecrite prealable est interdite.
            </p>
          ),
        },
        {
          title: "Responsabilite",
          content: (
            <p>
              I TEC WEB s'efforce de maintenir des informations exactes et a jour. Malgre cette
              exigence, l'editeur ne peut garantir l'absence d'erreurs, d'omissions ou
              d'indisponibilites temporaires du site. L'utilisateur reste responsable de
              l'interpretation et de l'usage des informations consultees.
            </p>
          ),
        },
      ]}
      lastUpdated="April 5, 2026"
    />
  );
}
