# Sitemap & Content Plan — Juan Carlos Personal Portfolio Website

**Status:** Approved (Information Architecture phase, 2026-11-27)
**Scope:** Single-page static site — one `index.html`, anchor navigation only. No separate pages, no backend.

---

## 1. Section order & anchor IDs

| # | Section | Anchor ID | Status |
|---|---|---|---|
| 0 | Header / Navbar (sticky) | `#top` | Required |
| 1 | Hero | `#home` | Required |
| 2 | About | `#about` | Required |
| 3 | Skills | `#skills` | Required |
| 4 | Projects / Work | `#projects` | Required |
| 5 | Services | `#services` | Optional — rule in §6 |
| 6 | Experience | `#experience` | Optional — rule in §6 |
| 7 | Education | `#education` | Optional — rule in §6 |
| 8 | Testimonials | `#testimonials` | Optional — rule in §6 |
| 9 | Contact | `#contact` | Required |
| 10 | Footer | — (no anchor) | Required |

Order rationale: identity → credibility (about/skills) → proof (projects) → supporting background → conversion (contact). If optional sections are omitted, remaining anchors shift up with no gaps.

## 2. Header navigation labels

`JC` (brand/logo, links to `#top`) · **Home** `#home` · **About** `#about` · **Skills** `#skills` · **Projects** `#projects` · *[Services]* · *[Experience]* · *[Education]* · *[Testimonials]* · **Contact** `#contact` (styled as CTA button)

- Optional labels appear only if their section is included.
- Max ~6 nav items recommended; if all optionals are in, Experience + Education merge under one label **Background** pointing to `#experience`, with Education as a sub-block. *(Default decision — see §9.)*
- Labels assume an English site. *(Default decision — see §9.)*

## 3. Purpose & visitor question per section

| Section | Purpose | Visitor question answered |
|---|---|---|
| Hero | Immediate identity + value statement | "Who is this person and what do they do?" |
| About | Human context, professional story | "What's their background and personality?" |
| Skills | Competence at a glance | "What can they actually do?" |
| Projects | Proof of ability through real work | "Have they done work like what I need?" |
| Services | Offer framing for freelance visitors | "What can I hire them for?" |
| Experience | Career credibility | "Where have they worked?" |
| Education | Formal qualifications | "What are their credentials?" |
| Testimonials | Third-party trust | "Do others vouch for them?" |
| Contact | Conversion | "How do I reach them?" |
| Footer | Closure + secondary navigation | "What else is here / legal info?" |

## 4. Content outline per section

### 1. Hero — `#home`
- **Heading (h1):** `[PLACEHOLDER: Full name]` + headline, e.g. *"[PLACEHOLDER: Profession — e.g. 'Frontend Developer']"*
- **Copy:** 1–2 sentences, max ~30 words. `[PLACEHOLDER: value proposition]`
- **Visual:** `[PLACEHOLDER: portrait photo, right side on desktop]`
- **CTAs:** Primary button "View my work" → `#projects`; Secondary link "Get in touch" → `#contact`

### 2. About — `#about`
- **Heading (h2):** "About me"
- **Copy:** 2 short paragraphs, ~80–120 words total. `[PLACEHOLDER: biography — to be provided]`
- **Optional:** small facts row (location, languages, years of experience) — only with real data.

### 3. Skills — `#skills`
- **Heading (h2):** "Skills"
- **Content:** 3–4 grouped skill categories (e.g. by discipline), each with 4–8 items as badges/list. `[PLACEHOLDER: real skills list]`
- **Copy length:** labels only, no prose.
- **CTA:** none.

### 4. Projects — `#projects`
- **Heading (h2):** "Projects"
- **Intro copy:** 1 sentence, ~15 words.
- **Content:** grid of 3–6 project cards (fields in §5). `[PLACEHOLDER: real projects]`
- **CTA per card:** "View project" link — only with a real public URL; otherwise omitted (no dead links).

### 5. Services — `#services` *(optional)*
- **Heading (h2):** "Services"
- **Content:** 3 service cards — title + 1–2 sentence description each. `[PLACEHOLDER: real services]`
- **CTA:** "Discuss a project" → `#contact`

