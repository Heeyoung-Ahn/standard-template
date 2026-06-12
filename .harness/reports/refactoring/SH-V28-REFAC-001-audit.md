# SH-V28-REFAC-001 Audit Report

**Work packet:** `.harness/packets/active/SH-V28-REFAC-001-standard-harness-refactoring-audit-plan.md`  
**Target payload:** `final-artifacts/standard-harness`  
**Date:** 2026-06-12  
**Scope:** Audit and follow-up planning only. No payload implementation, docs edit, deletion, rename, or command behavior change is approved by this report.

## Executive Summary

`final-artifacts/standard-harness` is a functioning V2.8 starter payload with a passing test baseline, but it carries visible version-layer accumulation and several large runtime files that make maintenance harder than necessary.

The refactor should proceed, but not as a broad cleanup pass. The safe approach is a sequence of small packets that preserve command compatibility while clarifying current V2.8 identity, separating compatibility namespaces from current product surfaces, and decomposing large runtime modules behind stable wrappers.

## User Addendum: Codex-Only Entry And Skill Reliability

After this audit was completed, the user clarified two additional product requirements:

1. `standard-harness` originally kept both `AGENTS.md` and `.agents/rules/workspace.md` because it was intended to support Antigravity and Codex together. The product is now Codex-only, so the entry contract should be consolidated around `AGENTS.md`; `workspace.md` should no longer be a required entry hop.
2. In real projects, skill usage did not trigger smoothly from the starter. The current skill surface is split between `.agents/skills` and `reference/skills`, and `AGENTS.md` does not carry a strong skill invocation rule comparable to the root operating harness. The refactor must make skill discovery and invocation reliable for Codex users.
3. In real projects, natural-language role/skill instructions such as "PM agent로 day wrap up skill을 사용해서 오늘 일과를 마무리 해주세요" were not reliably understood. The starter needs an explicit Codex route-alias contract for role names, workflow names, and skill names.
4. Harness operation needs an explicit language policy for readability and token efficiency: human-only documents should remain Korean; AI-only or AI/human shared documents should be English; the user-facing chat should be Korean; and AI-to-AI work such as subagent prompts and reviews should be English.

These items should be treated as P0 refactoring work because they affect the first session entry path and the agent's ability to follow the intended harness process.

Additional user decisions after review:

- `.agents/rules/workspace.md` should be deleted, not retained as a tombstone or compatibility entry.
- `.agents/skills` should become the single active skill SSOT; `reference/skills` should not remain a second skill source in the shipped payload.
- Role/workflow naming should be normalized around job-title names. Abbreviations such as `pm`, `dev`, and `docu` should be aliases, not canonical workflow names.
- Final release hardening should be represented by a separate packet, `SH-V28-REFAC-014`.

## Evidence Collected

| Area | Evidence |
|---|---|
| Payload shape | Top-level file count summary: `.agents` 66, `.harness` 103, `reference` 142, `evidence` 7, `verification` 3, plus root entry/package files. |
| Version markers | `rg --count-matches "v2\\.|V2\\.|v23|v24|v25|v26|v27|v28|dev05" final-artifacts/standard-harness --glob "!package-lock.json"` |
| Command surface | `package.json` has 83 scripts: 76 `harness:*`, 4 `browser:*`, 1 `docs:*`, plus `test` and `pretest`. |
| Docs command consistency | `npm run harness:docs-commands -- audit` passed: 39 docs, 265 documented command mentions, 0 diagnostics, output not written. |
| Runtime modules | `.harness/runtime/state` contains 48 files, including version-named compatibility modules and current feature modules. |
| Test modules | `.harness/test` contains 50 files. Version-named tests protect compatibility and historical feature gates. |
| Starter cleanliness | `evidence/**` and `verification/**` are mostly `.gitkeep` plus `verification/v2.8/docs_command_inventory.json`; no live SQLite DB was observed in the payload file inventory. |
| Codex-only entry | `AGENTS.md` currently tells Codex to read `.agents/rules/workspace.md`; `.agents/rules/workspace.md` calls itself the complete starter entry contract. |
| Skill surface | Active workflow skills exist under `.agents/skills`; generated optional plugin/reference skills exist under `reference/skills`; `HARNESS_ADAPTER_MANIFEST.json` points `skillsPath` to `reference/skills`. |
| Role/workflow routing | `.agents/workflows/pm.md` says day wrap-up is PM-owned and `.agents/skills/day_wrap_up/SKILL.md` defines the skill, but `AGENTS.md` does not define natural-language aliases such as `PM agent`, `Project Manager`, `day wrap up`, or `day_wrap_up`. |

