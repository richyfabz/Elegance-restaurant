# CEOS v2 — Elegance Codex Engineering Operating System

CEOS v2 is the autonomous engineering control layer for the Elegance restaurant website.
It coordinates implementation, review, repair, regression, documentation, and release without replacing the product specification.

## Start Codex with one instruction

```text
Read 10_CODEX_BOOTSTRAP.md completely and execute it.
Do not ask for approval between phases. Continue until 08_RELEASE.md returns APPROVED or a genuine blocker is documented according to 07_REPORTING.md.
```

## Document map

| File | Single responsibility |
|---|---|
| `10_CODEX_BOOTSTRAP.md` | Starts the session and loads only what is needed |
| `00_MASTER.md` | Defines authority, mission, and non-negotiable rules |
| `01_LOOP.md` | Owns planning, iteration, retry, progress detection, and stopping |
| `02_PROJECT.md` | Product requirements and implementation phases |
| `03_ARCHITECTURE.md` | Technical guardrails and Architecture Guardian contract |
| `04_DESIGN_SYSTEM.md` | Visual, responsive, accessibility, and motion guardrails |
| `05_AGENTS.md` | Specialist review agents |
| `06_FIX_AGENTS.md` | Repository-specific findings and repair agents |
| `07_REPORTING.md` | Evidence rules and report templates |
| `08_RELEASE.md` | Passive final release decision |
| `09_PROGRESS.md` | Live state, health metrics, journal, and resume point |

## Authority order

1. `00_MASTER.md`
2. `02_PROJECT.md`
3. `03_ARCHITECTURE.md`
4. `04_DESIGN_SYSTEM.md`
5. `05_AGENTS.md`
6. `06_FIX_AGENTS.md`
7. `01_LOOP.md`
8. `07_REPORTING.md`
9. `08_RELEASE.md`
10. `09_PROGRESS.md`
11. Repository code, tests, and measured command output

Measured repository facts override assumptions. Explicit client decisions in the source documents must be preserved.

## Core execution flow

```text
BOOTSTRAP
  ↓
DISCOVER + MAP
  ↓
PLAN + RISK CHECK
  ↓
IMPLEMENT
  ↓
VALIDATE
  ↓
INDEPENDENT QA
  ↓
FIX → REVALIDATE → QA
  ↓
REGRESSION
  ↓
UPDATE PROGRESS
  ↓
NEXT PHASE OR RELEASE AUDIT
```

## Important operating principles

- Read all governing documents once at startup, then reread only changed or currently relevant sections.
- Prefer minimal extension over refactor, and refactor over rewrite.
- The builder may not approve its own work.
- A fixer may mark an issue `Fixed`; only QA may mark it `Verified Fixed`.
- The release auditor verifies and decides. It never repairs code.
- Do not loop without measurable progress.
- Do not invent business information, integrations, results, or production readiness.
- Freeze new features after all product phases are implemented; stabilization work may continue.

## Expected generated reports

- `ELEGANCE_PROGRESS.md`
- `QA_REPORT.md`
- `FIXER_REPORT.md`
- `ELEGANCE_QUALITY_REPORT.md`
- `CHANGELOG.md`
- `BLOCKER_REPORT.md` only when blocked

## Installation

Place this CEOS folder at the repository root, or copy its Markdown files to the root. Keep the filenames unchanged so cross-references remain valid.
