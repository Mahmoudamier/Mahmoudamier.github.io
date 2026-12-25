/* --------------------------------------------------------------------------
   Mahmoud Amier — personal website
   ui.js · Mobile menu, certificate lightbox, scroll UI, reveal, active nav
   --------------------------------------------------------------------------
   init() runs before any cards are rendered, so the reveal observer is ready
   when render.js creates the first gallery and certificate cards.
   -------------------------------------------------------------------------- */
(function () {
  "use strict";

  var MA = window.MA;
  var root = MA.root;

  var menuToggle = MA.byId("menu-toggle");
  var mobileNav = MA.byId("mobile-nav");
  var header = document.querySelector(".site-header");
  var toTop = MA.byId("to-top");
  var progressBar = MA.byId("scroll-progress-bar");

  var lightbox = MA.byId("lightbox");
  var lightboxImg = MA.byId("lightbox-img");
  var lightboxCaption = MA.byId("lightbox-caption");
  var lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  var lightboxTimer = 0;
  var lightboxLastFocus = null;

  var revealObserver = null;
  var progressPending = false;

  /* ----------------------------------------------------------- mobile menu */
  function syncMenuLabel(d) {
    if (!menuToggle) return;
    d = d || MA.dict();
    var open = menuToggle.getAttribute("aria-expanded") === "true";
    var a11y = d.a11y || {};
    var label = open
      ? (a11y.closeMenu || "Close menu")
      : (a11y.openMenu || "Open menu");
    menuToggle.setAttribute("aria-label", label);
    menuToggle.setAttribute("title", label);
  }

  function setMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    mobileNav.classList.toggle("is-open", open);
    syncMenuLabel();
  }

  function initMenu() {
    if (!menuToggle || !mobileNav) return;

    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    MA.all("a", mobileNav).forEach(function (link) {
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

    // Close the panel when the desktop navigation takes over (~900px in CSS).
    window.addEventListener("resize", function () {
      if (window.innerWidth > 880 && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });
  }

  /* --------------------------------------------------- certificate lightbox */
  function lightboxIsOpen() {
    return Boolean(lightbox && !lightbox.hidden);
  }

  function setPageInert(on) {
    [header, MA.byId("main"), document.querySelector(".site-footer"), toTop].forEach(function (el) {
      if (el && "inert" in el) el.inert = on;
    });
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
    if (MA.reducesMotion()) finish();
    else lightboxTimer = window.setTimeout(finish, 230);

    if (lightboxLastFocus && lightboxLastFocus.focus) {
      lightboxLastFocus.focus({ preventScroll: true });
    }
    lightboxLastFocus = null;
  }

  function initLightbox() {
    if (!lightbox) return;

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

  /* ------------------------------------------------------- header + to-top */
  function syncToTop() {
    if (!toTop) return;
    var y = window.scrollY || window.pageYOffset || root.scrollTop || 0;
    toTop.classList.toggle("is-visible", y > 520);
  }

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    syncToTop();
  }

  /* ------------------------------------------------------- reading progress */
  function updateProgress() {
    progressPending = false;
    if (!progressBar) return;
    var max = root.scrollHeight - window.innerHeight;
    var y = window.scrollY || window.pageYOffset || root.scrollTop || 0;
    var value = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
    progressBar.style.transform = "scaleX(" + value.toFixed(4) + ")";
  }

  function queueProgress() {
    if (progressPending) return;
    progressPending = true;
    requestAnimationFrame(updateProgress);
  }

  /* ------------------------------------------------------ reveal on scroll */
  /* If IntersectionObserver is missing or motion is reduced, everything is
     shown immediately and the hidden "reveal-ready" state is never armed. */
  function observeReveal(el) {
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add("is-visible");
  }

  function initReveal() {
    var revealEls = MA.all(".reveal");

    if (MA.reducesMotion() || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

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
  /* Scroll spy: the link whose section crosses the reading line (40% down the
     viewport) is highlighted. At the very bottom of the page the last section
     wins, so Contact stays selected on tall viewports where the contact
     section never reaches the reading line. A single reading line also avoids
     two adjacent sections overlapping a narrow band at their boundary. */
  function initActiveNav() {
    var navLinks = MA.all(".site-nav a[href^='#']");
    var sections = navLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);
    if (!sections.length) return;

    var pending = false;

    function setActive(id) {
      navLinks.forEach(function (link) {
        var active = id !== null && link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    function updateActive() {
      pending = false;
      var y = window.scrollY || window.pageYOffset || root.scrollTop || 0;
      var viewport = window.innerHeight || root.clientHeight;
      var activeId = null;

      if (y + viewport >= root.scrollHeight - 2) {
        activeId = sections[sections.length - 1].id;
      } else {
        var line = viewport * 0.4;
        for (var i = 0; i < sections.length; i++) {
          var rect = sections[i].getBoundingClientRect();
          if (rect.top <= line && rect.bottom > line) {
            activeId = sections[i].id;
            break;
          }
        }
      }

      setActive(activeId);
    }

    function queueActive() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(updateActive);
    }

    window.addEventListener("scroll", queueActive, { passive: true });
    window.addEventListener("resize", queueActive, { passive: true });
    updateActive();

    // Re-measure after a language switch has re-rendered the lists.
    MA.on("languagechange", function () {
      requestAnimationFrame(updateActive);
    });
  }

  function init() {
    initMenu();
    initLightbox();

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: MA.reducesMotion() ? "auto" : "smooth" });
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    window.addEventListener("scroll", queueProgress, { passive: true });
    window.addEventListener("resize", queueProgress, { passive: true });
    window.addEventListener("load", queueProgress);
    updateProgress();

    initReveal();
    initActiveNav();
    syncMenuLabel();

    MA.on("languagechange", function (d) {
      syncMenuLabel(d);
      updateProgress();
    });
  }

  MA.ui = {
    init: init,
    observeReveal: observeReveal,
    openLightbox: openLightbox,
    closeLightbox: closeLightbox,
    updateProgress: updateProgress
  };
})();
