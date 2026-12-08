# Juan Carlos — Creative Digital Services Website

A complete multi-page **static HTML/CSS/JS** website — no frameworks, no build step.
Dark studio theme (emerald + amber accents) inspired by modern digital-agency layouts,
with original branding and content for Juan Carlos.

## Structure

```
app/
  index.html                        Home
  about/index.html                  About
  services/index.html               Services overview
  website-design-development/       Service landing page
  mobile-app-development/           Service landing page
  logo-brand-identity/              Service landing page
  social-media-services/            Service landing page
  video-editing-services/           Service landing page
  portfolio/index.html              Filterable portfolio + project modals
  contact/index.html                Contact form with validation
  404.html                          Not-found page
  css/style.css                     All styles (design tokens at the top of the file)
  js/main.js                        All interactions (menu, dropdown, filter, modal, form)
  assets/                           Images & SVG artwork
  robots.txt · sitemap.xml          SEO (update the domain before launch)
  dev-server.js · package.json      Local preview server (no dependencies)
```

## Run locally

```bash
npm run dev              # serves on http://localhost:3000
npm run dev -- --port 8080
```

Or open the folder with any static server. No build step — deploy the folder as-is.

## Editing content

- **Colours / fonts / spacing** — CSS custom properties at the top of `css/style.css`.
- **Services** — each service page is a plain HTML file; edit text directly.
- **Portfolio projects** — each project is a `<article class="project-card">` in
  `portfolio/index.html`; copy a card, update its `data-*` attributes and visible text.
  Filter categories come from the `data-category` attribute.
- **Header / footer** — shared markup is duplicated in each `.html` file; edit it in
  one file, then copy to the others.

## Placeholders to replace before launch

1. **Domain** `https://www.juancarlos.studio` — in every page's canonical/OG tags,
   plus `robots.txt` and `sitemap.xml`.
2. **Email** `iamjuancarlos.upwork@gmail.com` and the location/response-time text — in the
   footer of every page and in `contact/index.html`.
3. **About page** — paragraphs marked `[placeholder]` in `about/index.html` (written
   to make no unverifiable claims; replace with the real background).
4. **Portfolio** — all current projects are clearly labelled *Concept project*
   (self-initiated demonstration work). Replace with real client work when available.

## Contact form

Validated in the browser (required fields, email format, error messages, duplicate-submit
protection, success state) but **not connected to an email service yet** — submissions
are not delivered anywhere; the success panel offers a prefilled `mailto:` instead.
To make it live, POST the form values at the marked integration point in `js/main.js`
to Formspree, EmailJS, Web3Forms or a custom API endpoint.

## SEO

Unique title, meta description, canonical URL and Open Graph tags per page; JSON-LD
structured data (ProfessionalService, Person, Service, ItemList); `sitemap.xml` +
`robots.txt`; exactly one H1 per page; semantic HTML; descriptive alt attributes.
