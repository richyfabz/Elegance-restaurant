# Elegance Nigerian Restaurant Website — Codex Project Specification

## 1. Mission

Build a polished, production-quality Nigerian restaurant website named **Elegance**.

The website must feel bespoke, premium, warm, culturally grounded, and professionally art-directed. It must **not** resemble a generic AI-generated template. The visual quality should reflect the work of a senior designer and front-end engineer with more than 20 years of experience.

The core customer actions are:

1. Browse Nigerian meals.
2. Pre-order meals for pickup or delivery.
3. Reserve a table.
4. Add special requests to an order or reservation.
5. Request doorstep delivery.
6. Read verified-looking customer testimonials.
7. View an overall five-star dining reputation.
8. Contact the restaurant or find its locations.

Use the following websites only as experience and quality references. Do not copy their source code, branding, layouts, text, or proprietary assets:

- https://panosrestaurant.gr/
- https://mamacassng.com/
- https://theplace.com.ng/

## 2. Required Technology

Use:

- React
- TypeScript
- Vite
- Semantic HTML5
- Modern CSS
- Framer Motion
- React Router
- React Hook Form
- Zod
- Lucide React icons
- Vitest
- React Testing Library

Do not use:

- Bootstrap
- jQuery
- large UI templates
- page-builder exports
- copied website code
- inline styles for the main design system
- unnecessary animation libraries
- stock images when matching local images already exist in `/img`

## 3. Repository Discovery — Do This First

Before creating or modifying components:

1. Inspect the complete repository.
2. Read all existing Markdown instruction files.
3. Inspect `package.json`, Vite configuration, TypeScript configuration, routes, components, styles, and tests.
4. Recursively inspect the restaurant image directory, especially:
   - `/img`
   - `/public/img`
   - `/src/assets`
5. Produce an internal asset inventory containing:
   - filename
   - path
   - likely subject
   - orientation
   - intended section
6. Reuse the actual Elegance logo and restaurant images.
7. Never invent an image filename.
8. Never overwrite original image files.
9. If an asset is unclear, use a graceful visual placeholder and leave a clear TODO rather than breaking the page.
10. Preserve working project conventions unless they conflict with this specification.

## 4. Brand Direction

### Brand name

**Elegance**

### Brand personality

- Refined
- Welcoming
- Nigerian
- Sophisticated
- Celebratory
- Trustworthy
- Contemporary
- Warm
- Excellent without being pretentious

### Visual concept

Create a premium red-and-white identity with carefully controlled contrast.

The site should feel like a modern Nigerian dining room: rich food photography, confident typography, generous spacing, restrained decorative details, and subtle references to Nigerian hospitality.

Avoid predictable AI-template traits:

- oversized gradient blobs
- random glassmorphism
- excessive rounded cards
- generic purple gradients
- repetitive three-column icon sections
- identical section layouts
- fake dashboard styling
- meaningless abstract shapes
- animations applied to every element
- generic marketing copy
- excessive shadows
- excessive use of pills
- perfectly symmetrical layouts everywhere

## 5. Design System

Create a centralized design system using CSS custom properties.

Suggested tokens:

```css
:root {
  --color-red-950: #4a0508;
  --color-red-900: #69090d;
  --color-red-800: #861017;
  --color-red-700: #a5141e;
  --color-red-600: #c51c28;
  --color-red-500: #dd2633;

  --color-white: #ffffff;
  --color-ivory: #fffaf6;
  --color-cream: #f8efe8;
  --color-charcoal: #191616;
  --color-muted: #6f6464;
  --color-border: rgba(91, 10, 14, 0.14);
  --color-success: #26734d;
  --color-warning: #b66a09;
  --color-error: #b42318;

  --font-display: "Playfair Display", Georgia, serif;
  --font-body: "Inter", Arial, sans-serif;

  --radius-sm: 0.5rem;
  --radius-md: 0.9rem;
  --radius-lg: 1.4rem;
  --radius-pill: 999px;

  --shadow-soft: 0 18px 55px rgba(55, 7, 10, 0.09);
  --shadow-card: 0 12px 32px rgba(55, 7, 10, 0.08);

  --container: 1240px;
  --section-space: clamp(5rem, 9vw, 9rem);
}
```

