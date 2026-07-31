# 07_REPORTING.md — Evidence, Reports, and Execution Journal

## 1. Evidence standard

Every material claim requires one or more:

- file path and line/component
- reproduction steps
- command and exit status
- test name and result
- browser/viewport observation
- screenshot path
- accessibility rule
- measured performance result
- code diff or commit reference

Never write `verified`, `passed`, or `production-ready` without evidence.

## 2. Finding template

```md
## FINDING-[NNN] — [Title]

- Severity: Critical | High | Medium | Low
- Confidence: High | Medium | Low
- Source agent:
- Owner:
- Phase:
- Route/workflow:
- File/component:
- Status: Open | Assigned | In Progress | Fixed | Verified Fixed | Accepted Risk | Blocked | Not Reproducible

### Reproduction
1.
2.
3.

### Expected

### Actual

### User impact

### Evidence
- Command/test:
- Exit/result:
- Code reference:
- Screenshot/observation:

### Required correction

### Verification criteria
```

## 3. Command-result template

```md
- Command: `npm run test`
- Exit status: 0
- Result: PASS
- Summary: 24 passed, 0 failed
```

If not run, report `NOT RUN` and explain why.

## 4. QA_REPORT.md

```md
# Elegance QA Report

## Context
- Phase:
- QA loop:
- Repository checkpoint:
- Reviewer role:

## Validation
| Command | Result | Evidence |
|---|---|---|

## Acceptance criteria
| Criterion | Met/Not met | Evidence |
|---|---|---|

## Journeys
| Journey | Desktop | Mobile | Keyboard | Reduced motion | Result |
|---|---|---|---|---|---|

## Findings
[Finding templates]

## Verified fixed
| ID | Evidence |
|---|---|

## Scores
| Area | Score | Rationale |
|---|---:|---|

## Decision
PASS | PASS WITH NOTES | BLOCKED

## Next owner
```

## 5. FIXER_REPORT.md

```md
# Elegance Fixer Report

## Context
- Phase:
- Fix loop:
- Assigned findings:
- Owner:

## Repairs
### FINDING-[NNN]
- Reproduced:
- Root cause:
- Strategy:
- Files changed:
- Test added/updated:
- Original check:
- Adjacent regression:
- Full validation:
- Status: Fixed | Blocked | Not Reproducible
- Residual risk:

## QA handoff
- Ready for verification:
- Remaining open:
```

## 6. ELEGANCE_PROGRESS.md

```md
# Elegance Progress

## Current state
- Active phase:
- State:
- Loop:
- Last completed phase:
- Last measurable progress:
- Next owner:
- Next action:

## Repository maps
- Routes:
- Shared state:
- Services:
- Protected surfaces:
- Recently changed nodes:

## Health snapshot
| Metric | Status/value | Change |
|---|---|---|

## Phase table
| Phase | Status | QA | Critical | High | Notes |
|---|---|---|---:|---:|---|

## Open findings
| ID | Severity | Owner | Status |
|---|---|---|---|

## Placeholders and external needs

## Execution journal
[Append loop entries from 01_LOOP.md]
```

## 7. CHANGELOG.md

Use Keep-a-Changelog-style headings:

```md
## [Unreleased]
### Added
### Changed
### Fixed
### Security
### Verified
```

Record meaningful user-facing or architectural changes, not formatting noise.

## 8. BLOCKER_REPORT.md

```md
# Elegance Blocker Report

## Status
RELEASE GATE: BLOCKED

## Blocker

## Severity and affected criteria

## Evidence

## Attempts
1.
2.
3.

## Why further automatic retries will not help

## Exact human input or external resource required

## Safe repository state

## Recommended next action
```

## 9. ELEGANCE_QUALITY_REPORT.md

```md
# Elegance Final Quality Report

## Context
- Repository checkpoint:
- Auditor:
- Environment:

## Validation
| Command | Result | Evidence |
|---|---|---|

## Gates
| Gate | Result | Evidence |
|---|---|---|

## Specialist scores
| Area | Score | Weight | Weighted result |
|---|---:|---:|---:|

## Core journeys
| Journey | Result | Evidence |
|---|---|---|

## Open findings and accepted risks

## Placeholder business information

## Decision
APPROVED | BLOCKED

## Rationale
```

## 10. Integrity rules

Reports must not:

- claim a command ran when it did not
- hide a failure behind an average score
- delete unresolved findings
- let a Fixer verify its own repair
- claim live integrations that are mocked
- claim production readiness while mandatory gates fail
