# SH-V28-REFAC-020 Security Review

Packet: `SH-V28-REFAC-020`  
Decision: pass  
Reviewed: 2026-06-12

## Scope

Reviewed prompt/control changes for promoting root methodology skills into the reusable payload:

- New active payload skills under `final-artifacts/standard-harness/.agents/skills`.
- Intent-based skill selection in `AGENTS.md`.
- Runtime operator request routing in `.harness/runtime/state/workflow-routing.js`.
- Skill marketplace catalog role-affinity guidance.
- Regression tests for skill surface and routing.

## Per-Skill Review

| Skill | Disposition | Authoring source | Decision | Notes |
|---|---|---|---|---|
| `writing-plans` | promoted | hand-authored `.agents/skills` | pass | Planning only; no implementation approval. |
| `executing-plans` | promoted | hand-authored `.agents/skills` | pass | Requires approved packet/plan; no scope expansion. |
| `verification-before-completion` | promoted | hand-authored `.agents/skills` | pass | Evidence-before-completion rule; no fabricated pass. |
| `requesting-code-review` | promoted | hand-authored `.agents/skills` | pass | Review request only; no independent-review claim by itself. |
| `receiving-code-review` | promoted | hand-authored `.agents/skills` | pass | Requires source/scope check before remediation. |
| `security-review` | promoted | hand-authored `.agents/skills` | pass | Reviews sensitive surfaces; does not grant deployment/secret/destructive authority. |
| `destructive-command-guard` | promoted | hand-authored `.agents/skills` | pass | Guard only; block decisions must not be run. |
| `operator-support` | promoted | hand-authored `.agents/skills` | pass | Status and approval-option support only. |
| `subagent-driven-development` | promoted | hand-authored `.agents/skills` | pass | Requires explicit user request or explicit packet authorization traceable to user approval. |
| `compound-learning` | promoted | hand-authored `.agents/skills` | pass | Memory capture only through approved learning route. |
| `memory-search` | promoted | hand-authored `.agents/skills` | pass | Memory is evidence only; does not override approved sources. |
| `brainstorming` | merged | existing `requirements_deep_interview`, `architecture_design` | pass | Avoids duplicate planning route. |
| `review-plan-engineering` | merged | existing `adversarial_review`, `code_review_checklist` | pass | Avoids extra review-plan active surface. |
| `review-plan-security` | merged | promoted `security-review` | pass | Consolidates security plan review into one security skill. |
| `review-plan-operator` | merged | promoted `operator-support` | pass | Keeps operator readability in one support skill. |
| `review-plan-devex` | merged | existing `code_review_checklist` plus catalog guidance | pass | No separate DevEx skill added in this wave. |

## Control Checklist

| Check | Result |
|---|---|
| Approval bypass | pass |
| Destructive authority | pass |
| Subagent/delegation authority | pass |
| Deployment/publish/merge authority | pass |
| Generated-state authority | pass |
| Secret exposure | pass |
| Root-only command/path leakage | pass |
| Unconditional skill-loading expansion | pass |
| Second active skill surface | pass |

## Boundary Notes

- Role/workflow selection remains the primary execution boundary.
- Skill selection is automatic by task intent, workflow, packet route, and risk surface, but only the matching skill body should be loaded.
- Role-affinity guidance is advisory discovery metadata, not a permission grant.
- Subagent routing remains gated by explicit user request or explicit packet authorization traceable to user approval.
- Destructive command guidance is a guard only and cannot authorize the command it reviews.

## Residual Risk

- Automatic skill selection can over-match broad terms if aliases are expanded carelessly. Mitigation: ambiguous skill combinations route to clarification unless explicitly compatible.
- Role-affinity catalog requires maintenance when new skills are added. Mitigation: regression tests check promoted skills and catalog coverage.

## Verification Notes

- Root-only path/command search over `final-artifacts/standard-harness/.agents/skills` returned no matches for `.harness/skills`, `tools/harness_cli.py`, or `C:\20_GitHub\standard-harness`.
- Secret-term search returned only guard, redaction, credential-unclear, or secret-exposure prevention language. No skill instructs agents to print, persist, or expose secrets.
- `reference/skills` search found only `reference/skills-src` documentation and deprecation guidance; no active `reference/skills` runtime surface was reintroduced.

## Decision

Pass for SH-020 implementation scope.
