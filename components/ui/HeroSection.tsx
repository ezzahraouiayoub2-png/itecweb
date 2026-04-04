"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, TrendingUp, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { trackAuditClick, trackWhatsAppClick } from "@/components/analytics/gtag";

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Bonjour I TEC WEB, je souhaite un devis gratuit pour mon projet digital."
);

interface HeroSectionProps {
  eyebrow?: string;
  h1: string;
  subtitle: string;
  primaryCTA?: string;
  secondaryCTA?: string;
  secondaryCTAHref?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function HeroSection({
  eyebrow = "Agence Growth Marketing — Rabat",
  h1,
  subtitle,
  primaryCTA = "Devis gratuit sur WhatsApp",
  secondaryCTA = "Découvrir nos services",
  secondaryCTAHref = "#services",
  imageSrc = "/images/hero.webp",
  imageAlt = "Illustration d'agence digitale I TEC WEB à Rabat",
}: HeroSectionProps) {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1E1B4B]"
      aria-labelledby="hero-heading"
    >
      <div
        className="absolute -top-40 -right-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.28)_0%,transparent_70%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.2)_0%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />
      <div className="container-max relative z-10 py-24 md:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/70 mb-6">
              <span className="h-px w-10 bg-white/30" aria-hidden="true" />
              {eyebrow}
            </div>
            <h1
              id="hero-heading"
              className="text-4xl md:text-5xl xl:text-6xl font-heading font-black text-white leading-tight mb-6"
            >
              {h1}
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-10 max-w-xl">
              {subtitle}
            </p>
            <div className="grid gap-3 text-sm text-slate-200/80 mb-10">
              {[
                "Stratégies data-driven pour générer des leads qualifiés",
                "Paid Ads, SEO & Social orchestrés selon votre funnel",
                "Optimisation conversion + reporting ROI en continu",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`https://wa.me/212660454557?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("hero")}
                className="inline-flex items-center justify-center gap-3 bg-whatsapp hover:bg-green-600 text-white font-semibold px-7 py-4 rounded-xl transition-all duration-200 min-h-[56px] shadow-lg shadow-green-500/20"
                aria-label={primaryCTA}
              >
                {primaryCTA}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href={secondaryCTAHref}
                onClick={() => {
                  if (secondaryCTAHref === "/contact" || secondaryCTA.toLowerCase().includes("audit")) {
                    trackAuditClick("hero", secondaryCTA);
                  }
                }}
                className="inline-flex items-center justify-center gap-2 border border-white/20 text-white/90 hover:bg-white/10 font-semibold px-7 py-4 rounded-xl transition-all duration-200 min-h-[56px]"
              >
                {secondaryCTA}
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-xs text-white/70">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                4 pays servis
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                98% satisfaction client
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-white/40" aria-hidden="true" />
                Réponse sous 24h
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            <div className="absolute -inset-6 rounded-3xl bg-white/5 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/50">Growth Dashboard</p>
                  <p className="text-lg font-heading font-bold text-white">Performance Snapshot</p>
                </div>
                <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold">
                  <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  +142% CVR
                </div>
              </div>
              <div className="grid gap-4">
                <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
                  <div className="flex items-center justify-between text-white/70 text-xs mb-2">
                    <span>Acquisition qualifiée</span>
                    <span>78%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[78%] bg-gradient-to-r from-primary to-accent" />
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
                  <div className="flex items-center justify-between text-white/70 text-xs mb-2">
                    <span>Coût par lead</span>
                    <span>-38%</span>
                  </div>
                  <div className="flex items-end gap-2 h-16">
                    {[
                      "h-[40%]",
                      "h-[60%]",
                      "h-[52%]",
                      "h-[70%]",
                      "h-[64%]",
                      "h-[82%]",
                      "h-[90%]",
                    ].map((h, i) => (
                      <span key={i} className={`flex-1 rounded-md bg-white/10 ${h}`} aria-hidden="true" />
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/10 p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">ROI média</p>
                    <p className="text-white/60 text-xs">x3.5 sur 90 jours</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  width={640}
                  height={420}
                  priority
                  fetchPriority="high"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
