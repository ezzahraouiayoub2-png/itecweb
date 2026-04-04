"use client";

import { useMemo } from "react";
import { useFormValue } from "sanity";

export default function PostPreviewPane() {
  const slug = useFormValue(["slug", "current"]) as string | undefined;
  const title = useFormValue(["title"]) as string | undefined;
  const excerpt = useFormValue(["excerpt"]) as string | undefined;

  const previewUrl = useMemo(() => {
    if (!slug) return null;
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://itecweb.net";
    return `${origin}/blog/${slug}`;
  }, [slug]);

  return (
    <div className="min-h-full bg-[#f6f8fb] p-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-5 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#1F3EFF]">
              Apercu article
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900">
              {title || "Titre non defini"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              {excerpt || "Ajoutez un extrait pour previsualiser le ton et la promesse de l'article."}
            </p>
          </div>
          {previewUrl && (
            <a
              href={previewUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-[#1F3EFF] px-4 py-2 text-sm font-semibold text-white"
            >
              Ouvrir la page
            </a>
          )}
        </div>

        {!previewUrl ? (
          <div className="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center">
            <h3 className="font-heading text-2xl font-bold text-slate-900">Slug requis</h3>
            <p className="mt-3 text-slate-600">
              Generez d'abord le slug pour activer l'aperçu de publication.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_24px_80px_-50px_rgba(15,23,42,0.35)]">
            <iframe
              title="Apercu article"
              src={previewUrl}
              className="h-[78vh] w-full bg-white"
            />
          </div>
        )}
      </div>
    </div>
  );
}
