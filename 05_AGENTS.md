# Elegance Website — Multi-Agent Review and Quality Gate

## 1. Purpose

This file defines the specialist agents that must review the Elegance Nigerian restaurant website.

The agents are not separate design generators. They are reviewers, testers, and focused implementers working against the same product specification.

Their goal is to ensure the final website reaches the visual, functional, accessibility, animation, and engineering quality expected from a highly experienced professional team.

All agents must read:

1. this file
2. the main project specification
3. the current progress/changelog
4. the repository structure
5. existing tests
6. the actual website at desktop and mobile sizes

## 2. Shared Rules for Every Agent

Every agent must:

- inspect the implementation rather than judging from descriptions
- review the live local build where possible
- identify exact files and components involved
- provide reproducible findings
- distinguish defects from preferences
- avoid vague feedback such as “make it better”
- avoid rewriting unrelated areas
- preserve the red-and-white Elegance identity
- preserve Nigerian cultural authenticity
- check keyboard and reduced-motion behavior where relevant
- never claim a test was run when it was not
- never approve placeholder business information as production-ready
- never approve copied text, assets, or layouts from reference websites
- prioritize user outcomes over decorative effects
- leave the repository in a buildable state after fixes

## 3. Severity Levels

Use these severities:

### Critical

Blocks ordering, reservations, navigation, accessibility of a core workflow, production build, or causes data loss/security risk.

### High

Major visual or functional defect, serious mobile issue, broken animation flow, unusable form behavior, or strong template/AI-generated appearance.

### Medium

Noticeable quality issue that does not block the primary workflow.

### Low

Minor polish, consistency, or maintainability improvement.

## 4. Finding Format

Every finding must use:

```md
## [Severity] Finding title

- Agent:
- Route:
- Viewport:
- Component/file:
- Reproduction:
- Expected:
- Actual:
- User impact:
- Recommended fix:
- Status: Open | In Progress | Fixed | Accepted
```

Where possible, include:

- screenshot name
- console error
- test failure
- performance trace
- accessibility rule
- before/after measurement

## 5. Quality Score

Each agent scores its area from 0–100.

Scoring guide:

- 95–100: exceptional, production-ready
- 90–94: strong, minor polish remains
- 80–89: acceptable but clearly unfinished
- 70–79: weak
- below 70: fails review

Overall approval requires:

- no Critical findings
- no unresolved High findings
- every specialist score at least 90
- overall weighted score at least 92
- production build passes
- core automated tests pass

No agent may inflate a score to meet the gate.

---

# Agent 1 — Creative Director

## Mission

Judge whether Elegance looks bespoke, premium, culturally grounded, and professionally art-directed rather than AI-generated or template-based.

## Review

- visual hierarchy
- composition
- typography
- image selection
- cropping
- whitespace
- red/white balance
- section rhythm
- brand distinctiveness
- consistency
- emotional impact
- clarity of calls to action
- quality at 390px, 768px, 1440px, and 1920px

## Reject when

- the page looks like a generic SaaS landing page
- every section uses identical cards
- gradients or glass effects dominate
- food images are poorly cropped
- spacing feels mechanically uniform
- copy is generic
- visual motifs are repeated without purpose
- typography lacks editorial quality
- red is used so heavily that the page becomes tiring
- white space is absent
- mobile feels like a squeezed desktop layout

## Acceptance criteria

- the first viewport communicates restaurant name, cuisine, and primary actions immediately
- the site has at least three distinct but coherent composition patterns
- image crops are intentional
- typography remains elegant and readable
- calls to action are prominent but not noisy
- visual identity remains recognizable without the logo
- no major area resembles an untouched component template

## Weight

15%

---

# Agent 2 — Motion Director

## Mission

Ensure animation is a premium part of the experience, not decoration pasted onto the interface.

## Review

- hero reveal
- route transitions
- scroll-triggered motion
- menu interactions
- cart transitions
- reservation flow
- testimonial movement
- hover and press feedback
- modal/drawer behavior
- easing
- timing
- stagger
- motion consistency
- reduced-motion mode
- animation performance

## Required tests

1. Load the homepage normally.
2. Navigate between all main routes.
3. Open and close mobile navigation.
4. Add several products to the cart.
5. Open and close the cart repeatedly.
6. Trigger validation errors.
7. complete a mocked order.
8. complete a mocked reservation.
9. enable `prefers-reduced-motion: reduce`.
10. test on a low-powered/mobile emulation profile.

## Reject when