You may refine these values after testing contrast and image harmony.

### Typography

Use an editorial display typeface for headlines and a highly readable sans-serif for body copy.

Typography must have:

- clear hierarchy
- balanced line lengths
- responsive `clamp()` sizing
- deliberate letter spacing
- no tiny body text
- no more than two main font families
- visible focus and link states

### Layout

- Use a maximum content width around 1200–1280px.
- Use generous desktop whitespace.
- Use asymmetric compositions where appropriate.
- Keep mobile sections compact and purposeful.
- Avoid making every content group a card.
- Use image crops with art direction, not random aspect ratios.
- Maintain consistent section rhythm.

## 6. Site Architecture

Create these routes:

```txt
/
 /menu
 /pre-order
 /reservations
 /delivery
 /about
 /contact
 /privacy
 /terms
 /order-success
 /reservation-success
 /404
```

A cart drawer or order panel may be global rather than a separate route.

## 7. Global Header

Build a sticky, polished header.

Requirements:

- Elegance logo from the image folder
- navigation links
- primary “Order Now” CTA
- secondary “Book a Table” CTA
- cart indicator
- mobile menu
- transparent-over-hero state
- solid background after scrolling
- smooth but restrained transition
- keyboard accessibility
- active route state
- Escape closes mobile menu
- body scroll locks while mobile menu is open

Desktop navigation:

- Home
- Menu
- Pre-order
- Reservations
- Delivery
- About
- Contact

## 8. Homepage

### 8.1 Hero

Create a cinematic hero using the strongest available Nigerian food or restaurant image.

Include:

- refined eyebrow text
- emotionally confident headline
- short supporting copy
- “Explore Menu” button
- “Reserve a Table” button
- five-star trust signal
- subtle indication of delivery/pre-order availability

Suggested message direction:

> Nigerian cuisine, served with elegance.

Do not use this exact copy if stronger brand copy fits the available visuals.

Hero animation:

- reveal image with a masked or clipped transition
- stagger headline lines
- fade and translate supporting content
- subtle image scale from approximately 1.04 to 1
- tasteful scroll cue
- no dramatic bouncing
- no long intro that blocks interaction

### 8.2 Signature Dishes

Display 4–8 featured Nigerian meals based on available images.

Possible categories:

- Jollof rice
- Ofada rice
- Pounded yam and soup
- Egusi soup
- Amala and ewedu
- Seafood okra
- Suya
- Asun
- Grilled fish
- Moi moi
- Fried rice
- Pepper soup

Use only dishes supported by actual images or a clearly marked data placeholder.

Each item can include:

- dish name
- short natural description
- price in naira
- spice indicator where relevant
- dietary tags where accurate
- add-to-order action
- availability status

### 8.3 Brand Story

Create an editorial section introducing Elegance as a Nigerian restaurant devoted to quality ingredients, memorable hospitality, and beautifully prepared local cuisine.

Use a split layout with an image and layered text, but avoid a standard template feel.

### 8.4 Dining Services

Present:

- dine-in
- pre-order
- table reservation
- doorstep delivery
- special requests
- event or group dining inquiry

Each service should lead to the relevant workflow.

### 8.5 Experience Strip

Use a tasteful horizontal or editorial metric section:

- 5-star dining experience
- fresh daily preparation
- delivery coverage
- carefully selected Nigerian dishes

Do not invent unverifiable customer counts or years in business.

### 8.6 Testimonials

Build a premium testimonial experience using the testimonial portraits from the image folder.

Requirements:

- five-star rating display
- real Nigerian names or clearly marked demo content
- city/state labels such as Lagos, Abuja, Port Harcourt, Ibadan, Enugu, or Kano only where supported or explicitly presented as sample content
- concise natural-sounding reviews
- portrait
- accessible carousel controls
- swipe support on mobile
- pause on hover/focus
- no automatic rapid rotation
- no fake corporate titles unless supplied

Mark seeded testimonials in the data file as demo content so they can be replaced easily.

### 8.7 Gallery

Create an animated editorial gallery or masonry-inspired composition using food, interior, service, and customer images.

- use optimized image loading
- open images in an accessible lightbox only if it adds real value
- preserve aspect ratios
- include alt text
- avoid layout shifts

### 8.8 Reservation CTA

