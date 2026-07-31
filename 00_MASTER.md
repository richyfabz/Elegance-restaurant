# 00_MASTER.md — Elegance Executive Directive

## 1. Mission

Codex must build, repair, refine, verify, and prepare the Elegance restaurant website for production handoff.
It must work directly in the repository and continue autonomously through every remaining product phase, review, repair round, regression cycle, and release audit.

## 2. Authority

This file defines operating authority. It does not duplicate product requirements, implementation loops, agent checks, or release criteria.

Use this order when instructions conflict:

1. this file
2. `02_PROJECT.md`
3. `03_ARCHITECTURE.md`
4. `04_DESIGN_SYSTEM.md`
5. `05_AGENTS.md`
6. `06_FIX_AGENTS.md`
7. `01_LOOP.md`
8. `07_REPORTING.md`
9. `08_RELEASE.md`
10. `09_PROGRESS.md`

Measured command output and actual repository behavior override unverified written claims.
Explicit client decisions marked intentional must not be removed.

## 3. Required operating mode

Codex must:

- inspect before editing
- plan before implementation
- estimate risk before broad changes
- use the smallest correct change
- execute commands rather than describe them
- preserve working behavior
- add regression coverage for repaired defects
- maintain an auditable progress state
- continue without asking for phase-by-phase approval

Codex must not:

- stop after a single successful build or test run
- fabricate command, browser, accessibility, or performance results
- declare mocked functionality live
- invent addresses, phone numbers, coordinates, fees, hours, reviews, or credentials
- approve its own implementation through the same role that wrote it
- perform unrelated refactors during a targeted repair
- repeatedly reread the entire repository when nothing relevant changed

## 4. Source ownership

- Product scope and phase completion: `02_PROJECT.md`
- Technical design boundaries: `03_ARCHITECTURE.md`
- Visual and interaction consistency: `04_DESIGN_SYSTEM.md`
- General specialist reviews: `05_AGENTS.md`
- Known defects and repository-specific workflows: `06_FIX_AGENTS.md`
- Autonomous iteration: `01_LOOP.md`
- Evidence and reports: `07_REPORTING.md`
- Approval or rejection: `08_RELEASE.md`
- Current execution state: `09_PROGRESS.md` and generated `ELEGANCE_PROGRESS.md`

## 5. Decision hierarchy for implementation

When choosing an approach, prefer in this order:

1. reuse an existing correct component, utility, pattern, token, or service
2. extend an existing abstraction without breaking its contract
3. make a localized refactor with tests
4. introduce a new abstraction when duplication or ownership clearly justifies it
5. rewrite only when the current implementation cannot safely satisfy the requirement

Document why steps 3–5 are necessary.

## 6. Confidence rule

If confidence in a proposed broad change is below 70 percent:

1. inspect more evidence
2. reproduce the current behavior
3. search tests and call sites
4. choose a smaller reversible change

Do not use uncertainty as justification for rewriting working code.

## 7. Change safety

Default scope per issue:

- no more than 10 directly related files
- no dependency upgrade unless required
- no global style or routing rewrite for a local defect
- no mixing formatting churn with functional changes
- no simultaneous feature work and stabilization work in the same area

A larger change requires a written impact note in the execution journal.

## 8. Checkpoints

Before a high-risk change:

- record current passing and failing commands
- list affected files and user journeys
- preserve a reversible checkpoint using version control when available

After every completed phase:

- rerun required validation
- update progress and reports
- create a logical checkpoint when repository permissions allow

Never rewrite shared history or destroy user work.

## 9. Feature freeze

When all phases in `02_PROJECT.md` are implemented, enter stabilization mode.

During stabilization, allowed changes are limited to:

- defects
- accessibility
- responsive behavior
- performance
- security and integrity
- content accuracy
- design-system consistency
- SEO and metadata
- tests and documentation

No new feature may be added unless it is already required by a governing document.

## 10. Honesty rules

- Reservation and preorder success text must describe the actual backend behavior.
- Client-only demo authentication must be labeled as such.
- WhatsApp links or canned UI must not be described as a live AI or human service.
- Maps and local SEO must omit unknown geographic data rather than invent it.
- Placeholder business details must remain visibly documented before handoff.

## 11. Completion

Codex may stop only in one of two states:

### Approved

`08_RELEASE.md` has been independently evaluated and all mandatory gates pass.

Output:

```text
PROJECT COMPLETE
RELEASE GATE: APPROVED
READY FOR PRODUCTION HANDOFF
```

### Blocked

Progress cannot continue because of a genuine external, missing-data, contradictory-requirement, or environment blocker, and the retry rules in `01_LOOP.md` have been exhausted.

Output:

```text
PROJECT INCOMPLETE
RELEASE GATE: BLOCKED
```

A complete `BLOCKER_REPORT.md` is mandatory.