## Confirmed Findings

### F1. Current Product Identity Is V2.8, But Entry Contracts Still Mention Older Releases

Severity: P0  
Area: version identity / operator trust  
Status: confirmed drift

Evidence:

- `final-artifacts/standard-harness/package.json` says `name: standard-harness-v2.8-starter`, `version: 2.8.0`.
- `.codex-plugin/plugin.json` says `version: 2.8.0`.
- `AGENTS.md` says `standard-harness v2.7 is Codex App-only` and has a `V2.7 Codex Read Policy` heading.
- `.agents/rules/HARNESS_OPERATING_CONTRACT.md` says it is active for `standard-harness v2.6 Codex-only operation`.
- `.agents/runtime/DOC_ROUTE.json` uses `schemaVersion: standard-harness-v2.4-doc-route/v1`.
- `.agents/runtime/CONTEXT_BUDGET.json` uses `schemaVersion: standard-harness-v2.4-context-budget/v1`.
- `.agents/runtime/HARNESS_ADAPTER_MANIFEST.json` uses `managedBy: standard-harness-v2.6-codex`.

Interpretation:

Some older schema identifiers are likely intentional compatibility contracts. The user-facing entry docs and active operating-contract wording should not force operators to infer whether the payload is V2.6, V2.7, or V2.8.

Recommended packet:

- `SH-V28-REFAC-005 Version Identity And Contract Wording Alignment`

### F2. Command Surface Is Functionally Covered But Too Flat For Operators

Severity: P1  
Area: command surface / usability  
Status: confirmed maintainability issue

Evidence:

- `package.json` exposes 83 scripts.
- `dev05-cli.js` dispatches current commands plus `v23`, `v24`, `v25`, `v26`, `v27`, and `v28`.
- Docs command audit passes, so the problem is not missing scripts. The problem is that stable commands, compatibility namespaces, advanced diagnostics, and internal maintenance commands are presented in one flat script list.

Suggested grouping:

| Group | Examples | Disposition |
|---|---|---|
| Core starter lifecycle | `harness:init`, `harness:validate`, `harness:doctor`, `harness:status`, `harness:next`, `harness:context`, `harness:validation-report`, `harness:sync-state`, `harness:payload-boundary` | Stable public surface |
| Codex workflow | `harness:codex-start`, `harness:codex-ready`, `harness:codex-task`, `harness:brief`, `harness:agent`, `harness:orchestrate`, `harness:transition`, `harness:packet-preflight` | Stable public surface |
| Evidence/review | `harness:evidence`, `harness:evidence-manifest`, `browser:evidence:*`, `harness:reviewers`, `harness:reviewer-report`, `harness:browser-evidence` | Stable public surface |
| Security/risk gates | `harness:guard`, `harness:secret-scan`, `harness:untrusted-scan`, `harness:dependency-intake`, `harness:risk-gate`, `harness:repro-check`, `harness:abstain` | Stable, but explain final vs quick gate scope |
| Learning/operator diagnostics | `harness:learning`, `harness:learn*`, `harness:learning-staleness`, `harness:automation-candidates`, `harness:friction-report`, `harness:day-*` | Advanced public surface |
| Compatibility namespaces | `harness:v23`, `harness:v24`, `harness:v25`, `harness:v26`, `harness:v27`, `harness:v28` | Keep as compatibility wrappers; document lifecycle |
| Maintenance/internal | `harness:skills-generate`, `harness:skills-check`, `harness:docs-commands`, `docs:commands:check`, adapter/plugin writer surfaces | Keep, but separate from operator quickstart |

Recommended packet:

- `SH-V28-REFAC-006 Command Surface Taxonomy And Compatibility Policy`

### F3. `dev05-cli.js` Is Still The Central Dispatcher And Carries Legacy Naming

Severity: P1  
Area: runtime architecture  
Status: confirmed refactor candidate