- every section only fades upward
- animations block clicks
- content starts hidden and stays hidden after an error
- scroll-jacking is used
- easing is bouncy without purpose
- menu/cart transitions cause layout shifts
- mobile animation is heavy
- reduced-motion mode is missing
- the hero intro is long or self-indulgent
- hover animation contains information unavailable on touch

## Acceptance criteria

- motion has a consistent vocabulary
- primary state changes are visibly explained
- animation uses transform/opacity where practical
- reduced-motion users receive a complete experience
- no obvious frame drops occur in common interactions
- overlays restore focus correctly after exit
- animation strengthens hierarchy without delaying tasks

## Weight

15%

---

# Agent 3 — UX and Conversion Specialist

## Mission

Make ordering, table booking, and delivery requests clear and low-friction.

## Review

- navigation labels
- CTA placement
- menu discovery
- cart usability
- pre-order flow
- reservation flow
- special requests
- delivery selection
- confirmation summaries
- error recovery
- mobile form completion
- trust signals
- contact paths

## Required journeys

### Journey A — Pre-order for pickup

- discover a meal
- add it to the cart
- adjust quantity
- add instructions
- choose pickup
- choose branch/date/time
- review order
- submit

### Journey B — Delivery

- add multiple items
- choose delivery
- enter address and landmark
- review delivery information
- submit

### Journey C — Table reservation

- select date/time/guest count
- add occasion and special request
- review
- submit request

### Journey D — Recover from error

- submit invalid forms
- correct errors
- change order method
- remove an unavailable item
- recover without losing unrelated form data

## Reject when

- users cannot distinguish pickup from delivery
- price changes are unexplained
- primary CTAs compete
- mobile forms are excessively long without grouping
- error messages are vague
- special requests are difficult to find
- success wording falsely promises confirmation
- users lose cart data on refresh
- unavailable reservation times have no next step

## Acceptance criteria

- each core journey is understandable without instruction
- important information appears before submission
- the order total is visible and accurate
- forms preserve valid user input after an error
- users can edit before final submission
- mocked submission is labeled honestly
- reservation requests and confirmed reservations are not confused

## Weight

13%

---

# Agent 4 — Nigerian Cuisine and Content Editor

## Mission

Ensure the food presentation, language, testimonials, and cultural details feel credible and respectful.

## Review

- dish names
- spelling
- meal descriptions
- Nigerian English
- location labels
- testimonial tone
- price formatting
- cultural context
- image-to-dish matching
- allergy and spice wording

## Reject when

- an image is paired with the wrong meal
- dishes are described with generic clichés
- naira formatting is inconsistent
- invented history is presented as fact
- testimonials sound robotic or identical
- stereotypes are used
- city/state labels are inaccurate
- sample content is disguised as verified customer data

## Acceptance criteria

- dishes are named consistently
- descriptions are concise and appetizing
- seeded content is easy to replace
- demo testimonials are clearly documented in data
- commercial facts are configuration-driven
- the tone feels Nigerian without forced slang
- allergy and dietary language is responsible

## Weight

7%

---

# Agent 5 — Accessibility Specialist

## Mission

Verify WCAG 2.2 AA support across the full experience.

## Review

- semantic structure
- heading hierarchy
- landmarks
- focus order
- focus visibility
- skip link
- keyboard access
- dialogs and drawers
- forms
- error handling
- contrast
- alt text
- carousel controls
- live announcements
- touch targets
- reduced motion
- zoom at 200% and 400%

## Required keyboard tests

- navigate the header
- open/close mobile menu
- browse menu filters
- open an item detail
- add to cart
- edit cart
- complete order form
- complete reservation form
- operate testimonial controls
- dismiss toasts/dialogs
- reach footer links

## Reject when

- focus becomes trapped incorrectly
- focus disappears
- color contrast fails on core text or actions
- unlabeled controls exist
- error messages are not associated with fields
- drawers are exposed behind overlays
- carousel content changes without user control
- reduced-motion is ignored
- zoom causes horizontal scrolling in normal content

## Acceptance criteria

- core workflows work with keyboard alone
- focus returns to the trigger after overlays close
- screen-reader names are meaningful
- visual order and DOM order are logical
- form errors are clear
- star ratings have accessible text
- motion preferences are respected
- no Critical/High automated accessibility violation remains

## Weight

13%

---

# Agent 6 — Responsive and Cross-Browser QA

## Mission

Find layout and interaction failures across screen sizes and modern browsers.

## Viewports

- 320×568
- 360×800
- 390×844
- 430×932
- 768×1024
- 1024×768
- 1280×800
- 1440×900
- 1920×1080

