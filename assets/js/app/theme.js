/* --------------------------------------------------------------------------
   Mahmoud Amier — personal website
   theme.js · Light/dark theme: persistence, meta theme-color and toggle label
   -------------------------------------------------------------------------- */
(function () {
  "use strict";

  var MA = window.MA;
  var root = MA.root;
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var themeToggle = MA.byId("theme-toggle");
  var transitionTimer = 0;

  function storedTheme() {
    var value = MA.storage.get("ma-theme");
    return value === "light" || value === "dark" ? value : null;
  }

  /* The label describes the action the button performs next. */
  function syncLabel(d) {
    if (!themeToggle) return;
    d = d || MA.dict();
    var isDark = root.getAttribute("data-theme") === "dark";
    var a11y = d.a11y || {};
    var label = isDark ? a11y.toLight : a11y.toDark;
    if (label) {
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
    }
  }

  function apply(theme, persist) {
    theme = theme === "dark" ? "dark" : "light";

    // Cross-fade every colour on the page for a moment when the visitor
    // toggles the theme (skipped for reduced-motion users).
    if (persist && !MA.reducesMotion()) {
      root.classList.add("theme-transition");
      window.clearTimeout(transitionTimer);
      transitionTimer = window.setTimeout(function () {
        root.classList.remove("theme-transition");
      }, 480);
    }

    root.setAttribute("data-theme", theme);
    if (themeMeta) themeMeta.setAttribute("content", MA.themeColors[theme]);
    syncLabel(MA.dict());
    if (persist) MA.storage.set("ma-theme", theme);
  }

  function init() {
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(next, true);
      });
    }

    // The button label lives in the translation dictionary.
    MA.on("languagechange", function (d) {
      syncLabel(d);
    });

    apply(storedTheme() || root.getAttribute("data-theme") || "dark", false);
  }

  MA.theme = {
    init: init,
    apply: apply,
    syncLabel: syncLabel
  };
})();