Evidence:

- `dev05-cli.js` imports and dispatches current commands and all version namespaces.
- Its usage string lists the full command set.
- It remains referenced in README traceability, manuals, and package scripts.

Interpretation:

The filename reads like an internal development milestone, not a durable CLI entrypoint. However, because package scripts and docs reference it directly, renaming it without a wrapper would create unnecessary churn.

Recommended packet:

- `SH-V28-REFAC-007 CLI Entrypoint Wrapper And Dispatcher Split`

Acceptance direction:

- Introduce a stable CLI entrypoint name.
- Keep `dev05-cli.js` as a compatibility wrapper until package/docs migration is complete.
- Split help/formatting/dispatch table from command implementations.

### F4. Large Runtime Modules Mix Multiple Responsibilities

Severity: P1  
Area: runtime maintainability  
Status: confirmed refactor candidate

Largest `.harness/runtime/state` files by size:

| File | Size | Risk |
|---|---:|---|
| `drift-validator.js` | 170386 bytes | Very high change blast radius |
| `v2-4-risk-adaptive.js` | 84016 bytes | Compatibility namespace plus many gate utilities |
| `transition-commands.js` | 78394 bytes | State mutation and workflow transition critical path |
| `validation-report.js` | 77690 bytes | Report generation and validator integration |
| `operating-state-store.js` | 60702 bytes | DB/state persistence critical path |
| `agent-routing.js` | 55942 bytes | Role routing/orchestrated closeout critical path |
| `v2-p2-conductor.js` | 55904 bytes | Reviewer/learning/automation/dashboard mixed surface |
| `packet-preflight.js` | 50088 bytes | Readiness gate critical path |
| `browser-evidence.js` | 42041 bytes | Browser evidence creation/audit/binding |

Interpretation:

These are not deletion candidates. They are load-bearing runtime modules with strong test coverage. The refactor should extract helpers and stable submodules while preserving exported functions and package command behavior until compatibility wrappers are proven.

Recommended packets:

- `SH-V28-REFAC-008 Runtime Boundary Decomposition Phase 1`
- `SH-V28-REFAC-009 Validator And Transition Boundary Decomposition`

### F5. Version-Named Tests Protect Behavior And Should Not Be Renamed First

Severity: P1  
Area: test safety  
Status: intentional compatibility surface

Evidence:

- Test files include `v2-3-lean-manuals.test.js`, `v2-4-risk-adaptive.test.js`, `v2-5-risk-adaptive-gates.test.js`, `v2-7-*`, `v2-8-*`, and current generic test names.
- Full payload test baseline was previously run in this thread and passed 341/341.
- `npm run harness:docs-commands -- audit` passed during this audit.

Interpretation:

The version-named tests are useful as historical compatibility fixtures. Renaming tests should be delayed until behavior wrappers and command alias policy are settled.

Recommended packet:

- `SH-V28-REFAC-010 Test Suite Taxonomy And Fixture Ownership`

### F6. Human Manual Is A Single Large Long-Form Artifact

Severity: P2  
Area: docs / operator usability  
Status: confirmed maintainability issue

Evidence:

- `reference/manuals/human/HARNESS_MANUAL.md` is 162095 bytes.
- Other human manuals are small pointer docs.
- Read policy correctly says human manuals are not default agent context.

Interpretation:

The current manual architecture is defensible because it keeps default agent read sets lean. The issue is human usability and update risk: one large manual is hard to keep aligned with current V2.8 runtime and command taxonomy.

Recommended packet:

- `SH-V28-REFAC-011 Human Manual Split And Operator Index Refresh`

### F7. `ACTIVE_CONTEXT.brief.md` Is A Starter Seed With Generated-Runtime Authority

Severity: P2  
Area: starter cleanliness / generated-state semantics  
Status: wording drift / clarification needed

Evidence:

- `.agents/runtime/ACTIVE_CONTEXT.brief.md` is shipped in the starter.
- Its front matter says `authority: generated-runtime`.
- README and START_HERE correctly warn that generated state is not manual write authority and live runtime state is generated after init.

Interpretation:

This appears to be an intentional starter seed/read-surface, not live state pollution. The terminology should be clarified so operators understand the difference between shipped seed briefs and post-init generated runtime outputs.

