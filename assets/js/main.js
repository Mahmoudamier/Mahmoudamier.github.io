/* --------------------------------------------------------------------------
   Mahmoud Amier — personal website
   Handles: language (EN/AR + RTL), theme (light/dark), project rendering,
            mobile navigation, scroll states, reveal animations, footer year.
   No dependencies. Runs on any static host (GitHub Pages, Netlify, etc.).
   -------------------------------------------------------------------------- */
(function () {
  "use strict";

  var root = document.documentElement;
  var I18N = window.SITE_I18N || {};
  var CONFIG = window.SITE_CONFIG || {};
  var PROJECTS = window.SITE_PROJECTS || { designed: [], built: [] };
  var CERTS = window.SITE_CERTS || [];

  var THEME_COLORS = { light: "#F7F4EE", dark: "#161513" };
  var ICON_EXTERNAL =
    '<svg class="icon-external" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
  var ICON_IMAGE =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-4.5-4.5L7 20"/></svg>';

  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var themeToggle = document.getElementById("theme-toggle");
  var langButtons = Array.prototype.slice.call(document.querySelectorAll(".lang-btn"));
  var menuToggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var header = document.querySelector(".site-header");
  var motionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  var revealObserver = null;
  var galleryRendered = false;
  var certsRendered = false;

  /* ------------------------------------------------------------------ utils */
  function getByPath(obj, path) {
    return path.split(".").reduce(function (acc, part) {
      return acc == null ? undefined : acc[part];
    }, obj);
  }

  function currentLang() {
    return root.lang === "en" ? "en" : "ar"; // Arabic is the default
  }

  function dict() {
    return I18N[currentLang()] || I18N.ar || I18N.en || {};
  }

  function pick(value, lang) {
    if (!value) return "";
    if (typeof value === "string") return value;
    return value[lang] || value.ar || value.en || "";
  }

  function pad(number) {
    return number < 10 ? "0" + number : String(number);
  }

  /* --------------------------------------------------- config-driven links */
  function applyConfig() {
    ["github", "behance", "linkedin", "whatsapp", "telegram"].forEach(function (key) {
      if (!CONFIG[key]) return;
      document.querySelectorAll('[data-social="' + key + '"]').forEach(function (link) {
        link.href = CONFIG[key];
      });
    });

    if (CONFIG.email) {
      var emailLink = document.getElementById("email-link");
      var emailValue = document.getElementById("email-value");
      if (emailLink) emailLink.href = "mailto:" + CONFIG.email;
      if (emailValue) emailValue.textContent = CONFIG.email;
    }
  }

  /* ------------------------------------------------------------- rendering */
  function renderList(key, items, d) {
    var list = document.getElementById(key + "-list");
    var count = document.getElementById(key + "-count");
    if (!list) return;

    var lang = currentLang();
    var newTab = (d.a11y && d.a11y.opensNewTab) || "";
    var fragment = document.createDocumentFragment();

    items.forEach(function (item, index) {
      var li = document.createElement("li");
      li.className = "project-item";

      var link = document.createElement("a");
      link.className = "project-link";
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      var idx = document.createElement("span");
      idx.className = "project-index";
      idx.setAttribute("aria-hidden", "true");
      idx.textContent = pad(index + 1);

      var main = document.createElement("span");
      main.className = "project-main";

      var title = document.createElement("span");
      title.className = "project-title";
      title.textContent = pick(item.title, lang);

      var desc = document.createElement("span");
      desc.className = "project-desc";
      desc.textContent = pick(item.description, lang);

      main.appendChild(title);
      main.appendChild(desc);

      var category = document.createElement("span");
      category.className = "project-cat";
      category.textContent = pick(item.category, lang);

      var arrow = document.createElement("span");
      arrow.className = "project-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.innerHTML = ICON_EXTERNAL;

      var sr = document.createElement("span");
      sr.className = "sr-only";
      sr.textContent = " (" + newTab + ")";

      link.appendChild(idx);
      link.appendChild(main);
      link.appendChild(category);
      link.appendChild(arrow);
      link.appendChild(sr);
      li.appendChild(link);
      fragment.appendChild(li);
    });

    list.textContent = "";
    list.appendChild(fragment);

    if (count) {
      var template = (d.work && d.work.count) || "{n}";
      count.textContent = template.replace("{n}", items.length);
    }
  }

  var builtFilter = "app";
  var designedFilter = "mobile";

  function renderProjects(d) {
    renderGallery("designed", (PROJECTS.designed || []).filter(function (item) { return item.type === designedFilter; }), d);
    renderList("built", (PROJECTS.built || []).filter(function (item) { return item.type === builtFilter; }), d);
  }

  function initDesignedFilters() {
    var buttons = document.querySelectorAll("[data-designed-filter]");
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.dataset.designedFilter === designedFilter) return;
        designedFilter = btn.dataset.designedFilter;
        buttons.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        renderProjects(dict());
      });
    });
  }

  function initBuiltFilters() {
    var buttons = document.querySelectorAll("[data-built-filter]");
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.dataset.builtFilter === builtFilter) return;
        builtFilter = btn.dataset.builtFilter;
        buttons.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        renderProjects(dict());
      });
    });
  }

  function observeReveal(el) {
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add("is-visible");
  }

  /* Thumbnail gallery for the Behance (designed) projects.
     Each card is one link: cover image + title + description all open the
     project page in a new tab. If a cover fails to load, a clean fallback
     takes its place without changing the card height. */
  function renderGallery(key, items, d) {
    var list = document.getElementById(key + "-list");
    var count = document.getElementById(key + "-count");
    if (!list) return;

    var lang = currentLang();
    var newTab = (d.a11y && d.a11y.opensNewTab) || "";
    var work = d.work || {};
    var designedCopy = work.designed || {};
    var viewLabel = designedCopy.view || "View project";
    var fallbackLabel = designedCopy.fallback || "";
    var animate = !galleryRendered;
    var fragment = document.createDocumentFragment();
    var cards = [];

    items.forEach(function (item, index) {
      var li = document.createElement("li");
      li.className = "project-item";

      var link = document.createElement("a");
      link.className = animate ? "project-card reveal" : "project-card";
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      var thumb = document.createElement("span");
      thumb.className = "project-thumb";

      if (item.image) {
        var img = document.createElement("img");
        img.src = item.image;
        img.width = 800;
        img.height = 500;
        img.loading = "lazy";
        img.decoding = "async";
        img.alt = "";
        img.addEventListener("load", function () {
          thumb.classList.add("is-loaded");
        });
        img.addEventListener("error", function () {
          thumb.classList.add("is-missing");
        });
        thumb.appendChild(img);
        if (img.complete) {
          if (img.naturalWidth > 0) thumb.classList.add("is-loaded");
          else thumb.classList.add("is-missing");
        }
      } else {
        thumb.classList.add("is-missing");
      }

      var fallback = document.createElement("span");
      fallback.className = "project-thumb-fallback";
      fallback.setAttribute("aria-hidden", "true");
      fallback.innerHTML = ICON_IMAGE;
      var fallbackText = document.createElement("span");
      fallbackText.textContent = fallbackLabel;
      fallback.appendChild(fallbackText);
      thumb.appendChild(fallback);

      var body = document.createElement("span");
      body.className = "project-card-body";

      var meta = document.createElement("span");
      meta.className = "project-card-meta";

      var idx = document.createElement("span");
      idx.className = "project-index";
      idx.setAttribute("aria-hidden", "true");
      idx.textContent = pad(index + 1);

      var category = document.createElement("span");
      category.className = "project-cat";
      category.textContent = pick(item.category, lang);

      meta.appendChild(idx);
      meta.appendChild(category);

      var title = document.createElement("span");
      title.className = "project-title";
      title.textContent = pick(item.title, lang);

      var desc = document.createElement("span");
      desc.className = "project-desc";
      desc.textContent = pick(item.description, lang);

      var cta = document.createElement("span");
      cta.className = "project-card-cta";
      var ctaText = document.createElement("span");
      ctaText.textContent = viewLabel;
      cta.appendChild(ctaText);
      cta.insertAdjacentHTML("beforeend", ICON_EXTERNAL);

      var sr = document.createElement("span");
      sr.className = "sr-only";
      sr.textContent = " (" + newTab + ")";

      body.appendChild(meta);
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(cta);

      link.appendChild(thumb);
      link.appendChild(body);
      link.appendChild(sr);
      li.appendChild(link);
      fragment.appendChild(li);
      cards.push(link);
    });

    list.textContent = "";
    list.appendChild(fragment);
    galleryRendered = true;

    cards.forEach(function (card) {
      if (animate) observeReveal(card);
      else card.classList.add("is-visible");
    });

    if (count) {
      var template = work.count || "{n}";
      count.textContent = template.replace("{n}", items.length);
    }
  }

  /* Certifications grid. Each card shows the certificate image with the
     title (and issuer + date, when shown on the certificate) directly below. */
  function renderCerts(d) {
    var list = document.getElementById("certs-list");
    if (!list || !CERTS.length) return;

    var lang = currentLang();
    var animate = !certsRendered;
    var fragment = document.createDocumentFragment();
    var cards = [];
    var openLabel = (d.certs && d.certs.open) || "View certificate";

    CERTS.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "cert-item";

      var card = document.createElement("article");
      card.className = animate ? "cert-card reveal" : "cert-card";

      var titleText = pick(item.title, lang);

      // The certificate frame is a button: clicking it opens the lightbox.
      var thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = "cert-thumb";
      thumb.setAttribute("aria-haspopup", "dialog");
      thumb.setAttribute("aria-label", openLabel + ": " + titleText);
      if (item.image) {
        var img = document.createElement("img");
        img.src = item.image;
        img.loading = "lazy";
        img.decoding = "async";
        img.alt = "";
        thumb.appendChild(img);
      }
      thumb.addEventListener("click", function () {
        openLightbox(item.image, titleText);
      });
      card.appendChild(thumb);

      var body = document.createElement("div");
      body.className = "cert-body";

      var title = document.createElement("h3");
      title.className = "cert-title";
      title.textContent = titleText;
      body.appendChild(title);

      var metaParts = [];
      if (item.issuer) metaParts.push(pick(item.issuer, lang));
      if (item.date) metaParts.push(pick(item.date, lang));
      if (metaParts.length) {
        var meta = document.createElement("p");
        meta.className = "cert-meta";
        meta.textContent = metaParts.join(" · ");
        body.appendChild(meta);
      }

      card.appendChild(body);
      li.appendChild(card);
      fragment.appendChild(li);
      cards.push(card);
    });

    list.textContent = "";
    list.appendChild(fragment);
    certsRendered = true;

    cards.forEach(function (card) {
      if (animate) observeReveal(card);
      else card.classList.add("is-visible");
    });
  }

  /* ----------------------------------------------------------- theme logic */
  function storedTheme() {
    try {
      var value = localStorage.getItem("ma-theme");
      return value === "light" || value === "dark" ? value : null;
    } catch (err) {
      return null;
    }
  }

  function defaultTheme() {
    return "dark"; // dark is the default; a saved choice always wins
  }

  function syncThemeLabel(d) {
    if (!themeToggle) return;
    var isDark = root.getAttribute("data-theme") === "dark";
    var label = d.a11y ? (isDark ? d.a11y.toLight : d.a11y.toDark) : "";
    if (label) {
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
    }
  }

  function applyTheme(theme, persist) {
    theme = theme === "dark" ? "dark" : "light";

    // Cross-fade every colour on the page for a moment when the visitor
    // toggles the theme (skipped for reduced-motion users).
    if (persist && !(motionQuery && motionQuery.matches)) {
      root.classList.add("theme-transition");
      window.clearTimeout(applyTheme.timer);
      applyTheme.timer = window.setTimeout(function () {
        root.classList.remove("theme-transition");
      }, 480);
    }

    root.setAttribute("data-theme", theme);
    if (themeMeta) themeMeta.setAttribute("content", THEME_COLORS[theme]);
    syncThemeLabel(dict());
    if (persist) {
      try {
        localStorage.setItem("ma-theme", theme);
      } catch (err) {
        /* storage may be unavailable (private mode) — theme still applies */
      }
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  /* -------------------------------------------------------- language logic */
  function syncMenuLabel(d) {
    if (!menuToggle) return;
    var open = menuToggle.getAttribute("aria-expanded") === "true";
    var label = open
      ? (d.a11y && d.a11y.closeMenu) || "Close menu"
      : (d.a11y && d.a11y.openMenu) || "Open menu";
    menuToggle.setAttribute("aria-label", label);
    menuToggle.setAttribute("title", label);
  }

  function applyLanguage(lang, persist) {
    lang = lang === "en" ? "en" : "ar"; // Arabic is the default
    var d = I18N[lang] || I18N.ar || I18N.en || {};

    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = getByPath(d, el.getAttribute("data-i18n"));
      if (typeof value === "string") el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var value = getByPath(d, el.getAttribute("data-i18n-html"));
      if (typeof value === "string") el.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      var value = getByPath(d, el.getAttribute("data-i18n-aria-label"));
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var value = getByPath(d, el.getAttribute("data-i18n-alt"));
      if (typeof value === "string") el.setAttribute("alt", value);
    });

    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      var value = getByPath(d, el.getAttribute("data-i18n-content"));
      if (typeof value === "string") el.setAttribute("content", value);
    });

    if (d.meta && d.meta.title) document.title = d.meta.title;

    var alternateLocale = document.querySelector('meta[property="og:locale:alternate"]');
    if (alternateLocale) alternateLocale.setAttribute("content", lang === "ar" ? "en_US" : "ar_EG");

    langButtons.forEach(function (button) {
      var active = button.getAttribute("data-lang") === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    syncThemeLabel(d);
    syncMenuLabel(d);
    renderProjects(d);
    renderCerts(d);
    updateProgress();

    if (persist) {
      try {
        localStorage.setItem("ma-lang", lang);
      } catch (err) {
        /* ignore */
      }
    }
  }

  var langSwitching = false;

  langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var lang = button.getAttribute("data-lang") === "en" ? "en" : "ar";
      if (lang === currentLang() || langSwitching) return;

      // Reduced motion: swap instantly with no fade.
      if (motionQuery && motionQuery.matches) {
        applyLanguage(lang, true);
        return;
      }

      // Fade the page out, swap the language while it is invisible, then let
      // it ease back in so the text reflow never reads as a layout jump.
      langSwitching = true;
      root.classList.add("lang-switching");
      window.setTimeout(function () {
        applyLanguage(lang, true);
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            root.classList.remove("lang-switching");
            langSwitching = false;
          });
        });
      }, 170);
    });
  });

  /* ---------------------------------------------------------- mobile menu */
  function setMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    mobileNav.classList.toggle("is-open", open);
    syncMenuLabel(dict());
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (menuToggle.getAttribute("aria-expanded") !== "true") return;
      if (mobileNav.contains(event.target) || menuToggle.contains(event.target)) return;
      setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 880 && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });
  }

  /* --------------------------------------------------- certificate lightbox */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  var lightboxTimer = 0;
  var lightboxLastFocus = null;

  function lightboxIsOpen() {
    return Boolean(lightbox && !lightbox.hidden);
  }

  function setPageInert(on) {
    [header, document.getElementById("main"), document.querySelector(".site-footer"), toTop].forEach(
      function (el) {
        if (el && "inert" in el) el.inert = on;
      }
    );
  }

  function openLightbox(src, title) {
    if (!lightbox || !lightboxImg || !src) return;
    window.clearTimeout(lightboxTimer);
    lightboxLastFocus = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = title || "";
    if (lightboxCaption) lightboxCaption.textContent = title || "";
    lightbox.hidden = false;
    root.classList.add("lightbox-open");
    setPageInert(true);
    // Two frames so the opening fade/scale transition runs from its start state.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        lightbox.classList.add("is-open");
      });
    });
    if (lightboxClose) lightboxClose.focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove("is-open");
    root.classList.remove("lightbox-open");
    setPageInert(false);
    var finish = function () {
      lightbox.hidden = true;
      lightboxImg.removeAttribute("src");
      lightboxImg.alt = "";
      if (lightboxCaption) lightboxCaption.textContent = "";
    };
    window.clearTimeout(lightboxTimer);
    if (motionQuery && motionQuery.matches) finish();
    else lightboxTimer = window.setTimeout(finish, 230);
    if (lightboxLastFocus && lightboxLastFocus.focus) {
      lightboxLastFocus.focus({ preventScroll: true });
    }
    lightboxLastFocus = null;
  }

  if (lightbox) {
    // Backdrop click (anywhere outside the certificate) or the close button.
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
      else if (event.target.closest && event.target.closest(".lightbox-close")) closeLightbox();
    });

    document.addEventListener("keydown", function (event) {
      if (!lightboxIsOpen()) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "Tab" && lightboxClose) {
        // Only one focusable control inside the dialog: keep focus on it.
        event.preventDefault();
        lightboxClose.focus();
      }
    });
  }

  /* ------------------------------------------------------- floating to-top */
  var toTop = document.getElementById("to-top");

  function syncToTop() {
    if (!toTop) return;
    var y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    toTop.classList.toggle("is-visible", y > 520);
  }

  if (toTop) {
    toTop.addEventListener("click", function () {
      var reduce = Boolean(motionQuery && motionQuery.matches);
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  /* -------------------------------------------------------- header + scroll */
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    syncToTop();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------- reading progress */
  var progressBar = document.getElementById("scroll-progress-bar");
  var progressPending = false;

  function updateProgress() {
    progressPending = false;
    if (!progressBar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var y = window.scrollY || window.pageYOffset || doc.scrollTop || 0;
    var value = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
    progressBar.style.transform = "scaleX(" + value.toFixed(4) + ")";
  }

  function queueProgress() {
    if (progressPending) return;
    progressPending = true;
    requestAnimationFrame(updateProgress);
  }

  window.addEventListener("scroll", queueProgress, { passive: true });
  window.addEventListener("resize", queueProgress, { passive: true });
  window.addEventListener("load", queueProgress);

  /* ------------------------------------------------------ reveal on scroll */
  var reduceMotion = Boolean(motionQuery && motionQuery.matches);
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    // Arm the reveal styles only after the observer exists, so content is never
    // left hidden if scripts fail to load.
    root.classList.add("reveal-ready");
    revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* --------------------------------------------------------- active nav link */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".site-nav a[href^='#']")
  );
  var navSections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && navSections.length) {
    // Track every section currently crossing the middle band of the viewport.
    // Keeping a set means the highlight clears correctly when no section is in
    // view (for example, back at the hero).
    var activeSections = {};
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) activeSections[entry.target.id] = true;
          else delete activeSections[entry.target.id];
        });

        var currentId = null;
        for (var i = 0; i < navSections.length; i++) {
          if (activeSections[navSections[i].id]) {
            currentId = navSections[i].id;
            break;
          }
        }

        navLinks.forEach(function (link) {
          var active = currentId !== null && link.getAttribute("href") === "#" + currentId;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    navSections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------------------------------------------------------- custom cursor */
  /* A minimal Figma-style arrow pointer. Only runs on devices with a precise
     hover pointer (mouse/trackpad); touch devices keep the native cursor and
     never see it. The pointer is decorative, ignores pointer events, and is
     moved with GPU-friendly transforms (one write per frame, batched with
     requestAnimationFrame). Hover and press feedback are pure CSS scale
     transforms on the inner SVG, anchored at the arrow tip. */
  var cursor = null;
  var finePointerQuery = window.matchMedia
    ? window.matchMedia("(hover: hover) and (pointer: fine)")
    : null;

  function cursorSetHover(on) {
    if (!cursor || cursor.hover === on) return;
    cursor.hover = on;
    cursor.root.classList.toggle("is-hover", on);
  }

  function cursorStateFor(el) {
    if (!el || !el.closest) return false;
    return Boolean(
      el.closest(
        '.project-card, .cert-card, a[href], button, [role="button"], input, select, textarea, summary'
      )
    );
  }

  function cursorApply() {
    if (!cursor || !cursor.pending) return;
    cursor.pending = false;
    cursor.root.style.transform =
      "translate3d(" + cursor.x + "px," + cursor.y + "px,0)";
  }

  function cursorOnMove(event) {
    if (!cursor || !cursor.enabled || event.pointerType === "touch") return;
    cursor.x = event.clientX;
    cursor.y = event.clientY;
    if (!cursor.visible) {
      cursor.visible = true;
      cursor.root.classList.add("is-visible");
    }
    cursorSetHover(cursorStateFor(event.target));
    if (!cursor.pending) {
      cursor.pending = true;
      cursor.raf = requestAnimationFrame(cursorApply);
    }
  }

  function cursorDown(event) {
    if (!cursor || !cursor.enabled) return;
    if (event && event.pointerType === "touch") return;
    cursor.root.classList.add("is-down");
  }

  function cursorUp() {
    if (cursor && cursor.enabled) cursor.root.classList.remove("is-down");
  }

  function cursorHide() {
    if (!cursor) return;
    cursor.visible = false;
    cursor.root.classList.remove("is-visible", "is-down", "is-hover");
    cursor.hover = false;
  }

  function cursorSetEnabled(on) {
    if (!cursor) return;
    cursor.enabled = Boolean(on);
    root.classList.toggle("has-cursor", cursor.enabled);
    if (!cursor.enabled) {
      cursorHide();
      if (cursor.raf) {
        cancelAnimationFrame(cursor.raf);
        cursor.raf = 0;
        cursor.pending = false;
      }
    }
  }

  function initCursor() {
    if (cursor || !finePointerQuery || !finePointerQuery.matches) return;

    var el = document.createElement("div");
    el.className = "cursor";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<svg class="cursor-arrow" viewBox="0 0 24 24" width="28" height="28" focusable="false">' +
      '<path d="M3.2 2.6 3.2 21.1 8.3 16.4 11.4 22.9 14.7 21.3 11.6 14.9 18.6 14.3Z"/>' +
      "</svg>";
    document.body.appendChild(el);

    cursor = {
      root: el,
      enabled: false,
      visible: false,
      hover: false,
      pending: false,
      x: -100,
      y: -100,
      raf: 0
    };

    window.addEventListener("pointermove", cursorOnMove, { passive: true });
    window.addEventListener("pointerdown", cursorDown, { passive: true });
    window.addEventListener("pointerup", cursorUp, { passive: true });
    window.addEventListener("pointercancel", cursorUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", cursorHide);
    window.addEventListener("blur", cursorHide);

    if (finePointerQuery.addEventListener) {
      finePointerQuery.addEventListener("change", function () {
        cursorSetEnabled(finePointerQuery.matches);
      });
    }

    cursorSetEnabled(true);
  }

  /* --------------------------------------------------------- card hover glow */
  /* A soft radial highlight follows the pointer inside cards. The pointer
     coordinates are captured on move and turned into --glow-x / --glow-y at
     most once per frame (layout read + style write both inside rAF). The
     gradient and its fade live in CSS; touch devices never trigger it. */
  var glowCard = null;
  var glowX = 0;
  var glowY = 0;
  var glowPending = false;

  function glowApply() {
    glowPending = false;
    if (!glowCard) return;
    var rect = glowCard.getBoundingClientRect();
    glowCard.style.setProperty("--glow-x", (glowX - rect.left).toFixed(1) + "px");
    glowCard.style.setProperty("--glow-y", (glowY - rect.top).toFixed(1) + "px");
  }

  function glowOnMove(event) {
    if (!finePointerQuery || !finePointerQuery.matches) return;
    if (event.pointerType === "touch") return;
    glowCard =
      event.target && event.target.closest
        ? event.target.closest(".focus-card, .cert-card, .project-card")
        : null;
    if (!glowCard) return;
    glowX = event.clientX;
    glowY = event.clientY;
    if (!glowPending) {
      glowPending = true;
      requestAnimationFrame(glowApply);
    }
  }

  window.addEventListener("pointermove", glowOnMove, { passive: true });

  /* -------------------------------------------------------------- footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------- init */
  initBuiltFilters();
  initDesignedFilters();
  applyConfig();
  applyTheme(storedTheme() || root.getAttribute("data-theme") || defaultTheme(), false);
  applyLanguage(currentLang(), false);
  initCursor();
  updateProgress();
})();
