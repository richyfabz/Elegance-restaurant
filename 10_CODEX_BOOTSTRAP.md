# 10_CODEX_BOOTSTRAP.md — Single Codex Entry Point

## Command

Execute this document now.
Work directly in the current repository.
Do not ask for approval between phases.
Continue until `08_RELEASE.md` returns `APPROVED` or a genuine blocker is documented according to `07_REPORTING.md`.

## 1. Confirm CEOS files

Confirm these files are available:

- `00_MASTER.md`
- `01_LOOP.md`
- `02_PROJECT.md`
- `03_ARCHITECTURE.md`
- `04_DESIGN_SYSTEM.md`
- `04_WORKFLOW.md`
- `05_AGENTS.md`
- `06_FIX_AGENTS.md`
- `07_REPORTING.md`
- `08_RELEASE.md`
- `09_PROGRESS.md`

If one is missing, report the missing file as a startup blocker.

## 2. Load governing context once

Read the files in this order:

1. `00_MASTER.md`
2. `02_PROJECT.md`
3. `03_ARCHITECTURE.md`
4. `04_DESIGN_SYSTEM.md`
5. `05_AGENTS.md`
6. `06_FIX_AGENTS.md`
7. `01_LOOP.md`
8. `04_WORKFLOW.md`
9. `07_REPORTING.md`
10. `08_RELEASE.md`
11. `09_PROGRESS.md`
12. repository `README.md` and existing progress/reports

Do not reread every file on every loop. Follow the selective reread rule in `01_LOOP.md`.

## 3. Discover the repository

Inspect:

- version-control status
- `package.json` and lockfile
- build, lint, test, and typecheck configuration
- routes and pages
- components and layouts
- hooks, state, services, utilities, data, and config
- styles and design tokens
- public and source assets
- tests
- existing reports

Do not modify code yet.

## 4. Build baseline maps

Create the concise repository maps required by `03_ARCHITECTURE.md`.
Identify:

- active phase
- completed phases with evidence
- unresolved findings
- protected surfaces
- likely risk areas
- missing scripts or environment dependencies

## 5. Establish baseline

Run applicable validation scripts from `package.json`.
At minimum, when available:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Capture actual results. Do not repair during this baseline step.

## 6. Initialize progress

Create or update `ELEGANCE_PROGRESS.md` using `07_REPORTING.md`.
Record:

- repository maps
- baseline health
- active phase
- open findings
- next owner
- next state

Preserve valid existing progress; do not reset completed work without evidence.

## 7. Enter autonomous loop

Follow `01_LOOP.md` exactly:

```text
PLAN
→ IMPLEMENT
→ VALIDATE
→ QA
→ FIX
→ REVALIDATE
→ REGRESSION
→ RECORD
→ PHASE GATE
```

Apply architecture and design guardians when required.
Use agents from `05_AGENTS.md` and `06_FIX_AGENTS.md` according to the changed scope.

## 8. Completion

After all phases and stabilization:

- activate feature freeze
- run final regression
- generate all required reports
- invoke the passive auditor in `08_RELEASE.md`

Do not stop for ordinary difficulty.
Stop only with `APPROVED` or a complete genuine blocker report.
