# Elegance — Fix, QA & Workflow Agents (v2)

This file supplements `02_PROJECT.md` and `05_AGENTS.md`. It does not replace them —
it adds workflow-specific agents, folds in real findings from a direct audit
of this repository (`npm install && lint && typecheck && test && build` were
actually run), and adds the two new features requested: a WhatsApp ordering
assistant and Google Maps / local SEO.

Read in this order: `02_PROJECT.md` → `05_AGENTS.md` → this file → the current
`ELEGANCE_PROGRESS.md`.

---

## 0. Baseline Findings — Already Confirmed, Do Not Re-Discover

These were verified directly (build run, files read). Every agent below should
treat these as open findings to close, not things to re-audit from scratch.

**Two things below are intentional client decisions, confirmed directly by
the client, and are not defects:** the testimonial portrait images, and the
existence of the sign-up/account feature. No agent should suggest removing
either or replacing the testimonial images. Where those items still appear
below, it's only to flag an implementation-quality issue within the feature
(e.g. the password hashing), never the feature or the image choice itself.

### [Medium] Sign-up feature uses a weak, non-cryptographic password hash
- Files: `src/state/auth.tsx`, `src/utils/auth.ts`, `src/pages/LoginPage.tsx`, `src/pages/SignUpPage.tsx`, `src/pages/AccountPage.tsx`
- Sign up / sign in / account is an intentional feature the client added on top of `02_PROJECT.md` — keep it. This finding is about the implementation quality, not the feature's existence.
- User accounts, including a "password hash," are stored entirely in `localStorage` (`elegance-users-v1`, `elegance-session-v1`) — expected for a front-end-only demo — but `hashPassword` is a hand-rolled 32-bit FNV-1a checksum, not a cryptographic hash. No real salt, trivially reversible/brute-forced by anyone reading the client bundle.
- Required fix: keep the feature and the local-storage-only architecture, but swap the hashing for something safer client-side (e.g. `crypto.subtle.digest('SHA-256', ...)` with a random per-user salt stored alongside the hash). Add a short on-page note that this is a demo account system with no server backend, so it's clear to anyone testing it. Do not remove the feature.

### [Critical] Test suite is flaky by calendar date
- File: `src/tests/app.test.tsx` (lines ~159, ~184)
- Tests hardcode selecting `10:00` for "tomorrow," but Sunday opening hours for both branches start at `12:00`. Any test run where "tomorrow" is a Sunday fails.
- Required fix: pick a time slot dynamically from the actual computed opening hours for that weekday, not a hardcoded string.

### [High] Menu image contradicts its own gallery caption
- Files: `src/data/menu.ts` (`beef-spaghetti` item), `src/components/home/GallerySection.tsx`
- `download (1).webp` is captioned in the gallery as *"Pounded yam served with rich egusi soup"* but is used on the menu as **"Party Stir Fry Spaghetti with Meatballs."**
- Required fix: source a real spaghetti photo for that item, or rename/recategorize the item to match what the photo actually shows (swallow + soup), and correct the gallery alt text either way so they agree.

### [Medium] Menu item id/name pairs are swapped
- File: `src/data/menu.ts`
- id `suya-skewers` → name "Gizzard Shawarma Wrap"; id `gizzard-wrap` → name "Suya Skewers."
- Required fix: rename ids to match their displayed names (`gizzard-shawarma-wrap` and `suya-skewers` respectively) and update any references.

### [Medium] Primary/secondary CTA hierarchy is inverted from spec
- File: `src/components/layout/Header.tsx`
- `02_PROJECT.md` §7: "primary 'Order Now' CTA, secondary 'Book a Table' CTA." Code applies `button-secondary` to Order Now and `button-primary` to Book a Table.
- Required fix: either swap the button styles to match the spec, or if the team has deliberately decided reservations are the primary conversion goal, update `02_PROJECT.md` to reflect that decision — don't leave code and spec disagreeing silently.

### [Medium] Desktop nav links are hidden behind an "Explore" dropdown
- File: `src/components/layout/Header.tsx`
- `02_PROJECT.md` §7 lists Home, Menu, Pre-order, Reservations, Delivery, About, Contact as desktop navigation — implying persistent, visible links. Current implementation nests all of them inside a single "Explore ▾" trigger, so none are visible without an extra interaction.
- Required fix: surface at minimum Menu, Reservations, and Delivery as persistent top-level links; keep secondary items (About, Contact, Privacy, Terms) in an overflow if space is tight.

