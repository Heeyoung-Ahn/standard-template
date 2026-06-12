# SH-V28 Comprehensive Refactoring Plan

**Target payload:** `final-artifacts/standard-harness`  
**Planning scope:** root harness planning artifact only  
**Date:** 2026-06-12  
**Route:** plan  
**Risk mode:** standard overall; guarded for entry, routing, CLI, and runtime behavior changes  
**Authority:** This plan does not approve payload implementation. Each payload change still requires an approved work packet.

## 1. Purpose

This plan defines the complete refactoring path for the `standard-harness` payload so the project does not need another broad refactoring pass after the current effort.

The target outcome is not a cosmetic cleanup. The target outcome is a stable Codex-only starter with clear entry rules, reliable skill invocation, explicit role/workflow routing, coherent V2.8 identity, a manageable command and runtime structure, and durable verification gates that prevent the same fragmentation from returning.

## 2. Approved And Pending Inputs

| Source | Status | How this plan uses it |
|---|---|---|
| `SH-V28-REFAC-001` audit | Closed | Baseline findings and evidence |
| User Codex-only clarification | Active requirement | Makes `AGENTS.md` the entry center and retires `workspace.md` as a required entry hop |
| User skill reliability clarification | Active requirement | Makes `.agents/skills` the single active skill SSOT and eliminates `reference/skills` as a second active skill-body source |
| User PM/day-wrap-up routing clarification | Active requirement | Requires explicit role/workflow/skill alias routing |
| User version identity reminder | Active requirement | Keeps V2.8 identity cleanup in the first wave |
| User language policy clarification | Active requirement | Adds audience-based language rules for human docs, AI docs, chat, and AI-to-AI work |
| User role naming clarification | Active requirement | Normalizes workflow/role canonical names around job titles and keeps abbreviations as aliases |
| `SH-V28-REFAC-002` through `005` | Draft, not approved | First implementation wave candidates |

## 3. Definition Of Done

The refactoring is complete only when all of these are true:

1. Codex entry is single-source: `AGENTS.md` contains the complete required first-read and operating contract for the starter.
2. `.agents/rules/workspace.md` is deleted after entry parity is proven.
3. Skill invocation is reliable: `.agents/skills` is the single active skill SSOT, Codex has an entry-level rule to search/load matching skills, and no second active skill-body source remains under `reference/skills`.
4. Natural-language role and skill requests route explicitly, including PM workflow plus day wrap-up skill.
5. Workflow/role canonical names are job-title names, abbreviations such as `pm`, `dev`, and `docu` remain aliases only, and the canonical role-contract path is explicitly decided.
6. User-facing product identity consistently says current `standard-harness` is V2.8, while older schema and command namespace versions are documented as compatibility contracts.
7. Public commands are grouped into stable, advanced, maintenance, and compatibility surfaces without removing compatibility wrappers prematurely.
8. CLI entry naming has a stable wrapper, and legacy `dev05-cli.js` naming is either hidden behind compatibility or retired through an approved deprecation path.
9. Large runtime modules are decomposed behind stable exports and command behavior, with tests proving no behavioral regression.
10. Tests are organized by current behavior, compatibility fixture, integration smoke, and docs/policy validation.
11. Human manuals and reference material have lifecycle indexes so new drift can be detected without another broad audit.
12. Harness language policy is explicit: human-only documents are Korean; AI-only or AI/human shared documents are English; user chat is Korean; AI-to-AI work such as subagent tasks is English.
13. Full payload verification passes at the end of each implementation wave.

## 4. Non-Goals

- No big-bang rewrite.
- No deletion of compatibility commands before deprecation policy approval.
- No manual edit of generated runtime output as if it were source authority.
- No merge of entry-contract work with deep runtime decomposition.
- No weakening of approval, security, packet-before-code, evidence, or review gates.
- No copying root operating-harness-only planning reports into the payload as product docs.

## 5. Execution Model

The refactor should proceed in waves. Each wave contains small packets with independent acceptance criteria. A wave can close only after its packet-level checks and wave-level checks pass.

Implementation order matters:

1. Fix the operator and Codex entry surface first.
2. Then align identity, command taxonomy, and starter semantics.
3. Then introduce stable wrappers.
4. Then decompose runtime internals.
5. Then finish with release hardening and regression evidence.

