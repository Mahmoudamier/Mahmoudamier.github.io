/* --------------------------------------------------------------------------
   Mahmoud Amier — personal website
   core.js · Shared namespace, data access, DOM/storage helpers and events

   Every behaviour module hangs off window.MA. This file only defines the
   shared foundation; it never touches the page on its own. Load it first.
   -------------------------------------------------------------------------- */
window.MA = (function () {
  "use strict";

  var root = document.documentElement;
  var I18N = window.SITE_I18N || {};
  var listeners = {};

  /* -------------------------------------------------------------- events */
  /* Minimal pub/sub. "languagechange" is emitted after a language switch so
     rendering, labels and scroll UI can update without knowing about i18n. */
  function on(event, handler) {
    if (!listeners[event]) listeners[event] = [];
    listeners[event].push(handler);
  }

  function emit(event, detail) {
    (listeners[event] || []).slice().forEach(function (handler) {
      handler(detail);
    });
  }

  /* ----------------------------------------------------------------- DOM */
  function byId(id) {
    return document.getElementById(id);
  }

  function all(selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  }

  /* ------------------------------------------------------------- data/i18n */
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

  /* ------------------------------------------------------------- storage */
  /* Storage can throw (private mode, blocked cookies), so every access is
     guarded. A failed read behaves like "nothing stored". */
  var storage = {
    get: function (key) {
      try {
        return window.localStorage.getItem(key);
      } catch (err) {
        return null;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, value);
        return true;
      } catch (err) {
        return false;
      }
    }
  };

  /* --------------------------------------------------------------- motion */
  var motionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  function reducesMotion() {
    return Boolean(motionQuery && motionQuery.matches);
  }

  return {
    root: root,
    i18n: I18N,
    config: window.SITE_CONFIG || {},
    projects: window.SITE_PROJECTS || { designed: [], built: [] },
    certs: window.SITE_CERTS || [],
    themeColors: { light: "#F7F4EE", dark: "#161513" },

    on: on,
    emit: emit,
    byId: byId,
    all: all,
    getByPath: getByPath,
    currentLang: currentLang,
    dict: dict,
    pick: pick,
    pad: pad,
    storage: storage,
    reducesMotion: reducesMotion
  };
})();