Recommended packet:

- `SH-V28-REFAC-012 Starter Seed And Generated Surface Semantics`

### F8. Reference Layer Is Large But Mostly Intentional

Severity: P2  
Area: reference library / packaging  
Status: intentional, with index improvement needed

Evidence:

- `reference` contains 142 files.
- `reference/README.md` explicitly says `reference/*` is outside the constitutional load order unless the active task requires it.
- Optional profiles, packet templates, artifact templates, manuals, skills, schemas, and reviewer profiles are all present.

Interpretation:

Most reference files should not be deleted. The better refactor is to add a lifecycle/taxonomy index:

- active starter essential
- optional profile package
- optional artifact template
- compatibility reference
- generated schema/reference contract
- deprecated candidate

Recommended packet:

- `SH-V28-REFAC-013 Reference Library Taxonomy And Deprecation Index`

### F9. Codex-Only Entry Still Uses A Two-Hop AGENTS -> workspace.md Contract

Severity: P0  
Area: entry contract / Codex-only product boundary  
Status: confirmed product-direction drift

Evidence:

- `AGENTS.md` says Codex should read `.agents/rules/workspace.md`.
- `.agents/rules/workspace.md` says it remains the complete starter entry contract.
- README traceability and manual references still list `.agents/rules/workspace.md` as a constitutional entry surface.
- The user clarified that the former Antigravity+Codex purpose no longer applies; the starter should now be Codex-only.

Interpretation:

The two-hop entry was reasonable for a mixed-adapter product, but it now creates unnecessary indirection. For a Codex-only starter, `AGENTS.md` should be the complete first-read operating contract and should include the full load order directly. `workspace.md` should be deleted after an entry parity matrix proves required responsibilities were migrated or intentionally retired.

Recommended packet:

- `SH-V28-REFAC-002 Codex-Only Entry Contract Consolidation`

### F10. Skill Invocation Is Not Strong Enough In The Starter Entry Contract

Severity: P0  
Area: skill routing / agent behavior  
Status: confirmed usability defect

Evidence:

- `.agents/skills/*` contains active operational skills used by workflows.
- `reference/skills/*` contains generated optional skill packs and is also referenced by `.codex-plugin/plugin.json`.
- `HARNESS_ADAPTER_MANIFEST.json` points `skillsPath` to `reference/skills`, not `.agents/skills`.
- `AGENTS.md` does not include a strong "use the matching skill before acting" rule.
- Workflow files mention selected `.agents/skills/*`, but the entry contract does not make skill discovery and invocation an early default behavior.
- The user reported that skill usage did not proceed normally when using `standard-harness` in real projects.

Interpretation:

The current split is no longer the preferred product shape. To make skills effective in real projects, `.agents/skills` should become the single active skill SSOT, and any useful skill body currently under `reference/skills` should be promoted or retired with rationale. Plugin and adapter metadata should point to the active skill surface rather than preserving a separate skill-body tree.

The root operating harness worked better because `AGENTS.md` included skill-use instructions directly. The starter should adopt the same principle in Codex-only form and avoid making Codex infer which skill directory is authoritative.

Recommended packet:

- `SH-V28-REFAC-003 Single Skill Surface And Invocation Alignment`

### F11. Natural-Language Role And Skill Requests Are Not Routed Explicitly

Severity: P0  
Area: workflow routing / operator UX  
Status: confirmed usability defect

Evidence:

- `.agents/workflows/pm.md` defines `Project Manager` as a workflow role.
- `.agents/workflows/pm.md` says to use `.agents/skills/day_wrap_up/SKILL.md` when closing the day.
- `.agents/skills/day_wrap_up/SKILL.md` says the skill should run through the `Project Manager` lens and produce a closeout with completed work, open work, verification, next workflow, and restart continuity evidence.
- The user reported that Codex did not properly understand the instruction "PM agent로 day wrap up skill을 사용해서 오늘 일과를 마무리 해주세요."
- `AGENTS.md` currently does not define a role/skill alias map or a rule for natural-language role requests.

Interpretation:

The workflow and skill files contain the needed contracts, but they are too far from the entry point. Codex needs explicit entry-level routing rules that map natural-language terms to role contracts and skill files before it starts guessing.

