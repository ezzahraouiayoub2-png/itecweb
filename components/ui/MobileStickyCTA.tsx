"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { trackAuditClick, trackWhatsAppClick } from "@/components/analytics/gtag";

const WHATSAPP_HREF =
  "https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20un%20audit%20gratuit%20pour%20mon%20projet.";

export default function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 px-4 pb-[calc(env(safe-area-inset-bottom)+0.9rem)] pt-3 shadow-[0_-18px_36px_-28px_rgba(15,23,42,0.32)] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center gap-3">
        <Link
          href="/contact"
          onClick={() => trackAuditClick("mobile_sticky_bar", "Obtenir mon audit gratuit")}
          className="inline-flex min-h-[52px] flex-1 items-center justify-center rounded-2xl bg-primary px-5 py-3 text-sm font-bold text-white shadow-[0_18px_36px_-24px_rgba(31,62,255,0.55)]"
        >
          Audit Gratuit
        </Link>
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("mobile_sticky_bar")}
          aria-label="Contacter I TEC WEB sur WhatsApp"
          className="inline-flex min-h-[52px] min-w-[52px] items-center justify-center rounded-2xl border border-green-200 bg-green-50 px-4 text-whatsapp"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
