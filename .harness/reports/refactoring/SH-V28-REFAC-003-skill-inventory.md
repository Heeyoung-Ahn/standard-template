# SH-V28-REFAC-003 Skill Inventory

**Packet:** SH-V28-REFAC-003  
**Target payload:** `final-artifacts/standard-harness`  
**Date:** 2026-06-12  
**Decision:** `.agents/skills/*/SKILL.md` is the single active skill SSOT. `reference/skills-src/*` remains template source only. `reference/skills/*` is removed as a runtime skill-body surface.

## Inventory

| Skill | Previous location | Current location | Disposition | Control-surface classification |
|---|---|---|---|---|
| `adversarial_review` | `.agents/skills` | `.agents/skills/adversarial_review/SKILL.md` | keep | advisory review only; no approval authority |
| `architecture_design` | `.agents/skills` | `.agents/skills/architecture_design/SKILL.md` | keep | planning guidance only; no Ready For Code authority |
| `code_review_checklist` | `.agents/skills` | `.agents/skills/code_review_checklist/SKILL.md` | keep | checklist guidance only |
| `conflict_resolver` | `.agents/skills` | `.agents/skills/conflict_resolver/SKILL.md` | keep | minimum-contract triage only |
| `day_start` | `.agents/skills` | `.agents/skills/day_start/SKILL.md` | keep | PM coordination only; no gate approval |
| `day_wrap_up` | `.agents/skills` | `.agents/skills/day_wrap_up/SKILL.md` | keep | PM coordination only; no gate approval |
| `dependency_audit` | `reference/skills` | `.agents/skills/dependency_audit/SKILL.md` | promote | dependency evidence guidance; no install/upgrade unless approved |
| `epic_story_decompose` | `.agents/skills` | `.agents/skills/epic_story_decompose/SKILL.md` | keep | planning candidates only |
| `feature-artifact-sync` | `reference/skills` | `.agents/skills/feature-artifact-sync/SKILL.md` | promote | drift detection and owner routing only |
| `forensic_investigation` | `.agents/skills` | `.agents/skills/forensic_investigation/SKILL.md` | keep | evidence classification only |
| `frontend_design` | `reference/skills` | `.agents/skills/frontend_design/SKILL.md` | promote | UI planning and verification guidance |
| `general_publish` | `reference/skills` | `.agents/skills/general_publish/SKILL.md` | promote | release readiness guidance; no irreversible action |
| `github_deploy` | `reference/skills` | `.agents/skills/github_deploy/SKILL.md` | promote | GitHub evidence guidance; no merge/deploy without approval |
| `korean-artifact-utf8-guard` | `.agents/skills` | `.agents/skills/korean-artifact-utf8-guard/SKILL.md` | keep | artifact encoding guidance only |
| `operating-common-rollout` | `reference/skills` | `.agents/skills/operating-common-rollout/SKILL.md` | promote | rollout planning/apply only with explicit approval |
| `requirements_deep_interview` | `.agents/skills` | `.agents/skills/requirements_deep_interview/SKILL.md` | keep | requirements interview guidance only |
| `retrospective` | `.agents/skills` | `.agents/skills/retrospective/SKILL.md` | keep | lesson drafting only; no promotion without approval |
| `version_closeout` | `.agents/skills` | `.agents/skills/version_closeout/SKILL.md` | keep | release/version closeout guidance only |

## Promotion Safety Checklist

| Check | Result | Evidence |
|---|---|---|
| Destructive-command guidance | pass | Promoted skills do not grant destructive command authority. `github_deploy` bans unsafe default-branch and broad staging behavior; `operating-common-rollout` requires dry-run and approval before apply. |
| Tool-use boundaries | pass | Promoted skills describe evidence collection and safe command preparation; install, deploy, publish, merge, and rollout apply actions remain approval-gated. |
| Subagent spawning claims | pass | Targeted search found no promoted skill claiming authority to spawn or manage subagents. |
| Approval bypass | pass | Promoted skills explicitly deny approval, release readiness, residual risk acceptance, or irreversible action authority. |
| Generated-state authority | pass | `feature-artifact-sync` explicitly says generated docs are summaries and should be regenerated instead of edited; no promoted skill grants generated-state write authority. |
| Ambiguous aliases | pass | `AGENTS.md` now requires clarification or denial for ambiguous skill names or aliases. |
| Default context expansion | pass | `AGENTS.md` and `SKILL_MARKETPLACE_CATALOG.md` require loading only the matching skill body, not all skills. |

## Path Reconciliation

| Surface | Previous | Current |
|---|---|---|
| Codex plugin manifest | `./reference/skills/` | `./.agents/skills/` |
| Adapter manifest | `reference/skills` | `.agents/skills` |
| Generated skill docs output | `reference/skills` | `.agents/skills` |
| Plugin payload enumeration | `reference/skills` | `.agents/skills` |
| V2.4 adapter default skills path | `reference/skills` | `.agents/skills` |

## Removal Scope And Rollback

Removed only the enumerated empty `reference/skills` directories after moving the six generated `SKILL.md` files into `.agents/skills`. No recursive deletion was used. Rollback is available from VCS diff by restoring the deleted `reference/skills/*/SKILL.md` files and reverting the path metadata.

## Verification Hooks

- `template-health-docs.test.js` checks the `AGENTS.md` skill invocation rule and ambiguous-alias stop behavior.
- `codex-plugin-manifest.test.js` checks the plugin manifest path and payload enumeration.
- `skill-doc-generation.test.js` checks generated skills under `.agents/skills`.
- Targeted `rg` check confirms no active `reference/skills/<skill>/SKILL.md` source remains.
