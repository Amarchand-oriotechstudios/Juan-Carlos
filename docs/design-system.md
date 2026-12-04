# Design System — Juan Carlos Personal Portfolio Website

**Status:** Approved (Design phase, 2026-11-27)
**Caveat:** Juan Carlos's profession, audience and content remain unconfirmed. This direction is deliberately profession-neutral but distinctive; accent color and hero imagery should be tuned once the profession is provided. No facts about Juan Carlos are invented anywhere in this system.

---

## 1. Design concept & mood

**Concept: "Crafted Precision"** — an editorial, engineering-notebook aesthetic. Generous whitespace, strong typographic hierarchy, one confident accent color used sparingly (links, CTAs, active nav, section index numbers), and content on clean surfaces with precise hairline borders instead of heavy cards and shadows.

**Mood:** professional, calm, competent, contemporary — "a person who cares about detail".

**Deliberately avoided:** purple/blue gradients, glassmorphism, floating blobs, stock-illustration heroes, icon spam, scroll-jacking, parallax theatrics.

## 2. Color palette

Light theme, warm-neutral base with a single deep-teal accent:

| Token | HEX | Usage |
|---|---|---|
| `--color-bg` | `#FAFAF8` | Page background (warm off-white) |
| `--color-surface` | `#FFFFFF` | Cards, navbar, form fields |
| `--color-ink` | `#1A1D21` | Primary text |
| `--color-ink-muted` | `#5C636A` | Secondary text |
| `--color-line` | `#E3E1DC` | Hairline borders, dividers |
| `--color-accent` | `#0E6E5C` | CTAs, links, active states, details |
| `--color-accent-hover` | `#0A5748` | Hover/pressed |
| `--color-accent-ink` | `#FFFFFF` | Text on accent buttons |
| `--color-error` | `#B3261E` | Form validation only |

**Accessible combinations (WCAG 2.1 AA, calculated ratios — to be re-verified with a contrast checker during browser testing):**

- `#1A1D21` on `#FAFAF8` — 15.4:1 ✅ (body text)
- `#5C636A` on `#FAFAF8` — 6.2:1 ✅ (secondary text)
- `#0E6E5C` on `#FAFAF8` — 5.9:1 ✅ (links in body text)
- `#FFFFFF` on `#0E6E5C` — 5.9:1 ✅ (button text)
- `#FFFFFF` on `#0A5748` — 7.8:1 ✅

## 3. Typography

| Role | Font | Weights | Notes |
|---|---|---|---|
| Headings | **Fraunces** (Google Fonts) | 500, 600 | Modern serif with character; optical sizing for display |
| Body / UI | **Inter** (Google Fonts) | 400, 500, 600 | Highly legible workhorse sans |

Type scale (1.250 ratio, base 16px / 1rem):

| Element | Size | Weight | Line-height |
|---|---|---|---|
| Hero h1 | `clamp(2.5rem, 5vw, 4rem)` | 600 | 1.05 |
| Section h2 | 2rem (32px) | 600 | 1.15 |
| h3 / card titles | 1.25rem (20px) | 600 | 1.3 |
| Body | 1rem (16px) | 400 | 1.65 |
| Small / meta | 0.875rem (14px) | 500 | 1.5 |
| Section index label | 0.75rem (12px), uppercase, letter-spacing 0.12em | 600 | 1 |

Fallback stack: `Georgia, serif` / `system-ui, sans-serif`.

## 4. Layout, grid, spacing

- **Max content width:** 1140px, centered; `padding-inline: 1.5rem` (mobile) → `2rem` (desktop).
- **Grid:** Bootstrap 5 grid (12 cols); projects in `row-cols-1 row-cols-md-2 row-cols-lg-3`.
- **Section spacing:** `padding-block: 6rem` desktop, `4rem` mobile; sections separated by a 1px `--color-line` divider (not alternating background bands).
- **Section header pattern:** small index label (`01 — About`) + h2 + optional 1-line intro, left-aligned. The index label is the design's signature detail.
- **Breakpoints (Bootstrap 5):** `sm 576` · `md 768` · `lg 992` (nav collapses below this) · `xl 1200`.

## 5. Component styles

