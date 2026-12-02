import { getCLS, getFID, getLCP } from "web-vitals";

let initialized = false;

/**
 * Initializes optional analytics and Web Vitals reporting after user consent.
 */
export function initAnalytics() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (gaId && !document.querySelector(`script[src*="gtag/js?id=${gaId}"]`)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", gaId, { anonymize_ip: true });
  }

  const sendVital = (metric) => {
    if (typeof window.gtag === "function") {
      window.gtag("event", metric.name, {
        value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
        event_category: "Web Vitals",
        non_interaction: true,
      });
    }
  };

  try {
    getCLS(sendVital);
    getFID(sendVital);
    getLCP(sendVital);
  } catch {
    // Ignore web-vitals errors in unsupported browsers
  }
}
