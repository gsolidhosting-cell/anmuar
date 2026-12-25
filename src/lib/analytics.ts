/**
 * Client-side unified conversion & event tracker for GA4, Google Ads, Meta Pixel & TikTok Pixel.
 * Safely no-ops whenever a pixel/tag is not configured in /cms -> Píxeles y SEM.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track?: (event: string, params?: Record<string, unknown>) => void };
    __ANMUAR_ADS__?: {
      googleAdsId?: string;
      googleAdsContactLabel?: string;
    };
  }
}

export function trackStoreOutbound(params: {
  store: string;
  catalogNumber: string;
  title: string;
  url: string;
}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "outbound_store_click", {
    event_category: "records",
    store_name: params.store,
    item_id: params.catalogNumber,
    item_name: params.title,
    link_url: params.url,
  });
  window.fbq?.("trackCustom", "OutboundStoreClick", {
    store: params.store,
    catalog_number: params.catalogNumber,
    content_name: params.title,
  });
  window.ttq?.track?.("ClickButton", {
    content_name: `${params.catalogNumber} - ${params.store}`,
  });
}

export function trackLeadSubmission(params: {
  inquiryType: string;
  subject: string;
}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "generate_lead", {
    event_category: "contact",
    inquiry_type: params.inquiryType,
    lead_subject: params.subject,
  });

  const ads = window.__ANMUAR_ADS__;
  if (ads?.googleAdsId && ads?.googleAdsContactLabel) {
    window.gtag?.("event", "conversion", {
      send_to: `${ads.googleAdsId}/${ads.googleAdsContactLabel}`,
    });
  }

  window.fbq?.("track", "Lead", {
    content_category: params.inquiryType,
    content_name: params.subject,
  });
  window.ttq?.track?.("SubmitForm", {
    content_name: params.inquiryType,
  });
}

export function trackReleaseListSignup(interest: string) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "sign_up", {
    method: "private_release_list",
    interest,
  });
  window.fbq?.("track", "CompleteRegistration", {
    content_name: interest,
  });
  window.ttq?.track?.("Subscribe", {
    content_name: interest,
  });
}
