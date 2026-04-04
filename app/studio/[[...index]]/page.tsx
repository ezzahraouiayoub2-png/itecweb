import type { Metadata } from "next";
import StudioClient from "./StudioClient";
import { isSanityConfigured } from "@/lib/sanity/env";

export const metadata: Metadata = {
  title: "Studio CMS | I TEC WEB",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <section className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(31,62,255,0.12),transparent_38%),linear-gradient(180deg,#f8fbff_0%,#f6f8fb_100%)] py-20">
        <div className="container-max max-w-4xl">
          <div className="mb-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
              I TEC WEB CMS
            </p>
            <h1 className="font-heading text-4xl font-black text-dark md:text-5xl">
              Studio non configure
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
              Le back-office editorial est pret, mais il lui manque encore la connexion a votre
              projet Sanity pour publier des articles dans de bonnes conditions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[28px] border border-slate-200/80 bg-white p-8 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.35)]">
              <h2 className="font-heading text-2xl font-bold text-dark">
                Variables a ajouter
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Ajoutez ces variables dans <code>.env.local</code>, puis redemarrez le serveur.
              </p>
              <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-sm text-slate-100">
                <p>NEXT_PUBLIC_SANITY_PROJECT_ID=</p>
                <p>NEXT_PUBLIC_SANITY_DATASET=production</p>
                <p>SANITY_API_READ_TOKEN=</p>
              </div>
              <p className="mt-5 text-sm text-slate-500">
                Une fois configure, ouvrez <code>/studio</code> pour creer et publier vos
                articles.
              </p>
            </div>

            <div className="rounded-[28px] border border-slate-200/80 bg-white/90 p-8 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.35)]">
              <h2 className="font-heading text-2xl font-bold text-dark">
                Experience redacteur
              </h2>
              <ul className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
                <li>Titre SEO, H1, slug, image, FAQ et metas sont deja structures.</li>
                <li>Le Studio est separe du site public pour une experience propre.</li>
                <li>Les articles Sanity prennent le relai du blog sans casser le design existant.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return <StudioClient />;
}
