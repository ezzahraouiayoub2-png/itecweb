import type { Metadata } from "next";
import StudioClient from "./StudioClient";

export const metadata: Metadata = {
  title: "Studio CMS | I TEC WEB",
  robots: {
    index: false,
    follow: false,
  },
};

const isConfigured =
  Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) &&
  Boolean(process.env.NEXT_PUBLIC_SANITY_DATASET);

export default function StudioPage() {
  if (!isConfigured) {
    return (
      <section className="min-h-[70vh] bg-light py-20">
        <div className="container-max max-w-3xl">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h1 className="font-heading text-3xl font-bold text-dark">Studio non configure</h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Ajoutez les variables <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> et
              <code> NEXT_PUBLIC_SANITY_DATASET</code> dans votre fichier <code>.env.local</code>,
              puis redemarrez le serveur.
            </p>
            <p className="mt-3 text-sm text-slate-500">
              Ensuite, ouvrez /studio pour gerer vos articles en mode editeur.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return <StudioClient />;
}
