/* --------------------------------------------------------------------------
   Mahmoud Amier — personal website
   render.js · Config-driven links, projects (built + designed) and certificates
   --------------------------------------------------------------------------
   Lists are rebuilt whenever the language changes ("languagechange" from
   language.js) or a project filter is clicked. The first render animates
   cards with the reveal observer from ui.js; later renders show them at once.
   -------------------------------------------------------------------------- */
(function () {
  "use strict";

  var MA = window.MA;
  var PROJECTS = MA.projects;
  var CERTS = MA.certs;
  var CONFIG = MA.config;

  var ICON_EXTERNAL =
    '<svg class="icon-external" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';

  var ICON_IMAGE =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-4.5-4.5L7 20"/></svg>';

  var designedFilter = "mobile";
  var builtFilter = "app";
  var galleryRendered = false;
  var certsRendered = false;

  /* --------------------------------------------------- config-driven links */
  function applyConfig() {
    ["github", "behance", "linkedin", "whatsapp", "telegram"].forEach(function (key) {
      if (!CONFIG[key]) return;
      MA.all('[data-social="' + key + '"]').forEach(function (link) {
        link.href = CONFIG[key];
      });
    });

    if (CONFIG.email) {
      var emailLink = MA.byId("email-link");
      var emailValue = MA.byId("email-value");
      if (emailLink) emailLink.href = "mailto:" + CONFIG.email;
      if (emailValue) emailValue.textContent = CONFIG.email;
    }
  }

  /* ------------------------------------------------------------ empty state */
  function emptyState(d) {
    var li = document.createElement("li");
    li.className = "empty-state";
    li.textContent = (d.work && d.work.empty) || "No projects in this category yet.";
    return li;
  }

  /* ----------------------------------------------------------- built list */
  function renderList(key, items, d) {
    var list = MA.byId(key + "-list");
    var count = MA.byId(key + "-count");
    if (!list) return;

    var lang = MA.currentLang();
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
      idx.textContent = MA.pad(index + 1);

      var main = document.createElement("span");
      main.className = "project-main";

      var title = document.createElement("span");
      title.className = "project-title";
      title.textContent = MA.pick(item.title, lang);

      var desc = document.createElement("span");
      desc.className = "project-desc";
      desc.textContent = MA.pick(item.description, lang);

      main.appendChild(title);
      main.appendChild(desc);

      var category = document.createElement("span");
      category.className = "project-cat";
      category.textContent = MA.pick(item.category, lang);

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

    if (!items.length) fragment.appendChild(emptyState(d));

    list.textContent = "";
    list.appendChild(fragment);

    if (count) {
      var template = (d.work && d.work.count) || "{n}";
      count.textContent = template.replace("{n}", items.length);
    }
  }

  /* -------------------------------------------------- designed gallery */
  /* Thumbnail gallery for the Behance (designed) projects.
     Each card is one link: cover image + title + description all open the
     project page in a new tab. If a cover fails to load, a clean fallback
     takes its place without changing the card height. Projects with
     imagePosition: "top" keep the top of the artwork in frame (is-top). */
  function renderGallery(key, items, d) {
    var list = MA.byId(key + "-list");
    var count = MA.byId(key + "-count");
    if (!list) return;

    var lang = MA.currentLang();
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
        if (item.imagePosition === "top") img.classList.add("is-top");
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
      idx.textContent = MA.pad(index + 1);

      var category = document.createElement("span");
      category.className = "project-cat";
      category.textContent = MA.pick(item.category, lang);

      meta.appendChild(idx);
      meta.appendChild(category);

      var title = document.createElement("span");
      title.className = "project-title";
      title.textContent = MA.pick(item.title, lang);

      var desc = document.createElement("span");
      desc.className = "project-desc";
      desc.textContent = MA.pick(item.description, lang);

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

    if (!items.length) fragment.appendChild(emptyState(d));

    list.textContent = "";
    list.appendChild(fragment);
    galleryRendered = true;

    cards.forEach(function (card) {
      if (animate) MA.ui.observeReveal(card);
      else card.classList.add("is-visible");
    });

    if (count) {
      var template = work.count || "{n}";
      count.textContent = template.replace("{n}", items.length);
    }
  }

  /* ------------------------------------------------------ certifications */
  /* Each card shows the certificate image with the title (and issuer + date,
     when shown on the certificate) directly below. The frame is a button
     that opens the lightbox from ui.js. */
  function renderCerts(d) {
    var list = MA.byId("certs-list");
    if (!list || !CERTS.length) return;

    var lang = MA.currentLang();
    var animate = !certsRendered;
    var fragment = document.createDocumentFragment();
    var cards = [];
    var openLabel = (d.certs && d.certs.open) || "View certificate";

    CERTS.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "cert-item";

      var card = document.createElement("article");
      card.className = animate ? "cert-card reveal" : "cert-card";

      var titleText = MA.pick(item.title, lang);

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
        MA.ui.openLightbox(item.image, titleText);
      });
      card.appendChild(thumb);

      var body = document.createElement("div");
      body.className = "cert-body";

      var title = document.createElement("h3");
      title.className = "cert-title";
      title.textContent = titleText;
      body.appendChild(title);

      var metaParts = [];
      if (item.issuer) metaParts.push(MA.pick(item.issuer, lang));
      if (item.date) metaParts.push(MA.pick(item.date, lang));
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
      if (animate) MA.ui.observeReveal(card);
      else card.classList.add("is-visible");
    });
  }

  /* --------------------------------------------------------------- projects */
  function renderProjects(d) {
    renderGallery(
      "designed",
      (PROJECTS.designed || []).filter(function (item) {
        return item.type === designedFilter;
      }),
      d
    );
    renderList(
      "built",
      (PROJECTS.built || []).filter(function (item) {
        return item.type === builtFilter;
      }),
      d
    );
  }

  function refresh(d) {
    d = d || MA.dict();
    renderProjects(d);
    renderCerts(d);
  }

  /* Both filter rows share the same pressed-state behaviour. */
  function bindFilter(attribute, isCurrent, select) {
    var buttons = MA.all("[" + attribute + "]");
    if (!buttons.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute(attribute);
        if (value === isCurrent()) return;
        select(value);
        buttons.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        renderProjects(MA.dict());
      });
    });
  }

  function init() {
    applyConfig();

    bindFilter(
      "data-designed-filter",
      function () { return designedFilter; },
      function (value) { designedFilter = value; }
    );
    bindFilter(
      "data-built-filter",
      function () { return builtFilter; },
      function (value) { builtFilter = value; }
    );

    // The first "languagechange" is emitted by language.js during startup and
    // performs the initial render as well as every later re-translation.
    MA.on("languagechange", function (d) {
      refresh(d);
    });
  }

  MA.render = {
    init: init,
    refresh: refresh
  };
})();
