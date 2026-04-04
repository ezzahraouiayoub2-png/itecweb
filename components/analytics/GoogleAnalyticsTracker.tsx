"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

interface GoogleAnalyticsTrackerProps {
  measurementId: string;
}

export default function GoogleAnalyticsTracker({
  measurementId,
}: GoogleAnalyticsTrackerProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryString = searchParams?.toString();

  useEffect(() => {
    const gtag = (window as Window & {
      gtag?: (
        command: "event" | "config",
        targetIdOrEventName: string,
        config?: Record<string, string | number | boolean | undefined>,
      ) => void;
    }).gtag;

    if (!measurementId || typeof window === "undefined" || typeof gtag !== "function") {
      return;
    }

    const pagePath = queryString ? `${pathname}?${queryString}` : pathname;

    gtag("event", "page_view", {
      send_to: measurementId,
      page_path: pagePath,
      page_location: `${window.location.origin}${pagePath}`,
      page_title: document.title,
    });
  }, [measurementId, pathname, queryString]);

  return null;
}
