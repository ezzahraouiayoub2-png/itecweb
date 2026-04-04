"use client";

const cards = [
  {
    title: "Workflow premium",
    text: "Commencez par le title SEO, puis l'extrait, l'image hero, le corps de l'article et enfin la section SEO.",
  },
  {
    title: "Duplication intelligente",
    text: "Dupliquez un article existant depuis l'ecran edition pour repartir d'une base solide sans recopier la structure a la main.",
  },
  {
    title: "Priorite conversion",
    text: "Chaque article doit clarifier l'intention, prouver l'expertise et envoyer vers une page service ou contact.",
  },
  {
    title: "Qualite editoriale",
    text: "Evitez les blocs generiques. Structurez avec H2, H3, listes, FAQ et preuves concretes.",
  },
];

const checklist = [
  "Title SEO clair et inferieur a 60 caracteres idealement",
  "Meta description utile et orientee clic",
  "Image principale avec alt descriptif",
  "Contenu structure avec H2 / H3, listes et liens internes",
  "FAQ reelle si le sujet le justifie",
  "CTA final vers service, contact ou realisation",
];

export default function StudioDashboard() {
  return (
    <div className="min-h-full bg-[radial-gradient(circle_at_top,rgba(31,62,255,0.1),transparent_30%),linear-gradient(180deg,#f8fbff_0%,#f6f8fb_100%)] p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#1F3EFF]">
            I TEC WEB CMS
          </p>
          <h1 className="font-heading text-4xl font-black text-slate-900">
            Dashboard editorial
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
            Un espace pense pour produire des articles SEO solides, credibles et faciles a
            publier, sans sacrifier la qualite percue du site.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/studio/intent/create/template=post-seo-defaults;type=post"
              className="rounded-xl bg-[#1F3EFF] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_-24px_rgba(31,62,255,0.65)]"
            >
              Nouvel article SEO
            </a>
            <a
              href="/studio/structure/post"
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700"
            >
              Voir les articles
            </a>
            <code className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-600">
              npm run seed:sanity:first-post
            </code>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => (
              <article
                key={card.title}
                className="rounded-[24px] border border-slate-200/80 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(15,23,42,0.35)]"
              >
                <h2 className="font-heading text-xl font-bold text-slate-900">
                  {card.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{card.text}</p>
              </article>
            ))}
          </div>

          <aside className="rounded-[28px] border border-slate-200/80 bg-slate-950 p-7 text-slate-100 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.55)]">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Checklist publication
            </p>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
              {checklist.map((item) => (
                <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Setup de depart
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Le seed cree un auteur principal, plusieurs categories SEO/Growth et un premier
                post modele. Ideal pour lancer ton equipe sans page vide.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
