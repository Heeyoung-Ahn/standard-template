---
packet_id: SH-V28-REFAC-004
packet_type: work
title: 'Role contract, agent alias, workflow naming, and skill routing'
risk_mode: guarded
route: plan
status: completed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F11', 'user:2026-06-12-pm-day-wrap-up-routing-issue', 'user:2026-06-12-role-title-workflow-naming-clarification', 'final-artifacts/standard-harness/.agents/workflows/pm.md', 'final-artifacts/standard-harness/.agents/skills/day_wrap_up/SKILL.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-004

**Title:** Role contract, agent alias, workflow naming, and skill routing  
**Risk Mode:** guarded  
**Route:** plan  
**Status:** Completed  
**Approval Status:** Approved  
**Created:** 2026-06-12

## 1. Objective

Make natural-language operator requests route to the correct role contract and matching skill even when the user says `agent`, `workflow`, a Korean/English role phrase, an abbreviation, or an approximate skill name. Normalize canonical workflow/role naming around job titles rather than mixed abbreviations.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F11`, user PM/day wrap-up routing issue, user workflow naming clarification, `.agents/workflows/pm.md`, `.agents/skills/day_wrap_up/SKILL.md`.
- User approval source: user goal objective requested proceeding with all five packets under the root harness process after subagent review and main-agent review.
- Related decisions: Codex needs entry-level role, agent, workflow, and skill alias guidance rather than relying on filename inference. Canonical role/workflow names should use job titles such as `project_manager`, `developer`, `planner`, `tester`, `reviewer`, `designer`, `deployer`, `documenter`, `analyst`, `orchestrator`, and `handoff_coordinator`; abbreviations such as `pm`, `dev`, and `docu` should remain aliases only.
- Codex capability note: saying `pm agent` should route to the PM role contract by default. Actual subagent spawning is a separate tool action and should happen only when the user explicitly requests subagents or parallel agent work.
- Prior solution memories checked: `no_prior_learning_found` during SH-V28-REFAC-001 addendum planning.

## 3. Scope included

- Create a canonical role/workflow naming taxonomy using job-title names rather than mixed abbreviations.
- Decide and document whether the canonical role contracts remain under `.agents/workflows` for compatibility or migrate to an `.agents/agents` or equivalent role-contract directory.
- Rename or otherwise normalize workflow contract references so canonical names are role/job titles.
- Add an entry-level route alias table for common role, agent, and workflow names.
- Add a skill search/alias rule for common natural-language spellings and approximate skill names.
- Define behavior when the user names both a role and a skill.
- Add or update tests/fixtures for `PM agent + day wrap up skill`, `pm workflow`, `developer agent`, `dev workflow`, and approximate skill requests.
- Preserve PM/day_wrap_up authority boundaries.

## 4. Scope excluded

- No autonomous multi-agent spawning unless explicitly requested by the user.
- No role authority expansion beyond the role contract.
- No folder rename without compatibility references or migration checks.
- No change to day_wrap_up output contract unless needed for alias clarity.
- No implementation of day wrap-up itself.

## 5. Acceptance criteria

- [ ] Canonical workflow/role names are job-title names, not mixed abbreviations.
- [ ] The product explicitly decides whether canonical role contracts live under `.agents/workflows`, `.agents/agents`, or another role-contract path.
- [ ] Legacy abbreviations such as `pm`, `dev`, and `docu` remain aliases to canonical role contracts.
- [ ] `PM agent`, `PM workflow`, and `Project Manager` map to the canonical project-manager role contract.
- [ ] `developer agent` and `dev workflow` map to the canonical developer role contract.
- [ ] Approximate skill requests search the active `.agents/skills` surface and load the relevant matching skill.
- [ ] `day wrap up`, `day-wrap-up`, and `day_wrap_up skill` map to `.agents/skills/day_wrap_up/SKILL.md`.
- [ ] When both role and skill are named, Codex uses both and keeps authority boundaries.
- [ ] Regression fixtures cover the reported Korean request shape and additional role/agent/workflow alias shapes.
- [ ] Guarded/security review evidence confirms natural-language routing cannot bypass approval, role authority, packet-before-code, or tool-use boundaries.
- [ ] Security report exists at `.harness/reports/security/SH-V28-REFAC-004-security-review.md` with packet id, reviewed routing surfaces, pass/block decision, and residual risk.
- [ ] Negative fixtures prove `PM agent`, `developer agent`, and similar aliases do not spawn subagents unless the user explicitly asks for subagents or parallel agent work.
- [ ] Negative fixtures prove role+skill combinations do not expand role authority or bypass approval boundaries.
- [ ] Payload tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Define canonical role taxonomy | role/workflow names use job-title names | taxonomy review |
| T2 | Decide role-contract path | `.agents/workflows`, `.agents/agents`, or equivalent path decision is explicit | path decision review |
| T3 | Normalize workflow references | abbreviations become aliases, not canonical names | file/path/reference review |
| T4 | Add role/agent/workflow alias guidance | common role names map to canonical role contracts | targeted file review |
| T5 | Add skill search/alias guidance | approximate skill requests search `.agents/skills` and load matching skill | targeted file review |
| T6 | Add routing fixtures | Korean PM/day-wrap-up, pm workflow, developer agent, dev workflow are covered | targeted fixture/test |
| T7 | Run guarded review | routing cannot bypass approval or role authority | `.harness/reports/security/SH-V28-REFAC-004-security-review.md` |
| T8 | Verify baseline | no workflow regression | `npm test` |

## 7. Approval boundary

Implementation may not begin until this packet is explicitly approved. This packet changes how Codex interprets operator requests.

## 8. Verification plan

- targeted fixture/check for `PM agent로 day wrap up skill...`
- targeted fixture/check for `pm workflow`, `developer agent`, `dev workflow`, role/job-title canonical names, and legacy abbreviation aliases
- targeted check that the canonical role-contract path is documented and compatibility references are handled
- targeted check that approximate skill requests resolve through `.agents/skills`
- targeted negative fixture/check that role aliases do not spawn subagents
- targeted negative fixture/check that role+skill combinations do not expand role authority
- `.harness/reports/security/SH-V28-REFAC-004-security-review.md` covering role authority, approval boundary, packet-before-code, tool-use semantics, and subagent-spawning boundary
- `npm run harness:docs-commands -- audit`
- `npm test`

## 9. Security considerations

- Natural-language routing must not bypass workflow authority, approval boundaries, packet-before-code, or tool-use boundaries.
- Role/agent aliases must resolve to role contracts, not independent authority claims.
- Actual subagent spawning must remain explicit; a phrase like `PM agent` selects a role contract unless the user asks for subagents or parallel agent work.
- Role+skill routing must apply the stricter boundary when role authority and skill guidance overlap.

## 10. Compound learning target

Capture a reusable rule for operator phrase aliasing when role, agent, workflow, and skill names differ from canonical file names.

## 11. Completion Evidence

Completed on 2026-06-12.

Changed surfaces:

- Kept canonical role contracts under `.agents/workflows` for compatibility, but renamed canonical workflow files to job-title role names:
  - `project_manager.md`, `planner.md`, `developer.md`, `tester.md`, `reviewer.md`, `designer.md`, `deployer.md`, `documenter.md`, `analyst.md`, `orchestrator.md`, `handoff_coordinator.md`.
- Updated runtime routing, docs, tests, drift-validator sync paths, transition handoff paths, and helper seed data to the canonical workflow filenames.
- Added `resolveOperatorRequestRouting()` for explicit role+skill alias resolution and negative subagent/authority fixtures.
- Updated `AGENTS.md` with canonical role-contract path, job-title filename taxonomy, legacy abbreviation aliases, role+skill boundary, and subagent boundary.
- Added taxonomy and guarded security review reports:
  - `.harness/reports/refactoring/SH-V28-REFAC-004-role-routing-taxonomy.md`
  - `.harness/reports/security/SH-V28-REFAC-004-security-review.md`

Verification:

- `node --test .harness/test/workflow-governance.test.js` -> pass; 12 tests, 12 pass, 0 fail.
- `rg -n "\b(pm|dev|docu|plan|test|review|deploy|design|handoff)\.md\b" final-artifacts\standard-harness` -> no matches.
- `npm run harness:doc-policy` -> pass.
- `npm run harness:docs-commands -- audit` -> pass; 39 docs, 265 command mentions, 0 diagnostics.
- `npm test` -> pass; 345 tests, 345 pass, 0 fail.

Residual risk:

- Natural-language routing can still contain ambiguous role combinations. The new helper and entry contract fail closed to clarification or manual selection rather than guessing.
