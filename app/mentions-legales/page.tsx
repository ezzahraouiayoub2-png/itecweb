import type { Metadata } from "next";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Mentions légales – I TEC WEB",
    description:
      "Mentions légales I TEC WEB : éditeur, hébergement, propriété intellectuelle, responsabilités et informations juridiques du site de l'agence digitale à Rabat.",
    keywords: ["mentions légales", "I TEC WEB", "agence digitale Rabat"],
    slug: "mentions-legales",
    ogImage: "/og/mentions-legales-og.jpg",
    ogImageAlt: "Mentions légales I TEC WEB",
  });
}

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-light">
      <section className="bg-white py-12">
        <div className="container-max max-w-4xl">
          <Breadcrumb items={[{ name: "Mentions légales", url: "https://itecweb.net/mentions-legales" }]} />
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-dark mt-6 mb-6">
            Mentions légales
          </h1>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Éditeur du site</h2>
              <p><strong>I TEC WEB</strong></p>
              <p>32, Rue Ibn Abdoune, Quartier Les Orangers, Rabat, Maroc</p>
              <p>Téléphone : +212 6 60 45 45 57</p>
              <p>Email : support@itecweb.net</p>
              <p>Directeur de publication : Ezzahraoui Ayoub</p>
            </section>
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Hébergement</h2>
              <p>Le site est hébergé par Vercel Inc.</p>
              <p>440 N Barranca Ave, Covina, CA 91723, USA</p>
              <p>Site web : vercel.com</p>
            </section>
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Propriété intellectuelle</h2>
              <p>
                L'ensemble des contenus (textes, images, graphismes, logos, vidéos) présents sur ce site sont la propriété exclusive de I TEC WEB, sauf mention contraire. Toute reproduction ou utilisation sans autorisation écrite est interdite.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-heading font-bold text-dark mb-2">Responsabilité</h2>
              <p>
                I TEC WEB met tout en œuvre pour assurer l'exactitude des informations publiées. Toutefois, l'éditeur ne peut être tenu responsable des omissions, des erreurs ou des indisponibilités temporaires du site.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