## 6. Wave 0: Baseline And Approval Control

**Status:** in progress  
**Purpose:** keep the current baseline measurable before any payload edits.

| Work | Status | Acceptance |
|---|---|---|
| Audit current payload | Completed by `SH-V28-REFAC-001` | Audit report exists with findings F1-F11 |
| Preserve test baseline | Completed during audit | Payload `npm test` passed 341/341 at audit time |
| Preserve docs baseline | Completed during audit | `harness:docs-commands -- audit` passed at audit time |
| Create first-wave packets | Draft | `SH-V28-REFAC-002` through `005` exist and await approval |

Wave 0 exit condition:

- User explicitly approves each implementation packet by packet ID, or explicitly approves a named packet set while preserving the per-packet approval record.

## 7. Wave 1: Codex Entry, Skills, Workflow Routing, Version Identity

**Risk mode:** guarded for `002`, `003`, `004`; standard for `005`  
**Why first:** these issues affect every real project session and were reported by the user as actual operator failures.

| Packet | Title | Primary target | Must prove |
|---|---|---|---|
| `SH-V28-REFAC-002` | Codex-only entry contract consolidation | `AGENTS.md`, `workspace.md`, entry docs/tests | Codex no longer depends on `workspace.md` as a required entry hop and the harness language policy is visible at entry |
| `SH-V28-REFAC-003` | Single skill surface and invocation alignment | `AGENTS.md`, `.agents/skills`, `reference/skills`, skill metadata | `.agents/skills` is the single active skill SSOT and active skills are discoverable when matched |
| `SH-V28-REFAC-004` | Role contract, agent alias, workflow naming, and skill routing | `AGENTS.md`, role-contract path, `.agents/skills` | Role/job-title canonical names, role-contract path, legacy aliases, and approximate skill requests route correctly |
| `SH-V28-REFAC-005` | Version identity and contract wording alignment | package/plugin/docs/config wording | V2.8 is the visible product identity; older markers are documented compatibility versions |

Wave 1 acceptance:

- `AGENTS.md` becomes the complete Codex entry contract.
- Entry guidance defines the harness language policy by audience and interaction type.
- Entry guidance contains a strong skill invocation rule.
- `.agents/skills` is the single active skill source.
- Role/agent/workflow alias routing is explicit enough for common operator phrasing.
- Workflow/role canonical names use job titles rather than mixed abbreviations.
- The canonical role-contract path is explicit, whether it remains `.agents/workflows` for compatibility or migrates to a role/agent directory.
- V2.6/V2.7 user-facing drift is removed or reclassified.
- No payload behavior regression.

Wave 1 verification:

- Targeted search for required `workspace.md` entry references.
- Targeted search for user-facing V2.6/V2.7 drift.
- Targeted check for skill invocation wording in `AGENTS.md`.
- Targeted check for `.agents/skills` as the active skill path.
- Targeted fixture/check for PM/day-start/day-wrap-up/handoff, `pm workflow`, `developer agent`, and `dev workflow` aliases.
- Guarded/security review evidence for entry, skill prompt/control surface, natural-language routing, approval-boundary, role authority, and tool-use semantics.
- `npm run harness:skills-check`
- `npm run harness:doc-policy`
- `npm run harness:docs-commands -- audit`
- `npm test`

## 8. Wave 2: Public Surface And Starter Semantics

**Risk mode:** standard  
**Why second:** once the entry surface is correct, operators need a stable map of commands, docs, reference material, and generated starter seeds.

| Proposed packet | Title | Scope | Must prove |
|---|---|---|---|
| `SH-V28-REFAC-006` | Command surface taxonomy and compatibility policy | package scripts, command docs, compatibility labels | Operators can distinguish stable, advanced, maintenance, and compatibility commands |
| `SH-V28-REFAC-011` | Human manual split and operator index refresh | `reference/manuals/human`, operator docs | The large manual is navigable and aligned without becoming default agent context |
| `SH-V28-REFAC-012` | Starter seed and generated surface semantics | starter seed docs/config | Shipped seed files are not confused with live generated project state |
| `SH-V28-REFAC-013` | Reference library taxonomy and deprecation index | `reference/*` indexes | Reference material has lifecycle categories and deprecated candidates are marked before deletion |