### [High] No WhatsApp ordering assistant exists
- Confirmed via full-repo search: WhatsApp only appears as a text form option and unused config strings (`restaurantConfig.whatsapp`, per-branch `whatsapp` fields). No launcher, no chat UI, no `wa.me` link anywhere.
- See Agent 7 below for the build spec.

### [High] No Google Maps embed and no structured data at all
- Confirmed via full-repo search: no `<iframe>` map, no JSON-LD, no Open Graph or Twitter meta tags, no canonical URL.
- `public/sitemap.xml` uses relative URLs (`<loc>/</loc>`) — invalid per the sitemap protocol, which requires absolute URLs.
- See Agent 8 below for the build spec.

### [Low] Orphaned, unused stock images sitting in `/img`
- `istockphoto-2172317014-612x612.jpg`, the "leisure-young-long-haired..." avif, and "Homem bonito com um portátil" (man with a laptop) are not referenced anywhere in `src/`.
- Required fix: confirm truly unused, then remove them so the asset inventory in `02_PROJECT.md` §3 stays accurate and future agents don't accidentally use them.

### [Low] Logo file is a lossy `.jfif`
- `restaurantConfig.logoImage` points to `elegance logo.jfif`. JFIF/JPEG doesn't support transparency, which limits where the logo can be placed cleanly (e.g. over photos).
- Required fix: source or export a transparent PNG/SVG version if available; otherwise document this as a known limitation.

---

## 1. Shared Rules for Every Agent (in addition to `05_AGENTS.md` §2)

- Work against the **actual repository**, not the spec's description of it. Run commands; don't assume they'd pass.
- Every fix must be verified by rerunning `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build` before being marked Fixed.
- Cite the exact file and line for every finding, the way section 0 above does.
- If a finding in section 0 turns out to already be fixed by the time an agent runs, mark it "Verified fixed" with evidence rather than silently dropping it.
- Never mark a workflow "complete" while its own required fields, from `02_PROJECT.md`, are missing.

---

## 2. Agent A — Bug Fixer (General Defect Sweep)

### Mission
Find and fix functional defects that aren't owned by a specific workflow agent below: broken state, console errors, incorrect conditionals, dead code paths, TypeScript looseness.

### Required checks
- Full `grep` sweep for `any`, `// TODO`, `// FIXME`, disabled ESLint rules, and unused exports.
- Manually trigger every error state (invalid form submit, sold-out item add attempt, 404 route, empty cart checkout attempt).
- Confirm `useEffect` dependency arrays are correct (stale closures are a common silent bug).
- Check `localStorage` reads/writes are wrapped in try/catch everywhere they're used (cart, auth) so corrupted storage doesn't crash the app.

### Known seed issues
- Section 0's auth hashing and flaky test are this agent's first two fixes.

### Weight
15%

---

## 3. Agent B — QA / Release Gate Runner

### Mission
Own the loop from `01_LOOP.md`: run the full validation suite repeatedly, coordinate the other agents, and refuse to approve the release until every gate in `05_AGENTS.md` §5 and §"Release gate" passes for real.

### Required loop (do not skip steps)
```bash
npm run lint
npm run typecheck
npm run test
npm run build
```
- On any failure: assign to the owning agent, wait for a fix, rerun the full suite (not just the one command that failed — a fix can break something else).
- Once all four pass, run each workflow agent (C–H) in order, collect findings, fix Critical/High items, and loop again.
- Track pass count. If 5 full loops complete without reaching the gate, stop and produce a blocker report instead of continuing silently.

### Weight
10%

---

## 4. Agent C — Menu Workflow

### Mission
The `/menu` page, item detail modal, cart, and pre-order flow all present dishes correctly, consistently, and accurately.

### Review
- Every `MenuItem.image` matches the dish it's labeled as (cross-check against `GallerySection.tsx` alt text, which currently contradicts `menu.ts` — see section 0).
- Category filter, search, dietary filter, spice filter all work and have real empty/no-result states (`MenuFilters.tsx`, `MenuGrid.tsx`).
- Price formatting uses `currencyFormatter` (`Intl.NumberFormat('en-NG', ...)`) everywhere — no raw numbers or inconsistent symbols.
- Sold-out items are visibly disabled and cannot be added to cart (check `disabled={!item.available}` is actually enforced, not just visual).
- Item id/slug/name triples are internally consistent (fix the two swapped items in section 0).
- Special instructions field is present and passed through to the mocked order service (`orderService.ts`).

### Acceptance
- No image is used for a dish it doesn't depict.
- No two menu items have contradictory naming.
- Cart totals recompute correctly after quantity changes, removals, and sold-out edge cases.

### Weight
12%

---

## 5. Agent D — Reservations & Pre-order Workflow

