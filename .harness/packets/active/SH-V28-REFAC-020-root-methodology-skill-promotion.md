---
packet_id: SH-V28-REFAC-020
packet_type: work
title: 'Root methodology skill promotion'
risk_mode: guarded
route: execute
status: active
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['user:2026-06-12-root-skill-payload-promotion-review', '.harness/skills', '.harness/packets/closed/SH-V28-REFAC-003-skill-invocation-surface.md', 'final-artifacts/standard-harness/.agents/skills']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-020

**Title:** Root methodology skill promotion  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Active  
**Approval Status:** Approved  
**Created:** 2026-06-12

## 1. Objective

Promote selected root harness methodology skills into the reusable `standard-harness` payload so real Codex-only projects can reliably invoke planning, execution, review, verification, safety, and operator-support routines from the payload's single active skill surface.

This packet addresses the gap where the root operating harness has strong methodology skills under `.harness/skills`, while the shipped payload currently focuses more on operational/domain skills under `final-artifacts/standard-harness/.agents/skills`.

## 2. Source trace

- Source refs: user request to review root skills worth bringing into the payload, `.harness/skills`, `final-artifacts/standard-harness/.agents/skills`, and `SH-V28-REFAC-003`.
- Related decision: `SH-V28-REFAC-003` established `.agents/skills/*/SKILL.md` as the single active runtime skill SSOT for the shipped payload.
- User-facing rationale: payload projects should be able to handle requests such as planning, packet execution, review, verification, security review, guarded destructive-command handling, and subagent-assisted work without depending on root-only instructions.
- Language rule: AI-only and mixed AI/human operational documents remain English; user conversation remains Korean.

## 3. Scope included

- Inventory root methodology skills under `.harness/skills/*/SKILL.md`.
- Classify each root skill as one of:
  - promote to payload,
  - merge into an existing payload skill,
  - keep root-only,
  - retire from this promotion wave with rationale.
- Promote or adapt only selected methodology skills into `final-artifacts/standard-harness/.agents/skills`.
- Preserve `.agents/skills` as the only active payload skill surface.
- Declare the authoring source for each promoted or merged skill: hand-authored active skill file or generated from `reference/skills-src`.
- Update payload skill discovery, catalog, marketplace, or generated docs if they enumerate active skills.
- Update or explicitly decline updates to `.harness/runtime/state/workflow-routing.js` when methodology skill aliases overlap role/workflow aliases.
- Add or update tests that protect:
  - promoted skill presence,
  - single active skill-surface policy,
  - skill invocation wording,
  - guarded authority boundaries for destructive commands, security review, and subagent-assisted work.
- Produce a promotion inventory report, a dedicated guarded security review report, and closeout evidence.

## 4. Scope excluded

- No reintroduction of `reference/skills` as an active runtime skill surface.
- No duplicate active skill bodies outside `final-artifacts/standard-harness/.agents/skills`.
- No broad rewrite of existing payload skills unless needed to avoid overlap or alias ambiguity.
- No automatic subagent spawning authority.
- No inferred subagent authorization from packet wording alone.
- No destructive-command execution authority.
- No approval bypass.
- No package/export/release/deployment.
- No starter initialization against the reusable payload.
- No root harness behavior change except writing packet, report, and lifecycle evidence.
- No compatibility command deletion.

## 5. Candidate disposition

Initial classification for implementation review:

| Root skill | Proposed disposition | Rationale |
|---|---|---|
| `writing-plans` | promote | Provides task-level plan discipline for packets and non-trivial changes. |
| `executing-plans` | promote | Provides approved-plan and approved-packet execution discipline. |
| `verification-before-completion` | promote | Required to prevent unverified completion claims. |
| `requesting-code-review` | promote | Gives payload projects a repeatable review checkpoint before closure. |
| `receiving-code-review` | promote | Ensures review feedback is evaluated technically before implementation. |
| `security-review` | promote | Provides a guarded routine for security-sensitive surfaces. |
| `destructive-command-guard` | promote with strict adaptation | Must remain a guard/review skill only and must not grant deletion authority. |
| `operator-support` | promote | Helps non-engineer operators understand status, approval, and risk. |
| `subagent-driven-development` | promote with strict adaptation | Useful only when the user explicitly requests subagents, or when an approved packet contains explicit subagent authorization traceable to user approval. Packet text alone must not infer delegation authority. |
| `compound-learning` | promote or merge | Useful if payload learning/memory commands remain active and documented. |
| `memory-search` | promote or merge | Useful before planning/debugging if payload learning/memory commands remain active and documented. |
| `brainstorming` | merge or promote | Overlaps with `requirements_deep_interview` and `architecture_design`; avoid duplicate routing. |
| `review-plan-engineering` | merge or conditional promote | Valuable for packet-plan review but may overlap with `adversarial_review` and `code_review_checklist`. |
| `review-plan-security` | merge or conditional promote | Valuable for security plan review; coordinate with `security-review`. |
| `review-plan-operator` | merge or conditional promote | Valuable for operator readability review; coordinate with `operator-support`. |
| `review-plan-devex` | merge or conditional promote | Valuable for setup and maintainability review; coordinate with existing review skills. |

