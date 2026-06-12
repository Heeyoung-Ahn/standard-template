# SH-V28 Remaining Implementation Packet Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Complete the remaining SH-V28 refactoring work that was identified by `SH-V28-REFAC-001` but not implemented in the first execution set.

**Architecture:** Keep each refactoring area behind a separate approved packet so command compatibility, runtime behavior, manual/reference lifecycle, and verification gates can be reviewed independently. The already closed SH-V28-REFAC-014 remains an early hardening record; final release readiness should use a new packet id because 014 has already been closed.

**Tech Stack:** Node.js runtime modules under `final-artifacts/standard-harness/.harness/runtime`, Markdown reference/manual artifacts, package script command surface, Node test runner via `npm test`, root harness packet governance.

**Working directories:** Run root harness commands such as `python tools/harness_cli.py ...` from `C:\20_GitHub\standard-harness`. Run every payload `npm ...` command from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`; the repository root has no payload `package.json`.

---

## 1. Current Baseline

Completed first execution set:

- `SH-V28-REFAC-002`: Codex-only entry contract consolidation.
- `SH-V28-REFAC-003`: Single active skill surface under `.agents/skills`.
- `SH-V28-REFAC-004`: Job-title role/workflow naming and natural-language alias routing.
- `SH-V28-REFAC-005`: V2.8 product identity wording alignment.
- `SH-V28-REFAC-014`: Early hardening/readiness scan for the first execution set only.

## 2. Audit Coverage Gap Map

This section is the packet-planning SSOT for audit findings that were not fully implemented by `SH-V28-REFAC-002`, `003`, `004`, `005`, and the early `014` hardening scan.

### 2.1 Not Implemented Yet

These audit findings have not received implementation work beyond verification or follow-up routing.

| Audit finding | Remaining implementation need | Planned packet |
|---|---|---|
| F2 Command Surface Is Functionally Covered But Too Flat For Operators | Classify every public script into stable, advanced, maintenance/internal, and compatibility command groups. Add compatibility command lifecycle policy without removing scripts. | `SH-V28-REFAC-006` |
| F3 `dev05-cli.js` Is Still The Central Dispatcher And Carries Legacy Naming | Introduce a stable CLI entrypoint, keep `dev05-cli.js` as a compatibility wrapper, and split dispatch/help concerns from command execution. | `SH-V28-REFAC-007` |
| F4 Large Runtime Modules Mix Multiple Responsibilities | Decompose lower-risk runtime modules first, then split critical validator, transition, and preflight/report integration boundaries behind stable wrappers. | `SH-V28-REFAC-008`, `SH-V28-REFAC-009`, `SH-V28-REFAC-015`, `SH-V28-REFAC-016` |
| F5 Version-Named Tests Protect Behavior And Should Not Be Renamed First | Create a test taxonomy and fixture ownership model before any test renaming or critical runtime movement. | `SH-V28-REFAC-010` |
| F6 Human Manual Is A Single Large Long-Form Artifact | Split the human manual into navigable chapters or a canonical index plus chapters while keeping human docs outside default AI context. | `SH-V28-REFAC-011` |
| F7 `ACTIVE_CONTEXT.brief.md` Is A Starter Seed With Generated-Runtime Authority | Clarify shipped seed/read surfaces versus post-init generated runtime state, including the expected pre-init `starter_bootstrap_pending` validation result. | `SH-V28-REFAC-012` |
| F8 Reference Layer Is Large But Mostly Intentional | Add lifecycle and deprecation indexes for the reference library without deleting material. | `SH-V28-REFAC-013` |

### 2.2 Partially Implemented, Remaining Work

These audit findings were partially addressed in the first execution set but still have explicitly bounded follow-up work.

| Audit finding | Already implemented | Remaining implementation need | Planned packet |
|---|---|---|---|
| F1 Current Product Identity Is V2.8, But Entry Contracts Still Mention Older Releases | User-facing V2.6/V2.7 product identity drift was removed from the changed entry/contract surfaces. | Add broader compatibility marker classification through command and reference lifecycle docs so older schema/namespace markers are understood as compatibility contracts rather than product identity drift. | `SH-V28-REFAC-006`, `SH-V28-REFAC-013`, final check in `SH-V28-REFAC-017` |
| F8 Reference Layer Is Large But Mostly Intentional | `reference/skills` was removed as a second active skill-body source and useful skill bodies were promoted into `.agents/skills`. | Classify the rest of `reference/*` as active starter essential, optional profile package, optional artifact template, compatibility reference, generated schema/reference contract, or deprecated candidate. | `SH-V28-REFAC-013` |
| F11 Natural-Language Role And Skill Requests Are Not Routed Explicitly | PM/developer/documenter aliases, day-start/day-wrap-up skill routing, and job-title workflow filenames were implemented. | No broad agent-directory migration is planned yet; `.agents/workflows` remains the canonical role-contract path unless a future approved packet changes that product model. Final readiness should verify routing remains intact after later docs/runtime work. | `SH-V28-REFAC-017` |
| Proposed final hardening under original `SH-V28-REFAC-014` | Early hardening was completed for packets `002`, `003`, `004`, and `005`. | Run a true final release-readiness packet only after `006` through `016` close. Because `014` is already closed, use a new packet id. | `SH-V28-REFAC-017` |

### 2.3 Explicitly Not Planned As Part Of Remaining Refactor

| Item | Reason |
|---|---|
| Delete compatibility commands such as `harness:v23` through `harness:v28` | Audit guardrail says compatibility commands must not be deleted before an approved deprecation policy. |
| Rename or delete version-named compatibility tests immediately | Audit finding F5 says these tests protect historical behavior and should be classified before any rename. |
| Move role contracts from `.agents/workflows` to `.agents/agents` immediately | First execution set made `.agents/workflows` the explicit canonical role-contract path. A directory model change would be a separate product decision. |
| Initialize the clean starter payload during hardening | Clean payload validation is expected to return `starter_bootstrap_pending`; running init would mutate the reusable starter artifact. |

## 3. Remaining Implementation Themes

The remaining work groups are:

- Command surface taxonomy.
- Stable CLI entrypoint wrapper and dispatcher split.
- Runtime boundary decomposition.
- Test taxonomy and fixture ownership.
- Human manual split/operator index refresh.
- Starter seed/generated state semantics.
- Reference library lifecycle and deprecation index.
- Final release readiness after the remaining packets.

## 4. Packet Dependency Order

Run remaining work in this order:

1. `SH-V28-REFAC-006` Command surface taxonomy and compatibility policy.
2. `SH-V28-REFAC-012` Starter seed and generated surface semantics.
3. `SH-V28-REFAC-011` Human manual split and operator index refresh.
4. `SH-V28-REFAC-013` Reference library taxonomy and deprecation index.
5. `SH-V28-REFAC-007` CLI entrypoint wrapper and dispatcher split.
6. `SH-V28-REFAC-008` Runtime boundary decomposition phase 1.
7. `SH-V28-REFAC-010` Test suite taxonomy and fixture ownership.
8. `SH-V28-REFAC-009` Validator boundary decomposition.
9. `SH-V28-REFAC-015` Transition boundary decomposition.
10. `SH-V28-REFAC-016` Packet preflight and validation-report boundary integration.
11. `SH-V28-REFAC-017` Final release hardening and readiness.

Rationale:

- Operator-facing taxonomy and starter semantics should precede manual/reference restructuring.
- CLI wrapper work should precede deep runtime movement.
- Test taxonomy should precede critical validator, transition, and preflight/report decomposition.
- Final hardening needs a new packet id because `SH-V28-REFAC-014` was already used and closed as an early hardening scan.

## 5. Approval Boundary

This plan does not approve implementation.

Before executing any packet:

- Create the packet under `.harness/packets/active/`.
- Set `approval_status: approved` only after explicit user approval names the full packet id, for example `WORK_PACKET SH-V28-REFAC-006`. Short numeric references such as `006` are not sufficient approval evidence.
- Run root harness route validation before execute work:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless route validation passes and any route ambiguity is explicitly resolved before implementation begins.

Each packet must close with:

- changed file summary,
- behavior changed or unchanged statement,
- verification commands and results,
- security review when the packet touches guarded surfaces,
- follow-up routing for anything intentionally deferred.

## 6. Packet SH-V28-REFAC-006

### Title

Command Surface Taxonomy And Compatibility Policy

### Risk Mode

Standard.

### Source Findings

- `SH-V28-REFAC-001` F2.
- `SH-V28-COMPREHENSIVE-REFACTOR-PLAN` Wave 2.

### Objective

Make the 83-script command surface understandable without removing or renaming compatibility commands.

### Files

- Modify: `final-artifacts/standard-harness/package.json`
- Modify: `final-artifacts/standard-harness/README.md`
- Modify: `final-artifacts/standard-harness/START_HERE.md`
- Modify: `final-artifacts/standard-harness/reference/manuals/operator/OPERATOR_QUICKSTART.md`
- Modify: `final-artifacts/standard-harness/reference/manuals/human/HARNESS_MANUAL.md`
- Create: `final-artifacts/standard-harness/reference/commands/COMMAND_TAXONOMY.md`
- Create: `final-artifacts/standard-harness/reference/commands/COMPATIBILITY_COMMAND_POLICY.md`
- Test: `final-artifacts/standard-harness/.harness/test/dev05-tooling.test.js`
- Test: `final-artifacts/standard-harness/.harness/test/template-health-docs.test.js`

### Tasks

- [ ] Create `reference/commands/COMMAND_TAXONOMY.md` with groups: core starter lifecycle, Codex workflow, evidence/review, security/risk gates, learning/operator diagnostics, compatibility namespaces, maintenance/internal.
- [ ] Create `reference/commands/COMPATIBILITY_COMMAND_POLICY.md` stating `harness:v23` through `harness:v28` remain supported wrappers until a separately approved deprecation packet.
- [ ] Add a small public command map to `README.md` and point detailed command explanations to `reference/commands/COMMAND_TAXONOMY.md`.
- [ ] Update `START_HERE.md` and operator quickstart so first-run users see only the minimal command path first.
- [ ] Update human manual command sections to reference the taxonomy rather than repeating a flat script list.
- [ ] Add or update tests that require the taxonomy files to exist and classify every `package.json` script.

### Verification

```bash
npm run harness:docs-commands -- audit
npm run harness:doc-policy
npm test
```

### Acceptance Criteria

- Every script in `package.json` is classified once.
- No script is removed.
- Compatibility commands are clearly labeled as compatibility wrappers, not stale product identity.
- Operator-facing docs show a minimal first-run command path before advanced commands.

## 7. Packet SH-V28-REFAC-012

### Title

Starter Seed And Generated Surface Semantics

### Risk Mode

Standard.

### Source Findings

- `SH-V28-REFAC-001` F7.
- `SH-V28-COMPREHENSIVE-REFACTOR-PLAN` Wave 2.

### Objective

Clarify the difference between shipped starter seed/read surfaces and post-init generated runtime state.

### Files

- Modify: `final-artifacts/standard-harness/README.md`
- Modify: `final-artifacts/standard-harness/START_HERE.md`
- Modify: `final-artifacts/standard-harness/reference/manuals/operator/DRIFT_RECOVERY_RUNBOOK.md`
- Modify: `final-artifacts/standard-harness/reference/manuals/operator/OPERATOR_QUICKSTART.md`
- Modify: `final-artifacts/standard-harness/reference/manuals/human/HARNESS_MANUAL.md`
- Create: `final-artifacts/standard-harness/reference/runtime/STARTER_SEED_AND_GENERATED_STATE.md`
- Test: `final-artifacts/standard-harness/.harness/test/template-health-docs.test.js`
- Test: `final-artifacts/standard-harness/.harness/test/active-context.test.js`

### Tasks

- [ ] Create `reference/runtime/STARTER_SEED_AND_GENERATED_STATE.md` defining `starter seed`, `read surface`, `generated runtime output`, and `post-init project state`.
- [ ] Document `ACTIVE_CONTEXT.brief.md` as a shipped seed/read surface, not live project truth before initialization.
- [ ] Update README and START_HERE to explain why `npm run harness:validate` returns `starter_bootstrap_pending` before init.
- [ ] Update drift recovery and operator quickstart docs to separate pre-init validation from post-init validation.
- [ ] Add tests that fail if seed/generated terminology is removed from entry docs.

### Verification

```bash
npm run harness:validate
npm run harness:payload-boundary
npm run harness:docs-commands -- audit
npm run harness:doc-policy
npm test
```

For this packet only, `npm run harness:validate` must be interpreted as a non-mutating clean-payload check before `harness:init`. If it returns `starter_bootstrap_pending`, record that expected pre-init hold and do not run `harness:init` against the reusable starter artifact.

### Acceptance Criteria

- Operators can distinguish clean payload state from initialized project state.
- `starter_bootstrap_pending` is documented as expected pre-init behavior.
- No generated runtime file is edited as authoritative source.

## 8. Packet SH-V28-REFAC-011

### Title

Human Manual Split And Operator Index Refresh

### Risk Mode

Standard.

### Source Findings

- `SH-V28-REFAC-001` F6.
- `SH-V28-COMPREHENSIVE-REFACTOR-PLAN` Wave 2.

### Objective

Reduce update risk in the large human manual while keeping human-only docs outside default agent context.

### Files

- Modify: `final-artifacts/standard-harness/reference/manuals/human/HARNESS_MANUAL.md`
- Create: `final-artifacts/standard-harness/reference/manuals/human/index.md`
- Create: `final-artifacts/standard-harness/reference/manuals/human/getting-started.md`
- Create: `final-artifacts/standard-harness/reference/manuals/human/operations.md`
- Create: `final-artifacts/standard-harness/reference/manuals/human/commands.md`
- Create: `final-artifacts/standard-harness/reference/manuals/human/troubleshooting.md`
- Modify: `final-artifacts/standard-harness/START_HERE.md`
- Modify: `final-artifacts/standard-harness/README.md`
- Test: `final-artifacts/standard-harness/.harness/test/template-health-docs.test.js`

### Tasks

- [ ] Decide the split model: keep `HARNESS_MANUAL.md` as canonical index and move detailed sections into chapter files.
- [ ] Create `reference/manuals/human/index.md` with the chapter map and intended reader.
- [ ] Move getting-started content into `getting-started.md`.
- [ ] Move day-to-day operations and workflow content into `operations.md`.
- [ ] Move command reference content into `commands.md`, linking to `reference/commands/COMMAND_TAXONOMY.md`.
- [ ] Move troubleshooting content into `troubleshooting.md`, preserving existing troubleshooting commands.
- [ ] Replace duplicated long-form sections in `HARNESS_MANUAL.md` with chapter links and short summaries.
- [ ] Add tests that assert human manual chapters exist and are not required default agent read files.

### Verification

```bash
npm run harness:doc-policy
npm run harness:docs-commands -- audit
npm test
```

### Acceptance Criteria

- Human manual is navigable by chapter.
- `START_HERE.md` remains the human first entry point.
- Human-only manuals remain out of the default AI read set.
- No command documentation is lost.

## 9. Packet SH-V28-REFAC-013

### Title

Reference Library Taxonomy And Deprecation Index

### Risk Mode

Standard.

### Source Findings

- `SH-V28-REFAC-001` F8.
- `SH-V28-COMPREHENSIVE-REFACTOR-PLAN` Wave 2.

### Objective

Give `reference/*` lifecycle ownership so future agents do not infer file status from folder names.

### Files

- Modify: `final-artifacts/standard-harness/reference/README.md`
- Modify: `final-artifacts/standard-harness/reference/artifacts/HARNESS_FILE_ROUTE_AUDIT_MATRIX.md`
- Create: `final-artifacts/standard-harness/reference/REFERENCE_LIFECYCLE_INDEX.md`
- Create: `final-artifacts/standard-harness/reference/DEPRECATION_CANDIDATES.md`
- Test: `final-artifacts/standard-harness/.harness/test/template-health-docs.test.js`

### Tasks

- [ ] Create lifecycle categories: active starter essential, optional profile package, optional artifact template, compatibility reference, generated schema/reference contract, deprecated candidate.
- [ ] Inventory top-level `reference` folders into `REFERENCE_LIFECYCLE_INDEX.md`.
- [ ] Create `DEPRECATION_CANDIDATES.md` with no deletions; only mark candidates for future packet approval.
- [ ] Update `reference/README.md` to explain reference material is outside constitutional load order unless task-relevant.
- [ ] Update route audit matrix to point to lifecycle categories.
- [ ] Add tests that require the lifecycle index and deprecation candidate index to exist.

### Verification

```bash
npm run harness:docs-commands -- audit
npm run harness:doc-policy
npm run harness:payload-boundary
npm test
```

### Acceptance Criteria

- Every major `reference` section has a lifecycle category.
- Deprecated candidates are marked but not deleted.
- Optional reference material remains outside default agent context.

## 10. Packet SH-V28-REFAC-007

### Title

CLI Entrypoint Wrapper And Dispatcher Split

### Risk Mode

Guarded.

### Source Findings

- `SH-V28-REFAC-001` F3.
- `SH-V28-COMPREHENSIVE-REFACTOR-PLAN` Wave 3.

### Objective

Introduce a stable CLI entrypoint while preserving `dev05-cli.js` as a compatibility wrapper.

### Files

- Create: `final-artifacts/standard-harness/.harness/runtime/state/harness-cli.js`
- Create: `final-artifacts/standard-harness/.harness/runtime/state/cli-dispatch-table.js`
- Create: `final-artifacts/standard-harness/.harness/runtime/state/cli-help.js`
- Modify: `final-artifacts/standard-harness/.harness/runtime/state/dev05-cli.js`
- Modify: `final-artifacts/standard-harness/package.json`
- Modify: `final-artifacts/standard-harness/README.md`
- Test: `final-artifacts/standard-harness/.harness/test/dev05-tooling.test.js`
- Test: `final-artifacts/standard-harness/.harness/test/codex-ready-dashboard.test.js`

### Tasks

- [ ] Add `harness-cli.js` as the stable Node CLI entrypoint.
- [ ] Extract the command dispatch table from `dev05-cli.js` into `cli-dispatch-table.js`.
- [ ] Extract usage/help rendering into `cli-help.js`.
- [ ] Reduce `dev05-cli.js` to a compatibility wrapper that imports and runs `harness-cli.js`.
- [ ] Update package scripts to use the stable entrypoint where safe, while retaining compatibility references where tests require them.
- [ ] Add smoke tests for stable entrypoint and compatibility wrapper parity.
- [ ] Update docs to say `dev05-cli.js` is an internal compatibility wrapper, not the current product identity.
- [ ] Write security review covering shell/tool invocation surface and command dispatch preservation.

### Verification

```bash
npm run harness:validate
npm run harness:status
npm run harness:codex-ready
npm run harness:v24
npm run harness:v28
npm run harness:docs-commands -- audit
npm test
```

### Acceptance Criteria

- Stable CLI entrypoint exists.
- `dev05-cli.js` still works as a compatibility wrapper.
- Public command output remains stable unless intentionally documented.
- Security review exists for command dispatch changes.

## 11. Packet SH-V28-REFAC-008

### Title

Runtime Boundary Decomposition Phase 1

### Risk Mode

Guarded.

### Source Findings

- `SH-V28-REFAC-001` F4.
- `SH-V28-COMPREHENSIVE-REFACTOR-PLAN` Wave 3.

### Objective

Reduce runtime module size and blast radius by decomposing lower-risk modules before touching validator/transition critical paths.

### Files

- Modify: `final-artifacts/standard-harness/.harness/runtime/state/browser-evidence.js`
- Modify: `final-artifacts/standard-harness/.harness/runtime/state/v2-p2-conductor.js`
- Modify: `final-artifacts/standard-harness/.harness/runtime/state/reviewer-profiles.js`
- Modify: `final-artifacts/standard-harness/.harness/runtime/state/validation-report.js` only for import boundary documentation if needed
- Create: `final-artifacts/standard-harness/.harness/runtime/state/browser-evidence/`
- Create: `final-artifacts/standard-harness/.harness/runtime/state/reviewer-profiles/`
- Create: `final-artifacts/standard-harness/reference/runtime/RUNTIME_BOUNDARY_NOTES.md`
- Test: `final-artifacts/standard-harness/.harness/test/browser-evidence*.test.js`
- Test: `final-artifacts/standard-harness/.harness/test/*review*.test.js`

### Tasks

- [ ] Select two lower-blast modules for decomposition: browser evidence and reviewer/profile helpers.
- [ ] Add focused tests around current exported behavior before moving code.
- [ ] Extract browser evidence parsing, binding, and audit helpers into files under `browser-evidence/`.
- [ ] Keep `browser-evidence.js` as the stable public wrapper.
- [ ] Treat `reviewer-profiles.js` as the stable wrapper/resolver surface for reviewer profile behavior.
- [ ] Extract reviewer profile loading/formatting helpers into `reviewer-profiles/` only through `reviewer-profiles.js`; do not duplicate resolver logic in `v2-p2-conductor.js`.
- [ ] Keep existing exports from `v2-p2-conductor.js` stable.
- [ ] Document the new module boundary in `reference/runtime/RUNTIME_BOUNDARY_NOTES.md`.
- [ ] Write security review covering evidence ingestion and untrusted text boundaries.

### Verification

```bash
npm run harness:docs-commands -- audit
npm run harness:payload-boundary
npm test
```

### Acceptance Criteria

- Lower-risk runtime helpers are split without changing command behavior.
- Stable wrapper files preserve imports/exports.
- Runtime boundary notes explain why critical validator/transition modules are deferred.

## 12. Packet SH-V28-REFAC-010

### Title

Test Suite Taxonomy And Fixture Ownership

### Risk Mode

Standard.

### Source Findings

- `SH-V28-REFAC-001` F5.
- `SH-V28-COMPREHENSIVE-REFACTOR-PLAN` Wave 4.

### Objective

Make the test suite's compatibility fixtures and current behavior tests distinguishable before high-blast runtime movement.

### Files

- Modify: `final-artifacts/standard-harness/.harness/test/`
- Create: `final-artifacts/standard-harness/.harness/test/TEST_TAXONOMY.md`
- Create: `final-artifacts/standard-harness/.harness/test/helpers/`
- Modify: `final-artifacts/standard-harness/reference/README.md`

### Tasks

- [ ] Create `TEST_TAXONOMY.md` with categories: current behavior, compatibility regression, integration smoke, docs/policy validation, security/risk gates.
- [ ] Inventory version-named tests as compatibility regression fixtures.
- [ ] Identify repeated setup helpers and extract only low-risk shared helpers into `.harness/test/helpers/`.
- [ ] Update tests to import shared helpers where it reduces duplication without changing assertions.
- [ ] Add a test or doc check requiring `TEST_TAXONOMY.md`.
- [ ] Review diff to prove no behavior assertion was deleted without replacement.

### Verification

```bash
npm test
npm run harness:docs-commands -- audit
```

### Acceptance Criteria

- Version-named tests remain preserved or explicitly classified.
- Current behavior tests and compatibility tests are distinguishable.
- Shared helpers reduce duplication without weakening assertions.

## 13. Packet SH-V28-REFAC-009

### Title

Validator Boundary Decomposition

### Risk Mode

Guarded.

### Source Findings

- `SH-V28-REFAC-001` F4.
- `SH-V28-COMPREHENSIVE-REFACTOR-PLAN` Wave 4.

### Objective

Split `drift-validator.js` behind stable wrappers after CLI and test taxonomy safeguards exist.

### Files

- Modify: `final-artifacts/standard-harness/.harness/runtime/state/drift-validator.js`
- Create: `final-artifacts/standard-harness/.harness/runtime/state/validation/`
- Modify: `final-artifacts/standard-harness/reference/runtime/RUNTIME_BOUNDARY_NOTES.md`
- Test: targeted validation and validation-report compatibility tests under `final-artifacts/standard-harness/.harness/test/`

### Tasks

- [ ] Add characterization tests for current validator diagnostics and command outputs before moving code.
- [ ] Extract validation rule groups from `drift-validator.js` into `validation/` modules.
- [ ] Keep `drift-validator.js` as a stable wrapper/export surface.
- [ ] Update runtime boundary notes with critical-path ownership.
- [ ] Write security review covering validation behavior and diagnostic preservation.

### Verification

```bash
npm run harness:validate
npm run harness:status
npm run harness:validation-report
npm run harness:docs-commands -- audit
npm test
```

### Acceptance Criteria

- Public commands and diagnostics remain stable.
- `drift-validator.js` is smaller and split by responsibility behind a stable wrapper.
- Validation gates are not weakened.

## 14. Packet SH-V28-REFAC-015

### Title

Transition Boundary Decomposition

### Risk Mode

Guarded.

### Source Findings

- `SH-V28-REFAC-001` F4.
- `SH-V28-COMPREHENSIVE-REFACTOR-PLAN` Wave 4.

### Objective

Split transition state mutation helpers behind `transition-commands.js` without changing transition command behavior.

### Files

- Modify: `final-artifacts/standard-harness/.harness/runtime/state/transition-commands.js`
- Create: `final-artifacts/standard-harness/.harness/runtime/state/transitions/`
- Modify: `final-artifacts/standard-harness/reference/runtime/RUNTIME_BOUNDARY_NOTES.md`
- Test: targeted transition tests under `final-artifacts/standard-harness/.harness/test/`

### Tasks

- [ ] Add characterization tests for current transition command outputs and state mutation behavior.
- [ ] Extract transition state mutation helpers into `transitions/` modules.
- [ ] Keep `transition-commands.js` as the command wrapper.
- [ ] Preserve semantic diagnostics and JSON fields; exact incidental log wording may change only if tests and docs explicitly approve it.
- [ ] Update runtime boundary notes with transition ownership.
- [ ] Write security review covering approval-boundary and packet/state mutation behavior.

### Verification

```bash
npm run harness:status
npm run harness:transition
npm run harness:docs-commands -- audit
npm test
```

### Acceptance Criteria

- Transition command behavior and required diagnostics remain stable.
- Packet/state mutation gates are not weakened.
- `transition-commands.js` remains the public command wrapper.

## 15. Packet SH-V28-REFAC-016

### Title

Packet Preflight And Validation-Report Boundary Integration

### Risk Mode

Guarded.

### Source Findings

- `SH-V28-REFAC-001` F4.
- `SH-V28-COMPREHENSIVE-REFACTOR-PLAN` Wave 4.

### Objective

Split packet-preflight checks and validation-report integration after validator and transition wrappers are stable.

### Files

- Modify: `final-artifacts/standard-harness/.harness/runtime/state/packet-preflight.js`
- Modify: `final-artifacts/standard-harness/.harness/runtime/state/validation-report.js`
- Create: `final-artifacts/standard-harness/.harness/runtime/state/preflight/`
- Modify: `final-artifacts/standard-harness/reference/runtime/RUNTIME_BOUNDARY_NOTES.md`
- Test: targeted packet-preflight and validation-report tests under `final-artifacts/standard-harness/.harness/test/`

### Tasks

- [ ] Add characterization tests for current packet-preflight and validation-report outputs.
- [ ] Extract packet preflight checks into `preflight/` modules while preserving diagnostics.
- [ ] Update `validation-report.js` imports only after validator wrapper parity is proven.
- [ ] Preserve semantic diagnostics and JSON fields; exact incidental log wording may change only if tests and docs explicitly approve it.
- [ ] Update runtime boundary notes with preflight/report ownership.
- [ ] Write security review covering approval-boundary, validation-report, and packet-preflight behavior.

### Verification

```bash
npm run harness:validate
npm run harness:packet-preflight
npm run harness:validation-report
npm run harness:docs-commands -- audit
npm test
```

### Acceptance Criteria

- Packet-preflight and validation-report behavior remain stable.
- Approval and validation gates are not weakened.
- Report integration depends on stable validator wrappers rather than direct large-module coupling.

## 16. Packet SH-V28-REFAC-017

### Title

Final Release Hardening And Readiness

### Risk Mode

Guarded.

### Source Findings

- Replaces the unexecuted full-release portion of originally proposed `SH-V28-REFAC-014`.
- Depends on completion of `SH-V28-REFAC-006` through `016`.

### Objective

Perform the real final readiness pass after all remaining packets close.

### Files

- Create: `.harness/reports/refactoring/SH-V28-REFAC-017-final-release-readiness.md`
- Create: `.harness/reports/security/SH-V28-REFAC-017-security-review.md`
- Report-only packet. Do not modify payload files in this packet; route all drift to a new explicit packet unless the user grants a narrow waiver.

### Tasks

- [ ] Run final entry/skill/routing scan.
- [ ] Run final language-policy scan.
- [ ] Run final version identity and compatibility marker scan.
- [ ] Run final command taxonomy scan.
- [ ] Run final reference lifecycle and deprecation index scan.
- [ ] Run final runtime boundary scan.
- [ ] Run full verification matrix.
- [ ] Produce final readiness report with pass/block decision.
- [ ] Produce security review confirming no release/deploy/approval mutation is implied by the report.

### Verification

```bash
npm run harness:validate
npm run harness:skills-check
npm run harness:doc-policy
npm run harness:docs-commands -- audit
npm run harness:payload-boundary
npm test
```

### Acceptance Criteria

- All packet-level verification has passed or unresolved drift is routed to explicit follow-up packets.
- Release readiness report does not publish, deploy, release, or mutate approval state.
- Language policy remains intact: human-only docs are Korean, AI-only or AI/human shared docs are English, user chat remains Korean, and AI-to-AI work remains English.
- Full readiness is not claimed if any Wave 2-4 packet remains incomplete.

## 17. Rollup Verification Matrix

Packet-specific verification sections are authoritative. The matrix below mirrors those checks and must not be used to weaken a packet's own verification block.

| Packet | Minimum verification |
|---|---|
| `006` | `harness:docs-commands -- audit`, `harness:doc-policy`, `npm test` |
| `012` | `harness:validate` as expected pre-init hold, `harness:payload-boundary`, `harness:docs-commands -- audit`, `harness:doc-policy`, `npm test` |
| `011` | `harness:doc-policy`, `harness:docs-commands -- audit`, `npm test` |
| `013` | `harness:docs-commands -- audit`, `harness:doc-policy`, `harness:payload-boundary`, `npm test` |
| `007` | `harness:validate`, `harness:status`, `harness:codex-ready`, `harness:v24`, `harness:v28`, `harness:docs-commands -- audit`, `npm test`, security review |
| `008` | targeted tests, `harness:docs-commands -- audit`, `harness:payload-boundary`, `npm test`, security review |
| `010` | `npm test`, `harness:docs-commands -- audit` |
| `009` | `harness:validate`, `harness:status`, `harness:validation-report`, `harness:docs-commands -- audit`, `npm test`, security review |
| `015` | `harness:status`, `harness:transition`, `harness:docs-commands -- audit`, `npm test`, security review |
| `016` | `harness:validate`, `harness:packet-preflight`, `harness:validation-report`, `harness:docs-commands -- audit`, `npm test`, security review |
| `017` | full final matrix and release-readiness security review |

## 18. Recommended Approval Bundles

Use small approval bundles instead of approving all remaining packets at once:

1. Approve Wave 2 docs/operator surface packet set by full IDs: `WORK_PACKET SH-V28-REFAC-006`, `WORK_PACKET SH-V28-REFAC-012`, `WORK_PACKET SH-V28-REFAC-011`, `WORK_PACKET SH-V28-REFAC-013`.
2. Review results and approve Wave 3 runtime-entry packet set by full IDs: `WORK_PACKET SH-V28-REFAC-007`, `WORK_PACKET SH-V28-REFAC-008`.
3. Review results and approve Wave 4 test/critical-runtime packet set by full IDs: `WORK_PACKET SH-V28-REFAC-010`, `WORK_PACKET SH-V28-REFAC-009`, `WORK_PACKET SH-V28-REFAC-015`, `WORK_PACKET SH-V28-REFAC-016`.
4. After all remaining implementation packets close, approve `WORK_PACKET SH-V28-REFAC-017` for final readiness.

Bundle approval is conditional and sequential. Downstream packet execution is suspended if an upstream packet blocks, drifts, changes shared contracts, or closes with follow-up routing that affects downstream scope.

This keeps high-blast runtime movement behind the command taxonomy, reference lifecycle, and test taxonomy work that reduces execution risk.
