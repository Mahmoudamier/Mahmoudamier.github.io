/* --------------------------------------------------------------------------
   Mahmoud Amier — personal website
   main.js · Bootstrap

   Load order matters: data files, then core.js and the behaviour modules,
   then this file last. init() wires everything up in dependency order:
     1. theme    — apply the saved theme before anything reads labels
     2. ui       — reveal observer, menu, lightbox, scroll states
     3. effects  — custom cursor and card glow
     4. render   — config links + filter listeners (renders on first
                   "languagechange" emitted below)
     5. language — applies the saved language, emits "languagechange" and
                   triggers the first render and all label syncs
   -------------------------------------------------------------------------- */
(function () {
  "use strict";

  var MA = window.MA;
  if (!MA) return;

  var yearEl = MA.byId("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  MA.theme.init();
  MA.ui.init();
  MA.effects.init();
  MA.render.init();
  MA.language.init();
})();