The final disposition must be based on reading each root skill body and the overlapping payload skill bodies before editing.

## 6. Acceptance criteria

- [ ] Root methodology skills are inventoried with promote/merge/root-only/retire disposition and rationale.
- [ ] Inventory records, for every root skill, final disposition, target active skill path, merge target if any, trigger wording, authority boundary, authoring source, and rationale for root-only/retire decisions.
- [ ] Promoted skills are adapted to payload paths, payload command names, and Codex-only operation.
- [ ] Promoted skills live only under `final-artifacts/standard-harness/.agents/skills`.
- [ ] Each promoted or merged skill declares whether it is hand-authored in `.agents/skills` or generated from `reference/skills-src`; generated skills are updated through their source/template and regenerated, not manually patched.
- [ ] Hand-authored promoted skills have no `reference/skills-src` template collision.
- [ ] No active skill body is added under `reference/skills` or any second runtime skill directory.
- [ ] Existing payload skills are not silently overwritten; any merge has explicit rationale.
- [ ] `destructive-command-guard` remains a guard skill and does not authorize destructive commands by itself; it requires guard/review before destructive commands, refuses blocked decisions, requires explicit narrow approval for escalated destructive work, and forbids broad recursive deletion unless separately approved with exact scope and rollback evidence.
- [ ] `subagent-driven-development` requires an explicit user request, or an approved packet containing explicit subagent authorization traceable to user approval, before subagent use.
- [ ] Security-sensitive skills preserve approval, tool-use, secret, generated-state, and deployment boundaries.
- [ ] Every promoted or merged skill is checked for approval bypass, destructive authority, subagent/delegation authority, deployment/publish/merge authority, generated-state authority, secret exposure, root-only command/path leakage, and unconditional skill-loading expansion.
- [ ] Skill aliases and overlapping triggers route deterministically or ask clarification when ambiguous.
- [ ] `.harness/runtime/state/workflow-routing.js` is updated or explicitly left unchanged with rationale; tests cover ambiguous role+skill combinations and prove no implicit subagent spawning.
- [ ] Overlapping skills have non-conflicting `Use When` / `Do Not Use When` or equivalent routing boundaries.
- [ ] Payload skill catalog/marketplace/generated docs are updated if they enumerate active skills.
- [ ] If an enumerating artifact is generated, the generator/source input is updated and the artifact is regenerated; generated summaries are not used as approval, disposition, or closeout authority.
- [ ] Tests compare the active payload skill surface against the approved final disposition inventory; promoted skills must exist, merged skills must have documented target coverage, and retired/root-only skills must not appear as active payload skills.
- [ ] Tests fail if a second active `reference/skills` surface is reintroduced.
- [ ] `.harness/reports/security/SH-V28-REFAC-020-security-review.md` exists with per-skill prompt/control review, pass/block decision, findings, and residual risk.
- [ ] Closeout report records inventory, changes, rejected alternatives, verification, and residual risk.

## 7. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Read root and payload skill bodies | overlap and authority risks are understood before edits | inventory notes |
| T2 | Finalize disposition table | every root skill has final disposition, target, trigger wording, authoring source, and authority boundary | promotion inventory report |
| T3 | Decide generated vs hand-authored source | generated skills are changed through source/templates; hand-authored skills have no template collision | source review |
| T4 | Adapt selected skills | payload paths, commands, and Codex-only wording are correct | file review |
| T5 | Resolve overlaps and aliases | ambiguous skill requests do not guess unsafe execution | targeted text/test review |
| T6 | Review `workflow-routing.js` impact | role/workflow aliases do not collide with methodology skill routing | routing tests or explicit non-change rationale |
| T7 | Update catalog and generated references | active skill enumerations include promoted skills and omit retired surfaces | targeted search |
| T8 | Add regression tests | methodology skills and single active skill surface are protected | targeted test run |
| T9 | Run security/control review | no promoted skill weakens approval or authority boundaries | dedicated security report |
| T10 | Run full verification | payload and root validation remain clean | verification matrix |
| T11 | Write closeout evidence | disposition, changes, tests, and residual risks are recorded | report review |

## 8. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-020`.

Before execution, run from `C:\20_GitHub\standard-harness`:

```powershell
py tools\harness_cli.py validate --for-route execute
```

Approval of this packet authorizes only the minimum necessary packet/report changes and payload skill-surface updates required to promote selected root methodology skills. It does not authorize release, package/export, deployment, destructive command execution, approval-state mutation beyond separately approved packet lifecycle changes, or reintroduction of a second active skill surface.

## 9. Stop rules

Stop and return to the user if route validation fails, a promoted skill would require broad command-surface redesign, any skill would grant destructive or subagent authority without explicit user approval, a second active skill surface appears necessary, payload command references cannot be mapped safely, existing payload skill overlap cannot be resolved deterministically, generated artifacts would need to be edited manually instead of regenerated from source, root-only paths or commands cannot be removed or explicitly justified, tests would need to be weakened, or release/package/export/deployment scope appears.