The canonical naming should use role/job titles rather than mixed abbreviations. Current names such as `pm`, `dev`, and `docu` should become aliases for canonical role names such as `project_manager`, `developer`, and `documenter`. A phrase like `PM agent` should select the project-manager role contract by default; actual subagent spawning remains a separate action that requires an explicit user request.

The starter should support examples such as:

- `PM agent` -> project-manager role contract
- `Project Manager` -> project-manager role contract
- `developer agent`, `dev workflow` -> developer role contract
- `day wrap up`, `day-wrap-up`, `day_wrap_up skill` -> `.agents/skills/day_wrap_up/SKILL.md`
- `day start`, `day_start skill` -> `.agents/skills/day_start/SKILL.md`
- `handoff` -> `.agents/workflows/handoff.md`

Recommended packet:

- `SH-V28-REFAC-004 Role Contract, Agent Alias, Workflow Naming, And Skill Routing`

## Compatibility Classification

| Surface | Classification | Notes |
|---|---|---|
| `harness:v23`, `harness:v24`, `harness:v25`, `harness:v26`, `harness:v27`, `harness:v28` | Intentional compatibility wrappers | Keep until an explicit deprecation policy exists. |
| `v2-3-*`, `v2-4-*`, `v2-5-*`, `v2-p2-*` runtime files | Compatibility implementation surfaces | Do not rename first; wrap/extract first. |
| `v2-*` test files | Compatibility regression fixtures | Keep until the covered behavior has new stable fixture names. |
| `AGENTS.md` V2.7 wording | Stale user-facing wording | Align to V2.8 while documenting Codex-only policy history if needed. |
| `HARNESS_OPERATING_CONTRACT.md` V2.6 wording | Stale active-contract wording | Align to V2.8 current product identity. |
| `DOC_ROUTE.json` / `CONTEXT_BUDGET.json` v2.4 schema IDs | Likely intentional schema compatibility | Clarify as schema contract version, not product version. |
| `HARNESS_ADAPTER_MANIFEST.json managedBy: standard-harness-v2.6-codex` | Drift candidate | Decide whether this is compatibility metadata or stale release marker. |
| `dev05-cli.js` | Stable behavior with stale internal name | Introduce stable wrapper before renaming or moving. |

## Proposed Follow-Up Work Packets

### SH-V28-REFAC-002 Codex-Only Entry Contract Consolidation

Risk mode: guarded  
Target: `AGENTS.md`, `.agents/rules/workspace.md`, entry references, tests/docs that assert load order  
Scope:

- Move the complete Codex entry contract into `AGENTS.md`.
- Build an entry parity matrix for `workspace.md`.
- Delete `.agents/rules/workspace.md` after parity is proven.
- Update README, manuals, route audit matrix, ownership map, and tests that still identify `workspace.md` as constitutional entry.
- Preserve Codex-only behavior and fresh-starter bootstrap fallback.

Verification:

- targeted search for `workspace.md` entry references
- `npm run harness:doc-policy`
- `npm run harness:docs-commands -- audit`
- `npm test`

### SH-V28-REFAC-003 Single Skill Surface And Invocation Alignment

Risk mode: guarded  
Target: `AGENTS.md`, `.agents/skills`, `reference/skills`, skill catalog, plugin/adapter skill paths, docs/tests  
Scope:

- Add a strong Codex skill invocation rule to `AGENTS.md`: use the matching skill before substantive planning, implementation, review, verification, security, or operator-support work.
- Define `.agents/skills/*` as the single active skill SSOT for project operation.
- Inventory `.agents/skills/*` and `reference/skills/*`.
- Promote useful `reference/skills/*` bodies into `.agents/skills/*` or retire them with rationale.
- Reconcile `.codex-plugin/plugin.json` and `HARNESS_ADAPTER_MANIFEST.json` skill paths so they point to `.agents/skills`.
- Add tests or fixtures that fail when skill trigger guidance or the active skill path disappears from `AGENTS.md`.

Verification:

- `npm run harness:skills-check`
- targeted test for AGENTS skill invocation wording
- targeted test for skill catalog/path consistency and `.agents/skills` active path
- targeted search proving `reference/skills` is not a second active skill-body source
- `npm run harness:docs-commands -- audit`
- `npm test`

