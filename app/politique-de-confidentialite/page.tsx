import type { Metadata } from "next";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Politique de confidentialité – I TEC WEB",
    description:
      "Politique de confidentialité I TEC WEB : données collectées, finalités de traitement, sécurité, conservation et droits des utilisateurs au Maroc et à l'international.",
    keywords: ["confidentialité", "données personnelles", "I TEC WEB"],
    slug: "politique-de-confidentialite",
    ogImage: "/og/politique-confidentialite-og.jpg",
    ogImageAlt: "Politique de confidentialité I TEC WEB",
  });
}

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="min-h-screen bg-light">
      <section className="bg-white py-12">
        <div className="container-max max-w-4xl">
          <Breadcrumb items={[{ name: "Politique de confidentialité", url: "https://itecweb.net/politique-de-confidentialite" }]} />
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-dark mt-6 mb-6">
            Politique de confidentialité
          </h1>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Données collectées</h2>
              <p>
                Nous collectons les informations que vous soumettez via nos formulaires de contact : nom, email, téléphone, type de projet, budget et message. Ces données sont utilisées uniquement pour traiter votre demande.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Finalités</h2>
              <p>
                Les données sont utilisées pour répondre à vos demandes, établir des devis, assurer le suivi commercial et améliorer nos services.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Sécurité</h2>
              <p>
                Nous mettons en place des mesures techniques et organisationnelles pour protéger vos données contre la perte, l'accès non autorisé ou la divulgation.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Durée de conservation</h2>
              <p>
                Les données sont conservées pour la durée nécessaire à la finalité du traitement et au respect de nos obligations légales.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Vos droits</h2>
              <p>
                Vous pouvez demander l'accès, la rectification ou la suppression de vos données en nous contactant à l'adresse support@itecweb.net.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
