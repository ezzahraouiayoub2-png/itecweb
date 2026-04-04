import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  company: string;
  role?: string;
  text: string;
  stars: number;
}

export default function TestimonialCard({ name, company, role, text, stars }: TestimonialCardProps) {
  return (
    <article className="group relative flex flex-col gap-5 bg-white border border-slate-200/70 rounded-2xl p-8 shadow-[0_14px_35px_-28px_rgba(15,23,42,0.35)] hover:border-primary/40 hover:shadow-[0_20px_45px_-32px_rgba(31,62,255,0.4)] transition-all duration-300 overflow-hidden">
      <div className="inline-flex items-center gap-3 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-slate-400">
        <span className="h-px w-8 bg-slate-200" aria-hidden="true" />
        Client
      </div>

      {/* Stars */}
      <div className="flex gap-1" aria-label={`Note : ${stars} étoiles sur 5`}>
        {Array.from({ length: stars }).map((_, i) => (
          <Star key={i} className="w-4 h-4 text-amber-300 fill-amber-300" aria-hidden="true" />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="flex-1">
        <p className="text-slate-600 leading-relaxed text-[0.95rem]">{text}</p>
      </blockquote>

      {/* Author */}
      <footer className="flex items-center gap-3 pt-5 border-t border-slate-200/70">
        <div
          className="flex items-center justify-center w-11 h-11 rounded-full bg-primary text-white font-bold text-sm flex-shrink-0"
          aria-hidden="true"
        >
          {name.charAt(0)}
        </div>
        <div>
          <cite className="not-italic font-bold text-dark text-sm block">{name}</cite>
          <p className="text-xs text-slate-500 mt-0.5">
            {role ? `${role} · ` : ""}{company}
          </p>
        </div>
      </footer>
    </article>
  );
}
