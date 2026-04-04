"use client";

import { useFormValue } from "sanity";
import { getPostSeoAudit } from "../lib/postSeoAudit";

export default function PostSeoPane() {
  const title = (useFormValue(["title"]) as string | undefined) || "";
  const excerpt = (useFormValue(["excerpt"]) as string | undefined) || "";
  const slug = (useFormValue(["slug", "current"]) as string | undefined) || "";
  const h1 = (useFormValue(["h1"]) as string | undefined) || "";
  const mainImageAlt =
    (useFormValue(["mainImage", "alt"]) as string | undefined) || "";
  const readingTime = useFormValue(["readingTime"]) as number | undefined;
  const body = (useFormValue(["body"]) as Array<Record<string, unknown>> | undefined) || [];
  const faq = (useFormValue(["faq"]) as Array<{ question?: string; answer?: string }> | undefined) || [];
  const cta = (useFormValue(["cta"]) as Record<string, unknown> | undefined) || {};
  const author = useFormValue(["author"]);
  const category = useFormValue(["category"]);

  const audit = getPostSeoAudit({
    title,
    excerpt,
    slug,
    h1,
    mainImage: { alt: mainImageAlt },
    body,
    faq,
    cta,
    author,
    category,
    readingTime,
  });

  return (
    <div className="min-h-full bg-[linear-gradient(180deg,#f8fbff_0%,#f6f8fb_100%)] p-6">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_-50px_rgba(15,23,42,0.35)]">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#1F3EFF]">
            Audit editorial
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-3xl font-black text-slate-900">
                Score SEO article
              </h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                Ce score ne remplace pas le jugement editorial. Il sert a verifier que les
                fondamentaux SEO, GEO, UX et conversion sont bien couverts avant publication.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-950 px-6 py-5 text-center text-white">
              <p className="text-4xl font-heading font-black">{audit.score}/100</p>
              <p className={`mt-1 text-sm font-semibold ${audit.tone.color}`}>
                {audit.tone.label}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3 xl:grid-cols-6">
            {[
              { label: "Mots", value: audit.metrics.words },
              { label: "H2/H3", value: audit.metrics.headings },
              { label: "Listes", value: audit.metrics.listBlocks },
              { label: "Liens internes", value: audit.metrics.internalLinks },
              { label: "Images inline", value: audit.metrics.images },
              { label: "FAQ valides", value: audit.metrics.faqCount },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {item.label}
                </p>
                <p className="mt-2 text-2xl font-heading font-black text-slate-900">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            {audit.checks.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-semibold text-slate-900">{item.label}</h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.ok
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {item.ok ? "OK" : "A corriger"}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[24px] border border-[#d9e1ff] bg-[#f5f8ff] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#1F3EFF]">
              Lecture experte
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-white px-5 py-4">
                <h3 className="font-semibold text-slate-900">Ce qui manque le plus souvent</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  En pratique, les articles sous-performent surtout quand ils n'ont ni profondeur
                  reelle, ni liens internes, ni prochain pas clair pour convertir.
                </p>
              </div>
              <div className="rounded-2xl bg-white px-5 py-4">
                <h3 className="font-semibold text-slate-900">Ordre de travail recommande</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Angle editorial, structure H2/H3, preuve concrete, maillage interne, puis CTA de
                  fin d'article. C'est cet ordre qui garde un rendu premium et performant.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
