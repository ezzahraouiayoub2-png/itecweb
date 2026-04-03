import type { Metadata } from "next";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Conditions Générales d'Utilisation – I TEC WEB",
    description:
      "Conditions générales d'utilisation du site I TEC WEB : accès, responsabilités, propriété intellectuelle, règles d'usage et modalités de contact de l'agence.",
    keywords: ["CGU", "conditions générales", "I TEC WEB"],
    slug: "cgu",
    ogImage: "/og/cgu-og.jpg",
    ogImageAlt: "CGU I TEC WEB",
  });
}

export default function CguPage() {
  return (
    <div className="min-h-screen bg-light">
      <section className="bg-white py-12">
        <div className="container-max max-w-4xl">
          <Breadcrumb items={[{ name: "CGU", url: "https://itecweb.net/cgu" }]} />
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-dark mt-6 mb-6">
            Conditions Générales d'Utilisation
          </h1>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Accès au site</h2>
              <p>
                Le site I TEC WEB est accessible gratuitement à tout utilisateur disposant d'un accès internet. I TEC WEB s'efforce d'assurer un accès continu mais ne peut garantir l'absence d'interruptions.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Utilisation du contenu</h2>
              <p>
                Les contenus publiés sont protégés par le droit de la propriété intellectuelle. Toute reproduction ou diffusion sans autorisation écrite est interdite.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Responsabilité</h2>
              <p>
                I TEC WEB ne pourra être tenue responsable des dommages directs ou indirects liés à l'utilisation du site, y compris en cas d'indisponibilité temporaire.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Contact</h2>
              <p>
                Pour toute question liée à ces conditions, contactez-nous à support@itecweb.net.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