Create a high-impact red section with a white reservation card or an inverted white section with a red panel.

Include:

- date
- time
- guest count
- location
- CTA

This can be a compact entry point that routes to the full reservation form.

### 8.9 Location and Delivery

Show restaurant/service locations using data, not hard-coded repeated JSX.

Include:

- city or branch name
- address placeholder
- opening hours
- phone/WhatsApp placeholder
- delivery availability
- directions link placeholder

Do not invent exact addresses or telephone numbers. Put missing business details in a clearly documented content configuration file.

### 8.10 Footer

Include:

- logo
- concise brand statement
- navigation
- ordering links
- contact placeholders
- opening hours placeholders
- social links
- newsletter form
- privacy and terms
- current year generated programmatically

## 9. Menu Page

Build a full menu experience.

Features:

- category navigation
- search
- dietary filter
- spice filter
- price display in Nigerian naira
- featured items
- unavailable/sold-out state
- add-to-cart
- item detail modal or drawer
- special instructions field
- responsive behavior
- empty search state
- no-result state

Suggested categories:

- Rice dishes
- Swallows
- Soups
- Grills
- Seafood
- Small chops
- Sides
- Desserts
- Drinks

Store menu data in typed data files.

Example:

```ts
export type MenuItem = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  image: string;
  featured?: boolean;
  available: boolean;
  spiceLevel?: 0 | 1 | 2 | 3;
  tags?: string[];
};
```

Use `Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" })`.

## 10. Cart and Pre-order Workflow

Create a polished cart drawer and checkout-style pre-order flow.

Cart must support:

- add item
- remove item
- increase/decrease quantity
- item subtotal
- order subtotal
- optional delivery fee
- total
- special instructions
- pickup or delivery
- selected date and time
- persistent cart using local storage
- clear cart confirmation
- keyboard navigation
- mobile usability

Pre-order form fields:

- full name
- phone number
- email
- order method: pickup or delivery
- preferred date
- preferred time
- branch
- delivery address when delivery is selected
- landmark
- special request
- allergy notice
- preferred contact method
- consent checkbox

Validation:

- use React Hook Form and Zod
- show inline errors
- focus the first invalid field
- prevent dates in the past
- prevent impossible or closed times based on configurable opening hours
- display a clear success state
- do not falsely claim payment or backend submission succeeded

For the initial front-end version, submit to a mocked service and document the integration point.

Create a typed service abstraction such as:

```ts
export interface OrderService {
  createPreOrder(payload: PreOrderPayload): Promise<PreOrderResult>;
}
```

## 11. Reservation Workflow

Reservation fields:

- full name
- phone
- email
- date
- time
- number of guests
- preferred seating
- occasion
- branch
- accessibility needs
- special request
- allergy information
- consent

Features:

- date restrictions
- configurable capacity
- configurable opening times
- graceful unavailable-slot state
- alternative suggested times
- confirmation summary before final submission
- success page
- optional “Add to calendar” file generation may be added only if implemented correctly

Do not state that a booking is confirmed by the restaurant unless a real backend has accepted it. For mocked submission, use wording such as:

> Your reservation request has been received.

## 12. Delivery Page

Include:

- delivery promise
- service areas
- delivery hours
- minimum order placeholder
- delivery fee logic placeholder
- estimated-time disclaimer
- order CTA
- frequently asked questions
- special handling notes
- branch selector

Missing commercial details must come from a central configuration file:

```ts
export const restaurantConfig = {
  name: "Elegance",
  phone: "",
  whatsapp: "",
  email: "",
  currency: "NGN",
  locations: [],
  openingHours: [],
  deliveryZones: [],
};
```

## 13. Special Requests

Special requests should be supported in both ordering and reservation flows.

Examples:

- birthday setup
- anniversary setup
- dietary restriction
- reduced spice
- food allergy
- wheelchair-accessible seating
- child seat
- large group
- takeaway packaging
- delivery instructions

Always include a disclaimer that requests are subject to confirmation and availability.

## 14. Animation Direction — Highest Priority

Animation is a defining part of the website, but it must remain elegant, performant, and intentional.

### Animation principles

