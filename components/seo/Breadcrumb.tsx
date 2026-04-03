import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import SchemaOrg from "./SchemaOrg";
import { breadcrumbSchema } from "@/lib/schemas";

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const allItems = [
    { name: "Accueil", url: "https://itecweb.net" },
    ...items,
  ];

  return (
    <>
      <SchemaOrg schema={breadcrumbSchema(allItems)} />
      <nav
        aria-label="Fil d'Ariane"
        className="mb-6 inline-flex items-center rounded-full border border-slate-200/70 bg-white/90 px-4 py-2 shadow-[0_12px_30px_-22px_rgba(15,23,42,0.35)] backdrop-blur-sm"
      >
        <ol className="flex flex-wrap items-center gap-1 text-xs text-slate-500">
          <li>
            <Link
              href="/"
              className="flex items-center gap-1 hover:text-primary transition-colors"
              aria-label="Accueil"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only">Accueil</span>
            </Link>
          </li>
          {items.map((item, index) => (
            <li key={item.url} className="flex items-center gap-1">
              <ChevronRight className="w-4 h-4 text-gray-400" aria-hidden="true" />
              {index === items.length - 1 ? (
                <span className="text-gray-800 font-medium" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.url}
                  className="hover:text-primary transition-colors"
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
