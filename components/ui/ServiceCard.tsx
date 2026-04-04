import type { ElementType } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart2,
  Bot,
  Cloud,
  Cpu,
  Globe,
  LayoutTemplate,
  Link2,
  MapPin,
  Search,
  Users,
} from "lucide-react";

const iconMap: Record<string, ElementType> = {
  Search,
  MapPin,
  Cpu,
  Link2,
  BarChart2,
  LayoutTemplate,
  Bot,
  Globe,
  Cloud,
  Users,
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
    <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-[1.6rem] border border-slate-200/80 bg-white p-7 shadow-[0_16px_36px_-30px_rgba(15,23,42,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_30px_60px_-36px_rgba(31,62,255,0.28)]">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-slate-400">
          {number}
        </span>
      </div>

      <div className="flex-1">
        <h3 className="mb-2.5 font-heading text-lg font-bold leading-snug text-dark transition-colors duration-200 group-hover:text-primary">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-600">{description}</p>
      </div>

      <Link
        href={`/${slug}`}
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-primary/90 transition-all duration-200 group-hover:gap-3 group-hover:text-primary focus-visible:text-primary"
        aria-label={`En savoir plus sur ${title}`}
      >
        Explorer l'offre
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
