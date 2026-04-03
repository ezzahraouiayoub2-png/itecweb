import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { caseStudies } from "@/data/case-studies";
import { generatePageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const study = caseStudies.find((item) => item.slug === params.slug);
  if (!study) return {};

  return generatePageMetadata({
    title: `${study.title} | I TEC WEB`,
    description: study.challenge,
    keywords: ["réalisation web", "case study", "I TEC WEB"],
    slug: `realisations/${study.slug}`,
    ogImage: "/og/realisations-og.jpg",
    ogImageAlt: study.title,
  });
}

export default function RealisationPage({ params }: { params: { slug: string } }) {
  const study = caseStudies.find((item) => item.slug === params.slug);
  if (!study) notFound();

  return (
    <div className="min-h-screen bg-light">
      <section className="bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] py-16 md:py-24">
        <div className="container-max max-w-5xl">
          <Breadcrumb
            items={[
              { name: "Réalisations", url: "https://itecweb.net/realisations" },
              { name: study.title, url: `https://itecweb.net/realisations/${study.slug}` },
            ]}
          />
          <div className="mt-6">
            <span className="section-label mb-6 inline-flex">
              <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
              {study.sector}
            </span>
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mb-5 leading-tight">
              {study.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Durée : {study.duration}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" /> {study.client}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-dark mb-3">Challenge</h2>
              <p className="text-gray-600 leading-relaxed">{study.challenge}</p>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-dark mb-3">Solution</h2>
              <p className="text-gray-600 leading-relaxed">{study.solution}</p>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-dark mb-3">Résultat</h2>
              <p className="text-gray-600 leading-relaxed">{study.result}</p>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-dark mb-3">Tech stack</h2>
              <div className="flex flex-wrap gap-2">
                {study.techStack.map((tech) => (
                  <span key={tech} className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              Demander un devis gratuit
            </Link>
            <Link href="/realisations" className="btn-secondary">
              Retour aux réalisations
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-dark mb-4">
            Prêt à obtenir des résultats similaires ?
          </h2>
          <p className="text-gray-600 mb-8">
            Discutons de votre projet et construisons une stratégie digitale performante.
          </p>
          <Link href="/contact" className="btn-primary">
            Parler à un expert <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
