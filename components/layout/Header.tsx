"use client";

import type { ElementType } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BarChart2,
  Bot,
  ChevronDown,
  Cloud,
  Cpu,
  Globe,
  LayoutTemplate,
  Link2,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  Users,
  X,
} from "lucide-react";
import { trackAuditClick, trackWhatsAppClick } from "@/components/analytics/gtag";
import BrandLogo from "@/components/ui/BrandLogo";
import { services as serviceList } from "@/data/services";

const navLinks = [
  { title: "Services", href: "/services" },
  { title: "Realisations", href: "/realisations" },
  { title: "Blog", href: "/blog" },
  { title: "A propos", href: "/a-propos" },
  { title: "Contact", href: "/contact" },
];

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

const WHATSAPP_MSG = encodeURIComponent(
  "Bonjour I TEC WEB, je souhaite demarrer un projet digital.",
);

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const groupedServices = useMemo(
    () => ({
      acquisition: serviceList.filter((service) => service.category === "Acquisition & Visibilite"),
      systems: serviceList.filter((service) => service.category === "Plateformes & Systems"),
    }),
    [],
  );

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openServicesMenu = useCallback(() => {
    clearCloseTimer();
    setServicesOpen(true);
  }, [clearCloseTimer]);

  const scheduleCloseServicesMenu = useCallback(() => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      setServicesOpen(false);
    }, 140);
  }, [clearCloseTimer]);

  const isActive = (href: string) => pathname === href;
  const isServiceActive = serviceList.some((service) => pathname === `/${service.slug}`) || pathname === "/services";
  const solidBg = scrolled || mobileOpen || pathname !== "/";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          solidBg
            ? "border-b border-slate-200/70 bg-white/88 shadow-[0_22px_60px_-34px_rgba(15,23,42,0.28)] backdrop-blur-2xl supports-[backdrop-filter]:bg-white/78"
            : "bg-gradient-to-b from-[#0B1220]/96 via-[#0B1220]/80 to-transparent"
        }`}
      >
        <div className="container-max">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              solidBg ? "h-[4.7rem] md:h-[5.1rem]" : "h-[4.9rem] md:h-[5.5rem]"
            }`}
          >
            <Link href="/" className="inline-flex" aria-label="I TEC WEB - Accueil">
              <BrandLogo variant={solidBg ? "dark" : "light"} size="lg" />
            </Link>

            <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
              <div
                className="relative"
                onMouseEnter={openServicesMenu}
                onMouseLeave={scheduleCloseServicesMenu}
                onBlur={(event) => {
                  const next = event.relatedTarget as Node | null;
                  if (!event.currentTarget.contains(next)) {
                    scheduleCloseServicesMenu();
                  }
                }}
              >
                <button
                  type="button"
                  onFocus={openServicesMenu}
                  onClick={() => setServicesOpen((current) => !current)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setServicesOpen(false);
                    }
                  }}
                  className={`relative flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-all ${
                    solidBg
                      ? `${isServiceActive ? "bg-primary/8 text-primary" : "text-slate-700 hover:bg-slate-100 hover:text-primary"}`
                      : `${isServiceActive ? "bg-white/10 text-white" : "text-white/95 [text-shadow:0_1px_14px_rgba(2,6,23,0.35)] hover:bg-white/8 hover:text-white"}`
                  }`}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  aria-controls="services-menu"
                >
                  Services
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="services-menu"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleCloseServicesMenu}
                  className={`absolute left-1/2 top-full z-50 w-[780px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                    servicesOpen
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-1 opacity-0"
                  }`}
                >
                  <div className="rounded-[1.75rem] border border-slate-200/80 bg-white/95 p-6 shadow-[0_26px_60px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl">
                    <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
                          Growth Services
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          10 offres structurees pour la visibilite, l'acquisition et les systemes digitaux.
                        </p>
                      </div>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-700"
                      >
                        Voir le hub services
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      {[
                        {
                          title: "Acquisition & visibilite",
                          items: groupedServices.acquisition,
                        },
                        {
                          title: "Plateformes & systems",
                          items: groupedServices.systems,
                        },
                      ].map((group) => (
                        <div key={group.title}>
                          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">
                            {group.title}
                          </p>
                          <div className="space-y-1.5">
                            {group.items.map((service) => {
                              const Icon = iconMap[service.icon] || Globe;
                              return (
                                <Link
                                  key={service.slug}
                                  href={`/${service.slug}`}
                                  className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-primary-50"
                                >
                                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-semibold leading-snug text-dark">
                                      {service.shortTitle}
                                    </p>
                                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                                      {service.menuDescription}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {navLinks
                .filter((link) => link.href !== "/services")
                .map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative flex min-h-[44px] items-center rounded-full px-3 text-sm font-semibold transition-all ${
                      isActive(link.href)
                        ? solidBg
                          ? "bg-primary/8 text-primary"
                          : "bg-white/10 text-white"
                        : solidBg
                          ? "text-slate-700 hover:bg-slate-100 hover:text-primary"
                          : "text-white/95 [text-shadow:0_1px_14px_rgba(2,6,23,0.35)] hover:bg-white/8 hover:text-white"
                    }`}
                    aria-current={isActive(link.href) ? "page" : undefined}
                  >
                    {link.title}
                  </Link>
                ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={`https://wa.me/212660454557?text=${WHATSAPP_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("header")}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  solidBg
                    ? "border border-slate-200 bg-white text-slate-800 shadow-sm hover:border-slate-300 hover:bg-slate-50"
                    : "border border-white/30 bg-white/6 text-white [text-shadow:0_1px_14px_rgba(2,6,23,0.35)] backdrop-blur-md hover:bg-white/12"
                }`}
                aria-label="Contacter I TEC WEB sur WhatsApp"
              >
                <MessageCircle className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                WhatsApp
              </a>
              <Link
                href="/contact"
                className="btn-primary min-h-[44px] rounded-full px-5 py-2.5 text-sm"
                onClick={() => trackAuditClick("header", "Obtenir mon audit gratuit")}
              >
                Audit Gratuit
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((current) => !current)}
              className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl p-2 transition-colors lg:hidden ${
                solidBg ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10"
              }`}
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <nav
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-white lg:hidden md:top-20"
          aria-label="Navigation mobile"
        >
          <div className="space-y-6 p-6">
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">
                Services principaux
              </p>
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/services"
                    className="block rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm font-semibold text-slate-700"
                  >
                    Hub services
                  </Link>
                </li>
                {serviceList.map((service) => {
                  const Icon = iconMap[service.icon] || Globe;
                  return (
                    <li key={service.slug}>
                      <Link
                        href={`/${service.slug}`}
                        className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-primary-50"
                      >
                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="block text-sm font-medium text-dark">{service.shortTitle}</span>
                          <span className="text-xs text-slate-500">{service.menuDescription}</span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-slate-200/80 pt-5">
              <ul className="space-y-1">
                {navLinks
                  .filter((link) => link.href !== "/services")
                  .map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`block rounded-xl p-3 text-sm font-medium transition-colors ${
                          isActive(link.href) ? "bg-primary-50 text-primary" : "text-slate-700 hover:bg-slate-50"
                        }`}
                        aria-current={isActive(link.href) ? "page" : undefined}
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-slate-200/80 pt-5">
              <Link
                href="/contact"
                className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-primary p-4 text-sm font-semibold text-white"
              >
                Reserver un audit
              </Link>
              <a
                href={`https://wa.me/212660454557?text=${WHATSAPP_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 p-4 text-sm font-semibold text-slate-700"
                aria-label="Contacter I TEC WEB sur WhatsApp"
              >
                <MessageCircle className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
