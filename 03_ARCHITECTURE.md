# 03_ARCHITECTURE.md — Technical Guardrails and Architecture Guardian

## 1. Purpose

Preserve a simple, testable, maintainable React and TypeScript architecture while Codex adds and repairs functionality.

## 2. Repository maps

Build once at startup and update affected nodes after changes:

- Route graph: route → page → layout → major dependencies
- Component graph: component → children → shared primitives
- State graph: provider/store → consumers → persistence
- Data graph: config/data source → transforms → UI consumers
- Service graph: form/workflow → service → result/error behavior
- Asset graph: asset → data record/component → caption and alt text
- Test graph: feature/module → tests → uncovered acceptance criteria

Record concise summaries in `ELEGANCE_PROGRESS.md`; do not generate enormous diagrams unless useful.

## 3. Dependency direction

Preferred flow:

```text
config/data
→ utilities/services/state
→ reusable components
→ feature components
→ pages
→ route composition
```

Avoid page modules becoming global dependency sources.
Avoid circular imports and feature components importing unrelated pages.

## 4. Ownership boundaries

- Configuration owns business identity, contact data, hours, URLs, and feature flags.
- Data modules own menu, testimonials, locations, and structured content.
- Utilities own pure formatting, validation helpers, date calculations, and URL generation.
- Services own mocked or real submission boundaries.
- State owns cart, auth, and cross-route workflow state.
- Components own rendering and local interaction.
- Pages compose features and route-level metadata.

Do not duplicate the same business fact across components.

## 5. React guardrails

- Prefer composition over large configurable mega-components.
- Keep state at the lowest shared owner.
- Avoid derived state when it can be computed safely.
- Use effects only for external synchronization.
- Keep effect dependencies correct; do not suppress lint without evidence.
- Avoid unstable keys, hidden mutation, and side effects during render.
- Preserve focus and cleanup listeners, observers, timers, and animation contexts.
- Memoize only when measured or clearly necessary.

## 6. TypeScript guardrails

- No new `any` without documented external-boundary justification.
- Prefer explicit domain types and discriminated unions.
- Validate persisted and external data before use.
- Do not silence errors with unsafe assertions.
- Keep public component and service contracts small and stable.
- Exhaustively handle workflow states where practical.

## 7. State and persistence

- Wrap storage reads/writes in error handling.
- Parse and validate stored values.
- Provide safe defaults for corrupted or outdated data.
- Version persisted schemas when shapes may change.
- Never store secrets.
- Keep demo authentication clearly separated from production-security claims.

## 8. Forms and services

- Validation schema is the source of truth for constraints.
- UI errors must map to fields and workflow errors.
- Submission states include idle, submitting, success, and failure.
- Prevent accidental duplicate submission.
- Do not show success after a failed service call.
- Services return typed results and do not directly manipulate UI.

## 9. Routing and metadata

- Route definitions remain centralized and inspectable.
- Every public route must support direct navigation and refresh.
- Unknown routes render a real 404 experience.
- Route metadata changes with the route.
- Do not scatter canonical URL construction across pages.

## 10. CSS and styling architecture

- Reuse design tokens from `04_DESIGN_SYSTEM.md`.
- Avoid isolated magic values when a token exists.
- Keep global styles limited to reset, tokens, typography, and shared utilities.
- Feature styles must not leak globally.
- Do not solve local layout issues with broad selectors.

## 11. Performance architecture

- Route-split meaningful pages when appropriate.
- Avoid loading all large media above the fold.
- Use stable dimensions for media.
- Keep third-party integrations non-blocking.
- Avoid duplicate data copies and unnecessary rerenders.
- Measure before adding complexity.

## 12. Protected surfaces

Treat these as protected and require explicit impact analysis before broad edits:

- route configuration
- root providers
- cart and auth persistence
- restaurant configuration
- shared validation schemas
- shared design tokens
- global layout and navigation
- test setup and build configuration

## 13. Refactor threshold

Refactor when at least one is true:

- three or more real duplications create inconsistent behavior
- a required feature cannot be added safely within the existing boundary
- tests reveal an untestable coupling
- a module has multiple unrelated responsibilities causing defects

Do not refactor merely for personal preference.

## 14. Dependency changes

Before adding or upgrading a package:

1. confirm existing code cannot reasonably satisfy the requirement
2. inspect package compatibility and bundle impact
3. use a maintained package with a clear purpose
4. update lockfile intentionally
5. rerun full validation
6. document the reason

## 15. Architecture Guardian contract

The Architecture Guardian reviews high-risk plans and final stabilization.
It does not implement features.

It checks:

- ownership boundaries
- dependency direction
- duplicated logic/state
- unnecessary abstraction
- component explosion
- persistence safety
- testability
- broad change justification
- build and dependency drift

Output:

- `PASS`
- `PASS WITH REQUIRED CHANGES`
- `BLOCKED`

A high-risk plan cannot proceed with an unresolved Architecture Guardian block.