### Mission
`/reservations` and `/pre-order` are fully functional, validated, and honest about what "submitting" actually does.

### Review
- Time slot generation (`buildTimeSlots` in `src/utils/date.ts`) correctly reflects each branch's per-weekday opening hours — including Sundays, which have different hours than the rest of the week and are exactly where the current test suite breaks (section 0).
- Past dates are rejected (`isPastDate`).
- Unavailable slots show a graceful alternative-time suggestion, not a dead end (`02_PROJECT.md` §11).
- Reservation and pre-order forms use React Hook Form + Zod (`orderSchemas.ts`), show inline errors, and focus the first invalid field.
- Delivery vs pickup conditionally requires address/landmark fields only when delivery is selected.
- Success copy says a request was *received*, never that it's *confirmed* (`02_PROJECT.md` §11 wording rule) — check `ReservationSuccessPage.tsx` and `OrderSuccessPage.tsx` literally say this.
- Consent checkbox is required and validated before submit.

### Required fix (seeded from section 0)
- Rewrite the two failing tests in `app.test.tsx` to select a time slot computed from the actual branch hours for whatever weekday "tomorrow" resolves to, instead of a hardcoded `10:00`.

### Weight
13%

---

## 6. Agent E — Gallery & Visual Asset Workflow

### Mission
Every image used anywhere in the site is accurate, intentional, and drawn from real repository assets — not filler.

### Review
- Audit every file in `/img` against every place it's referenced (`grep -rn "img/" src/`), and produce a table: filename → used in → caption/label claimed → does the image actually match.
- Flag any stock-photo-style asset used as if it were restaurant-specific content, **excluding the testimonial portraits, which are an intentional, approved choice and out of scope for this agent.**
- Remove or clearly justify unused files (`istockphoto-...jpg`, the avif portrait, the laptop-guy jfif).
- Confirm gallery images have accurate, non-contradictory alt text (fix the `download (1).webp` conflict from section 0).
- Confirm lazy loading, stable dimensions (no layout shift), and lightbox/zoom (if present) is keyboard-accessible.

### Acceptance
- Zero images anywhere in the site misrepresent what they depict.
- The `/img` folder contains only assets that are actually referenced in code.

### Weight
10%

---

## 7. Agent F — Location & Hours Workflow

### Mission
`LocationPreview.tsx`, `/contact`, `/delivery`, and the footer all present branch info correctly and consistently, sourced from `restaurantConfig`/`locations.ts` — never hard-coded per component.

### Review
- Every branch's address, phone, WhatsApp, and hours come from `src/config/restaurant.ts` / `src/data/locations.ts` only — grep for any hard-coded phone numbers, addresses, or hours strings outside the config file.
- Placeholder business info (currently literal `"Address placeholder..."` and `+234 000 000 0000`) is clearly marked as a placeholder in the UI or in a code comment so nobody ships it as real by accident — confirm this is documented in `ELEGANCE_PROGRESS.md`.
- Opening-hours display correctly reflects "closed today" / "opens at X" states per branch, per weekday, including Sunday's different hours.
- `directionsUrl` is currently `'https://example.com'` for both branches — not a real or even correctly-templated Maps link. This must be fixed as part of Agent H's Maps work (section 9) since it's the same underlying data.

### Weight
8%

---

## 8. Agent G — WhatsApp Ordering Assistant (New Feature)

### Mission
Build the WhatsApp ordering assistant that currently does not exist anywhere in the app (confirmed in section 0).

### Scope
- A floating, fixed-position WhatsApp launcher visible on `/`, `/menu`, `/delivery`, `/contact` at minimum — not blocking the cart drawer or mobile nav.
- Uses a `https://wa.me/<number>?text=<encoded message>` link built from `restaurantConfig.whatsapp` (strip non-digits) — never a hard-coded number.
- Context-aware pre-filled message where practical: from a menu item detail, prefill "Hi, I'd like to order [Dish Name]"; from the general launcher, a generic greeting.
- If a live WhatsApp Business API / chatbot backend isn't available in this environment, build the UI as a lightweight in-page chat shell with canned FAQ answers (hours, delivery zones, popular dishes pulled from `menu.ts`/`restaurantConfig`), clearly labeled as such in code and in `ELEGANCE_PROGRESS.md` — "UI complete, backend mocked." Do not imply a live human or AI agent is on the other end if there isn't one.
- Keyboard-operable, labeled, respects `prefers-reduced-motion` on open/close, doesn't trap focus.

### Acceptance
- Button present and functional on the routes above.
- No claim of live-agent availability that isn't true.
- Uses only `restaurantConfig` data — zero hard-coded phone numbers.

