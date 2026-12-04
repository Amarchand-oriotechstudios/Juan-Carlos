# QA Report — Juan Carlos Personal Portfolio (Release 1)

**Date:** 2026-11-27
**Method:** Automated static/functional audit of shipped files (link/anchor integrity, asset availability, JS syntax, markup structure) executed in the project environment. **No real browser was available in this environment** — no Chrome/Edge/Firefox/Safari rendering is claimed below. Manual browser steps are listed for the owner.

---

## 1. Environment coverage

| Environment | Status |
|---|---|
| Chrome (current) | ❌ Not available here — manual test required |
| Edge (current) | ❌ Not available here — manual test required |
| Firefox | ❌ Not available here — manual test required |
| Safari | ❌ No test environment — manual test required |
| Desktop viewports (1024/1366/1440+) | ❌ Not rendered here — static CSS audit only |
| Mobile viewports (375/390–430/768) | ❌ Not rendered here — static CSS audit only |
| Local HTTP serving + network fetch | ✅ Verified (python http.server + curl) |
| JS syntax & code audit | ✅ Verified (node --check + review) |

## 2. Automated checks performed — all PASS

| # | Check | Result |
|---|---|---|
| 1 | Anchor integrity — all 9 in-page `href="#…"` targets exist (`#top`, `#main`, `#home`, `#about`, `#skills`, `#projects`, `#services`, `#experience`, `#contact`) | ✅ PASS |
| 2 | Dead links — no `href="#"`, no empty `href`, no live placeholder `mailto:` | ✅ PASS |
| 3 | External URLs in markup — only approved CDN assets; sample social URLs exist solely inside HTML comments (inert) | ✅ PASS |
| 4 | CDN reachability — Bootstrap 5.3.3 CSS+JS, Bootstrap Icons 1.11.3, Google Fonts CSS all returned HTTP 200 | ✅ PASS |
| 5 | JS syntax — all 4 files pass `node --check` | ✅ PASS |
| 6 | Listener audit — 9 `addEventListener` calls, each registered once inside guarded init functions; no duplicate-registration paths | ✅ PASS |
| 7 | Asset sweep — all 12 local references (CSS, JS, images, icon) return HTTP 200 over a local server | ✅ PASS |
| 8 | Markup balance — section 8/8, div 53/53, article 3/3, form 1/1, ul 12/12, ol 1/1, dl 1/1, landmarks 1/1/1/2 (main/header/footer/nav) | ✅ PASS |
| 9 | IDs — no duplicates; all `aria-describedby` targets resolve (from a11y pass) | ✅ PASS |
| 10 | Horizontal overflow guard — `overflow-x: clip` on body; no fixed pixel layout widths in CSS audit (only a 9px decorative dot) | ✅ PASS (static) |

## 3. Functional checklist status

| Item | Status |
|---|---|
| Navigation anchors reach correct sections | ✅ Verified statically (all targets exist; `scroll-padding-top` prevents sticky-nav overlap) — visual confirmation pending |
| Mobile menu opens/closes + accessible state | ⚠️ Code-verified (Bootstrap collapse manages `aria-expanded`; Escape/outside-click close; focus returns to toggler) — manual confirmation pending |
| CTA / social / project link destinations | ✅ All present links are in-page anchors; social/project URLs intentionally absent (no real URLs supplied; zero dead links shipped) |
| Project filters + empty state | ➖ Not enabled by design (3 placeholder cards < 4-project threshold); empty-state behavior is a documented requirement for when filters are enabled |
| Contact form validation, no false delivery | ✅ Code-verified: submit always prevented; required/email/min-length rules; honest "nothing was sent" status; no storage, no credentials |
| Broken images / missing assets | ✅ None — all references 200 |
| JS console errors | ⚠️ Syntax + guard audit clean; runtime console confirmation pending manual test |
| Horizontal overflow | ⚠️ Guarded in CSS; visual confirmation at real widths pending |
| Keyboard navigation + visible focus | ⚠️ Code-verified (native controls, `:focus-visible` ring, skip link); manual walkthrough pending |

## 4. Defects found & fixed in this pass

None — no new defects were found by the automated checks. Previously fixed defects (from earlier passes): dead placeholder mailto link, brand link missing accessible name, missing visually-hidden "(required)" text, stale section comment numbering, 40px social tap targets (now 44px), missing overflow guard, missing `id="top"` target.

## 5. Known limitations

1. **No browser rendering verified in this environment.** Chrome/Edge/Firefox/Safari, all viewport widths, runtime console, and visual overflow checks remain owner-manual (steps below).
2. **All visible content is placeholder** (name, bio, projects, contact details) per the approved placeholder strategy — the site must not be published until replaced with verified content.
3. **Optional placeholder sections** (Services, Experience, Education) ship in markup pending content decisions; remove before release if unfilled.
4. **Filters have no empty-state UI yet** — required only when filters are enabled (≥4 real projects).
5. **CDN dependency:** first load requires internet; offline, Bootstrap/Icons/fonts degrade to system styles (documented in README).
6. **Lighthouse/axe scores not measured** — no claims made; run manually and share reports for fixes.

## 6. Manual test steps for the owner (final sign-off)

```bash
cd "C:\Users\devops-ops2\Desktop\Projects\AI-Juan-Carlos-Portfolio-Website"
python -m http.server 8000
```

1. Open `http://localhost:8000/` in Chrome, then repeat in Edge and Firefox (and Safari if available).
2. F12 → Console: expect zero errors while scrolling, opening the mobile menu, and submitting the form empty and filled.
3. Device toolbar (Ctrl+Shift+M): sweep 375, 390, 430, 768, 1024, 1366, 1440px — no horizontal scrollbar; grids reflow 1→2→3 columns; hero stacks correctly.
4. Click every nav and footer link: each lands on its section, heading visible below the sticky navbar; active link shows the teal underline.
5. Mobile menu: open, tap a link (closes), reopen, press Escape (closes, focus on button), reopen, tap outside (closes).
6. Form: empty submit → field errors + focus on Name + status announcement; invalid email → specific message; valid submit → honest "not connected, nothing was sent" notice (never a success claim).
7. Keyboard only: Tab through the whole page — skip link first, visible focus ring at every stop, nothing unreachable.
8. Optional: run Lighthouse + axe DevTools and share the reports.
