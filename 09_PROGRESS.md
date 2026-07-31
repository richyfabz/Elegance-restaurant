# 09_PROGRESS.md — Initial State and Resume Contract

This file is the CEOS template. Codex should create or update `ELEGANCE_PROGRESS.md` in the repository root using `07_REPORTING.md`.

## Initial state

- State: BOOTSTRAP
- Active phase: Determine from `02_PROJECT.md` and repository evidence
- Loop: 0
- Feature freeze: Off
- Release status: Not evaluated
- Next owner: Bootstrap controller
- Next action: Read `10_CODEX_BOOTSTRAP.md`

## Resume rule

At the start of a later session:

1. read `ELEGANCE_PROGRESS.md`
2. inspect the most recent execution-journal entry
3. verify repository status and changed files
4. rerun only the minimum baseline needed to confirm state
5. continue from `Next state` and `Next owner`

Do not restart from Phase 1 when evidence shows earlier phases are complete.
Do not trust a progress claim that conflicts with the repository or command results.

## Required health metrics

Track independently:

- lint
- typecheck
- tests
- build
- core journeys passed/total
- accessibility
- responsive
- motion
- performance
- SEO/local
- Critical count
- High count
- Medium count
- Low count
- current phase completion
- weighted score when calculated

## Repository-map summary

Maintain concise summaries for:

- routes
- shared state
- services
- data/config sources
- assets
- tests
- protected surfaces
- recently changed nodes

## Placeholder register

Track every unresolved placeholder or external requirement with:

- value or missing field
- affected route/component
- whether it blocks release
- required owner
- safe current behavior

## Journal

Append one entry per completed loop using `01_LOOP.md`.