### Weight
7%

---

## 9. Agent H — Google Maps & Local SEO (New Feature)

### Mission
Close the gap confirmed in section 0: zero Maps presence, zero structured data, zero Open Graph/Twitter tags, invalid sitemap.

### Scope
- Embed a real Google Maps iframe (or a static map + "Get Directions" link, if an embeddable API key isn't available in this environment) on `/contact` and `/delivery`, per branch, driven by `locations.ts`.
- Fix `directionsUrl` for both branches to build a real `https://www.google.com/maps/dir/?api=1&destination=` URL from the branch address, instead of the current placeholder `'https://example.com'`.
- Add `Restaurant`/`LocalBusiness` JSON-LD structured data including name, address (from config, placeholder-marked), geo (only if real, otherwise omit rather than invent), opening hours, and price range.
- Add per-page Open Graph and Twitter Card meta tags (title, description, image, url) — extend `useDocumentMeta` or add a small head-tag utility; currently it only sets `<title>` and the description meta tag.
- Add a canonical URL tag per page.
- Fix `public/sitemap.xml` to use absolute URLs once a production domain is known; document this as a placeholder requiring a real domain in `ELEGANCE_PROGRESS.md` if one isn't available yet.

### Acceptance
- No invented address, phone number, or geo-coordinate ships as if real.
- JSON-LD validates against Schema.org's `Restaurant` type.
- Every route has a unique title, description, OG, and Twitter tag set.

### Weight
10%

---

## 10. Agent I — Final Requirements Compliance Auditor

### Mission
The gate-keeper. Reads `02_PROJECT.md`, `05_AGENTS.md`, this file, and the live repository, and produces a single pass/fail verdict — no partial credit, no score inflation.

### Procedure
1. Re-run the full validation suite (`lint`, `typecheck`, `test`, `build`) itself — never trust another agent's self-report.
2. Walk every acceptance criterion in `02_PROJECT.md` §23 "Definition of Done" and mark each Met / Not Met with file-level evidence.
3. Walk every finding in Section 0 of this file and confirm each is Verified Fixed, with evidence, or still Open.
4. Confirm the four required workflows explicitly named in this project — **Menu, Reservations, Gallery, Location/Hours** — each independently satisfy their agent's acceptance criteria above.
5. Confirm both new features — **WhatsApp ordering assistant** and **Google Maps/SEO** — meet Agent G and Agent H's acceptance criteria.
6. Recompute the weighted score using `05_AGENTS.md`'s formula plus this file's new agents folded in proportionally.
7. Apply the release gate from `05_AGENTS.md`: no Critical, no unresolved High, every score ≥ 90, weighted ≥ 92, all core journeys pass.
8. Write the verdict into `ELEGANCE_QUALITY_REPORT.md` using the existing report format, with an explicit "Blocked" or "Approved" decision and a plainly stated reason — never a fabricated score to force approval.

### Reject when
- Any Section 0 finding is marked "Fixed" without a corresponding code diff to point to.
- Any agent's report claims a check ran that the transcript doesn't actually show running.
- The report is "Approved" while `npm run test` or `npm run build` is failing.

### Weight
15%

---

## 11. Updated Weight Table

```txt
Bug Fixer (general)                    15%
QA / Release Gate Runner               10%
Menu Workflow                          12%
Reservations & Pre-order Workflow      13%
Gallery & Visual Asset Workflow        10%
Location & Hours Workflow               8%
WhatsApp Ordering Assistant             7%
Google Maps & Local SEO                10%
Final Requirements Compliance Auditor  15%
                                       ----
                                       100%
```

This supersedes the weight table in `05_AGENTS.md` for this phase of work; the
original 10 agents in `05_AGENTS.md` remain in force for the areas this file
doesn't re-scope (Creative Direction, Motion, Accessibility, Responsive QA,
Performance, general Cuisine/Content beyond what's captured in Section 0).

## 12. Exit Condition

Identical to `01_LOOP.md`'s loop — do not stop iterating until every
item in Section 0 is Verified Fixed, every agent above scores ≥ 90, the
weighted score is ≥ 92, and `lint`/`typecheck`/`test`/`build` all pass in the
same run. If a real blocker exists that can't be resolved in the current
environment (e.g. no live WhatsApp Business API access), stop and report it
honestly rather than faking completion.

---

## CEOS v2 Integration Note

This file owns repository-specific findings, workflows, and active weights. The fixes remain mandatory. Autonomous iteration, handoffs, report formats, and release decisions are governed by `01_LOOP.md`, `04_WORKFLOW.md`, `07_REPORTING.md`, and `08_RELEASE.md`.
