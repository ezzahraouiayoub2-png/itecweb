import { Quote, Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  company: string;
  role?: string;
  text: string;
  stars: number;
  highlight?: string;
}

export default function TestimonialCard({
  name,
  company,
  role,
  text,
  stars,
  highlight,
}: TestimonialCardProps) {
  return (
    <article className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-[1.8rem] border border-slate-200/80 bg-white p-8 shadow-[0_18px_45px_-34px_rgba(15,23,42,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_26px_60px_-38px_rgba(31,62,255,0.28)]">
      <div className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/8 text-primary">
        <Quote className="h-5 w-5" aria-hidden="true" />
      </div>

      <div className="inline-flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-slate-400">
        <span className="h-px w-8 bg-slate-200" aria-hidden="true" />
        Avis client
      </div>

      <div className="flex gap-1" aria-label={`Note : ${stars} étoiles sur 5`}>
        {Array.from({ length: stars }).map((_, i) => (
          <Star key={i} className="w-4 h-4 text-amber-300 fill-amber-300" aria-hidden="true" />
        ))}
      </div>

      {highlight ? (
        <div className="inline-flex w-fit rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary">
          {highlight}
        </div>
      ) : null}

      <blockquote className="flex-1">
        <p className="text-[0.98rem] leading-relaxed text-slate-600">{text}</p>
      </blockquote>

      <footer className="flex items-center gap-3 border-t border-slate-200/70 pt-5">
        <div
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-white"
          aria-hidden="true"
        >
          {name.charAt(0)}
        </div>
        <div>
          <cite className="block text-sm font-bold not-italic text-dark">{name}</cite>
          <p className="mt-0.5 text-xs text-slate-500">
            {role ? `${role} · ` : ""}
            {company}
          </p>
        </div>
      </footer>
    </article>
  );
}