### 6. Experience — `#experience` *(optional)*
- **Heading (h2):** "Experience"
- **Content:** vertical timeline or list — role, company, dates, 1-line description. Max 5 entries. `[PLACEHOLDER: verified history only]`

### 7. Education — `#education` *(optional)*
- **Heading (h2):** "Education"
- **Content:** list — degree/certification, institution, year. Max 4 entries. `[PLACEHOLDER: verified info only]`

### 8. Testimonials — `#testimonials` *(optional)*
- **Heading (h2):** "Testimonials"
- **Content:** 1–3 quote cards — quote (max ~40 words), name, role/company. **Only genuine, approved quotes.**

### 9. Contact — `#contact`
- **Heading (h2):** "Contact"
- **Copy:** 1 sentence inviting contact, ~15 words.
- **Left column:** `[PLACEHOLDER: email]`, `[PLACEHOLDER: location]`, social link icons `[PLACEHOLDER: real URLs — LinkedIn / GitHub / etc.]`
- **Right column:** form — Name, Email, Message (client-side validation only; submit shows honest "delivery not yet integrated" notice per FR-5).
- **CTA:** form submit button "Send message" + direct email link.

### 10. Footer
- See §7.

## 5. Project-card content fields

| Field | Required | Notes |
|---|---|---|
| Title | ✅ | Real project name |
| Category | ✅ | 1–2 tags (e.g. "Web", "Design") — enables optional filtering later |
| Short summary | ✅ | 1–2 sentences, max ~25 words |
| Juan Carlos's role | ✅ | e.g. "Solo developer", "Lead designer" |
| Tools / skills used | ✅ | 3–6 items as small badges |
| Image | ✅ | Screenshot or mockup, ~1200×800px, with alt text |
| Public URL | Optional | Live site / repo / case study — **omitted entirely if none** |

## 6. Rules for optional sections

- **Services:** omitted unless Juan Carlos offers freelance/contract services and provides real offerings.
- **Testimonials:** omitted unless at least one genuine, approved testimonial with attributable name exists. **Never fabricated.**
- **Experience:** omitted unless verified roles/companies/dates are provided.
- **Education:** omitted unless verified credentials are provided.
- If a section is omitted: its nav label is removed, the anchor is not used, and no empty placeholder section ships in Release 1.

## 7. Footer content outline

- Brand/name line: `© 2026 [PLACEHOLDER: Full name]`
- Mini anchor nav (same labels as header)
- Social icons (same links as Contact — real URLs only)
- Credit line: "Built with HTML, CSS & Bootstrap 5" *(optional — default: include; see §9)*

## 8. Required images & assets

| # | Asset | Format | Approx. size | Status |
|---|---|---|---|---|
| 1 | Portrait photo | JPG/WebP | ~800×800px | ❓ Missing |
| 2 | Project screenshots ×3–6 | JPG/WebP | ~1200×800px each | ❓ Missing |
| 3 | Favicon | ICO/SVG/PNG | 32×32px + 180×180px apple-touch | ❓ Missing |
| 4 | Social icons | Inline SVG (Bootstrap Icons) | — | Available via library, no file needed |
| 5 | OG share image (optional) | JPG | 1200×630px | ❓ Missing — can reuse portrait |

## 9. Default decisions (pending explicit confirmation)

These were proposed as recommendations and approved as working defaults; they can be revised in any later phase:

1. **Optional sections:** build with clearly marked `TODO` placeholders during development; omit any section lacking real data before public release.
2. **Project count:** design for a grid of up to 6 cards (3 per row on desktop), shipping with as many real projects as are provided (minimum 3 recommended).
3. **Nav merge:** if both Experience and Education are included, they sit under one nav label "Background" → `#experience`.
4. **Language:** English (single language) unless changed before implementation.
5. **Footer credit line:** include "Built with HTML, CSS & Bootstrap 5".

## 10. Placeholder inventory

All placeholders will be visibly marked in code as `<!-- TODO: replace [field] -->` comments and visually identifiable placeholder styling where applicable:

- Full name, professional headline, value proposition
- Biography (~80–120 words)
- Portrait photo
- Skills list (3–4 groups)
- 3–6 projects (all fields from §5)
- Services (3 cards) — if included
- Experience entries — if included
- Education entries — if included
- Testimonials — only if genuine and approved
- Email, location, social URLs
- Favicon, OG image
