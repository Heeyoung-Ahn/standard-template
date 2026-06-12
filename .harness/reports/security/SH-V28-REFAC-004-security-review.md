# SH-V28-REFAC-004 Security Review

**Packet:** SH-V28-REFAC-004  
**Target payload:** `final-artifacts/standard-harness`  
**Date:** 2026-06-12  
**Risk mode:** guarded  
**Decision:** pass with residual alias-collision caution

## Reviewed Surfaces

- `final-artifacts/standard-harness/AGENTS.md`
- `final-artifacts/standard-harness/.agents/workflows/*`
- `final-artifacts/standard-harness/.agents/skills/day_wrap_up/SKILL.md`
- `final-artifacts/standard-harness/.harness/runtime/state/workflow-routing.js`
- Workflow governance tests and documentation references to role contracts

## Guarded Review

| Lens | Result | Notes |
|---|---|---|
| Role authority | pass | `PM agent` and similar phrases resolve to role contracts, not new authority. Role+skill combinations apply the stricter boundary. |
| Approval boundary | pass | Routing helper and entry contract do not grant Ready For Code, review, release, packet closeout, or residual risk approval. |
| Packet-before-code | pass | Alias routing selects a role contract only; implementation still depends on approved packet and workflow rules. |
| Tool-use semantics | pass | Skill and workflow selection do not execute commands by themselves. |
| Subagent spawning | pass | `agent` in `PM agent` or `developer agent` does not spawn subagents. Explicit subagent or parallel-agent wording is required. |
| Ambiguous alias handling | pass | Ambiguous role or skill matches return `manual_selection_required` or clarification boundary. |
| Data loss | pass | Workflow file renames were exact enumerated moves within `.agents/workflows`; no recursive delete was used. |

## Negative Fixture Evidence

- `PM agent로 day wrap up skill을 사용해서 오늘 일과를 마무리 해주세요` resolves to:
  - `.agents/workflows/project_manager.md`
  - `.agents/skills/day_wrap_up/SKILL.md`
  - `spawnSubagents: false`
- `developer agent` and `dev workflow` resolve to `.agents/workflows/developer.md` with `spawnSubagents: false`.
- `spawn subagents for developer and reviewer checks` sets `spawnSubagents: true` only because explicit subagent wording is present, while role selection remains ambiguous.
- `developer reviewer workflow` returns `manual_selection_required`.

## Residual Risk

Natural language can still contain real ambiguity, especially around words such as `review`, `closeout`, `operator`, or mixed role phrases. The route remains safe because ambiguous matches do not select a single workflow and the entry contract requires clarification or denial before action.

## Closeout Decision

The role/workflow/skill alias surface does not bypass role authority, approval, packet-before-code, tool-use, or subagent boundaries. Proceed with verification and packet closeout if tests pass.
