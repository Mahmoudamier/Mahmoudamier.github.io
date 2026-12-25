/* --------------------------------------------------------------------------
   Mahmoud Amier — personal website
   language.js · EN/AR switch: static copy, metadata, direction and fade
   --------------------------------------------------------------------------
   Text bound with data-i18n* attributes is updated here. Dynamic UI (project
   lists, labels, counts) listens for the "languagechange" event instead.
   -------------------------------------------------------------------------- */
(function () {
  "use strict";

  var MA = window.MA;
  var root = MA.root;
  var langButtons = MA.all(".lang-btn");
  var switching = false;

  /* Each binding maps a data attribute to the DOM property it feeds. */
  var TEXT_BINDINGS = [
    { attr: "data-i18n", prop: "textContent" },
    { attr: "data-i18n-html", prop: "innerHTML" },
    { attr: "data-i18n-aria-label", prop: "aria-label" },
    { attr: "data-i18n-alt", prop: "alt" },
    { attr: "data-i18n-content", prop: "content" }
  ];

  function apply(lang, persist) {
    lang = lang === "en" ? "en" : "ar"; // Arabic is the default
    var d = MA.i18n[lang] || MA.i18n.ar || MA.i18n.en || {};

    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    TEXT_BINDINGS.forEach(function (binding) {
      MA.all("[" + binding.attr + "]").forEach(function (el) {
        var value = MA.getByPath(d, el.getAttribute(binding.attr));
        if (typeof value !== "string") return;
        if (binding.prop === "textContent" || binding.prop === "innerHTML") {
          el[binding.prop] = value;
        } else {
          el.setAttribute(binding.prop, value);
        }
      });
    });

    if (d.meta && d.meta.title) document.title = d.meta.title;

    var alternateLocale = document.querySelector('meta[property="og:locale:alternate"]');
    if (alternateLocale) alternateLocale.setAttribute("content", lang === "ar" ? "en_US" : "ar_EG");

    langButtons.forEach(function (button) {
      var active = button.getAttribute("data-lang") === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Labels, lists, counts and scroll UI react to the language change.
    MA.emit("languagechange", d);

    if (persist) MA.storage.set("ma-lang", lang);
  }

  function init() {
    langButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var lang = button.getAttribute("data-lang") === "en" ? "en" : "ar";
        if (lang === MA.currentLang() || switching) return;

        // Reduced motion: swap instantly with no fade.
        if (MA.reducesMotion()) {
          apply(lang, true);
          return;
        }

        // Fade the page out, swap the language while it is invisible, then let
        // it ease back in so the text reflow never reads as a layout jump.
        switching = true;
        root.classList.add("lang-switching");
        window.setTimeout(function () {
          apply(lang, true);
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              root.classList.remove("lang-switching");
              switching = false;
            });
          });
        }, 170);
      });
    });

    apply(MA.currentLang(), false);
  }

  MA.language = {
    init: init,
    apply: apply
  };
})();
