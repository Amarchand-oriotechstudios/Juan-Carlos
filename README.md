# Juan Carlos — Creative Digital Services Website

A complete multi-page **static HTML/CSS/JS** website — no frameworks, no build step.
Dark studio theme (emerald + amber accents) with original branding, real photo
imagery and lightweight animation throughout.

## Structure (11 pages)

```
index.html                          Home — animated hero, services, reviews, process
about/index.html                    About
services/index.html                 Services overview
website-design-development/         Service landing page
mobile-app-development/             Service landing page
logo-brand-identity/                Service landing page
social-media-services/              Service landing page
video-editing-services/             Service landing page
portfolio/index.html                Featured carousel + filterable grid + project modals
contact/index.html                  Contact form with validation
404.html                            Not-found page
css/style.css                       All styles (design tokens at the top of the file)
js/main.js                          All interactions (menu, dropdown, carousel, typed
                                    headline, particles, filter, modal, form)
assets/                             Photos & artwork (see "Assets" below)
robots.txt · sitemap.xml            SEO (update the domain before launch)
dev-server.js · package.json        Local preview server (no dependencies)
```

## Run locally

Just double-click `index.html` — everything works from the file system.

Optionally use the included preview server:

```bash
npm run dev              # serves on http://localhost:3000
npm run dev -- --port 8080
```

No build step — deploy the folder as-is to any static host.

## Animations

- **Home hero** — Ken Burns zoom built into `assets/hero-anim.gif` (plays even
  without CSS/JS animation support), particle-network canvas, staggered
  entrance, typed/rotating headline word with caret, gradient shine, floating
  accent shapes, ambient glow orbs.
- **Everywhere** — scroll-reveal sections, staggered card reveals, inner-page
  hero entrance, footer gradient line, hover lifts and icon pops.
- All motion is disabled automatically for visitors with the
  `prefers-reduced-motion` system setting.

## Editing content

- **Colours / fonts / spacing** — CSS custom properties at the top of `css/style.css`.
- **Services** — each service page is a plain HTML file; edit text directly.
- **Portfolio projects** — each project is an `<article class="project-card">` in
  `portfolio/index.html`; copy a card, update its `data-*` attributes and visible text.
  Filter categories come from the `data-category` attribute.
- **Reviews** — three cards in the `#reviews` section of `index.html`; edit the
  quote, name, role and avatar initials.
- **Header / footer** — shared markup is duplicated in each `.html` file; edit it
  in one file, then copy to the others.

## Assets

| File | Used for |
|---|---|
| `assets/hero.jpg` | Static fallback hero photo |
| `assets/hero-anim.gif` | Animated homepage hero background (~2.2 MB) |
| `assets/proj-1.jpg` … `proj-6.jpg` | Project/service photos (stock, 1200×800) |
| `assets/favicon.svg` | Site icon |

## Placeholders to replace before launch

1. **Domain** `https://www.juancarlos.studio` — in every page's canonical/OG tags,
   plus `robots.txt` and `sitemap.xml`.
2. **Reviews** — the three homepage testimonials use fictional dummy names and
   quotes. Replace with real client reviews before going live.
3. **Portfolio** — all current projects are clearly labelled *Concept project*
   (self-initiated demonstration work). Replace with real client work when available.

## Contact details (real)

- **Email:** iamjuancarlos.upwork@gmail.com
- **Phone:** (323) 9486-255
- **Address:** 8619 Sunset Knoll Dr, Riverside, CA 92540, United States

## Contact form

Validated in the browser (required fields, email format, error messages,
duplicate-submit protection, success state) but **not connected to an email
service yet** — submissions are not delivered anywhere; the success panel offers
a prefilled `mailto:` instead. To make it live, POST the form values at the
marked integration point in `js/main.js` to Formspree, EmailJS, Web3Forms or a
custom API endpoint.

## SEO

Unique title, meta description, canonical URL and Open Graph tags per page;
JSON-LD structured data (ProfessionalService, Person, Service, ItemList);
`sitemap.xml` + `robots.txt`; exactly one H1 per page; semantic HTML;
descriptive alt attributes.
