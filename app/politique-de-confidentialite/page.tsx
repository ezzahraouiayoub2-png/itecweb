import type { Metadata } from "next";
import PolicyPageLayout from "@/components/ui/PolicyPageLayout";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Politique de confidentialite - I TEC WEB",
    description:
      "Politique de confidentialite I TEC WEB : donnees collectées, finalites de traitement, securite, conservation et droits des utilisateurs au Maroc et a l'international.",
    keywords: ["confidentialite", "donnees personnelles", "I TEC WEB"],
    slug: "politique-de-confidentialite",
    ogImage: "/og/politique-confidentialite-og.jpg",
    ogImageAlt: "Politique de confidentialite I TEC WEB",
  });
}

export default function PolitiqueConfidentialitePage() {
  return (
    <PolicyPageLayout
      breadcrumbName="Politique de confidentialite"
      breadcrumbUrl="https://itecweb.net/politique-de-confidentialite"
      eyebrow="Protection des donnees"
      title="Politique de confidentialite"
      description="Cette page explique quelles donnees nous collectons, pourquoi nous les utilisons et comment vous pouvez exercer vos droits."
      sections={[
        {
          title: "Donnees collectées",
          content: (
            <p>
              Nous collectons les informations que vous soumettez volontairement via nos formulaires
              de contact ou nos echanges: nom, email, telephone, type de projet, budget estime,
              delai souhaite et message. Ces informations sont strictement utilisees pour traiter
              votre demande et assurer un suivi commercial pertinent.
            </p>
          ),
        },
        {
          title: "Finalites du traitement",
          content: (
            <p>
              Les donnees sont utilisees pour repondre a vos demandes, preparer une proposition,
              organiser un echange, assurer le suivi commercial et ameliorer la clarte de nos
              services. Nous n'utilisons pas ces informations pour une revente ou une exploitation
              detournee.
            </p>
          ),
        },
        {
          title: "Securite",
          content: (
            <p>
              Nous mettons en place des mesures techniques et organisationnelles raisonnables pour
              limiter la perte, l'acces non autorise, l'alteration ou la divulgation de vos
              donnees. L'objectif est de proteger les echanges sans surpromettre un risque zero
              impossible a garantir sur internet.
            </p>
          ),
        },
        {
          title: "Duree de conservation",
          content: (
            <p>
              Les donnees sont conservees pendant la duree utile au traitement de votre demande, au
              suivi commercial et au respect de nos obligations administratives ou legales. Lorsque
              leur conservation n'est plus justifiee, elles sont supprimees ou archivees de maniere
              appropriee.
            </p>
          ),
        },
        {
          title: "Vos droits",
          content: (
            <p>
              Vous pouvez demander l'acces, la rectification ou la suppression de vos donnees en
              ecrivant a support@itecweb.net. Nous traitons ces demandes avec serieux et dans un
              delai raisonnable.
            </p>
          ),
        },
      ]}
      lastUpdated="April 5, 2026"
    />
  );
}
