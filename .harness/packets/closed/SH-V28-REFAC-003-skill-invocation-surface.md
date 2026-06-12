---
packet_id: SH-V28-REFAC-003
packet_type: work
title: 'Single skill surface and invocation alignment'
risk_mode: guarded
route: plan
status: completed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F10', 'user:2026-06-12-skill-usage-clarification', 'final-artifacts/standard-harness/.agents/skills', 'final-artifacts/standard-harness/reference/skills']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-003

**Title:** Single skill surface and invocation alignment  
**Risk Mode:** guarded  
**Route:** plan  
**Status:** Completed  
**Approval Status:** Approved  
**Created:** 2026-06-12

## 1. Objective

Make skill discovery and invocation reliable in real standard-harness projects by consolidating usable skills into one active skill surface and adding a strong Codex skill rule to the entry contract.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F10`, user report that starter skill use did not proceed normally, `.agents/skills`, `reference/skills`.
- User approval source: user goal objective requested proceeding with all five packets under the root harness process after subagent review and main-agent review.
- Related decisions: `.agents/skills/*` should become the single active skill SSOT. `reference/skills/*` should not remain a second skill source in the shipped payload; useful skill bodies should be promoted into `.agents/skills`, and plugin/adapter metadata should point to the active skill surface.
- Prior solution memories checked: `no_prior_learning_found` during SH-V28-REFAC-001 addendum planning.

## 3. Scope included

- Add a strong skill invocation rule to `AGENTS.md`.
- Define when Codex must search and load `.agents/skills/*`.
- Inventory `.agents/skills/*` and `reference/skills/*`.
- Promote useful `reference/skills/*` skill bodies into `.agents/skills/*`.
- Remove duplicate active skill bodies from `reference/skills/*`, or delete the `reference/skills` skill-body surface after promotion.
- Reconcile `.codex-plugin/plugin.json` and `.agents/runtime/HARNESS_ADAPTER_MANIFEST.json` so skill paths point to `.agents/skills`.
- Add tests or fixtures that fail when the entry skill rule or active skill path disappears.

## 4. Scope excluded

- No loss of useful skill bodies during consolidation.
- No generated skill body edits unless required to promote a skill into the active SSOT.
- No plugin marketplace redesign.
- No workflow behavior changes outside skill routing.

## 5. Acceptance criteria

- [ ] `AGENTS.md` tells Codex to use matching skills before substantive work.
- [ ] `.agents/skills` is the single active skill SSOT for the shipped payload.
- [ ] Useful `reference/skills` skill bodies are promoted or explicitly retired with rationale.
- [ ] No second active skill-body source remains under `reference/skills`.
- [ ] Skill path metadata and docs point to `.agents/skills`.
- [ ] At least one test or fixture protects the skill invocation rule and active skill path.
- [ ] Guarded/security review evidence confirms the skill prompt/control surface does not weaken approval, authority, or tool-use boundaries.
- [ ] Security report exists at `.harness/reports/security/SH-V28-REFAC-003-security-review.md` with packet id, reviewed skill bodies, pass/block decision, and residual risk.
- [ ] Skill promotion inventory checks each promoted skill body for destructive-command guidance, tool-use boundaries, subagent spawning claims, approval bypass, and generated-state authority.
- [ ] Ambiguous skill aliases route to clarification or denial, not guessed execution.
- [ ] Any `reference/skills` removal is scoped, non-recursive unless explicitly enumerated, backed by `git diff` evidence, and reversible from version control.
- [ ] Payload tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Inventory skill bodies | every `.agents/skills` and `reference/skills` skill has keep/promote/retire disposition plus prompt/control safety classification | inventory review |
| T2 | Consolidate skill SSOT | usable skills live under `.agents/skills` | file/path review |
| T3 | Add entry skill rule | `AGENTS.md` includes trigger, search, and loading guidance | targeted file review |
| T4 | Reconcile metadata | plugin/adapter skill paths point to `.agents/skills` | targeted JSON/doc review |
| T5 | Add regression fixture | missing skill rule or wrong skill path is detectable | targeted test/fixture |
| T6 | Run guarded review | prompt/control surface remains bounded | `.harness/reports/security/SH-V28-REFAC-003-security-review.md` |
| T7 | Verify baseline | no starter regression | `npm run harness:skills-check`; `npm test` |

## 7. Approval boundary

Implementation may not begin until this packet is explicitly approved. This packet changes agent behavior expectations.

## 8. Verification plan

- Skill inventory with keep/promote/retire disposition and prompt/control safety checklist.
- `npm run harness:skills-check`
- `npm run harness:docs-commands -- audit`
- targeted test/fixture for `AGENTS.md` skill invocation wording and `.agents/skills` active path
- targeted search proving `reference/skills` is not a second active skill-body source
- targeted fixture/check for ambiguous skill alias clarification or denial
- `.harness/reports/security/SH-V28-REFAC-003-security-review.md` covering prompt/control surface, promoted skill bodies, approval-boundary, tool-use semantics, subagent spawning claims, generated-state authority, deletion scope, and rollback evidence
- `npm test`

## 9. Security considerations

- Skill files are prompt/control surfaces. Treat path and invocation changes as guarded.
- Do not make all skill bodies unconditional default context.
- Skill search should identify relevant skill candidates, then load only the matching skill body needed for the task.
- Do not execute an approximate skill request when the match is ambiguous; ask for clarification or decline the route.
- Do not promote a skill body that claims approval, destructive command, subagent spawning, or generated-state write authority outside the harness boundary.

## 10. Compound learning target

Capture a reusable starter rule for single active skill-surface design and guarded skill invocation.

## 11. Completion Evidence

Completed on 2026-06-12.

Changed surfaces:

- Promoted all usable skill bodies from `final-artifacts/standard-harness/reference/skills/*/SKILL.md` to `final-artifacts/standard-harness/.agents/skills/*/SKILL.md`.
- Removed `final-artifacts/standard-harness/reference/skills` as a runtime skill-body surface after exact file promotion.
- Updated `AGENTS.md` with guarded skill invocation, `.agents/skills` single active SSOT, minimum skill loading, and ambiguous alias clarification/denial.
- Updated plugin/adapter metadata, generated skill output path, plugin payload enumeration, V2.4 default skill path, tests, and docs to use `.agents/skills`.
- Added inventory and guarded security review reports:
  - `.harness/reports/refactoring/SH-V28-REFAC-003-skill-inventory.md`
  - `.harness/reports/security/SH-V28-REFAC-003-security-review.md`

Verification:

- `npm run harness:skills-check` -> pass.
- `npm run harness:doc-policy` -> pass.
- `npm run harness:docs-commands -- audit` -> pass; 39 docs, 265 command mentions, 0 diagnostics.
- `rg -n "reference/skills/[^s]|reference\\skills\\" final-artifacts\standard-harness` -> no matches.
- `Test-Path final-artifacts\standard-harness\reference\skills` -> `False`.
- `npm test` -> pass; 342 tests, 342 pass, 0 fail.

Residual risk:

- The active skill surface now includes six promoted skills that were previously plugin-facing. This is mitigated by the entry contract requiring matching, minimum loading, approval boundaries, and clarification or denial for ambiguous aliases.