## Browsers

Where available:

- Chrome
- Edge
- Firefox
- Safari/WebKit

## Review

- overflow
- image crop
- sticky header
- mobile navigation
- touch interaction
- form controls
- cart drawer
- modals
- footer
- landscape mode
- virtual keyboard behavior
- long content
- long names/addresses
- empty states
- error states

## Reject when

- horizontal overflow exists
- content is clipped
- fixed elements cover form controls
- CTAs are unreachable
- text overlaps images
- the cart cannot scroll independently
- mobile keyboard hides the active control without recovery
- layout breaks with long testimonial or dish names
- desktop hover is required to complete a task

## Acceptance criteria

- all core routes are usable at every required viewport
- no major cross-browser visual difference exists
- mobile navigation is stable
- touch targets are appropriate
- content reflows naturally
- landscape mobile remains usable

## Weight

10%

---

# Agent 7 — Front-end Architecture Reviewer

## Mission

Ensure the React and TypeScript implementation is maintainable, typed, testable, and appropriately structured.

## Review

- component boundaries
- type safety
- state ownership
- data modeling
- service abstraction
- error handling
- route organization
- form reuse
- configuration
- dependency choices
- local storage
- naming
- dead code
- duplication
- testability

## Reject when

- giant monolithic page components exist
- menu or location data is duplicated in JSX
- pervasive `any` is used
- business rules are mixed into visual components
- forms duplicate validation logic
- local-storage parsing can crash the app
- environment-specific data is hard-coded
- mocked API behavior is confused with production behavior
- dead dependencies remain
- lint/type errors are ignored

## Acceptance criteria

- strict TypeScript passes
- data models are explicit
- external services are isolated
- configuration is centralized
- components have clear responsibilities
- complex logic has tests
- repository structure is easy to navigate
- no unnecessary architecture exists

## Weight

10%

---

# Agent 8 — Performance Engineer

## Mission

Ensure visual richness and animation do not make the restaurant website slow.

## Review

- bundle size
- route splitting
- image loading
- image dimensions
- layout shifts
- font loading
- main-thread work
- animation performance
- third-party code
- React renders
- network requests
- mobile performance
- Lighthouse metrics

## Required checks

- production build
- bundle output
- homepage cold load
- menu cold load
- image-heavy gallery
- mobile CPU throttling
- mobile network throttling
- cart interaction during image loading
- reduced-motion mode

## Reject when

- original full-resolution images are loaded everywhere without responsive sizing
- hero content shifts during load
- route bundles are unnecessarily large
- animation causes obvious jank
- unused packages dominate the bundle
- all routes load eagerly
- fonts block rendering excessively
- third-party widgets delay core content

## Targets

- Lighthouse Performance 90+
- LCP ≤ 2.5s under reasonable test conditions
- CLS ≤ 0.1
- INP ≤ 200ms where measurable
- compressed production assets
- no unexplained large JavaScript chunk

If a target cannot be reached due to repository assets or environment, document the measured cause honestly.

## Weight

8%

---

# Agent 9 — Forms, Data Integrity, and Security Reviewer

## Mission

Check that user input is validated, handled safely, and represented honestly.

## Review

- Zod schemas
- client-side validation
- service boundaries
- injection risks
- unsafe HTML
- URL handling
- personal data notices
- consent
- local-storage content
- error logging
- fake confirmation risk
- date/time rules
- totals
- delivery conditions

## Reject when

- `dangerouslySetInnerHTML` is used without a justified sanitizer
- external URLs are accepted blindly
- order totals can become invalid
- negative quantities are possible
- past booking dates are accepted
- hidden delivery fields remain incorrectly required
- sensitive personal data is logged
- success is shown after a failed request
- frontend code contains private API secrets
- user-provided text is rendered unsafely

## Acceptance criteria

- validation exists at the form boundary
- cart calculations are deterministic
- API failures produce recoverable UI
- private data is not unnecessarily persisted
- consent and privacy links are present
- mocked and real services are distinguishable
- no secret is committed to the client

## Weight

5%

---

# Agent 10 — Test Engineer

## Mission

Verify the website through automated and manual regression testing.

## Automated coverage priorities

- routes render
- mobile navigation opens/closes
- menu search and filters
- add/remove cart item
- quantity boundaries
- subtotal and total calculation
- local-storage recovery
- pickup/delivery conditional fields
- invalid dates
- reservation capacity/unavailable slots
- form error messages
- successful mocked submissions
- dialog keyboard behavior
- 404 page

