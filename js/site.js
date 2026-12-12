/* ==========================================================
   Bridge: analytics and ads loader
   Reads js/config.js. Loads nothing unless an ID is filled in.
   ========================================================== */
(function () {
  "use strict";
  const C = window.BRIDGE_CONFIG || {};

  function addScript(src, attrs) {
    const s = document.createElement("script");
    s.async = true;
    s.src = src;
    Object.entries(attrs || {}).forEach(([k, v]) => s.setAttribute(k, v));
    document.head.appendChild(s);
    return s;
  }

  // Google Analytics 4. Page views are sent by hand because Bridge changes pages without reloading.
  const ga = /^G-[A-Z0-9]+$/i.test(C.googleAnalyticsId || "");
  if (ga) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", C.googleAnalyticsId, { send_page_view: false });
    addScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(C.googleAnalyticsId));
  }

  // Cloudflare Web Analytics (no cookies).
  if (C.cloudflareAnalyticsToken) {
    addScript("https://static.cloudflareinsights.com/beacon.min.js", {
      defer: "",
      "data-cf-beacon": JSON.stringify({ token: C.cloudflareAnalyticsToken, spa: true }),
    });
  }

  let adsLoaded = false;
  const adsOn = /^ca-pub-\d+$/.test(C.adsenseClient || "") && /^\d+$/.test(C.adsenseHomeSlot || "");

  window.BridgeSite = {
    pageView() {
      if (!ga) return;
      window.gtag("event", "page_view", {
        page_location: location.href,
        page_path: location.pathname + location.hash,
        page_title: document.title,
      });
    },
    event(name, params) {
      if (ga) window.gtag("event", name, params || {});
    },
    // Called by the home page only. Fills the slot below "Just added".
    homeAd(el) {
      if (!el || !adsOn) return;
      if (!adsLoaded) {
        addScript("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(C.adsenseClient), { crossorigin: "anonymous" });
        adsLoaded = true;
      }
      el.innerHTML = '<div class="ad-label">Advertisement</div>' +
        '<ins class="adsbygoogle" style="display:block" data-ad-client="' + C.adsenseClient +
        '" data-ad-slot="' + C.adsenseHomeSlot + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      el.hidden = false;
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* ad blocker */ }
    },
    contactEmail: C.contactEmail || "zobiuwo@gmail.com",
  };
})();
