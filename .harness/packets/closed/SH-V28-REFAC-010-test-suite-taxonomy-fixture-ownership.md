---
packet_id: SH-V28-REFAC-010
packet_type: work
title: 'Test suite taxonomy and fixture ownership'
risk_mode: standard
route: execute
status: closed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F5', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#12-packet-sh-v28-refac-010']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-010

**Title:** Test suite taxonomy and fixture ownership  
**Risk Mode:** standard  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved  
**Created:** 2026-06-12

## 1. Objective

Classify current behavior tests, compatibility regression fixtures, integration smoke tests, docs/policy validation, and security/risk gate tests before high-blast runtime movement.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F5`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#12-packet-sh-v28-refac-010`.
- User approval source: 2026-06-12 explicit user approval: "SH-V28-REFAC-010 test-suite-taxonomy-fixture-ownership 패킷을 진행하세요."
- Related decisions: version-named tests should be classified before any rename.
- Prerequisites: `SH-V28-REFAC-006`, `SH-V28-REFAC-007`, `SH-V28-REFAC-008`, and `SH-V28-REFAC-013` are expected to be closed before execution.
- Downstream dependency: `SH-V28-REFAC-009`, `SH-V28-REFAC-015`, and `SH-V28-REFAC-016` runtime decomposition should not proceed until this packet closes or receives an explicit waiver.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Create `final-artifacts/standard-harness/.harness/test/TEST_TAXONOMY.md`.
- Update `final-artifacts/standard-harness/reference/README.md` or explicitly document there why test taxonomy is discoverable from `final-artifacts/standard-harness/.harness/test/TEST_TAXONOMY.md`.
- Add a targeted taxonomy check in `final-artifacts/standard-harness/.harness/test/template-health-docs.test.js` or a new `final-artifacts/standard-harness/.harness/test/*taxonomy*.test.js`.
- Inventory all payload test files matching historical/version namespace patterns, including at minimum:
  - `dev05-test-helpers.js`
  - `dev05-tooling.test.js`
  - `prf10-profile-connect.test.js`
  - `v2-2-hardening.test.js`
  - `v2-3-lean-manuals.test.js`
  - `v2-4-risk-adaptive.test.js`
  - `v2-5-risk-adaptive-gates.test.js`
  - `v2-7-adapter-safety.test.js`
  - `v2-7-evidence-manifest.test.js`
  - `v2-7-gate-semantics.test.js`
  - `v2-8-browser-evidence.test.js`
  - `v2-8-docs-command-consistency.test.js`
  - `v2-8-docs-commands.test.js`
  - `v2-evidence-gates.test.js`
  - `v2-p2-conductor.test.js`
- For each inventoried test or helper, record category, protected behavior, related runtime/command surface, owner, and rename/removal policy.
- Define required test categories with purpose, examples, owner/maintainer expectation, allowed edits, rename/removal constraints, and compatibility graduation/deprecation rule:
  - current behavior test
  - compatibility regression fixture
  - integration smoke test
  - docs/policy validation
  - security/risk gate test
  - helper-only fixture support
- Extract only low-risk repeated setup helpers if useful. If no safe helper extraction is useful, record a `no helper extraction performed` rationale.
- Review diff and record assertion-preservation evidence proving no behavior assertion was deleted without replacement.

## 4. Scope excluded

- No broad test rename.
- No assertion deletion without replacement.
- No critical runtime decomposition.
- No compatibility fixture removal.
- No broad helper refactor.
- No assertion helper extraction that hides behavior changes.
- No fixture data rewrite.
- No test ordering or global-state behavior change.
- No human-only Korean manual update; this packet's docs are AI/shared operating docs and should be English.

## 5. Acceptance criteria

