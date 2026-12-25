# Mahmoud Amier — Personal Website

A minimal, editorial single-page personal website for **Mahmoud Amier**, UI/UX Designer and Digital Product Builder.

Built with plain HTML, CSS and JavaScript. No framework, no build step, no backend, and no runtime dependencies. Fonts, icons and the personal photo are all served locally, so the site works offline and loads fast.

---

## Highlights

- **One page:** Hero, About Me, My Interests, Certifications, Selected Projects, Contact (Email, GitHub, Behance, LinkedIn, WhatsApp, Telegram) & Footer.
- **English + Arabic:** Complete translations with a one-click `EN / AR` switcher, proper RTL layout and IBM Plex Sans Arabic typography. Switching languages updates the whole page instantly without reloading.
- **Light + Dark themes:** Warm off-white paper and deep charcoal, with a restrained blue accent (`#1b6bb4` in light, `#6fb4f2` in dark). Dark is the default on the first visit; the choice is saved in `localStorage` and a saved choice always wins, with Arabic as the default language.
- **Real project data:** 12 UI/UX projects from [Behance](https://www.behance.net/mahmoudamiermohamed) and 15 software projects from [GitHub](https://github.com/Mahmoudamier), each linking to its original page in a new tab. Both groups can be filtered: **Designed** by *Mobile Apps* (5) / *Websites* (7), and **Built** by *Apps* (12) / *Extensions* (3). Counts and language update with the active filter.
- **Behance project cards:** Every UI/UX project is a self-contained card — cover image clipped to the card's rounded top corners, title and description on a soft surface, and a subtle shadow behind the whole card. Covers (from each Behance project page or supplied directly, stored locally in `assets/img/projects/`) share a uniform 16:10 frame. The whole card is clickable and opens the project on Behance in a new tab. Missing covers fall back to a clean placeholder.
- **Certifications section:** Eleven certifications (UXGATE, Udemy, SemiCorner, Almdrasa, Egypt FWD and Banfa') presented as a clean, responsive card grid right below My Interests, under the subtitle *"Courses I completed."* / *"دورات أتممتها."* Each card shows the certificate image itself, framed whole (never cropped) in a uniform 4:3 frame, with the certification title directly below it and a small issuer · date line.
- **Certificate lightbox:** Clicking (or pressing Enter on) a certificate opens it large and centred on a quiet dark stage — no captions or text overlays. Dismiss with Escape, the round close button or a click on the backdrop; focus moves to the close button, the page behind is made inert and scroll-locked, and focus returns to the card afterwards. Close button placement follows the reading direction (top-right in English, top-left in Arabic).
- **Canvas dot grid & subtle selection:** A very low-opacity dot grid (26px pitch, theme-aware) sits behind the content like a clean design canvas without touching readability, and text selection uses a soft translucent accent tint instead of a solid block.
- **Contact section:** Recognizable brand icon buttons for GitHub, Behance, LinkedIn, WhatsApp and Telegram, plus the email address shown as text with an email icon in a soft card.
- **Back to Top:** A discreet 44px round button in the inline-end corner appears after scrolling past the hero (bottom-right in English, bottom-left in Arabic) and smoothly returns to the top; the footer keeps its labelled accent pill as well.
- **Subtle shadows & motion:** Soft, theme-aware shadows sit behind every card — focus cards, project cards, the email card and the Back-to-Top pill — with matching elevation on hover. Sections and cards gently fade and slide up once when they scroll into view (0.6s ease-out, no bounce), project covers get a soft zoom on hover, and theme switching cross-fades every colour. All motion is disabled for visitors who prefer reduced motion.
- **Reading progress & card glow:** A 3px accent line pinned to the top of the viewport fills as you scroll (from the right in Arabic), driven by a single `requestAnimationFrame`-throttled `scaleX` transform. Interest, certification and project cards show a soft, low-opacity radial accent highlight that follows the pointer — no text or tooltips, desktop pointers only.
- **Smooth language switch:** Switching between English (LTR) and Arabic (RTL) briefly fades the page out, swaps language and direction while it is invisible, then eases back in, so the text reflow never reads as a layout jump. A stable scrollbar gutter keeps the page width steady between the two languages.
- **Custom cursor (desktop only):** A minimal Figma-style arrow pointer drawn in the site's accent colour with a contrasting hairline outline (white in light, deep navy in dark) so it stays crisp over the paper, charcoal and certificate artwork. It tracks the pointer with GPU transforms (one `translate3d` write per frame via `requestAnimationFrame`), grows slightly over links, buttons, project cards and certificate cards, and gives a quick press squeeze on mousedown. No labels or tooltips; all layers are `pointer-events: none`. It only activates on devices with a precise hover pointer — touch devices keep the native system cursor — and works the same in LTR and RTL.
- **Accessible and responsive:** Semantic landmarks, skip link, visible focus rings, WCAG AA contrast, reduced-motion support, mobile navigation, and no horizontal scroll from 320px upward.
- **SEO ready:** Descriptive title and meta description, Open Graph and Twitter cards with a custom 1200×630 cover image, JSON-LD Person schema and a favicon.

---

## Project structure

```text
.
├── index.html                  # Page markup and SEO metadata
├── .nojekyll                   # Tells GitHub Pages to serve files as-is
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Fonts, design tokens (light/dark), reset, utilities
│   │   ├── layout.css          # Header, hero, about, focus, contact, footer
│   │   ├── work.css            # Certifications, filters, Built list, Designed gallery
│   │   └── effects.css         # Reveal, cursor, glow, progress, lightbox, to-top
│   ├── js/
│   │   ├── config.js           # Email + social profile URLs  ← edit this
│   │   ├── projects.js         # Project list (EN + AR)        ← edit this
│   │   ├── certs.js            # Certifications (EN + AR)      ← edit this
│   │   ├── i18n.js             # Interface translations         ← edit this
│   │   ├── main.js             # Bootstrap: starts the modules below
│   │   └── app/
│   │       ├── core.js         # window.MA: shared data, helpers, storage, events
│   │       ├── theme.js        # Light/dark theme, theme-color, toggle label
│   │       ├── language.js     # EN/AR switch: copy, metadata, direction, fade
│   │       ├── render.js       # Config links, filters, lists, gallery, certs
│   │       ├── ui.js           # Menu, lightbox, scroll UI, reveal, scroll-spy
│   │       └── effects.js      # Custom cursor and card hover glow
│   ├── fonts/                  # Self-hosted WOFF2 files (Instrument Serif, Inter, IBM Plex Sans Arabic)
│   └── img/
│       ├── mahmoud.jpg         # Personal photo (400×400)
│       ├── og-cover.jpg        # Social sharing preview (1200×630)
│       ├── favicon.svg         # Monogram favicon
│       ├── certs/              # Certificate images (11 WebP scans)
│       └── projects/           # Behance cover thumbnails (12 WebP covers)
└── README.md
```

### How the scripts fit together

There is no build step, bundler or ES-module loader: the page loads classic `defer` scripts, so it also opens straight from `index.html` via `file://`. (Chrome blocks local font files over `file://` for security, so that mode falls back to system fonts; use the local server below to see the real typography.)

- **Content** lives in the four data files under `assets/js/` (`config.js`, `projects.js`, `certs.js`, `i18n.js`).
- **Behaviour** lives in `assets/js/app/`. `core.js` creates the shared `window.MA` namespace (data access, DOM/storage helpers, reduced-motion check and a tiny `on`/`emit` event bus). The other modules attach to it: `theme.js`, `ui.js`, `effects.js`, `render.js`, `language.js`.
- `main.js` initialises them in dependency order: theme → ui (reveal observer, menu, lightbox, scroll) → effects (cursor, glow) → render (config links, filter listeners) → language (applies the saved language and emits `languagechange`, which triggers the first render and re-renders/relabels everything when the language changes).
- To add a new behaviour, prefer a new module or an `MA.on("languagechange", ...)` listener instead of editing several files. `core.js` must load first and `main.js` last (see the bottom of `index.html`).

---

## Preview locally

The site is fully static. Open `index.html` directly, or serve the folder (recommended, so `localStorage` and fonts behave exactly as in production):

```bash
# Python 3
python -m http.server 8080

# or Node.js
npx serve .
```

Then visit `http://localhost:8080`.

---

## Editing content

Everything you are likely to change lives in four small data files: `config.js`, `projects.js`, `certs.js` and `i18n.js`. You should not need to touch the behaviour modules in `assets/js/app/` for content updates.

### 1. Email and social links — `assets/js/config.js`

```js
window.SITE_CONFIG = {
  email: "mahmoudamiermohamed@gmail.com",
  github: "https://github.com/Mahmoudamier",
  behance: "https://www.behance.net/mahmoudamiermohamed",
  linkedin: "https://www.linkedin.com/in/mahmoudamiermohamed/",
  whatsapp: "https://api.whatsapp.com/send/?phone=%2B201067445956&text&type=phone_number&app_absent=0",
  telegram: "https://t.me/mahmoudamier"
};
```

> The email address, the contact social icons (GitHub, Behance, LinkedIn, WhatsApp, Telegram), the project-group profile links and the email card all update from this file. The social profiles are shown as icon buttons under the contact heading; the email address is always shown as text next to an email icon.

### 2. Projects — `assets/js/projects.js`

Each project is one object inside `designed` (Behance, shown under **Designed — UI/UX Projects**) or `built` (GitHub, shown under **Built — Software & Applications**):

```js
{
  title:         { en: "Project name", ar: "اسم المشروع" },
  description:   { en: "One short sentence.", ar: "جملة قصيرة." },
  category:      { en: "Mobile App", ar: "تطبيق جوال" },
  image:         "assets/img/projects/project-name.webp",   // designed projects only
  imagePosition: "top",                                    // optional, designed only
  type:          "mobile",                                 // designed: "mobile" | "website" · built: "app" | "extension"
  url:           "https://www.behance.net/gallery/..."
}
```

- `type` decides which filter button shows the project. **Designed** has `Mobile Apps` (`"mobile"`, 5 projects, default view) and `Websites` (`"website"`, 7 projects); **Built** has `Apps` (`"app"`, 12 projects, default view) and `Extensions` (`"extension"`, 3 projects). The group count always matches the active filter. If a filter has no matching projects, the list shows the localized `work.empty` message (`"No projects in this category yet."` / `"لا توجد مشاريع في هذا التصنيف حاليًا."`) instead of an empty area.
- Add, remove or reorder objects to change the gallery, the list and the automatic per-filter project counts.
- **Designed (Behance) projects** render as a two-column thumbnail gallery. Each card is one link — cover image, title and description all open the project page in a new tab.
- **Cover images:** `image` points to a cover in `assets/img/projects/`, displayed in a uniform 16:10 frame (`object-fit: cover`). Most covers are 800×500 WebP; five covers supplied by the site owner are kept exactly as provided (808×632), and the Creative Tech Ads cover is the owner-selected 2×2 collage cover fetched from Behance at 808×632 (the supplied file was a 202px thumbnail). Add `imagePosition: "top"` to anchor a cover to its top edge (used for MegaZotre, BookNest, AliBook, Blaban and Creative Tech Ads so the artwork's title/portrait/phone is not cropped). If `image` is omitted or the file is missing, the card shows a clean fallback instead of a broken image.
- **Built (GitHub) projects** render as a compact list.
- Every project opens in a new tab with `rel="noopener noreferrer"`.
- The gallery and list are rendered by JavaScript, so keep the file valid (watch commas and quotes). Filters keep the current selection when the language is switched.

### 3. Certifications — `assets/js/certs.js`

Each certification is one object:

```js
{
  title:  { en: "Usability Mastery", ar: "احتراف قابلية الاستخدام" },
  issuer: { en: "UXGATE", ar: "UXGATE" },
  date:   { en: "Aug 2024", ar: "أغسطس 2024" },          // optional — omit if the certificate shows no date
  image:  "assets/img/certs/uxgate-usability-mastery.webp"
}
```

- Add, remove or reorder objects to change the grid; the section subtitle is `certs.support` in `assets/js/i18n.js`.
- Each card shows the certificate image on top and the certification title directly below it, followed by a small `issuer · date` line (date omitted when absent). There are no buttons, credential IDs, icons, descriptions, badges or counts.
- Cards follow the same design system as the project cards: surface background, hairline border, rounded corners and a subtle shadow behind the whole card. The grid auto-fills (3 columns on desktop, 2 on tablets, 1 on phones).
- Certificate images live in `assets/img/certs/` (800px-wide WebP, original proportions). They are displayed whole inside a uniform 4:3 frame (`object-fit: contain`), so nothing on the certificate is ever cropped.

### 4. Interface text — `assets/js/i18n.js`

All labels, headings, descriptions and accessible names are stored under `en` and `ar`. Keep the same keys in both languages.

- Static copy is injected into matching `data-i18n*` attributes in `index.html`: `data-i18n` (text), `data-i18n-html` (inline markup such as `<em>`), `data-i18n-aria-label` (accessible names), `data-i18n-alt` (image alt) and `data-i18n-content` (meta tags).
- Headlines that contain an italic accent word use `data-i18n-html` (e.g. `hero.headlineHtml`, `contact.titleHtml`).
- The page `<title>` and metadata come from `meta.title`, `meta.description` and `meta.ogLocale`.
- Project strings are rebuilt in the current language on every switch; labels such as the theme button, menu button and certificate `aria-label` follow automatically. Filter group labels are `work.designed.filterAria` and `work.built.filterAria`, and the zero-result message is `work.empty`.

### 5. Other common changes

| What | Where |
| --- | --- |
| Personal photo | Replace `assets/img/mahmoud.jpg` (square image recommended, e.g. 800×800). Update the `alt` text in `index.html` and in `i18n.js` (`hero.photoAlt`). |
| Colours and fonts | Design tokens at the top of `assets/css/tokens.css` (`:root` for light, `html[data-theme="dark"]` for dark). |
| Social preview image | Replace `assets/img/og-cover.jpg` (1200×630) and update the `og:image` / `twitter:image` tags in `index.html`. |
| Live URL references | The canonical link, `og:image`, `twitter:image` and JSON-LD `url`/`image` are already set to `https://mahmoudamier.github.io/`. Update them only if the site moves to a custom domain. |
| Availability note | `contact.note` in `assets/js/i18n.js` (currently: open to freelance and full-time opportunities). |
| Section spacing, colours or motion | `assets/css/tokens.css` (tokens/base), `layout.css` (page sections), `work.css` (certificates/projects), `effects.css` (reveal, cursor, glow, lightbox). |

---

## Deploying to GitHub Pages

No build command is required — GitHub Pages serves the repository root as-is.

- **Repository:** `Mahmoudamier/Mahmoudamier.github.io`
- **Branch / folder:** `main` / `/ (root)`
- **Live URL:** https://mahmoudamier.github.io/

### Publishing an update

1. Commit and push to `main` (`git push origin main`).
2. GitHub Pages rebuilds automatically (usually under a minute).
3. Verify the live site: hard-refresh to bypass the cache, then check the affected section in both languages and themes.

All asset paths in this project are relative (no leading `/`), so the site works under the root URL or a project sub-path. The included `.nojekyll` file prevents Jekyll from processing or ignoring any files.

**If you ever publish to a different repository:**

- If you name the repository **`Mahmoudamier.github.io`**, the site is published at `https://mahmoudamier.github.io/`.
- Any other repository name publishes at `https://mahmoudamier.github.io/<repository-name>/`.
- Update the absolute live URLs in `index.html` (canonical, `og:image`, `twitter:image`, and the JSON-LD `url`, `image` and `sameAs` entries) to match the new address.

### Custom domain (optional)

Add a `CNAME` file containing your domain (for example `mahmoudamier.com`), configure the DNS records in your domain registrar, then enter the domain under **Settings → Pages → Custom domain** and enable **Enforce HTTPS**.

---

## Project data notes

The project lists were populated from the public profiles on **17 December 2026**:

- **Behance — 12 projects (5 mobile apps, 7 websites):** [behance.net/mahmoudamiermohamed](https://www.behance.net/mahmoudamiermohamed). The Designed group is split by two filter buttons — **Mobile Apps** (`"mobile"`, 5 projects, default view) and **Websites** (`"website"`, 7 projects) — driven by each project's `type` field in `assets/js/projects.js`. The travel landing page project has been removed. AliBook appears once, titled **AliBook**, linking to [its Behance project](https://www.behance.net/gallery/221025951/Redesign-AliBook-). **Toy Shop — E-commerce Website** was added from [its Behance project](https://www.behance.net/gallery/206229873/E-commerce-website-(-Toy-Shop-)) with its original cover cropped to 16:10. Most covers were taken from each project's own Behance page and cropped to 16:10; the covers for Blaban, the Islamic online learning platform, MegaZotre, AliBook and BookNest were replaced with the exact images supplied by the site owner, and Creative Tech Ads uses the owner-selected collage cover (Behance's 808px version).
- **GitHub — 15 listed projects (12 apps, 3 extensions):** [github.com/Mahmoudamier](https://github.com/Mahmoudamier?tab=repositories). The Built group is split by two filter buttons — **Apps** and **Extensions** — driven by each project's `type` field in `assets/js/projects.js` (`"app"` is the default view). Two practice repositories (`landing-page-apple` and `html-css`) are intentionally not shown, and two further repositories are not projects: `Mahmoudamier/Mahmoudamier` (the profile README) and `Mahmoudamier/LinkToClip_Windows` (the Windows update channel for `LinkToClip`, which is already listed). **Facebook Comment Manager** (`Mahmoudamier/fb-comment-manager`) was added as the 15th entry (3rd extension) on 25 December 2026.
- **Certifications — 11 entries:** each card is the certificate image shared by the site owner, converted to WebP and stored in `assets/img/certs/`. Order follows the certificates as shared: SemiCorner (UI/UX course), UXGATE (Usability Mastery, Visual Design Essentials, Figma Essentials, Information Architecture, UX Foundations), Udemy (Learn Notion, The Complete HTML5 & CSS3 Course in Arabic), Almdrasa (CSS Fundamentals), Banfa' (Colors) and Egypt FWD (Digital Marketing Challenger Track). The title and the `issuer · date` line below each image are transcribed from the certificate itself (dates as month + year); certificates without a visible date omit it. The same set is listed at [linkedin.com/in/mahmoudamiermohamed/details/certifications](https://www.linkedin.com/in/mahmoudamiermohamed/details/certifications/), which requires sign-in to view.

Descriptions are faithful summaries of each project's public title/description and are provided in both English and Arabic. If a profile changes, edit `assets/js/projects.js` — nothing else needs to change.

---

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari) on desktop and mobile. The site degrades gracefully: without JavaScript the static content and layout remain readable, while theme switching, translations and the project lists require JavaScript.

---

## Credits

Designed & built by Mahmoud Amier.

Typefaces (self-hosted, SIL Open Font License): Instrument Serif, Inter, IBM Plex Sans Arabic.
