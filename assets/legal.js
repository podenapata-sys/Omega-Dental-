/* Omega Dental — shared legal layer: footer legal links, medical-disclaimer line,
   cookie-consent banner, and third-party (Disqus) gating. Works with BOTH i18n systems
   (index/book use data-i18n; other pages use data-en/data-bn) by setting text directly
   and re-translating on the language toggle. */
(function () {
  "use strict";

  // Path prefix so links work from root pages and nested (services/blog/gallery) pages.
  var p = location.pathname;
  var PRE = /\/(services|blog|gallery)\//.test(p) ? "../" : "";

  var STR = {
    privacy:  { en: "Privacy Policy",     bn: "প্রাইভেসি পলিসি" },
    terms:    { en: "Terms of Use",       bn: "ব্যবহারের শর্তাবলি" },
    disc:     { en: "Medical Disclaimer", bn: "মেডিক্যাল ডিসক্লেইমার" },
    discline: {
      en: "This website is for general information only and is not medical advice. Always consult a qualified dentist.",
      bn: "এই ওয়েবসাইটটি শুধুমাত্র সাধারণ তথ্যের জন্য, এটি চিকিৎসা পরামর্শ নয়। সব সময় একজন যোগ্য দন্তচিকিৎসকের পরামর্শ নিন।"
    },
    cookie: {
      en: "We use cookies and third-party services (Google Maps, WhatsApp, comments) to run this site and improve your experience.",
      bn: "এই সাইট চালাতে ও আপনার অভিজ্ঞতা উন্নত করতে আমরা কুকি ও তৃতীয় পক্ষের সেবা (গুগল ম্যাপ, হোয়াটসঅ্যাপ, কমেন্ট) ব্যবহার করি।"
    },
    accept:  { en: "Accept",  bn: "সম্মত" },
    decline: { en: "Decline", bn: "না" },
    learn:   { en: "Learn more", bn: "আরও জানুন" },
    creditBy:  { en: "Website & clinic system by", bn: "ওয়েবসাইট ও ক্লিনিক সিস্টেম তৈরি করেছে" },
    creditAsk: { en: "Future Stack Solutions — want one for your clinic?", bn: "Future Stack Solutions — আপনার ক্লিনিকের জন্যও চাইলে" },
    creditWa:  { en: "WhatsApp us", bn: "WhatsApp করুন" }
  };

  /* Developer credit: the web developer's own WhatsApp, not the clinic's. Every clinic
     contact button on the site still goes to the clinic's number. */
  var CREDIT_WA = "https://wa.me/8801632932249?text=";
  var CREDIT_HREF = {
    en: CREDIT_WA + encodeURIComponent("Hi, I saw the Omega Dental website. I'd like a website and clinic system like this for my clinic."),
    bn: CREDIT_WA + encodeURIComponent("আসসালামু আলাইকুম, Omega Dental-এর ওয়েবসাইট দেখে যোগাযোগ করছি। আমার ক্লিনিকের জন্য এমন একটা ওয়েবসাইট ও সিস্টেম চাই।")
  };
  var WA_ICON = '<svg class="foot-credit-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.52 0-3.01-.41-4.31-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.24-8.24s8.24 3.7 8.24 8.24-3.7 8.25-8.24 8.25zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.16 1.75 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg>';

  function lang() {
    return (document.documentElement.getAttribute("data-lang") === "bn") ? "bn" : "en";
  }

  /* ---------- Footer legal bar + disclaimer line ---------- */
  function buildFooter() {
    document.querySelectorAll(".footer").forEach(function (f) {
      if (f.querySelector(".foot-legal")) return;
      var bar = document.createElement("div");
      bar.className = "foot-legal";
      bar.innerHTML =
        '<div class="foot-legal-links">' +
          '<a href="' + PRE + 'privacy-policy.html" data-lg="privacy"></a><span>·</span>' +
          '<a href="' + PRE + 'terms.html" data-lg="terms"></a><span>·</span>' +
          '<a href="' + PRE + 'medical-disclaimer.html" data-lg="disc"></a>' +
        '</div>' +
        '<p class="foot-disc" data-lg="discline"></p>';
      var bottom = f.querySelector(".foot-bottom");
      if (bottom) bottom.parentNode.insertBefore(bar, bottom);
      else f.appendChild(bar);
    });
  }

  /* ---------- Developer credit, the last line of every footer ---------- */
  // Translated text sits in its own spans, never on the link, so translate() cannot wipe the icon.
  function buildCredit() {
    document.querySelectorAll(".footer").forEach(function (f) {
      if (f.querySelector(".foot-credit")) return;
      var box = document.createElement("div");
      box.className = "container";
      box.innerHTML =
        '<p class="foot-credit"><span data-lg="creditBy"></span> ' +
          '<a data-lg-href="credit" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Future Stack Solutions">' +
            '<span data-lg="creditAsk"></span> ' + WA_ICON + '<span data-lg="creditWa"></span>' +
          '</a></p>';
      f.appendChild(box);
    });
  }

  /* ---------- Cookie consent ---------- */
  function consent() { try { return localStorage.getItem("omega_consent"); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem("omega_consent", v); } catch (e) {} }

  function buildBanner() {
    if (consent()) { if (consent() === "granted") loadGated(); return; }
    var b = document.createElement("div");
    b.className = "cookie-banner";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Cookie notice");
    b.innerHTML =
      '<p class="cookie-txt"><span data-lg="cookie"></span> ' +
        '<a href="' + PRE + 'privacy-policy.html" data-lg="learn"></a></p>' +
      '<div class="cookie-btns">' +
        '<button type="button" class="cookie-decline" data-lg="decline"></button>' +
        '<button type="button" class="cookie-accept" data-lg="accept"></button>' +
      '</div>';
    document.body.appendChild(b);
    b.querySelector(".cookie-accept").addEventListener("click", function () {
      setConsent("granted"); b.remove(); loadGated();
    });
    b.querySelector(".cookie-decline").addEventListener("click", function () {
      setConsent("denied"); b.remove();
    });
    translate();
  }

  // Load consent-gated third parties (currently Disqus on the gallery).
  function loadGated() { if (typeof window.__loadDisqus === "function") window.__loadDisqus(); }

  /* ---------- Translation (both i18n systems) ---------- */
  function translate() {
    var l = lang();
    document.querySelectorAll("[data-lg]").forEach(function (el) {
      var s = STR[el.getAttribute("data-lg")];
      if (s) el.textContent = s[l];
    });
    document.querySelectorAll('[data-lg-href="credit"]').forEach(function (a) {
      a.setAttribute("href", CREDIT_HREF[l]);
    });
  }

  function init() {
    buildFooter();
    buildCredit();
    loadGated();       // no cookie banner — load consent-gated third parties (Disqus) directly
    translate();

    /* Watch data-lang instead of listening for a click on the toggle.
       The click listener only caught one of the two ways the language changes. The other
       is a returning visitor whose choice is restored from localStorage: the page loads
       with the document's default language in the markup, this file translates to that,
       and THEN app.js applies the stored language to everything carrying data-i18n. The
       [data-lg] elements here are not data-i18n, so they were left behind — the footer's
       Privacy Policy, Terms and Medical Disclaimer links, and the disclaimer sentence,
       stayed in the wrong language on an otherwise correctly translated page.
       Observing the attribute catches every path: restored preference, a click, or a
       language set by anything added later. */
    var obs = new MutationObserver(translate);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });

    /* Belt and braces for the load-order race itself: app.js may set data-lang in the
       same tick this file runs, before the observer is attached. */
    setTimeout(translate, 0);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
