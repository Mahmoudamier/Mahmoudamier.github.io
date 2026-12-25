/* --------------------------------------------------------------------------
   Mahmoud Amier — personal website
   effects.js · Custom cursor and card hover glow (fine pointers only)
   -------------------------------------------------------------------------- */
(function () {
  "use strict";

  var MA = window.MA;
  var root = MA.root;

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
    cursor.root.style.transform = "translate3d(" + cursor.x + "px," + cursor.y + "px,0)";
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
    root.addEventListener("pointerleave", cursorHide);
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

  function init() {
    initCursor();
    window.addEventListener("pointermove", glowOnMove, { passive: true });
  }

  MA.effects = { init: init };
})();