## 10. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```powershell
npm run harness:skills-check
npm run harness:docs-commands -- audit
npm test
npm run harness:payload-boundary
```

Run from `C:\20_GitHub\standard-harness`:

```powershell
rg -n "reference/skills|reference\\skills" final-artifacts/standard-harness
rg -n "\.harness/skills|\.harness\\skills|tools/harness_cli.py|C:\\20_GitHub\\standard-harness" final-artifacts/standard-harness/.agents/skills
rg -n "secret|token|\.env|credential|password|key" final-artifacts/standard-harness/.agents/skills
py tools\harness_cli.py validate
git diff --name-only
git status --short
```

Expected results:

- Payload skill check passes.
- Docs-command audit passes if catalog, AGENTS, command, or generated reference docs are changed.
- Payload tests pass.
- Payload boundary passes.
- Search confirms `reference/skills` is not reintroduced as an active skill-body surface.
- Root-only path/command search has no matches except explicitly justified historical/source references in the closeout report.
- Secret-handling search findings, if any, require redaction, least-privilege handling, and no instruction to print or persist secrets.
- Root validation passes.
- Git diff is limited to the approved packet/report and payload skill/test/catalog surfaces.

## 11. Security considerations

- Skill files are prompt/control surfaces and are guarded work.
- Promoted skills must not claim authority to approve work, bypass approvals, spawn subagents, delete files, deploy, publish, mutate runtime state, or expose secrets.
- Destructive command handling must remain review/guard guidance only.
- Subagent workflow guidance must require explicit user request or active packet authorization.
- Active packet authorization for subagent workflow is valid only when explicit subagent authorization is traceable to user approval; packet wording alone must not infer delegation authority.
- Skill loading should remain minimum necessary context loading, not unconditional loading of all skill bodies.
- Ambiguous skill aliases must route to clarification or safe refusal rather than approximate execution.
- Generated skill/catalog artifacts must be regenerated from their source inputs and must not become approval, disposition, or closeout authority.

## 12. Closeout evidence requirements

Write `.harness/reports/refactoring/SH-V28-REFAC-020-root-methodology-skill-promotion.md` with:

- root skill inventory and final disposition,
- payload overlap analysis,
- promoted/merged/root-only/retired rationale,
- changed files,
- authority-boundary and security review notes,
- `.harness/reports/security/SH-V28-REFAC-020-security-review.md` with per-skill prompt/control review, pass/block decision, findings, and residual risk,
- rejected alternatives,
- verification transcript and exit codes,
- residual risks,
- explicit statement that SH-020 does not approve release, package/export, deployment, destructive command execution, approval bypass, starter initialization, compatibility deletion, or a second active skill surface.

Do not close or archive this packet without separate explicit user approval after implementation evidence is available.

## 13. Compound learning target

Capture a reusable pattern for promoting operating-harness methodology skills into a clean starter payload without creating duplicate active skill surfaces or weakening approval boundaries.

## 14. Implementation evidence

Implemented on 2026-06-12.

Reports:

- `.harness/reports/refactoring/SH-V28-REFAC-020-root-methodology-skill-promotion.md`
- `.harness/reports/security/SH-V28-REFAC-020-security-review.md`

Summary:

- Promoted 11 root methodology skills into `final-artifacts/standard-harness/.agents/skills`.
- Merged 5 overlapping root planning/review skills into existing or promoted payload skills instead of expanding the active surface unnecessarily.
- Strengthened `AGENTS.md` so Codex selects matching skills automatically from task intent, active workflow, packet route, and risk surface even when the user does not name a skill.
- Added role-affinity guidance to `SKILL_MARKETPLACE_CATALOG.md` while preserving role/workflow selection as the primary execution boundary.
- Updated `workflow-routing.js` to route existing and promoted skills, including compatible multi-skill selection for explicit subagent review requests.
- Added regression tests for promoted methodology skills, automatic skill selection, role-affinity catalog guidance, and second-surface prevention.

Verification:

- `npm run harness:skills-check` -> pass.
- `npm run harness:docs-commands -- audit` -> pass; 44 docs, 279 commands, 0 diagnostics.
- Focused tests -> pass; 19/19.
- `npm test` -> pass; 376/376.
- `npm run harness:payload-boundary` -> pass; `ok: true`, forbidden path count 0.
- Root-only path/command leakage search over payload skills -> no matches.
- Secret-term search -> only guard/redaction/prevention wording; no exposure instruction.
- `reference/skills` search -> only `reference/skills-src` documentation/deprecation guidance; no active runtime surface.
- `py tools\harness_cli.py validate` -> pass; 0 errors / 0 warnings / 0 info.
- Forbidden SQLite runtime-state status check -> no output; paths absent.

Packet remains active until the user explicitly approves close/archive.
