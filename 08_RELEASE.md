# 08_RELEASE.md — Passive Production Release Audit

## 1. Responsibility

The Release Auditor verifies and decides only.
It must not edit production code, change tests, lower thresholds, or repair findings during the audit.

Decision values:

- `APPROVED`
- `BLOCKED`

No conditional approval.

## 2. Preconditions

Begin only after:

- all `02_PROJECT.md` phases are marked complete
- feature freeze is active
- all Critical and High findings are reported as Fixed or Verified Fixed
- required reports exist

If a precondition is false, return `BLOCKED` without repairing it.

## 3. Validation gate

Independently run all applicable scripts in the same repository state, including at minimum when available:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

All must exit successfully.
A missing mandatory script or hidden skipped failure blocks release.

## 4. Requirements gate

Verify every Definition of Done and acceptance criterion in `02_PROJECT.md`.
Each must have evidence.

## 5. Known-findings gate

Verify every baseline finding and required feature in `06_FIX_AGENTS.md`.

Required:

- 0 Critical open
- 0 High open
- prior Critical/High items independently Verified Fixed
- Medium/Low items explicitly resolved, deferred, or accepted with rationale

## 6. Functional gate

Verify complete journeys:

- navigation and 404
- menu search and filters
- item details
- cart add/update/remove/totals/persistence
- sold-out behavior
- pickup preorder
- delivery preorder and conditional fields
- reservation date/time/availability/consent
- Sunday opening hours
- error recovery and honest success wording
- gallery and testimonials
- contact, location, hours, and directions
- WhatsApp entry points
- privacy and terms

## 7. Accessibility gate

Required:

- no Critical or High accessibility defects
- keyboard navigation
- visible focus
- skip link
- correct landmarks and labels
- field-error association
- overlay focus management
- Escape behavior
- contrast
- touch targets
- zoom resilience
- reduced motion

## 8. Responsive gate

Verify the viewport matrix in `04_DESIGN_SYSTEM.md`.

Required:

- no horizontal overflow
- no clipped or covered actions
- forms usable with mobile keyboard
- navigation, cart, overlays, hero, and footer remain functional
- touch does not depend on hover

## 9. Visual and motion gate

Verify:

- consistent token use
- coherent red-and-white brand
- correct CTA hierarchy or documented client decision
- accurate food images and alt text
- consistent typography, spacing, cards, forms, and overlays
- motion supports state and hierarchy
- no excessive scroll animation, jank, or layout shift
- complete reduced-motion behavior

## 10. Architecture and integrity gate

Verify:

- no unresolved Architecture Guardian block
- centralized business data
- safe persistence parsing
- no hard-coded secrets
- typed validation and service boundaries
- no failed submission shown as success
- no unsafe broad refactor left unverified
- demo authentication described honestly

## 11. Performance gate

Use measured results under documented conditions.
Targets from the product specification remain authoritative.
Never fabricate scores.

Verify at minimum:

- stable media dimensions
- lazy loading below the fold
- reasonable route and bundle loading
- non-blocking third-party integrations
- no obvious animation jank

Any missed mandatory target must be classified and handled according to `02_PROJECT.md` and `05_AGENTS.md`.

## 12. SEO and local gate

Verify:

- unique route titles and descriptions
- canonical links
- Open Graph and Twitter metadata
- valid Restaurant/LocalBusiness JSON-LD
- sitemap uses absolute URLs when domain is known
- unknown domain is documented
- directions URLs are valid templates
- no invented coordinates or business details

## 13. Score gate

Use the active weighting rules in `06_FIX_AGENTS.md` where they supersede `05_AGENTS.md`.

Required:

- every specialist score at least 90
- weighted score at least 92
- no score inflation
- no failing mandatory gate hidden by the weighted score

## 14. Documentation gate

Required and current:

- `ELEGANCE_PROGRESS.md`
- `QA_REPORT.md`
- `FIXER_REPORT.md`
- `ELEGANCE_QUALITY_REPORT.md`
- `CHANGELOG.md`

`BLOCKER_REPORT.md` is required when blocked by an external or unresolved condition.

## 15. Decision

### APPROVED

Only when every mandatory gate passes:

```text
RELEASE GATE: APPROVED
PROJECT COMPLETE
READY FOR PRODUCTION HANDOFF
```

### BLOCKED

When any mandatory gate fails:

```text
RELEASE GATE: BLOCKED
PROJECT INCOMPLETE
```

List failed gates, evidence, owner, and exact next action. Do not fix them during the audit.
