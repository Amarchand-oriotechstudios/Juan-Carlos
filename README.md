# Juan Carlos — Personal Portfolio Website (Release 1)

Single-page static portfolio website: one `index.html` with scrollable sections and anchor navigation. No backend, no build system, no JavaScript framework.

> ⚠️ **Content status:** the site is currently filled with clearly marked **dummy
> sample content** (`DUMMY`/`TODO:` comments; sample names like "Sample Company A",
> `example.com` URLs). None of it is verified fact — replace everything with real
> content before publishing (see "Replacing content" below). The old labeled SVG
> placeholders (`assets/images/**/ *-placeholder.svg`, `og-image-placeholder.png`)
> are no longer referenced and can be deleted.

---

## 1. Scope

**In scope (Release 1):** semantic single-page site; responsive layout; sticky anchor navigation with mobile menu; project gallery; frontend-only validated contact form; accessibility and SEO foundations.

**Explicitly out of scope:** backend, database, CMS, admin panel, authentication, external APIs, real message delivery, React/Vue/Angular, any build tooling.

Approved specifications live in `docs/` (requirements, sitemap, design system, QA report).

## 2. Technologies

| Technology | Version | Source | Purpose |
|---|---|---|---|
| HTML5 | — | — | Semantic structure and landmarks |
| CSS3 (custom) | — | `assets/css/` | Design tokens, components, responsive rules |
| Bootstrap | 5.3.3 | jsDelivr CDN | Grid system, navbar/collapse, utility classes |
| Bootstrap Icons | 1.11.3 | jsDelivr CDN | Meaningful icons only (contact rows, social, form note) |
| Vanilla JavaScript (ES6+) | — | `assets/js/` | Nav behavior, form validation, optional filtering |
| Google Fonts (Fraunces + Inter) | latest | Google Fonts CDN | Headings / body typography (fallbacks: Georgia, system-ui) |

An internet connection is required on first load for the CDN assets. Offline, the page still renders with system fonts and unstyled Bootstrap components.

## 3. File structure

```
├── index.html                        # THE single page — all sections live here
├── README.md                         # this file
├── docs/
│   ├── requirements.md               # approved requirements (scope, exclusions)
│   ├── sitemap-and-content-plan.md   # approved information architecture
│   ├── design-system.md              # approved visual design specification
│   └── qa-report.md                  # QA record (checks, limitations, manual tests)
└── assets/
    ├── css/
    │   ├── style.css                 # design tokens (:root) + all components — edit here first
    │   └── responsive.css            # breakpoint-specific overrides (loaded after style.css)
    ├── js/
    │   ├── navigation.js             # navbar: scroll shadow, active section, mobile close, footer year
    │   ├── portfolio.js              # project filtering — activates automatically when filters exist
    │   ├── contact.js                # contact form validation (frontend-only, see §8)
    │   └── main.js                   # entry point — loads last, calls each module's init()
    ├── images/
    │   ├── profile/
    │   │   └── portrait-placeholder.svg     # replace with real portrait (~800×1000)
    │   ├── projects/
    │   │   ├── project-1-placeholder.svg    # replace with real screenshots (~1200×800)
    │   │   ├── project-2-placeholder.svg
    │   │   └── project-3-placeholder.svg
    │   ├── backgrounds/              # empty — reserved for background imagery
    │   └── og-image-placeholder.png  # social share image 1200×630 — replace before release
    └── icons/
        └── favicon.svg               # placeholder "JC" monogram — replace before release
```

## 4. Running locally

**Option A — simplest:** double-click `index.html` (opens via `file://`). Works, but a local server is closer to production.

**Option B — recommended:** any static server from the project root:

```bash
python -m http.server 8000        # Python 3
# or
npx serve .                       # Node
```

Then open `http://localhost:8000/`.

## 5. Replacing content

All placeholders are marked two ways: visible `[bracketed]` text and `TODO:` code comments. Search the project for `TODO` to find every one.