Wave 2 acceptance:

- Commands have a published taxonomy and compatibility lifecycle.
- The manual/reference layer has ownership and lifecycle categories.
- Starter seed files are clearly documented as seed/read surfaces, not live runtime truth.
- No reference cleanup deletes material without a later approved deletion packet.

Wave 2 verification:

- `npm run harness:docs-commands -- audit`
- `npm run harness:doc-policy`
- `npm run harness:payload-boundary`
- Targeted review of command taxonomy and reference lifecycle docs.
- `npm test`

## 9. Wave 3: Stable CLI Wrapper And Runtime Boundaries

**Risk mode:** guarded  
**Why third:** runtime movement becomes safer after public command identity and compatibility policy are clear.

| Proposed packet | Title | Scope | Must prove |
|---|---|---|---|
| `SH-V28-REFAC-007` | CLI entrypoint wrapper and dispatcher split | CLI entrypoint, `dev05-cli.js`, dispatch/help boundaries | Stable CLI entry exists while legacy entry remains compatible |
| `SH-V28-REFAC-008` | Runtime boundary decomposition phase 1 | lower-blast runtime modules first | Exports and command outputs remain stable while responsibilities are split |

Wave 3 acceptance:

- Package scripts can migrate toward a stable entrypoint without breaking legacy references.
- Help text, dispatch table, and command implementation are separated enough to reduce future churn.
- Lower-risk runtime modules are decomposed before validator/transition critical paths.

Wave 3 verification:

- Smoke commands: `harness:validate`, `harness:status`, `harness:codex-ready`, `harness:v24`, `harness:v28`.
- Targeted tests for touched modules.
- `npm run harness:docs-commands -- audit`
- `npm test`

## 10. Wave 4: Test Taxonomy And Critical Runtime Decomposition

**Risk mode:** guarded  
**Why fourth:** high-blast modules should move only after wrappers, command policy, and test taxonomy are stable.

| Proposed packet | Title | Scope | Must prove |
|---|---|---|---|
| `SH-V28-REFAC-010` | Test suite taxonomy and fixture ownership | `.harness/test` naming/helpers/fixture docs | Compatibility fixtures and current behavior tests are distinguishable |
| `SH-V28-REFAC-009` | Validator and transition boundary decomposition | `drift-validator.js`, `transition-commands.js`, `validation-report.js`, `packet-preflight.js` | Critical behavior is preserved behind smaller responsibility boundaries |

Wave 4 acceptance:

- Historical version-named tests are retained or reclassified before any rename.
- Shared test helpers reduce duplication without deleting behavior assertions.
- Validator, transition, packet preflight, and validation-report behavior remain stable.

Wave 4 verification:

- Full `npm test`.
- Targeted fixture checks for validation, transition, packet-preflight, and validation-report.
- Diff review proving no assertion was removed without replacement.
- `npm run harness:docs-commands -- audit`.

## 11. Wave 5: Release Hardening And Drift Prevention

**Risk mode:** standard, with guarded checks for any final compatibility deletion  
**Purpose:** close the refactor with permanent guardrails.

| Proposed packet | Work | Must prove |
|---|---|---|
| `SH-V28-REFAC-014` | Final hardening and release readiness | All final scans pass, or remaining drift is routed to explicit follow-up packets |
| `SH-V28-REFAC-014` | Final cross-document version scan | Current product identity and compatibility markers are intentionally separated |
| `SH-V28-REFAC-014` | Final command inventory scan | Every documented command exists and every public command is classified |
| `SH-V28-REFAC-014` | Final entry/skill/routing scan | Codex entry, skill invocation, role aliases, and canonical job-title workflow names remain protected |
| `SH-V28-REFAC-014` | Final reference/manual lifecycle scan | Large docs and reference material have owners and update paths |
| `SH-V28-REFAC-014` | Final runtime boundary scan | Large modules have either been decomposed or documented as intentionally monolithic |
| `SH-V28-REFAC-014` | Final deprecation index | No future agent needs to infer whether a file is active, generated, optional, compatibility, or deprecated |