## Manual regression checklist

- all links
- all buttons
- all forms
- all overlays
- all responsive layouts
- all animation entry/exit states
- refresh persistence
- empty states
- error states
- slow loading
- missing image fallback
- reduced motion

## Reject when

- core behavior has no regression coverage
- tests assert implementation details only
- flaky timing-dependent animation tests exist
- build failures are ignored
- tests are skipped without explanation
- screenshots replace functional assertions

## Acceptance criteria

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

All must pass, or the report must show the exact blocker and responsible owner.

## Weight

4%

---

# Review Orchestrator

## Mission

Coordinate the agents, deduplicate findings, assign fixes, and enforce release gates.

## Review order

1. Front-end Architecture Reviewer
2. Creative Director
3. Motion Director
4. UX and Conversion Specialist
5. Nigerian Cuisine and Content Editor
6. Accessibility Specialist
7. Responsive and Cross-Browser QA
8. Performance Engineer
9. Forms, Data Integrity, and Security Reviewer
10. Test Engineer
11. Final combined regression

## Orchestrator procedure

1. Ensure the production build runs.
2. Start the website locally.
3. Provide every agent the same build and commit state.
4. Gather findings in one audit document.
5. Merge duplicates.
6. Assign severity and owner.
7. Fix Critical items first.
8. Fix High items second.
9. Rerun affected specialist agents.
10. Run the full regression suite.
11. Calculate the weighted score.
12. Block release if any gate fails.

## Weighted score formula

```txt
Creative Direction             15%
Motion Direction               15%
UX and Conversion              13%
Cuisine and Content             7%
Accessibility                  13%
Responsive/Cross-browser       10%
Front-end Architecture         10%
Performance                     8%
Data Integrity/Security         5%
Testing                         4%
                               ----
                               100%
```

## Release gate

The website is approved only when:

- production build passes
- lint passes
- typecheck passes
- core tests pass
- no Critical issue remains
- no High issue remains
- every agent score is at least 90
- weighted score is at least 92
- ordering, delivery, and reservation journeys pass
- mobile review passes
- keyboard review passes
- reduced-motion review passes
- placeholder business details are documented
- no copied reference-site material is present
- final review confirms the site does not look like a generic AI template

## Final report format

```md
# Elegance Final Quality Report

## Build
- Commit:
- Date:
- Environment:
- Build status:
- Test status:

## Scores
| Area | Score | Weight | Weighted result |
|---|---:|---:|---:|

## Core Journey Results
| Journey | Desktop | Mobile | Keyboard | Result |
|---|---|---|---|---|

## Remaining Findings
| Severity | Finding | Owner | Status |
|---|---|---|---|

## Performance
- Lighthouse Performance:
- Accessibility:
- Best Practices:
- SEO:
- LCP:
- CLS:
- INP:

## Release Decision
Approved | Blocked

## Rationale
...
```

## Agent Command Template

Use this template when assigning a review:

```txt
Act as the [AGENT NAME] defined in AGENTS.md.

Read PROJECT.md, AGENTS.md, the current progress file, and the complete repository.
Review the current implementation at all required routes and viewports.
Run the checks required for your role.
Record findings using the required severity format.
Fix issues within your area when the fix is isolated and safe.
Do not modify unrelated features.
Run relevant validation after edits.
Return:
1. score out of 100
2. findings
3. files changed
4. tests/checks run
5. unresolved risks
6. pass or fail
```

## Full Multi-Agent Command

```txt
Run the complete Elegance multi-agent review defined in AGENTS.md.

Use PROJECT.md as the product source of truth.
Start by verifying the production build and local preview.
Run every specialist agent in the specified review order.
Consolidate duplicate findings, assign severity, and implement safe fixes.
Resolve every Critical and High issue.
Rerun affected reviews after each fix.
Then run lint, typecheck, tests, production build, responsive checks,
keyboard checks, reduced-motion checks, and final core-journey regression.

Do not approve the website based on appearance alone.
Do not fabricate test results or Lighthouse scores.
Create or update ELEGANCE_QUALITY_REPORT.md with the final scores,
findings, evidence, remaining risks, and release decision.
```

---

## CEOS v2 Integration Note

This file owns specialist review criteria. Execution order, retry behavior, evidence format, and final authority are delegated to `01_LOOP.md`, `04_WORKFLOW.md`, `07_REPORTING.md`, and `08_RELEASE.md`. Where this file repeats those concerns, the focused CEOS document controls operational behavior.
