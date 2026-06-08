# Standard Harness V2.6 Implementation Plan

## Purpose

Use the root Codex Core Harness v1.1 to improve and validate the `standard-harness` product artifact at:

```text
final-artifacts/standard-harness
```

This plan consolidates the local E2E pilot findings and the ChatGPT pilot findings into the V2.6 implementation sequence.

## Operating Boundary

- Root `Codex Core Harness v1.1` files operate this production repository.
- Product changes target `final-artifacts/standard-harness`.
- Root operating files under `.harness/`, `tools/`, `tests/`, and `docs/` must not be copied into the product payload unless an approved packet explicitly changes the packaging model.
- E2E pilot apps, validation evidence, and planning reports belong in root production-project areas, not inside the reusable product payload.

## Inputs

Local pilot:

- Implemented a small expense approval product scenario.
- Exercised repo setup, requirements, packet design, strict approval/RBAC logic, TDD, export, repro/no-change investigation, and closeout evidence.
- Key score: 86/100.
- Key local findings:
  - Reviewer profile did not honor high risk consistently.
  - CSO/security routing depended too much on file names.
  - Repro/abstention remained a pattern rather than a first-class gate.
  - HTTP adapter test coverage was missing.

ChatGPT pilot:

- Harness regression: 276/276 pass in tested V2.5 ZIP.
- Product pilot: 3/3 pass.
- Confirmed evidence quality, dependency intake, abstention/repro, secret scan, untrusted scan, guard/freeze, and context budget paths.
- Key findings:
  - `validation-report` could pass on uninitialized starter while `validate` reported bootstrap pending.
  - V2.5 gate classification diverged from V2.4 lane classification.
  - Guard-mode semantics differed between command surfaces.
  - Non-blocking context budget diagnostics looked like blocking holds.
  - `app/` path could trigger browser evidence too broadly.
  - strict/high path was intentionally heavy but under-documented.

## Goals

- Preserve lean-by-default operation.
- Escalate to strict only when risk demands it.
- Make `validate`, `validation-report`, lane classification, and gate classification agree.
- Make evidence gates first-class and less ambiguous.
- Keep product payload clean and reusable.
- Add E2E validation that proves the harness lifecycle works on a small realistic app.

## Non-Goals

- Do not weaken production strict/high gates.
- Do not turn root Codex Core Harness v1.1 into the product payload.
- Do not treat harness structural validation as product verification.
- Do not add dependencies to `standard-harness` without dependency intake evidence.

## Priority Summary

| Priority | Item | Source |
|---|---|---|
| P0 | Keep root operating harness separate from `final-artifacts/standard-harness` | User clarification |
| P0 | Reconcile V2.4/V2.5 command surface before V2.6 implementation | ChatGPT pilot |
| P0 | `validation-report` must not pass or write state on uninitialized starter | ChatGPT pilot |
| P0 | Gate commands must use unified lane/risk classifier when lane is omitted | ChatGPT pilot |
| P1 | Reviewer profile must honor explicit risk and content/security hints | Local pilot |
| P1 | Context budget diagnostics must distinguish advisory from blocking | ChatGPT pilot |
| P1 | Browser evidence triggers must target actual UI/user-facing surfaces | ChatGPT pilot |
| P1 | Guard/freeze semantics must be consistent across command surfaces | ChatGPT pilot |
| P2 | First-class repro/abstention evidence surface | Both pilots |
| P2 | First-class dependency intake, secret scan, untrusted scan, guard commands | ChatGPT pilot |
| P2 | HTTP integration test for the E2E expense approval pilot | Local pilot |
| P2 | Document strict/high friction as intentional | Both pilots |

## Implementation Packets

### V26-PKT-000 Artifact Boundary And Packaging Guard

Priority: P0

Problem:

- Development evidence, E2E projects, and planning reports can pollute the reusable starter payload.

Required behavior:

- Root Codex Core Harness v1.1 operates the production repo.
- `final-artifacts/standard-harness` remains the product payload.
- Release packaging excludes root operating-harness files and root planning/evidence.

Acceptance:

- Packaging manifest or smoke check fails if root-only paths enter the payload.
- Product payload test command still passes from inside `final-artifacts/standard-harness`.
- Docs state that root is operating harness and payload is product artifact.

### V26-PKT-001 Command Surface Reconciliation

Priority: P0

Problem:

- ChatGPT pilot referenced V2.4/V2.5 commands not guaranteed to exist in the current payload.

Required behavior:

- Freeze compatibility map for `v23`, `v24`, `v25`, and `v26`.
- Decide which commands are native, aliases, deprecated, or unsupported.

Acceptance:

- Command/API diff artifact exists under root `docs/` or `.harness/reports/`.
- Regression fixtures capture pilot-reported command examples.

### V26-PKT-002 Validation Report Bootstrap Consistency

Priority: P0

Problem:

- `validate` can report bootstrap pending while `validation-report` reports pass.
- Report commands may create runtime state on an uninitialized starter.

Required behavior:

- Fresh uninitialized starter `validation-report` returns fail/hold, never pass.
- Bootstrap pending report mode must not create DB, Active Context, generated docs, trace artifacts, or draft pass reports.

Acceptance:

- Fresh copied payload `validate` and `validation-report` agree.
- No `.harness/operating_state.sqlite` is created by read-only report mode.

### V26-PKT-003 Unified Classifier For Lane And Gate

Priority: P0

Problem:

- V2.4 lane and V2.5 gate can classify the same approval text differently.

Required behavior:

- Shared classifier returns declared lane, inferred lane, effective lane, and classification source.
- Packet-declared lane wins, but CLI-only checks infer consistently.

Acceptance:

- Approval/RBAC examples classify as strict when lane is omitted.
- Explicit `--lane standard` records warning if inferred lane is stricter.

### V26-PKT-004 Reviewer Profile Risk And CSO Routing

Priority: P1

Problem:

- `--risk high` did not reliably affect reviewer profile output.
- Generic domain files with role/permission/approval/audit logic did not trigger CSO reliably.

Required behavior:

- CLI risk/profile/change-zone options are honored.
- Content hints such as role, permission, approval, finance, audit, access control, forbidden, and state transition influence reviewer routing.

Acceptance:

- High-risk expense approval service reports high risk.
- Security-sensitive content includes CSO/governance/QA reviewers.

### V26-PKT-005 Context Budget Diagnostic Semantics

Priority: P1

Problem:

- Non-blocking context budget warnings can appear as fail/hold.

Required behavior:

- Separate `budgetStatus`, `severity`, `blocking`, and operator message.
- Advisory budget warnings do not flip gate decision.

Acceptance:

- Micro/docs-only over-budget advisory can coexist with overall pass.
- Blocking mode is explicit when enabled.

### V26-PKT-006 Browser Evidence Trigger Refinement

Priority: P1

Problem:

- `app/` path alone can force browser evidence for backend/domain files.

Required behavior:

- Browser evidence required only for UI extensions, UI directories, explicit user-facing flag, or packet user-facing impact.

Acceptance:

- `app/approval.js` does not require browser evidence by default.
- `app/page.tsx`, `components/Form.tsx`, or explicit user-facing signal does.

### V26-PKT-007 Repro And Abstention Gate

Priority: P2

Required behavior:

- No-code-change abstention requires repro command or evidence, observed result, expected result or rationale.
- `code_change_required: unknown` blocks implementation.

Acceptance:

- Not-reproducible apply without evidence fails.
- No changed product files are recorded for abstain-no-change.

### V26-PKT-008 Dependency / Secret / Untrusted / Guard Surfaces

Priority: P2

Required behavior:

- First-class V2.6 command surfaces or compatibility aliases exist for dependency intake, secret scan, untrusted content scan, and guard/freeze checks.

Acceptance:

- Missing dependency evidence blocks dependency gate.
- Fake high-confidence secrets block.
- Prompt-injection-like untrusted text requires digest-only handling or blocks.
- Destructive commands block outside approved boundary.

### V26-PKT-009 E2E Pilot Hardening

Priority: P2

Required behavior:

- Maintain a small expense approval app pilot outside the product payload.
- Add HTTP integration coverage for health, create, approve, confirm, and CSV export.

Acceptance:

- Product pilot tests pass without external dependencies.
- Root/payload separation remains intact.

### V26-PKT-010 Strict Path Documentation

Priority: P2

Required behavior:

- Document strict/high path as intentionally heavy.
- Provide sandbox/pilot evidence bundle guidance without weakening production gates.

Acceptance:

- Operator docs explain expected strict/high friction.
- Pilot evidence template distinguishes sandbox confidence from production readiness.

## Test Matrix

| Test group | Command | Expected |
|---|---|---|
| Root operating harness doctor | `python tools/harness_cli.py doctor` | pass |
| Root operating harness tests | `python -m unittest discover -s tests -p "test_*.py"` | pass |
| Standard-harness payload tests | `cd final-artifacts/standard-harness; npm.cmd test` | pass |
| Fresh copied payload validate | copied payload `npm run harness:validate` | bootstrap pending or pass according to init state |
| Fresh copied payload validation-report | copied payload `npm run harness:validation-report` | agrees with validate and does not create DB when uninitialized |
| Gate classifier | V2.6 gate approval/RBAC input | strict inferred lane |
| Reviewer profile | approval/RBAC service file | high risk and CSO/governance/QA |
| Browser evidence | backend `app/approval.js` | no browser evidence unless user-facing |
| Repro gate | code change unknown | implementation blocked |
| Secret scan | fake token fixture | block |
| Guard | destructive command fixture | block |

## Recommended Order

1. `V26-PKT-000` artifact boundary and packaging guard.
2. `V26-PKT-001` command surface reconciliation.
3. `V26-PKT-002` validation-report bootstrap consistency.
4. `V26-PKT-003` unified classifier.
5. `V26-PKT-004` reviewer profile risk and CSO routing.
6. `V26-PKT-005` and `V26-PKT-006` usability refinements.
7. `V26-PKT-007` and `V26-PKT-008` first-class gate surfaces.
8. `V26-PKT-009` E2E pilot hardening.
9. `V26-PKT-010` strict path documentation.

## Current Status

Created under the root Codex Core Harness v1.1 planning area on 2026-06-09.

This is a planning artifact for producing `standard-harness`. It is not part of the reusable product payload unless a future release packet explicitly includes it.