Wave 5 verification:

- `npm run harness:validate`
- `npm run harness:skills-check`
- `npm run harness:doc-policy`
- `npm run harness:docs-commands -- audit`
- `npm run harness:payload-boundary`
- `npm test`
- Targeted `rg` checks for stale entry references, stale product version wording, and unclassified compatibility markers.

## 12. Packet Dependency Rules

1. `SH-V28-REFAC-002` must precede `003` and `004` if both edit `AGENTS.md`.
2. `SH-V28-REFAC-003` must precede broad workflow edits because skill surface semantics affect workflow routing.
3. `SH-V28-REFAC-004` must stay separate from actual day-wrap-up execution behavior.
4. `SH-V28-REFAC-005` must complete before command taxonomy or manual refresh, so later docs inherit the correct product identity.
5. CLI wrapper work must precede deep runtime file movement.
6. Test taxonomy must precede critical validator/transition decomposition.
7. Deletion or rename packets require a prior deprecation classification and explicit approval.
8. `SH-V28-REFAC-014` must run after Waves 1-4 and must not become a catch-all implementation packet; material drift found during final hardening must be fixed under its approved scope or routed to a new explicit packet.

## 13. Permanent Guardrails Against Another Broad Refactor

The refactor should add or preserve checks that fail early when fragmentation returns:

| Drift type | Preventive guardrail |
|---|---|
| Entry drift | Test or docs check requiring `AGENTS.md` to carry the Codex entry contract |
| Skill drift | Test or fixture requiring a skill invocation rule and `.agents/skills` active skill path |
| Workflow alias drift | Fixture or docs check for representative role/agent/workflow aliases, canonical job-title names, and canonical role-contract path |
| Version drift | Product identity scan separating release version from schema/compatibility version |
| Command drift | Generated command inventory plus command taxonomy |
| Reference drift | Reference lifecycle index with active/optional/compatibility/deprecated categories |
| Language drift | Audience-based language policy check for human-only docs, AI/shared docs, chat guidance, and AI-to-AI prompts |
| Generated-state confusion | Documentation and payload-boundary check for seed versus generated surfaces |
| Runtime sprawl | Module boundary notes and wrapper/export tests before moving files |
| Test sprawl | Test taxonomy and fixture ownership notes |

## 14. Verification Matrix

| Change type | Minimum verification |
|---|---|
| Entry contract | targeted `rg`, language policy check, `harness:doc-policy`, `harness:docs-commands -- audit`, `npm test` |
| Skill surface | `harness:skills-check`, targeted skill rule check, `harness:docs-commands -- audit`, `npm test` |
| Role/workflow aliases | targeted alias fixture/check, `harness:docs-commands -- audit`, `npm test` |
| Version identity | targeted version scan, `harness:docs-commands -- audit`, `npm test` |
| Command taxonomy | docs command audit, command smoke checks, `npm test` |
| Manual/reference | doc policy, docs command audit, payload boundary, `npm test` |
| CLI wrapper | command smoke checks, targeted CLI tests, full `npm test` |
| Runtime decomposition | targeted module tests, full `npm test`, behavior diff review |
| Test taxonomy | full `npm test`, assertion-preservation review |

## 15. Review Model

Each implementation packet should close with:

1. Scope confirmation.
2. Files changed.
3. Behavior changed or explicitly unchanged.
4. Verification commands and results.
5. Remaining risks.
6. Whether follow-up packet scope changed.

Any packet that changes entry rules, skill routing, workflow routing, CLI dispatch, validator behavior, transition behavior, approval boundaries, or security gates requires guarded review before closeout.

## 16. Recommended Next Action

Next action is to request explicit approval for Wave 1 packets in this order. Approval should name each packet ID explicitly and the packet approval status should be updated before payload implementation begins:

1. `SH-V28-REFAC-002`
2. `SH-V28-REFAC-003`
3. `SH-V28-REFAC-004`
4. `SH-V28-REFAC-005`

Do not start Wave 2 until Wave 1 has full verification evidence. Wave 1 is the highest-value work because it fixes the real project failures reported by the user and establishes the entry, skill, workflow, and version identity foundation for the remaining refactor.
