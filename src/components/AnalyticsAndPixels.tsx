import React from "react";
import Script from "next/script";
import type { SeoSettings } from "@/lib/cms";

function sanitizeId(raw: string | undefined, pattern: RegExp): string {
  const trimmed = (raw || "").trim();
  return pattern.test(trimmed) ? trimmed : "";
}

export function AnalyticsAndPixels({ seo }: { seo: SeoSettings }) {
  const ga4Id = sanitizeId(seo.googleAnalyticsId, /^G-[A-Z0-9]+$/i);
  const gtmId = sanitizeId(seo.googleTagManagerId, /^GTM-[A-Z0-9]+$/i);
  const adsId = sanitizeId(seo.googleAdsId, /^AW-[0-9]+$/i);
  const adsLabel = sanitizeId(seo.googleAdsContactLabel, /^[A-Za-z0-9_-]{4,64}$/);
  const metaPixelId = sanitizeId(seo.metaPixelId, /^[0-9]{6,22}$/);
  const tiktokPixelId = sanitizeId(seo.tiktokPixelId, /^[A-Z0-9]{6,32}$/i);

  const primaryGtagId = ga4Id || adsId;

  return (
    <>
      {/* Google Tag Manager (GTM) */}
      {gtmId && (
        <Script id="anmuar-gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}

      {/* Google Analytics 4 + Google Ads (gtag.js) */}
      {primaryGtagId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${primaryGtagId}`}
            strategy="afterInteractive"
          />
          <Script id="anmuar-gtag-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
${ga4Id ? `gtag('config', '${ga4Id}', { anonymize_ip: true });` : ""}
${adsId ? `gtag('config', '${adsId}');` : ""}
window.__ANMUAR_ADS__ = { googleAdsId: '${adsId}', googleAdsContactLabel: '${adsLabel}' };`}
          </Script>
        </>
      )}

      {/* Meta Pixel (Instagram / Facebook Ads) */}
      {metaPixelId && (
        <Script id="anmuar-meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`}
        </Script>
      )}

      {/* TikTok Pixel */}
      {tiktokPixelId && (
        <Script id="anmuar-tiktok-pixel" strategy="afterInteractive">
          {`!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=i;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${tiktokPixelId}');ttq.page();}(window,document,'ttq');`}
        </Script>
      )}
    </>
  );
}
