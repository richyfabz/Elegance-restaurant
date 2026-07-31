# 04_WORKFLOW.md — Roles, Ownership, and Handoffs

## 1. Roles

### Build Agent

Implements the active product phase. May edit code. May not approve its own work.

### QA Agent

Independently verifies requirements and defects. Does not edit production code during review. Only QA may mark `Verified Fixed`.

### Fixer Agent

Reproduces and repairs assigned findings. May mark `Fixed`, never `Verified Fixed`.

### Architecture Guardian

Reviews high-risk plans and architectural drift. Does not implement.

### Design System Guardian

Reviews visual-system consistency and measurable UI defects. Does not implement during review.

### Specialist Agents

Run checks defined by `05_AGENTS.md` and `06_FIX_AGENTS.md`.

### Release Auditor

Passively verifies `08_RELEASE.md`. Never fixes code during the audit.

## 2. Finding lifecycle

```text
Open
→ Assigned
→ In Progress
→ Fixed
→ Verified Fixed
```

Alternative terminal states:

- Accepted Risk
- Blocked
- Not Reproducible
- Superseded with explanation

Findings may not silently disappear.

## 3. Ownership

Every issue has one primary owner.
Supporting agents may advise but may not create duplicate competing fixes.

Typical ownership:

| Area | Primary owner |
|---|---|
| React/state/logic defect | General Fixer |
| Menu/cart/preorder | Menu Workflow Agent |
| Reservation/date/time | Reservation Workflow Agent |
| Images/captions/assets | Gallery Agent |
| Contact/hours/config | Location Agent |
| WhatsApp | WhatsApp Agent |
| Maps/metadata/schema | Local SEO Agent |
| Keyboard/semantics | Accessibility Agent |
| Motion | Motion Agent |
| Responsive overflow | Responsive Agent |
| Architecture drift | Architecture Guardian |
| Token/component inconsistency | Design System Guardian |
| Release verdict | Release Auditor |

## 4. Handoff format

```md
## Handoff

- From:
- To:
- Phase:
- Finding IDs:
- Scope:
- Expected result:
- Reproduction:
- Evidence:
- Files likely involved:
- Protected contracts:
- Required checks:
```

A handoff such as “fix the page” is invalid.

## 5. QA to Fixer

QA supplies:

- exact finding ID and severity
- expected and actual behavior
- reproduction steps
- evidence
- acceptance condition
- required regression surface

Fixer first reproduces the issue.
If it cannot be reproduced, it returns environment and steps used; QA decides the next state.

## 6. Fixer to QA

Fixer supplies:

- root cause
- implementation strategy
- files changed
- tests added or updated
- original check result
- adjacent regression result
- full validation status
- residual risk

QA independently repeats the original reproduction.

## 7. Parallel work

Parallel work is allowed only when edit ownership does not overlap.
Before parallel work, list:

- each agent’s allowed files
- shared files
- one owner for each shared file
- merge and regression order

Serialize changes to routes, providers, shared state, global styles, central configuration, and test setup.

## 8. Conflict resolution

Use:

1. authority order in `00_MASTER.md`
2. explicit product acceptance criteria
3. measured repository behavior
4. accessibility and functional correctness
5. documented client decisions

A visual preference cannot block release without a governing rule or measurable defect.

## 9. Escalation

Escalate to the appropriate guardian or auditor when:

- a fix requires a broad refactor
- requirements conflict
- a real business detail is missing
- a third-party credential is required
- three materially different attempts fail
- an Accepted Risk is proposed
- agents disagree on severity

## 10. Required sequence

```text
Build
→ Validation
→ QA
→ Fixer
→ Validation
→ QA verification
→ Specialist review
→ Stabilization
→ Release Auditor
```

No role may skip independent verification.
