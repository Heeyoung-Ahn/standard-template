# SH-V28-REFAC-004 Role Routing Taxonomy

**Packet:** SH-V28-REFAC-004  
**Target payload:** `final-artifacts/standard-harness`  
**Date:** 2026-06-12  
**Decision:** Canonical role contracts remain under `.agents/workflows` for compatibility, but canonical filenames are job-title role names. Abbreviations are aliases only.

## Canonical Role Contracts

| Canonical role | Contract path | Legacy aliases |
|---|---|---|
| `project_manager` | `.agents/workflows/project_manager.md` | `pm`, `project management`, `program manager` |
| `planner` | `.agents/workflows/planner.md` | `plan`, `planning`, `maintainer` |
| `developer` | `.agents/workflows/developer.md` | `dev`, `implementer`, `coder` |
| `tester` | `.agents/workflows/tester.md` | `test`, `qa` |
| `reviewer` | `.agents/workflows/reviewer.md` | `review` |
| `designer` | `.agents/workflows/designer.md` | `design`, `ux`, `ui` |
| `deployer` | `.agents/workflows/deployer.md` | `deploy`, `release`, `operator` |
| `documenter` | `.agents/workflows/documenter.md` | `doc`, `docu`, `closeout` |
| `analyst` | `.agents/workflows/analyst.md` | analysis phrases |
| `orchestrator` | `.agents/workflows/orchestrator.md` | orchestration phrases |
| `handoff_coordinator` | `.agents/workflows/handoff_coordinator.md` | `handoff`, `handover`, `router` |

## Natural-Language Routing Rules

- `PM agent`, `PM workflow`, and `Project Manager` resolve to `.agents/workflows/project_manager.md`.
- `developer agent` and `dev workflow` resolve to `.agents/workflows/developer.md`.
- `day wrap up`, `day-wrap-up`, and `day_wrap_up skill` resolve to `.agents/skills/day_wrap_up/SKILL.md`.
- When both role and skill are named, Codex must use both and apply the stricter role, approval, packet, and security boundary.
- `agent` in a role phrase means role contract selection only. Subagent spawning requires explicit subagent, parallel-agent, or delegated multi-agent wording.
- Ambiguous role or skill combinations route to clarification instead of guessed execution.

## Implementation Summary

- Renamed workflow files from mixed abbreviation/action names to job-title role names.
- Updated runtime workflow alias routes and planner fallback constants to canonical paths.
- Added `resolveOperatorRequestRouting()` to make role+skill alias behavior testable.
- Updated docs, workflow references, drift validation sync paths, helper seed data, and tests to canonical workflow paths.
- Added regression fixtures for the reported Korean PM/day-wrap-up request, `pm workflow`, `developer agent`, `dev workflow`, explicit subagent wording, ambiguous role requests, and role+skill boundary behavior.

## Search Evidence

- `rg -n "\b(pm|dev|docu|plan|test|review|deploy|design|handoff)\.md\b" final-artifacts\standard-harness` returned no matches after canonicalization.
- `rg --files final-artifacts\standard-harness\.agents\workflows` lists only job-title canonical workflow names plus existing `analyst.md` and `orchestrator.md`.

## Verification Hooks

- `.harness/test/workflow-governance.test.js` covers canonical workflow aliases, role+skill routing, negative subagent fixtures, and ambiguous alias behavior.
- Existing workflow governance, transition, active context, drift validator, and docs tests use the canonical paths after the rename.
