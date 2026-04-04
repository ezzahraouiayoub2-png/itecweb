"use client";

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, string | number | boolean | undefined>,
    ) => void;
  }
}

export function trackEvent(eventName: string, params: AnalyticsParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", eventName, params);
}

export function trackWhatsAppClick(location: string) {
  trackEvent("whatsapp_click", {
    event_category: "lead",
    event_label: location,
    location,
  });
}

export function trackAuditClick(location: string, label?: string) {
  trackEvent("audit_click", {
    event_category: "lead",
    event_label: label || location,
    location,
  });
}

export function trackFormSubmission(status: "success" | "error", formName: string) {
  trackEvent(`form_submit_${status}`, {
    event_category: "form",
    event_label: formName,
    form_name: formName,
  });
}