| What | Where | How |
|---|---|---|
| Name, title, value proposition | Hero in `index.html`; also `<title>` + `<meta name="description">` + `og:title`/`og:description` in `<head>` | Replace bracketed text |
| Portrait | `assets/images/profile/` | Add your file (recommended ~800×1000px, JPG or WebP), update the `<img>` `src` and `alt` in the Hero. The 4:5 crop is handled by CSS |
| Biography + facts | About section in `index.html` | Replace the two paragraphs and the `.facts-list` values; delete any fact row you don't want |
| Skills | Skills section | Edit category titles and `.tag` items; add/remove `<li>` freely |
| Project images | `assets/images/projects/` | Replace each placeholder with a real screenshot (~1200×800px, WebP preferred, target ≤150KB), keep or update filenames, write descriptive `alt` text |
| Email / location | Contact section | Replace the `<span>[TODO: email address]</span>` with `<a href="mailto:real@address">real@address</a>` (comment shows exact markup); edit location text |
| Social links | Contact section + Footer | Uncomment the prepared `.social-list` markup (both places) and insert real URLs only — never placeholder hrefs |
| Footer name / OG image / favicon | Footer; `assets/images/og-image-placeholder.png`; `assets/icons/favicon.svg` | Replace text and files (OG image must be 1200×630) |

## 6. Adding or removing a project card

Cards live in the Projects grid (`row row-cols-1 row-cols-md-2 row-cols-lg-3`) — the layout reflows automatically for any count.

**To add:** copy an entire `<div class="col">…</div>` block (the `<article class="project-card">` inside it), then update: image `src`/`alt`, `data-category`, category tag, title, summary, role, tool badges. Add a "View project" link (`<a class="project-card__link">`) **only** for real public URLs.

**To remove:** delete the whole `<div class="col">` block. Nothing else changes.

**Filters (optional):** once you have ≥4 real projects, add a row of buttons above the grid:
`<button data-filter="all" aria-pressed="true">All</button>` and one `<button data-filter="yourcategory">` per category (values must match the cards' `data-category`). `assets/js/portfolio.js` activates them automatically — also add an empty-state message element if a filter can match zero cards.

## 7. Changing colors & typography

All design tokens are CSS custom properties in `:root` at the top of `assets/css/style.css`:

- **Colors:** `--color-accent` (the single teal accent) and its `--color-accent-hover` — change these two and every button, link, icon and active state follows. Check contrast (target ≥4.5:1) after changing; approved combinations are documented in `docs/design-system.md` §2.
- **Typography:** `--font-heading` / `--font-body` — also update the Google Fonts `<link>` in `index.html` if you change families.
- **Spacing/radii/shadows:** `--section-pad-block`, `--radius-sm/md/pill`, `--shadow-nav/panel`.

Never hardcode colors in components — use the tokens.

## 8. Contact form — important limitation

**The form does NOT send messages.** It validates input in the browser only; on submit it shows an honest notice that nothing was sent and points to the email address on the page. This is intentional (requirement FR-5): no fake success states, nothing stored, no credentials in the JavaScript.

**To enable real delivery** (requires separate approval): integrate a form service (e.g. Formspree, Netlify Forms) or a small backend endpoint, then update the submit handler in `assets/js/contact.js` to POST to it. Never embed secret keys or passwords in frontend code — use services designed for public sites.

## 9. Deployment

Any static host works — no build step. Upload the entire project folder as-is:

- **Netlify / Vercel / Cloudflare Pages:** drag-and-drop the folder, or connect the repo; no build command, publish directory = project root.
- **GitHub Pages:** push to a repo, enable Pages on the branch/root.
- **Traditional hosting:** upload via FTP/SFTP to the web root.

**Before going live**, once you know the production URL: add a `<link rel="canonical">`, switch `og:image` to an absolute URL, and create `robots.txt` + `sitemap.xml` (guidance in `docs/qa-report.md`).

## 10. Known issues, placeholders & future enhancements

**Known issues:** none confirmed open. Browser-rendering verification is pending owner manual testing — steps in `docs/qa-report.md` §6.

**Outstanding placeholders (publish blockers):** full name, profession/title, value proposition, meta description, biography + facts, skills list, 3 project records + screenshots, email/location, social URLs, OG image, favicon. Optional sections (Services, Experience, Education) ship as marked shells — fill with verified content or delete each section **together with its nav link** before release.

**Planned/optional enhancements:** enable project filters at ≥4 real projects (see §6); subtle scroll-reveal animation (approved in `docs/design-system.md` §8, not yet implemented); WebP conversions of final images; self-hosted fonts; dark-mode tokens; real form-delivery integration (separate approval).
