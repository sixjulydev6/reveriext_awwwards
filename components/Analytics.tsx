import Script from "next/script";

const GTM_ID = "GTM-TX7WBMSC";
const GA_ID = "G-QEF1ERGG1E";
const CLARITY_ID = "wx180xlm4m";

// Tracking is skipped in local development.
const code = `
if (!/^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(location.hostname)) {
  var load = function (src) {
    var s = document.createElement("script");
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  };
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", "${GA_ID}");
  load("https://www.googletagmanager.com/gtag/js?id=${GA_ID}");
  dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  load("https://www.googletagmanager.com/gtm.js?id=${GTM_ID}");
  window.clarity = window.clarity || function () { (clarity.q = clarity.q || []).push(arguments); };
  load("https://www.clarity.ms/tag/${CLARITY_ID}");
}`;

export default function Analytics() {
  return (
    <Script id="analytics" strategy="afterInteractive">
      {code}
    </Script>
  );
}
