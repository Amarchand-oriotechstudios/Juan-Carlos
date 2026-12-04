# Requirements Specification — Juan Carlos Personal Portfolio Website

**Status:** Approved (Discovery phase, 2026-11-27)
**Release:** 1 — single-page static frontend website

---

## 1. Purpose & primary audience

- **Purpose:** A single-page personal portfolio website for Juan Carlos that presents his professional profile, work and contact options to visitors, and converts interest into contact (via CTA links and a contact form).
- **Primary audience:** ⚠️ *Not yet confirmed* — depends on Juan Carlos's profession. Typically: potential employers/recruiters, potential freelance clients, and professional peers.

## 2. Profession, target clients/employers, value proposition

- **Confirmed:** The site is for a person named Juan Carlos (surname unknown).
- **Missing:** ❓ Profession, industry, seniority, target employers/clients, and what differentiates him (value proposition).
- Placeholders will be used only with approval until real facts are provided.

## 3. Required sections & their purpose

| Section | Purpose | Status |
|---|---|---|
| Header / Navbar | Anchor navigation, mobile menu, brand | Proposed |
| Hero | Name, headline/role, primary CTA, optional portrait | Proposed — content missing |
| About | Short professional biography | Proposed — content missing |
| Skills | Overview of competencies/tools | Proposed — content missing |
| Projects / Work | Showcase selected work with images + descriptions | Proposed — content missing |
| Experience | Employment history | Optional — needs confirmation |
| Education | Degrees, certifications | Optional — needs confirmation |
| Services | What he offers to clients | Optional — only relevant if he freelances |
| Testimonials | Social proof | Optional — only if real ones exist |
| Contact | Contact details, social links, validated form | Proposed — details missing |
| Footer | Copyright, secondary links | Proposed |

## 4. Content & assets needed

| Item | Status |
|---|---|
| Full name, professional headline | ❓ Missing |
| Biography (short + long version) | ❓ Missing |
| Portrait / profile photo | ❓ Missing |
| Project list: title, description, role, tech, links | ❓ Missing |
| Project screenshots/images | ❓ Missing |
| Skills list | ❓ Missing |
| Services offered (if any) | ❓ Missing |
| Experience history (roles, companies, dates) | ❓ Missing |
| Education / certifications | ❓ Missing |
| Testimonials (real quotes + names) | ❓ Missing — will not be fabricated |
| Contact details (email, location) | ❓ Missing |
| Social links (LinkedIn, GitHub, etc.) | ❓ Missing |
| Favicon / logo (optional) | ❓ Missing |

## 5. Functional requirements

- **FR-1** Single `index.html` with scrollable sections and sticky anchor navigation; active section highlighted on scroll.
- **FR-2** Mobile navigation: Bootstrap 5 collapse menu (hamburger) below the `lg` breakpoint.
- **FR-3** CTA links: primary CTA in Hero (e.g. "View work" / "Contact") and per-project links — real URLs only, no dead links.
- **FR-4** Optional: client-side project filtering by category/tag (only if the project count justifies it — decision pending).
- **FR-5** Contact form: browser-side validation (required fields, email format, min lengths) with accessible error messages; on submit, show an honest notice that delivery is not yet integrated (no "message sent" claim). No fake success state.

## 6. Non-functional requirements

- **NFR-1 Responsive:** mobile-first, usable from ~320px up to large desktop via Bootstrap 5 grid.
- **NFR-2 Accessibility:** semantic HTML5 landmarks, skip-to-content link, alt text, visible focus states, sufficient color contrast (WCAG 2.1 AA target), keyboard-navigable menu and form, labels on all inputs.
- **NFR-3 SEO basics:** unique `<title>`, meta description, Open Graph tags, semantic headings hierarchy (single `h1`), descriptive anchor text.
- **NFR-4 Performance:** optimized/resized images with explicit dimensions, deferred non-critical JS, no unused frameworks; target a fast static page (no build step).
- **NFR-5 Browser support:** latest 2 versions of Chrome, Edge, Firefox, Safari (aligned with Bootstrap 5 support).
- **NFR-6 Maintainability:** organized folders (`css/`, `js/`, `images/`, `docs/`), CSS custom properties as design tokens, consistent components, commented placeholders clearly marked (e.g. `<!-- TODO: replace -->`).

## 7. Explicit exclusions (Release 1)

- ❌ No backend, server-side code, or database
- ❌ No CMS or admin panel
- ❌ No authentication / user accounts
- ❌ No external APIs
- ❌ No real email/message delivery — the contact form validates only, unless a delivery integration is separately approved later
- ❌ No React, Vue, Angular, or build tooling

---

## Classification summary

- **Confirmed (from project scope):** stack, single-page architecture, folder organization, exclusions, phased workflow.
- **Assumptions (approved with this document):** the section list in §3; mobile-first Bootstrap 5 approach; WCAG 2.1 AA as accessibility target.
- **Missing information:** everything in §4 plus profession/value proposition in §2.
- **Decisions still needed:**
  1. Profession & headline for the Hero.
  2. Audience: job hunting, freelance clients, or both.
  3. Which optional sections (Experience / Education / Services / Testimonials) are in or out.
  4. Real content/images now, or clearly marked placeholders.
  5. Language: English, Spanish, or bilingual.
  6. Project filtering: wanted, or skipped for Release 1.
  7. Design direction: client preferences, or designer proposals next phase.

## 8. Working rules (agreed)

1. Inspect before acting; report structure and conflicts.
2. No deleting, overwriting, or renaming existing files without explanation and approval.
3. Work in requested phases; do not generate the whole site at once.
4. Ask for missing factual content; never invent profession, experience, education, clients, awards, project results, testimonials, or contact details.
5. Use clearly marked, easy-to-replace placeholders only when necessary.
6. Clean, semantic, accessible, maintainable code; avoid unnecessary dependencies.
7. Reuse design tokens and consistent components/patterns; keep one HTML page.
8. After each phase: list files created/changed, explain the work, identify remaining issues, give exact browser-testing steps.
9. Never claim something works unless checked or clearly marked unverified.
10. Preserve decisions made in this project conversation.
