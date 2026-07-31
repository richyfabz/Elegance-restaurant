# 01_LOOP.md — Progress-Aware Autonomous Execution Engine

## 1. Responsibility

This file owns iteration, retries, progress detection, stabilization, and stop conditions.
It does not own product requirements or final approval.

## 2. State machine

```text
BOOTSTRAP
→ DISCOVER
→ PLAN
→ IMPLEMENT
→ VALIDATE
→ QA
→ FIX
→ REVALIDATE
→ REGRESSION
→ RECORD
→ PHASE_GATE
→ NEXT_PHASE | STABILIZE | RELEASE_AUDIT | BLOCKED
```

Only legal transitions may be used.

## 3. Startup cycle

Run once per fresh Codex session:

1. load `10_CODEX_BOOTSTRAP.md`
2. inspect `09_PROGRESS.md` and generated `ELEGANCE_PROGRESS.md`
3. read all governing files once
4. inspect repository structure and scripts
5. build repository maps described in `03_ARCHITECTURE.md`
6. establish baseline command status
7. identify active phase and unresolved findings
8. write the initial journal entry

After startup, reread only:

- files changed since the last loop
- the active phase requirements
- agents relevant to the current work
- reports updated by another role
- progress state

A full reread is required only after a material scope or architecture change.

## 4. Phase planning

Before editing, create a compact plan containing:

- phase or finding IDs
- acceptance criteria
- existing implementation to reuse
- expected files
- protected files or contracts
- test strategy
- risk: Low, Medium, or High
- rollback point

Risk definitions:

- Low: localized presentation or content change with no shared-state impact
- Medium: shared component, state, validation, routing, or multi-route change
- High: dependency, architecture, global state, persistence, build tooling, or broad migration

High-risk changes require an Architecture Guardian review before implementation.

## 5. Implementation cycle

1. reproduce the missing behavior or defect
2. select the smallest strategy from `00_MASTER.md`
3. implement within the declared scope
4. add or update tests
5. inspect the diff for unrelated edits
6. run the narrowest useful check for fast feedback
7. run the complete required validation before QA

Do not mark implementation complete merely because the UI renders.

## 6. Validation cycle

Discover scripts in `package.json` and run all applicable project gates.
At minimum, when available:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Also run relevant targeted tests and browser journeys.

Record actual command, exit status, summary, and failures.
A missing expected script is a finding, not a silent pass.

## 7. Independent QA cycle

Select only agents relevant to the changed surface, plus mandatory phase agents.
QA must not edit production code during the review.

QA returns:

- `PASS`
- `PASS WITH NOTES`
- `BLOCKED`

A phase cannot pass with:

- any Critical finding
- any unresolved High finding
- a failed required command
- an unmet acceptance criterion

## 8. Fix cycle

For each assigned finding:

1. reproduce it
2. confirm owner and severity
3. identify root cause
4. implement the smallest repair
5. add regression coverage
6. rerun the original failing check
7. rerun adjacent journeys
8. rerun the complete validation suite
9. mark `Fixed`
10. hand back to QA

Only QA can mark `Verified Fixed`.

## 9. Progress detection

A loop makes measurable progress only when at least one occurs:

- a required command changes from fail to pass
- an open finding becomes Verified Fixed
- Critical or High count decreases
- an acceptance criterion becomes met
- a core journey becomes functional
- test coverage is added for a real gap
- a documented blocker is removed
- an objective health metric improves without regression elsewhere

These are not progress:

- rewriting reports
- repeating the same unsuccessful patch
- formatting unrelated files
- changing wording without satisfying acceptance criteria
- rerunning commands with identical failure and no new diagnosis

## 10. Retry strategy

For one finding:

- Attempt 1: smallest likely repair
- Attempt 2: deeper root-cause inspection and a materially different implementation
- Attempt 3: architecture or requirement review

After three unsuccessful materially different attempts, mark Blocked unless new evidence justifies one additional attempt.

For a full phase:

- maximum five QA/fix loops
- if two consecutive loops show no measurable progress, perform one strategy review
- if the strategy review produces no new viable approach, create `BLOCKER_REPORT.md`

For final regression:

- maximum three complete regression loops

## 11. Regression cycle

After every fix, retest the complete affected journey, not only the failed step.

Examples:

- Cart: add, sold-out prevention, quantity, removal, totals, persistence, preorder handoff
- Reservations: branch, date, Sunday hours, past dates, availability, consent, submission, wording
- Navigation: desktop, mobile, keyboard, focus restoration, active route, 404
- Motion: default motion, reduced motion, focus, layout shift, mobile performance
- Metadata: route change, title, description, canonical, Open Graph, Twitter, JSON-LD

## 12. Repository health snapshot

At each completed loop, update:

- lint
- typecheck
- tests
- build
- core journeys passed/total
- Critical, High, Medium, Low counts
- accessibility status
- responsive status
- performance status
- SEO status
- active phase completion
- weighted quality score when available

Do not collapse these into a single score that hides a failing gate.

## 13. Phase gate

A phase completes when:

- all phase acceptance criteria are met
- all required commands pass in the same repository state
- no Critical or High findings remain
- applicable specialist reviews pass
- reports and progress are updated

Then proceed automatically to the next phase.

## 14. Stabilization

After all product phases complete:

1. activate feature freeze
2. run every specialist agent
3. repair all Critical and High findings
4. address in-scope Medium findings
5. run final responsive, accessibility, motion, performance, content, and SEO regression
6. invoke the passive release auditor

## 15. Blocker conditions

Valid blockers include:

- required real business information is unavailable
- required credential or third-party capability is unavailable
- requirements directly contradict each other
- an external service cannot be exercised in the environment
- a necessary asset is missing and cannot be responsibly substituted
- repository permissions prevent required execution

A blocker is not:

- an unfamiliar code area
- a difficult test failure
- a large but well-defined implementation
- a preference conflict resolvable by the authority order

## 16. Journal entry

Append after every loop:

```md
## Loop N — [phase/focus]

- State entered:
- Plan:
- Risk:
- Files changed:
- Validation:
- Findings opened:
- Findings verified:
- Health changes:
- Progress made:
- Remaining blockers:
- Next state:
- Next owner:
```
