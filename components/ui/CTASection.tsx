"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackAuditClick, trackWhatsAppClick } from "@/components/analytics/gtag";
import ContactForm from "@/components/ui/ContactForm";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryCTA?: string;
  primaryCTAHref?: string;
  secondaryCTA?: string;
  secondaryCTAHref?: string;
  className?: string;
  showForm?: boolean;
}

const DEFAULT_WHATSAPP_HREF =
  "https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20devis%20gratuit%20pour%20mon%20projet.";

function CTAButton({
  href,
  children,
  primary,
  trackingLabel,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
  trackingLabel?: string;
}) {
  const isExternal = href.startsWith("http");
  const label = typeof children === "string" ? children : trackingLabel || "cta";
  const className = primary
    ? "group inline-flex items-center gap-3 rounded-xl bg-primary px-8 py-4 text-base font-bold text-white shadow-[0_16px_35px_-24px_rgba(31,62,255,0.55)] transition-all duration-200 hover:bg-primary-700"
    : "inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-4 font-semibold text-white/90 transition-all duration-200 hover:bg-white/10";

  const handleClick = () => {
    if (href.includes("wa.me")) {
      trackWhatsAppClick(`cta_section:${label}`);
      return;
    }

    if (href === "/contact" || label.toLowerCase().includes("audit")) {
      trackAuditClick("cta_section", label);
    }
  };

  const content = (
    <>
      {children}
      {primary && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={handleClick}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {content}
    </Link>
  );
}

export default function CTASection({
  title = "Obtenez un audit gratuit et une lecture claire de vos meilleures opportunites de croissance.",
  subtitle =
    "Partagez votre contexte. Nous revenons sous 24h avec les priorites visibles, les quick wins et la meilleure suite logique pour votre acquisition.",
  primaryCTA = "Obtenir mon audit gratuit",
  primaryCTAHref,
  secondaryCTA,
  secondaryCTAHref,
  className = "",
  showForm = false,
}: CTASectionProps) {
  const effectivePrimaryHref =
    primaryCTAHref ??
    (primaryCTA.toLowerCase().includes("whatsapp")
      ? DEFAULT_WHATSAPP_HREF
      : "/contact");

  return (
    <section
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-dark via-[#0E172A] to-[#111827] p-10 md:p-16 ${className}`}
      aria-labelledby="cta-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.2] bg-[radial-gradient(ellipse_at_20%_35%,rgba(31,62,255,0.65)_0%,transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[radial-gradient(circle,rgba(255,255,255,0.6)_1px,transparent_1px)] bg-[size:30px_30px]"
        aria-hidden="true"
      />

      <div className={`relative grid gap-10 ${showForm ? "items-start lg:grid-cols-2" : ""}`}>
        <div className="max-w-3xl">
          <span className="section-label mb-6 block text-white/70">
            <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
            Prêt à accélérer votre croissance ?
          </span>
          <h2 id="cta-heading" className="mb-6 font-heading text-3xl font-black leading-tight text-white md:text-[2.7rem]">
            {title}
          </h2>
          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-slate-300">{subtitle}</p>

          <div className="flex flex-col items-start gap-4 sm:flex-row">
            <CTAButton href={effectivePrimaryHref} primary trackingLabel={primaryCTA}>
              {primaryCTA}
            </CTAButton>
            {secondaryCTA && secondaryCTAHref && (
              <CTAButton href={secondaryCTAHref} trackingLabel={secondaryCTA}>
                {secondaryCTA}
              </CTAButton>
            )}
          </div>

          <div className="mt-8 grid gap-3 text-xs uppercase tracking-[0.26em] text-slate-400">
            <span>Audit stratégique 30 min</span>
            <span>Réponse garantie sous 24h</span>
            <span>Sans engagement</span>
          </div>
        </div>

        {showForm && (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_30px_70px_-45px_rgba(15,23,42,0.65)]">
            <p className="mb-4 text-sm text-slate-500">Obtenir mon audit gratuit</p>
            <ContactForm />
          </div>
        )}
      </div>
    </section>
  );
}
