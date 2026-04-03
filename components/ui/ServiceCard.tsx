import Link from "next/link";
import { Globe, Cloud, Users, TrendingUp, BarChart2, Palette, ArrowRight } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Globe, Cloud, Users, TrendingUp, BarChart2, Palette,
};

interface ServiceCardProps {
  title: string;
  description: string;
  slug: string;
  icon: string;
  index?: number;
}

export default function ServiceCard({ title, description, slug, icon, index = 0 }: ServiceCardProps) {
  const Icon = iconMap[icon] || Globe;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="group relative bg-white border border-slate-200/70 rounded-2xl p-7 shadow-[0_14px_35px_-28px_rgba(15,23,42,0.35)] hover:border-primary/40 hover:shadow-[0_18px_45px_-32px_rgba(31,62,255,0.4)] transition-all duration-300 flex flex-col gap-5 overflow-hidden">

      {/* Icon */}
      <div className="flex items-center justify-between">
        <div className="relative w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-slate-400">
          {number}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 relative">
        <h3 className="text-lg font-heading font-bold text-dark mb-2.5 group-hover:text-primary transition-colors duration-200 leading-snug">
          {title}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
      </div>

      {/* Link */}
      <Link
        href={`/${slug}`}
        className="relative inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-primary/80 transition-all duration-200 group-hover:gap-3 group-hover:text-primary focus-visible:text-primary"
        aria-label={`En savoir plus sur ${title}`}
      >
        En savoir plus
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