**Buttons**
- Primary: solid `--color-accent`, white text, radius 8px, padding `0.7rem 1.4rem`, weight 600. Hover → `--color-accent-hover` + `translateY(-1px)`. Focus → 3px outline, accent at 40% opacity, offset 2px. Active → no translate, darker.
- Secondary: transparent, 1px border ink at 20%, ink text; hover → accent border + accent text.
- Disabled: 50% opacity, `not-allowed` cursor.

**Navigation**
- Sticky top, surface background + 1px bottom border; subtle shadow appears only when scrolled.
- Links: `--color-ink-muted`, weight 500; hover → ink; active section → accent with 2px accent underline indicator.
- Mobile: hamburger opens standard Bootstrap collapse panel below the bar.

**Cards (projects, services)**
- White surface, 1px `--color-line` border, radius 12px, no shadow at rest; hover → border darkens + image scales 1.03 inside a clipped container.

**Tags / badges**
- Pill, radius 999px, background `--color-line` at 50%, ink-muted text, 12px, weight 500. Used for skills and project tools.

**Form fields**
- White, 1px `--color-line` border, radius 8px, padding `0.7rem 0.9rem`; focus → accent border + 3px accent ring at 25%; invalid → `--color-error` border + error text below field, `aria-invalid` + `aria-describedby` wired.

**Image treatment**
- Radius 12px, 1px `--color-line` border; portrait in a 4:5 frame; project shots in a 3:2 frame, `object-fit: cover`. No heavy filters, no duotone, no fake mockups.

## 6. Hero & project gallery composition

**Hero:** asymmetric two-column (7/5) on desktop — left: index label, h1 name, accent-colored role headline, 1–2 sentence value prop, primary + secondary CTA; right: portrait in a 4:5 frame with a thin offset accent border detail (single 2px accent line behind the frame). Mobile: stacks, portrait below text, ~60% width.

**Project gallery:** uniform 3-column card grid (→ 2 → 1). Card anatomy: 3:2 image, category tag, title, 2-line summary (clamped), role line, tool badges row, "View project →" text link only when a real URL exists. Optional filter: pill-button row (All + categories) with instant show/hide — included only if ≥4 real projects.

## 7. Borders, shadows, radius, icons

- **Radius scale:** 8px (inputs, buttons) · 12px (cards, images) · 999px (pills). Nothing else.
- **Shadows:** exactly two — `0 1px 2px rgba(26,29,33,.06)` (scrolled navbar) and `0 4px 16px rgba(26,29,33,.08)` (mobile menu panel / future modal). No card shadows.
- **Borders:** always 1px `--color-line`; accent only for focus/active emphasis.
- **Icons:** Bootstrap Icons (CDN), single family, only where they add meaning: social links, contact rows, form feedback. No decorative icons in headings.

## 8. Motion principles

- Transitions: `150–250ms ease` on color, border, transform. Nothing longer.
- Reveal effect (subtle): sections fade + `translateY(12px)` once via IntersectionObserver — disableable with one flag; content fully visible if JS fails.
- **`prefers-reduced-motion`:** all reveals/transitions disabled, smooth scrolling off, content static.
- No parallax, no scroll-jacking, no auto-playing carousels, no animated counters.

## 9. Mobile differences from desktop

| Aspect | Desktop | Mobile |
|---|---|---|
| Nav | Horizontal links + underline indicator | Hamburger + collapse panel |
| Hero | 2-column, portrait right | Stacked, portrait below, ~60% width |
| Type | Full scale | h1 clamp shrinks to ~2.5rem |
| Section padding | 6rem | 4rem |
| Projects | 3 columns | 1 column |
| Hover states | Full | Converted to focus/active; no hover-dependent info |
| Buttons | Inline pairs | Full-width stacked CTAs in hero |

## 10. Default decisions (pending explicit confirmation)

Approved as working defaults; revisable in later phases:

1. **Profession:** still unknown — accent and hero imagery to be tuned when provided.
2. **Accent color:** deep teal `#0E6E5C` (alternatives on file: indigo `#3B4BD8`, terracotta `#C4532E`, navy `#1D4ED8`).
3. **Typography:** Fraunces + Inter pairing confirmed (not all-sans).
4. **Theme:** light theme only for Release 1 (dark-mode tokens out of scope).
5. **Reveal animation:** subtle scroll reveal included, with reduced-motion opt-out.
