# 04_DESIGN_SYSTEM.md — Elegance Visual and Interaction Guardrails

## 1. Purpose

Keep every route and feature visually coherent, premium, accessible, responsive, and recognizably part of the Elegance brand.
This document protects consistency; detailed product content remains in `02_PROJECT.md`.

## 2. Brand principles

The interface should feel:

- refined but warm
- premium without being sterile
- food-led and culturally credible
- confident in red and white
- clear enough for fast ordering and reservations

Avoid generic dashboard styling, excessive glassmorphism, random gradients, and repeated template-like cards.

## 3. Token rule

Use centralized tokens for:

- brand colors
- semantic colors
- text colors
- surfaces
- spacing
- typography
- radius
- shadow
- motion duration and easing
- breakpoints
- z-index layers

Do not introduce a one-off value when an existing token is suitable.
If a new recurring value is required, add one named token and document its purpose.

## 4. Color roles

Maintain clear semantic roles:

- Primary brand red: major conversion action and brand emphasis
- Dark red/deep neutral: headings, premium contrast, footer or dark surfaces
- White/cream: primary reading surfaces
- Neutral grays: supporting text, borders, disabled states
- Success, warning, and error: reserved for status, not decoration

Meet WCAG contrast requirements for text and interactive controls.

## 5. Typography

- One display hierarchy for major headings
- One highly readable body hierarchy
- Predictable sizes and line heights across routes
- Comfortable paragraph width
- No arbitrary font-size jumps
- Buttons and labels must remain readable at mobile sizes

Use semantic heading order independently of visual size.

## 6. Spacing and layout

- Use a consistent spacing scale.
- Preserve generous section rhythm without creating excessive scroll.
- Align content to shared containers.
- Keep form labels, inputs, help text, and errors consistently spaced.
- Use asymmetry intentionally, not accidentally.
- Avoid crowded mobile cards and oversized desktop dead space.

## 7. Core component consistency

### Buttons

- Primary: highest-priority conversion action
- Secondary: important alternative
- Tertiary/text: low-emphasis navigation or support action
- Destructive: removal only

States required:

- default
- hover where supported
- active
- focus-visible
- disabled
- loading where submission occurs

### Inputs

- visible label
- clear focus state
- error state
- help text when needed
- adequate touch height
- no placeholder-only labels

### Cards

Use cards only when grouping improves scanning.
Keep radius, borders, shadow, media ratio, and internal spacing consistent.

### Overlays

Drawers, dialogs, lightboxes, and menus must:

- have clear layering
- avoid viewport clipping
- trap focus only when modal
- close with Escape when appropriate
- restore focus
- remain usable with reduced motion

## 8. Navigation hierarchy

Important desktop destinations should be visible without an unnecessary extra interaction.
Primary and secondary CTAs must match the documented conversion hierarchy or a recorded client decision.
Mobile navigation must preserve the same destinations and remain keyboard-operable.

## 9. Imagery

- Every food image must match its dish or caption.
- Use stable aspect ratios and dimensions.
- Preserve subject focal points across breakpoints.
- Use lazy loading below the fold.
- Alt text describes meaningful content accurately.
- Decorative images use empty alt text.
- Approved testimonial portraits remain unchanged unless implementation quality requires adjustment.

## 10. Motion system

Motion must explain hierarchy, state, or continuity.

Use centralized durations and easing:

- micro interaction
- component transition
- section/page transition

Rules:

- avoid animating every element on scroll
- avoid scroll-jacking
- avoid heavy mobile parallax
- prefer transform and opacity
- prevent layout shift
- do not delay core input
- preserve focus during transitions
- disable or simplify nonessential motion under `prefers-reduced-motion`

## 11. Responsive system

Design mobile-first and verify at minimum:

- 320×568
- 360×800
- 390×844
- 430×932
- 768×1024
- 1024×768
- 1280×800
- 1440×900
- 1920×1080

Required:

- no horizontal overflow
- no hidden form controls
- no action covered by fixed UI
- touch does not depend on hover
- cart, menu, dialogs, and keyboard states remain usable
- typography and spacing scale cleanly

## 12. Accessibility integration

Accessibility is part of the design system, not a final patch.

Required:

- visible focus
- keyboard order matches visual order
- meaningful landmark structure
- skip link
- accessible names
- field error association
- touch targets
- zoom resilience
- reduced motion
- adequate contrast

## 13. Design System Guardian contract

The Design System Guardian reviews changed UI surfaces and final stabilization.
It does not redesign the product based on preference.

It checks:

- token reuse
- CTA hierarchy
- typography and spacing consistency
- component states
- responsive behavior
- image accuracy
- motion consistency
- accessibility integration
- brand coherence

Output:

- `PASS`
- `PASS WITH REQUIRED CHANGES`
- `BLOCKED`

Every blocking finding must cite a written rule or measurable defect.