- [x] `final-artifacts/standard-harness/.harness/test/TEST_TAXONOMY.md` exists and is written as an English AI/shared operating doc.
- [x] Required test categories are defined with purpose, examples, owner, allowed edits, and rename/removal constraints.
- [x] Every historical/version namespace test or helper listed in scope is inventoried.
- [x] Inventory rows include category, protected behavior, related runtime/command surface, owner, and rename/removal policy.
- [x] Version/legacy-named tests are preserved or explicitly classified as compatibility regression fixtures or helper-only fixture support.
- [x] Current behavior, compatibility regression, integration smoke, docs/policy validation, security/risk gate, and helper-only fixture support are distinguishable.
- [x] Shared helpers do not weaken assertions or hide behavior changes.
- [x] If no helper extraction is performed, the packet records a no-extraction rationale.
- [x] `git diff --name-status` or equivalent closeout evidence shows no version/compatibility test deletion or rename; any moved or changed assertion has documented replacement location and rationale.
- [x] Approval, security, validation, evidence, and risk-gate assertions are not weakened.
- [x] `reference/README.md` links the taxonomy or explicitly documents why `.harness/test/TEST_TAXONOMY.md` is the discoverable source.
- [x] Full tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Create test taxonomy | categories are defined | doc review |
| T2 | Inventory version/legacy-named tests | all listed version/legacy namespace files are classified with protected behavior and owner | taxonomy review |
| T3 | Extract low-risk helpers or record skip rationale | repeated setup reduced without assertion loss, or no-extraction rationale recorded | tests/diff review |
| T4 | Link taxonomy from reference docs | `reference/README.md` points to test taxonomy or defers with rationale | docs review |
| T5 | Add taxonomy check | missing taxonomy, required categories, or version/legacy inventory entries fail | targeted test |
| T6 | Verify assertions | diff/name-status and closeout notes show assertions preserved or replaced with rationale | diff review |
| T7 | Verify | tests/docs pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-010` and route validation passes.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm test
npm run harness:docs-commands -- audit
npm run harness:doc-policy
npm run harness:payload-boundary
```

## 9. Security considerations

- Standard risk, but do not weaken tests that protect approval, security, validation, or evidence gates.
- Any deleted assertion must have a documented replacement.
- Helper extraction must stay setup-only unless a replacement assertion and rationale are documented.

## 10. Compound learning target

Capture a reusable test taxonomy pattern for separating compatibility fixtures from current behavior tests.

## Approval Evidence

- 2026-06-12: User said: "SH-V28-REFAC-010 test-suite-taxonomy-fixture-ownership 패킷을 진행하세요."

## Implementation Summary

- Added `final-artifacts/standard-harness/.harness/test/TEST_TAXONOMY.md` as the English AI/shared taxonomy authority for payload tests.
- Classified the required historical/version namespace files across current behavior tests, compatibility regression fixtures, integration smoke tests, docs/policy validation, security/risk gate tests, and helper-only fixture support.
- Recorded category purpose, examples, owner expectation, allowed edits, rename/removal constraints, compatibility graduation/deprecation policy, protected behavior, related runtime/command surface, and file-level rename/removal policy.
- Linked the taxonomy from `final-artifacts/standard-harness/reference/README.md` so the reference library exposes the test ownership surface.
- Added a targeted docs health test that fails when the taxonomy, required categories, required inventory rows, assertion preservation policy, helper extraction decision, or reference link is missing.
- No helper extraction was performed. This packet establishes taxonomy and fixture ownership before runtime decomposition; extracting helpers now would add a new abstraction without reducing meaningful duplication.

## Assertion Preservation Evidence

- `git diff --name-status -- final-artifacts/standard-harness/.harness/test final-artifacts/standard-harness/reference/README.md .harness/packets/planned/SH-V28-REFAC-010-test-suite-taxonomy-fixture-ownership.md .harness/packets/active/SH-V28-REFAC-010-test-suite-taxonomy-fixture-ownership.md` reported:
  - `D .harness/packets/planned/SH-V28-REFAC-010-test-suite-taxonomy-fixture-ownership.md`
  - `M final-artifacts/standard-harness/.harness/test/template-health-docs.test.js`
  - `M final-artifacts/standard-harness/reference/README.md`
- The only test file modification adds the taxonomy guard test; no version/compatibility test file was deleted or renamed.
- `final-artifacts/standard-harness/.harness/test/TEST_TAXONOMY.md` was added as a new documentation authority.
- No existing approval, security, validation, evidence, or risk-gate assertion was deleted, moved, or weakened.

## Verification Evidence

- `py tools\harness_cli.py validate --for-route execute`: pass, 0 errors.
- RED: `node --test .harness\test\template-health-docs.test.js` failed before implementation because `.harness/test/TEST_TAXONOMY.md` was missing.
- GREEN: `node --test .harness\test\template-health-docs.test.js`: pass, 25/25.
- `npm run harness:docs-commands -- audit`: pass; docs 44, commands 279, diagnostics 0.
- `npm run harness:doc-policy`: pass.
- `npm run harness:payload-boundary`: pass; `ok: true`, `mode: clean-payload`, `forbiddenPathCount: 0`.
- `npm test`: pass; 357 tests, 357 pass, 0 fail.