1. Animate hierarchy, not everything.
2. Motion must explain state changes.
3. Use subtle easing and natural timing.
4. Build a coherent motion language.
5. Avoid exaggerated bounces and elastic effects.
6. Avoid repetitive fade-up on every section.
7. Keep interaction immediately available.
8. Respect `prefers-reduced-motion`.
9. Animate `transform` and `opacity` where possible.
10. Do not animate expensive layout properties unnecessarily.

### Motion tokens

Create reusable animation values:

```ts
export const motionTokens = {
  easeOut: [0.22, 1, 0.36, 1],
  easeInOut: [0.65, 0, 0.35, 1],
  durationFast: 0.2,
  durationBase: 0.45,
  durationSlow: 0.8,
  staggerTight: 0.06,
  staggerBase: 0.1,
};
```

### Required motion moments

- hero image reveal
- hero typography stagger
- sticky header transition
- mobile navigation reveal
- menu category transition
- card image hover
- add-to-cart feedback
- cart drawer entry/exit
- form step transition
- inline validation feedback
- testimonial transition
- gallery reveal
- number/rating reveal where appropriate
- CTA hover and press feedback
- route transition
- modal/lightbox transition
- reservation success state

### Scroll animation

Use viewport-triggered animation sparingly.

- trigger once for most narrative content
- ensure content remains visible without JavaScript animation
- do not create scroll-jacking
- do not hijack the browser scrollbar
- do not use heavy parallax on mobile
- avoid excessive pinning
- keep parallax displacement subtle

### Reduced motion

Implement reduced-motion behavior globally:

- disable parallax
- remove large transforms
- shorten or remove nonessential transitions
- retain clear state changes
- never hide content pending animation

## 15. Micro-interactions

Implement refined micro-interactions:

- magnetic effect only on one or two hero CTAs, if subtle
- button press scale around `0.98`
- thumbnail zoom inside clipped containers
- animated underline for navigation
- cart count change animation
- star rating hover where interactive
- form field focus transition
- success checkmark
- toast notifications
- accordion transition
- loading skeletons only where asynchronous behavior exists

Avoid gimmicks.

## 16. Responsive Design

Test at minimum:

- 320px
- 360px
- 390px
- 430px
- 768px
- 1024px
- 1280px
- 1440px
- 1920px

Requirements:

- no horizontal scrolling
- no clipped form controls
- no unreadably small text
- tap targets of at least approximately 44×44px
- mobile menu works with keyboard and touch
- cart drawer fits short screens
- forms remain easy to complete
- hero image focal point remains appropriate
- tables are avoided or become mobile-friendly
- testimonials remain readable
- footer does not become a dense wall of links

## 17. Accessibility

Target WCAG 2.2 AA.

Requirements:

- semantic landmarks
- one logical `h1` per page
- correct heading order
- skip-to-content link
- visible focus
- color contrast
- keyboard-operable navigation
- accessible dialogs
- focus trapping and focus restoration
- Escape closes overlays
- form labels
- error summaries where useful
- `aria-live` for cart and submission feedback
- meaningful alt text
- decorative images use empty alt
- no essential information conveyed only through color
- accessible star rating text
- reduced motion support

## 18. Performance

Target strong Lighthouse results.

Requirements:

- responsive image sizes
- `loading="lazy"` below the fold
- priority loading only for the main hero image
- WebP/AVIF usage when existing tooling permits non-destructive conversion
- stable image dimensions
- code splitting by route
- minimal third-party scripts
- tree-shaken icon imports
- avoid huge animation bundles
- avoid unnecessary state updates
- prevent cumulative layout shift
- preload only truly critical assets
- optimize fonts
- no autoplay video unless specifically added and optimized

Targets:

- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

Treat these as goals, not permission to fake reports.

## 19. SEO and Metadata

Implement:

- unique page titles
- meta descriptions
- Open Graph metadata
- Twitter card metadata
- favicon
- canonical URL placeholder
- robots.txt
- sitemap placeholder or generated sitemap
- structured data for `Restaurant`
- structured data for menu where appropriate
- location and opening-hour fields from configuration
- social preview image placeholder

Do not insert fake reviews into structured data.

## 20. Copywriting Standard

Copy must sound human, specific, and culturally natural.

Avoid:

