"use client";

import Script from "next/script";

/**
 * Analytics Component
 * 
 * Supports two analytics providers:
 * 1. Plausible Analytics (privacy-friendly, recommended)
 * 2. Google Analytics 4
 * 
 * To use:
 * - Set NEXT_PUBLIC_ANALYTICS_PROVIDER to "plausible" or "google"
 * - For Plausible: Set NEXT_PUBLIC_PLAUSIBLE_DOMAIN to your domain
 * - For Google: Set NEXT_PUBLIC_GA_ID to your GA4 Measurement ID
 * 
 * Users can opt-out via localStorage (respects Do Not Track)
 */

export default function Analytics() {
  const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || "plausible";
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  // Respect Do Not Track and opt-out preference
  if (typeof window !== "undefined") {
    const doNotTrack = navigator.doNotTrack === "1" || navigator.doNotTrack === "yes";
    const optOut = localStorage.getItem("analytics-opt-out") === "true";
    
    if (doNotTrack || optOut) {
      return null;
    }
  }

  // Plausible Analytics (Privacy-friendly)
  if (provider === "plausible" && plausibleDomain) {
    return (
      <Script
        strategy="afterInteractive"
        data-domain={plausibleDomain}
        src="https://plausible.io/js/script.js"
      />
    );
  }

  // Google Analytics 4
  if (provider === "google" && gaId) {
    return (
      <>
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', {
                page_path: window.location.pathname,
                anonymize_ip: true,
                respect_dnt: true
              });
            `,
          }}
        />
      </>
    );
  }

  // No analytics configured
  return null;
}

