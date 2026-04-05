import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock, Sparkles, User } from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { getAllBlogPosts } from "@/lib/blog";
import { generatePageMetadata } from "@/lib/metadata";
import { webPageSchema } from "@/lib/schemas";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Blog Digital - Conseils Web, SEO & Marketing",
    description:
      "Blog I TEC WEB : guides experts, analyses SEO, conversion, acquisition et systemes digitaux pour entreprises ambitieuses au Maroc et a l'international.",
    keywords: [
      "blog digital maroc",
      "conseils SEO Rabat",
      "strategie digitale Maroc",
      "blog agence growth",
    ],
    slug: "blog",
    ogImage: "/og/blog-og.jpg",
    ogImageAlt: "Blog digital I TEC WEB",
  });
}

const editorialSignals = [
  "Articles ecrits pour soutenir les pages business et les decisions d'investissement.",
  "Angles centres acquisition, conversion, SEO et visibilite generative.",
  "Formats guides, comparatifs et methodes directement actionnables.",
];

const serviceLinks = [
  { label: "Audit SEO", href: "/audit-seo-maroc" },
  { label: "Google Ads", href: "/agence-google-ads-maroc" },
  { label: "Landing Pages & CRO", href: "/landing-pages-cro-maroc" },
  { label: "Sites web premium", href: "/creation-site-web-rabat" },
  { label: "SaaS sur mesure", href: "/developpement-saas-maroc" },
  { label: "CRM sur mesure", href: "/crm-sur-mesure-maroc" },
];

const categoryStyles: Record<string, string> = {
  "SEO & Marketing": "border-primary/20 bg-primary/10 text-primary",
  "Strategie SEO": "border-violet-200 bg-violet-50 text-violet-700",
  "SEO Local": "border-cyan-200 bg-cyan-50 text-cyan-700",
  "Conversion & CRO": "border-emerald-200 bg-emerald-50 text-emerald-700",
  "Tarifs & Budget": "border-amber-200 bg-amber-50 text-amber-700",
  "Developpement": "border-slate-200 bg-slate-100 text-slate-700",
  "Conseils Digitaux": "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700",
};

export default async function BlogPage() {
  const blogPosts = await getAllBlogPosts();
  const featured = blogPosts.find((post) => post.featured) ?? blogPosts[0];
  const recentPosts = blogPosts.filter((post) => post.slug !== featured?.slug);
  const categories = Array.from(new Set(blogPosts.map((post) => post.category))).slice(0, 6);

  return (
    <div className="min-h-screen bg-light">
      <SchemaOrg
        schema={webPageSchema({
          url: "https://itecweb.net/blog",
          name: "Blog I TEC WEB",
          description:
            "Hub editorial I TEC WEB : SEO, conversion, acquisition, systems digitaux et visibilite IA.",
        })}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,62,255,0.32)_0%,transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="absolute right-[-90px] top-20 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.16)_0%,transparent_72%)]"
          aria-hidden="true"
        />

        <div className="container-max relative">
          <Breadcrumb items={[{ name: "Blog", url: "https://itecweb.net/blog" }]} />

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-end">
            <div className="max-w-4xl">
              <span className="section-label mb-6 inline-flex text-white/70">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Editorial hub
              </span>
              <h1 className="mb-6 font-heading text-4xl font-black leading-tight text-white md:text-6xl">
                Des articles ecrits pour clarifier vos decisions, pas pour remplir un blog.
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
                Nous publions sur les sujets qui influencent reellement votre croissance: SEO,
                acquisition, conversion, architecture web, produits SaaS, CRM et visibilite dans
                les moteurs IA.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {categories.map((category) => (
                  <span
                    key={category}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${
                      categoryStyles[category] ?? "border-white/15 bg-white/10 text-white/80"
                    }`}
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>

            <aside className="rounded-[1.85rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_34px_70px_-46px_rgba(7,12,20,0.92)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                Ce que vous trouverez ici
              </p>
              <div className="mt-5 space-y-3">
                {editorialSignals.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-dark/35 px-4 py-4"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {featured && (
        <section className="section-padding bg-white">
          <div className="container-max">
            <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <span className="section-label mb-4 block">
                  <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                  Article a la une
                </span>
                <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                  Le contenu le plus strategique du moment
                </h2>
              </div>
              <Link href="/contact" className="btn-secondary w-fit">
                Demander un audit
              </Link>
            </div>

            <Link
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-[2rem] border border-slate-200/80 bg-slate-50 shadow-[0_28px_60px_-40px_rgba(15,23,42,0.24)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_34px_70px_-44px_rgba(31,62,255,0.28)] lg:grid-cols-[1fr_1.02fr]"
            >
              <div className="relative min-h-[320px] overflow-hidden bg-slate-950">
                {featured.image && (
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/85">
                    {featured.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between p-8 md:p-10">
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-primary">
                    Insight editorial
                  </p>
                  <h3 className="mt-4 font-heading text-3xl font-bold leading-tight text-dark transition-colors group-hover:text-primary">
                    {featured.h1}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">{featured.excerpt}</p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <User className="h-4 w-4" />
                      {featured.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      {new Date(featured.publishedAt).toLocaleDateString("fr-MA", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {featured.readingTime} min
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3">
                    Lire l'article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className="section-padding bg-light">
        <div className="container-max">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="section-label mb-4 block">
                <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                Tous les articles
              </span>
              <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                Une bibliotheque de contenus pour nourrir votre acquisition et vos arbitrages.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {serviceLinks.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate-700 transition-colors hover:border-primary/35 hover:text-primary"
                >
                  {service.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {recentPosts.map((post) => (
              <article
                key={post.id}
                className="group flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-slate-200/80 bg-white shadow-[0_20px_48px_-36px_rgba(15,23,42,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_58px_-40px_rgba(31,62,255,0.22)]"
              >
                <div className="relative h-52 overflow-hidden bg-slate-950">
                  {post.image && (
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span
                      className={`rounded-full border px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] ${
                        categoryStyles[post.category] ?? "border-white/20 bg-white/10 text-white/85"
                      }`}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-bold leading-snug text-dark transition-colors group-hover:text-primary">
                    {post.h1}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(post.publishedAt).toLocaleDateString("fr-MA", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readingTime} min
                      </span>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3"
                      aria-label={`Lire l'article : ${post.title}`}
                    >
                      Lire l'article
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="rounded-[2rem] border border-slate-200/80 bg-slate-50 p-8 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
              <div>
                <span className="section-label mb-4 block">
                  <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
                  Du contenu a l'action
                </span>
                <h2 className="font-heading text-3xl font-bold text-dark md:text-4xl">
                  Vous voulez transformer ces insights en roadmap concrete ?
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">
                  Nous pouvons relire votre contexte, identifier les priorites SEO, conversion ou
                  systems, puis vous proposer la meilleure sequence d'execution.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Link href="/contact" className="btn-primary justify-center">
                  Demander un audit
                </Link>
                <Link href="/realisations" className="btn-secondary justify-center">
                  Voir les cas clients
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