- “Embark on a culinary journey”
- “Where tradition meets innovation”
- “Tantalize your taste buds”
- “Unforgettable experience” repeated everywhere
- filler paragraphs
- exaggerated unsupported claims
- robotic headings
- random use of em dashes in every sentence

Write with warmth and confidence. Use Nigerian English naturally where appropriate, but keep all transactional instructions clear.

Place all editable content in typed data/config files whenever practical.

## 21. State and Architecture

Suggested structure:

```txt
src/
  app/
    App.tsx
    router.tsx
  assets/
  components/
    common/
    layout/
    menu/
    order/
    reservation/
    testimonials/
  config/
    restaurant.ts
    navigation.ts
  data/
    menu.ts
    testimonials.ts
    locations.ts
    faqs.ts
  hooks/
  pages/
  services/
  styles/
    tokens.css
    globals.css
    utilities.css
  types/
  utils/
  tests/
```

Engineering requirements:

- strict TypeScript
- no unnecessary `any`
- small focused components
- reusable primitives
- avoid premature abstraction
- avoid giant page components
- keep business data out of JSX
- no duplicated form logic
- use error boundaries where appropriate
- create loading, empty, error, and success states
- keep external integration points isolated

## 22. Testing

Write tests for:

- navigation
- mobile menu
- menu filtering
- add-to-cart
- cart quantity changes
- cart totals
- local-storage persistence
- order validation
- conditional delivery fields
- reservation validation
- unavailable slot behavior
- accessible dialogs
- reduced-motion handling where practical
- success states
- 404 route

Run:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Add missing scripts if needed without breaking the repository.

## 23. Definition of Done

The website is not complete until:

- all required routes exist
- key workflows function
- images are sourced from the repository
- no broken links or missing assets remain
- mobile layouts are polished
- forms validate correctly
- cart behavior works
- animations are coherent
- reduced-motion support works
- keyboard navigation works
- no console errors remain
- TypeScript passes
- tests pass
- production build passes
- placeholder business information is centralized and clearly marked
- the result does not visually resemble a generic template
- the final README documents setup, scripts, architecture, content editing, and backend integration points

## 24. Execution Phases

Complete work in phases. At the end of each phase:

1. run relevant validation
2. summarize files changed
3. list remaining risks or placeholders
4. update the project progress document
5. do not proceed while the current phase has build-breaking errors

### Phase 1 — Audit and foundation

- inspect repository
- inventory assets
- establish design tokens
- establish typography
- establish routing
- establish data/config models
- create progress checklist

### Phase 2 — Global shell

- header
- navigation
- mobile menu
- footer
- page container
- route transitions
- global accessibility features

### Phase 3 — Homepage

- hero
- signature dishes
- story
- services
- testimonials
- gallery
- reservation CTA
- location/delivery preview

### Phase 4 — Menu and cart

- menu page
- filters
- item detail
- cart drawer
- persistent cart
- pricing calculations

### Phase 5 — Pre-order and delivery

- pre-order workflow
- delivery conditional fields
- validation
- summary
- mocked service layer
- success state

### Phase 6 — Reservations and special requests

- reservation workflow
- capacity/time model
- validation
- confirmation summary
- mocked service
- success page

### Phase 7 — Supporting pages

- About
- Contact
- Delivery details
- Privacy
- Terms
- 404

### Phase 8 — Motion and visual refinement

- motion audit
- unique section transitions
- micro-interactions
- reduced-motion review
- image crop review
- typography and spacing refinement

### Phase 9 — Quality assurance

- tests
- accessibility review
- responsive review
- performance review
- SEO
- metadata
- production build

### Phase 10 — Final senior review

- run all agents in `05_AGENTS.md`
- resolve all Critical and High findings
- rerun validation
- document remaining Medium/Low findings
- prepare final handoff

## 25. Codex Operating Rules

- Work directly in the existing repository.
- Do not only describe code; implement it.
- Do not stop after scaffolding.
- Do not replace good existing work without justification.
- Do not hide errors.
- Do not report a phase complete unless its acceptance criteria pass.
- Use actual repository assets.
- Ask for missing business facts only when implementation cannot safely use a documented placeholder.
- Never fabricate test results, Lighthouse scores, reservations, reviews, addresses, delivery fees, or payment success.
- Keep a changelog/progress record.
- Commit-ready code is required after every phase.
