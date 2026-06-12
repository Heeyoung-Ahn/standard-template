---
packet_id: SH-V28-REFAC-010
packet_type: work
title: 'Test suite taxonomy and fixture ownership'
risk_mode: standard
route: plan
status: draft
approval_status: not_approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F5', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#12-packet-sh-v28-refac-010']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-010

**Title:** Test suite taxonomy and fixture ownership  
**Risk Mode:** standard  
**Route:** plan  
**Status:** Draft  
**Approval Status:** Not approved  
**Created:** 2026-06-12

## 1. Objective

Classify current behavior tests, compatibility regression fixtures, integration smoke tests, docs/policy validation, and security/risk gate tests before high-blast runtime movement.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F5`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#12-packet-sh-v28-refac-010`.
- User approval source: pending explicit approval of `WORK_PACKET SH-V28-REFAC-010`.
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

- [ ] `final-artifacts/standard-harness/.harness/test/TEST_TAXONOMY.md` exists and is written as an English AI/shared operating doc.
- [ ] Required test categories are defined with purpose, examples, owner, allowed edits, and rename/removal constraints.
- [ ] Every historical/version namespace test or helper listed in scope is inventoried.
- [ ] Inventory rows include category, protected behavior, related runtime/command surface, owner, and rename/removal policy.
- [ ] Version/legacy-named tests are preserved or explicitly classified as compatibility regression fixtures or helper-only fixture support.
- [ ] Current behavior, compatibility regression, integration smoke, docs/policy validation, security/risk gate, and helper-only fixture support are distinguishable.
- [ ] Shared helpers do not weaken assertions or hide behavior changes.
- [ ] If no helper extraction is performed, the packet records a no-extraction rationale.
- [ ] `git diff --name-status` or equivalent closeout evidence shows no version/compatibility test deletion or rename; any moved or changed assertion has documented replacement location and rationale.
- [ ] Approval, security, validation, evidence, and risk-gate assertions are not weakened.
- [ ] `reference/README.md` links the taxonomy or explicitly documents why `.harness/test/TEST_TAXONOMY.md` is the discoverable source.
- [ ] Full tests pass.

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
