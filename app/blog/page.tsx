import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Calendar, User } from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { getAllBlogPosts } from "@/lib/blog";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Blog Digital – Conseils Web, SEO & Marketing",
    description:
      "Blog I TEC WEB : conseils en création de site web, SEO, marketing digital et développement SaaS au Maroc. Articles experts et guides pratiques.",
    keywords: [
      "blog digital maroc",
      "conseils SEO Rabat",
      "prix site web maroc",
      "stratégie digitale Maroc",
    ],
    slug: "blog",
    ogImage: "/og/blog-og.jpg",
    ogImageAlt: "Blog digital I TEC WEB",
  });
}

const relatedServices = [
  { label: "Création de site web à Rabat", href: "/creation-site-web-rabat" },
  { label: "Développement SaaS au Maroc", href: "/developpement-saas-maroc" },
  { label: "CRM sur mesure", href: "/crm-sur-mesure-maroc" },
  { label: "Agence SEO Rabat", href: "/agence-seo-rabat" },
  { label: "Agence Google Ads Maroc", href: "/agence-google-ads-maroc" },
  { label: "Design graphique Rabat", href: "/design-graphique-rabat" },
];

const categoryColors: Record<string, string> = {
  "Conseils Digitaux": "bg-primary-100 text-primary-700",
  "Tarifs & Budget": "bg-accent-100 text-accent-700",
  "Développement": "bg-emerald-100 text-emerald-700",
  "SEO & Marketing": "bg-orange-100 text-orange-700",
  "SEO Local": "bg-cyan-100 text-cyan-700",
  "Stratégie SEO": "bg-violet-100 text-violet-700",
  "Conversion & CRO": "bg-rose-100 text-rose-700",
};

export default async function BlogPage() {
  const blogPosts = await getAllBlogPosts();
  const categories = [
    "Tous les articles",
    ...Array.from(new Set(blogPosts.map((post) => post.category))),
  ];

  return (
    <div className="min-h-screen bg-light">
      {/* Hero */}
      <section className="bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div className="container-max">
          <Breadcrumb
            items={[{ name: "Blog", url: "https://itecweb.net/blog" }]}
          />
          <div className="mt-6 text-center">
            <span className="section-label mb-6 inline-flex">
              <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
              Expertise Digitale
            </span>
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Blog & Ressources Digitales
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
              Conseils pratiques, guides complets et études de cas pour développer votre présence digitale au Maroc et à l'international.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white/95 border-b border-slate-200/70 sticky top-0 z-20 shadow-[0_12px_25px_-20px_rgba(15,23,42,0.35)] backdrop-blur">
        <div className="container-max py-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  cat === "Tous les articles"
                    ? "bg-primary text-white shadow-[0_14px_30px_-20px_rgba(37,99,235,0.7)]"
                    : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/80 hover:text-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16">
        <div className="container-max">
          {/* Featured post */}
          {blogPosts.filter((p) => p.featured).length > 0 && (
            <div className="mb-12">
              <h2 className="font-heading text-xl font-semibold text-dark mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary rounded-full inline-block" />
                Article à la une
              </h2>
              {(() => {
                const featured = blogPosts.find((p) => p.featured);
                if (!featured) return null;
                return (
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="group block bg-white/95 rounded-3xl overflow-hidden border border-slate-200/70 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.55)] hover:-translate-y-1 hover:shadow-[0_26px_60px_-40px_rgba(37,99,235,0.5)] transition-all duration-300 md:flex"
                  >
                    <div className="relative min-h-48 overflow-hidden bg-slate-950 md:w-2/5 md:min-h-full">
                      {featured.image ? (
                        <Image
                          src={featured.image}
                          alt={featured.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          priority
                          sizes="(max-width: 768px) 100vw, 40vw"
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                        <p className="text-primary-100 text-sm font-medium uppercase tracking-wider">
                          {featured.category}
                        </p>
                      </div>
                    </div>
                    <div className="p-8 md:w-3/5 flex flex-col justify-between">
                      <div>
                        <span
                          className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${
                            categoryColors[featured.category] ??
                            "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {featured.category}
                        </span>
                        <h3 className="font-heading text-2xl font-bold text-dark mb-3 group-hover:text-primary transition-colors leading-snug">
                          {featured.h1}
                        </h3>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                          {featured.excerpt}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1.5">
                            <User className="w-4 h-4" />
                            {featured.author}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            {new Date(featured.publishedAt).toLocaleDateString(
                              "fr-MA",
                              { day: "numeric", month: "long", year: "numeric" }
                            )}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            {featured.readingTime} min de lecture
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2.5 transition-all">
                          Lire l&apos;article <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })()}
            </div>
          )}

          {/* All posts grid */}
          <h2 className="font-heading text-xl font-semibold text-dark mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-accent rounded-full inline-block" />
            Tous les articles
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white/95 rounded-3xl overflow-hidden border border-slate-200/70 shadow-[0_18px_45px_-35px_rgba(15,23,42,0.55)] hover:-translate-y-1 hover:shadow-[0_26px_60px_-40px_rgba(37,99,235,0.5)] transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  {post.image ? (
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                    <p className="text-primary-100 text-xs font-semibold uppercase tracking-widest mb-2">
                      {post.category}
                    </p>
                    <p className="text-white/80 text-sm">{post.readingTime} min de lecture</p>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <span
                    className={`inline-block self-start text-xs font-semibold px-3 py-1 rounded-full mb-3 ${
                      categoryColors[post.category] ??
                      "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {post.category}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-dark mb-2 leading-snug group-hover:text-primary transition-colors">
                    {post.h1}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="border-t border-slate-200/70 pt-4 flex items-center justify-between">
                    <div className="text-xs text-slate-500 space-y-1">
                      <p className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {post.author}
                      </p>
                      <p className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(post.publishedAt).toLocaleDateString("fr-MA", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm hover:gap-2.5 transition-all"
                      aria-label={`Lire l'article : ${post.title}`}
                    >
                      Lire l&apos;article <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-white border-t border-slate-200/70 py-12">
        <div className="container-max">
          <h2 className="font-heading text-xl font-bold text-dark mb-6 text-center">
            Nos services digitaux
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {relatedServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="px-4 py-2 rounded-full border border-slate-200/80 text-slate-700 text-sm font-medium hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                {service.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-dark via-[#0B1220] to-[#111827] py-14">
        <div className="container-max max-w-4xl text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
            Prêt à lancer votre projet digital ?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Bénéficiez d&apos;une consultation gratuite avec notre équipe d&apos;experts à Rabat.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-3.5 rounded-xl hover:bg-light transition-all shadow-lg"
          >
            Obtenir un devis gratuit <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