### SH-V28-REFAC-004 Role Contract, Agent Alias, Workflow Naming, And Skill Routing

Risk mode: guarded  
Target: `AGENTS.md`, `.agents/workflows/*`, `.agents/skills/*`, role/thread docs, routing tests  
Scope:

- Normalize canonical role/workflow names around job titles rather than mixed abbreviations.
- Decide whether canonical role contracts remain under `.agents/workflows` for compatibility or migrate to `.agents/agents` or an equivalent role-contract path.
- Keep legacy abbreviations such as `pm`, `dev`, and `docu` as aliases only.
- Add an entry-level route alias table for common role, agent, and workflow names.
- Add a skill search/alias table for common natural-language spellings and approximate skill names.
- Define what Codex must do when the user explicitly names both a role and a skill.
- Ensure `PM agent + day wrap up skill` routes to the project-manager role contract plus day_wrap_up skill, not to generic documentation or unsupported agent spawning.
- Add tests or fixtures for route alias examples.

Verification:

- targeted text/fixture test for `PM agent로 day wrap up skill...`
- targeted checks for PM/project_manager, dev/developer, docu/documenter, day_start/day_wrap_up/handoff aliases
- `npm run harness:docs-commands -- audit`
- `npm test`

### SH-V28-REFAC-005 Version Identity And Contract Wording Alignment

Risk mode: standard  
Target: payload docs/config only  
Scope:

- Align `HARNESS_OPERATING_CONTRACT.md`, plugin/package/readme wording around current V2.8 product identity.
- Clarify that some schema IDs remain v2.3/v2.4/v2.5 compatibility contracts.
- Decide disposition of `HARNESS_ADAPTER_MANIFEST.json managedBy`.

Verification:

- `npm run harness:docs-commands -- audit`
- `npm test`
- targeted search for V2.6/V2.7 user-facing drift

### SH-V28-REFAC-006 Command Surface Taxonomy And Compatibility Policy

Risk mode: standard  
Target: package/docs, no behavior removal  
Scope:

- Add a command taxonomy document or generated command group output.
- Mark public stable, advanced, maintenance, and compatibility commands.
- Keep all existing scripts.

Verification:

- `npm run harness:docs-commands -- audit`
- `npm test`

### SH-V28-REFAC-007 CLI Entrypoint Wrapper And Dispatcher Split

Risk mode: guarded  
Target: `.harness/runtime/state/dev05-cli.js` and package scripts  
Scope:

- Add stable CLI entrypoint.
- Keep `dev05-cli.js` as compatibility wrapper.
- Extract dispatch table/help formatting from execution body.

Verification:

- Full `npm test`
- smoke selected commands: `harness:validate`, `harness:status`, `harness:codex-ready`, `harness:v24`, `harness:v28`

### SH-V28-REFAC-008 Runtime Boundary Decomposition Phase 1

Risk mode: guarded  
Target: moderate-size runtime modules, not validator/transition first  
Scope:

- Start with lower-blast modules such as browser evidence, docs command inventory, reviewer profile, and command formatting helpers.
- Preserve exports and command output contracts.

Verification:

- targeted tests for touched modules
- full `npm test`

### SH-V28-REFAC-009 Validator And Transition Boundary Decomposition

Risk mode: guarded  
Target: `drift-validator.js`, `transition-commands.js`, `validation-report.js`, `packet-preflight.js`  
Scope:

- Split by responsibility only after wrapper and test taxonomy packets land.
- Keep public behavior and diagnostics stable.

Verification:

- full `npm test`
- fixture-based checks for validation, transition, packet-preflight, validation-report

### SH-V28-REFAC-010 Test Suite Taxonomy And Fixture Ownership

Risk mode: standard  
Target: `.harness/test` names/helpers/docs  
Scope:

- Identify compatibility tests versus current behavior tests.
- Extract shared helpers from large test files.
- Do not weaken historical regression coverage.

Verification:

- full `npm test`
- diff review proving no behavior assertions were deleted without replacement

### SH-V28-REFAC-011 Human Manual Split And Operator Index Refresh

Risk mode: standard  
Target: `reference/manuals/human`, operator manuals, README pointers  
Scope:

- Keep `HARNESS_MANUAL.md` as canonical human manual or turn it into a canonical index with split chapters.
- Preserve `START_HERE.md` as the human entry point.
- Ensure human manuals remain out of default agent read set.

Verification:

- `npm run harness:doc-policy`
- `npm run harness:docs-commands -- audit`
- `npm test`

### SH-V28-REFAC-012 Starter Seed And Generated Surface Semantics

Risk mode: standard  
Target: starter seed docs/config  
Scope:

- Clarify shipped seed files versus post-init generated runtime outputs.
- Ensure `ACTIVE_CONTEXT.brief.md` status is not mistaken for live project state.
- Preserve payload-boundary behavior.

Verification:

- `npm run harness:payload-boundary`
- `npm test`

### SH-V28-REFAC-013 Reference Library Taxonomy And Deprecation Index

Risk mode: standard  
Target: `reference/*` indexes only at first  
Scope:

- Add or update reference taxonomy and lifecycle index.
- Mark deprecated candidates without deleting them.
- Separate optional profile packages from general templates.

Verification:

- `npm run harness:docs-commands -- audit`
- `npm test`

### SH-V28-REFAC-014 Final Hardening And Release Readiness

Risk mode: guarded  
Target: final release-readiness validation after Waves 1-4  
Scope:

- Run final entry, language policy, skill, role/workflow naming, version identity, command taxonomy, reference lifecycle, runtime boundary, and deprecation scans.
- Prove all final verification commands pass.
- Route unresolved drift to explicit follow-up packets instead of treating final hardening as an unbounded cleanup pass.

Verification:

- `npm run harness:validate`
- `npm run harness:skills-check`
- `npm run harness:doc-policy`
- `npm run harness:docs-commands -- audit`
- `npm run harness:payload-boundary`
- `npm test`

## Recommended Execution Order

1. `SH-V28-REFAC-002`
2. `SH-V28-REFAC-003`
3. `SH-V28-REFAC-004`
4. `SH-V28-REFAC-005`
5. `SH-V28-REFAC-006`
6. `SH-V28-REFAC-012`
7. `SH-V28-REFAC-011`
8. `SH-V28-REFAC-013`
9. `SH-V28-REFAC-007`
10. `SH-V28-REFAC-008`
11. `SH-V28-REFAC-010`
12. `SH-V28-REFAC-009`
13. `SH-V28-REFAC-014`

This order resolves Codex-only entry, skill reliability, and natural-language workflow routing first, then current V2.8 identity and command taxonomy, then starter/manual/reference semantics, and only then deeper runtime decomposition.

## Non-Negotiable Guardrails For Implementation Packets

- Do not delete compatibility commands before a deprecation policy is approved.
- Do not rename `dev05-cli.js` without a wrapper period.
- Do not edit generated runtime docs by hand.
- Do not copy root operating-harness planning reports into the starter payload.
- Do not merge runtime decomposition with manual cleanup in the same implementation packet.
- Do not claim product verification from harness validation alone.
- Do not leave Codex's required first-read path split across `AGENTS.md` and `workspace.md` after the Codex-only entry packet closes.
- Do not rely on workflow-local skill references alone; the Codex entry contract must make skill invocation discoverable before substantive work.
- Do not assume Codex will infer role/skill aliases from filenames. Entry guidance or routing fixtures must make common operator phrasing explicit.
- Do not keep abbreviations as canonical workflow names after role naming is normalized; preserve them as aliases only.
- Do not keep `reference/skills` as a second active skill-body source after skill consolidation.

## Audit Conclusion

The user's refactoring concern is valid. The current payload works, but its maintainability is suffering from version-layer accumulation, large mixed-responsibility runtime modules, and unclear operator-facing separation between current V2.8 identity and compatibility namespaces.

The next safe step is to create and approve `SH-V28-REFAC-002`, `SH-V28-REFAC-003`, `SH-V28-REFAC-004`, and `SH-V28-REFAC-005` as the first wave. They address Codex-only entry consolidation, skill invocation reliability, natural-language role/workflow routing, and V2.8 version identity before command taxonomy or runtime decomposition.

For the full multi-wave execution strategy and final definition of done, see `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md`.
