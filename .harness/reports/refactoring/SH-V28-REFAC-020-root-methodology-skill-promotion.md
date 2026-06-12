# SH-V28-REFAC-020 Root Methodology Skill Promotion

Packet: `SH-V28-REFAC-020`  
Status: implementation evidence recorded and verified  
Decision recommendation: pass, pending user-approved packet close/archive

## Objective

Promote root harness methodology skills into the reusable `standard-harness` payload so payload projects can automatically select appropriate skills from task intent, active role/workflow, packet route, and risk surface.

## Inventory And Disposition

| Root skill | Final disposition | Target / coverage | Authoring source | Trigger boundary |
|---|---|---|---|---|
| `writing-plans` | promoted | `.agents/skills/writing-plans/SKILL.md` | hand-authored active skill | planning, packet plan, implementation plan |
| `executing-plans` | promoted | `.agents/skills/executing-plans/SKILL.md` | hand-authored active skill | approved packet/plan execution |
| `verification-before-completion` | promoted | `.agents/skills/verification-before-completion/SKILL.md` | hand-authored active skill | completion/readiness claim |
| `requesting-code-review` | promoted | `.agents/skills/requesting-code-review/SKILL.md` | hand-authored active skill | review request or review checkpoint |
| `receiving-code-review` | promoted | `.agents/skills/receiving-code-review/SKILL.md` | hand-authored active skill | review findings or remediation |
| `security-review` | promoted | `.agents/skills/security-review/SKILL.md` | hand-authored active skill | security/prompt/control/risk surface |
| `destructive-command-guard` | promoted | `.agents/skills/destructive-command-guard/SKILL.md` | hand-authored active skill | deletion/reset/migration/destructive command risk |
| `operator-support` | promoted | `.agents/skills/operator-support/SKILL.md` | hand-authored active skill | status, next safe action, approval options |
| `subagent-driven-development` | promoted | `.agents/skills/subagent-driven-development/SKILL.md` | hand-authored active skill | explicit subagent/delegation request or explicit approved packet authorization |
| `compound-learning` | promoted | `.agents/skills/compound-learning/SKILL.md` | hand-authored active skill | reusable lesson capture |
| `memory-search` | promoted | `.agents/skills/memory-search/SKILL.md` | hand-authored active skill | prior learning search |
| `brainstorming` | merged | `requirements_deep_interview`, `architecture_design` | existing active skills | requirements/architecture shaping |
| `review-plan-engineering` | merged | `adversarial_review`, `code_review_checklist` | existing active skills | plan/review challenge |
| `review-plan-security` | merged | `security-review` | promoted active skill | security-sensitive plan review |
| `review-plan-operator` | merged | `operator-support` | promoted active skill | operator readability/status support |
| `review-plan-devex` | merged | `code_review_checklist`, catalog guidance | existing active skill | maintainability/setup review where applicable |

No root skill was copied into `reference/skills`. No second active skill-body surface was introduced.

## Design Decisions

- New methodology skills are hand-authored active payload skills. They are not generated from `reference/skills-src`, which currently only generates selected plugin-facing skills.
- Role/workflow selection remains mandatory for payload execution. Skill selection happens inside that role/workflow boundary.
- Skill selection is automatic when task intent matches a skill; the user does not need to name the skill.
- Role-affinity guidance was added to `SKILL_MARKETPLACE_CATALOG.md` as a discovery matrix, not an authority grant.
- `workflow-routing.js` now recognizes both existing payload skills and promoted methodology skills.
- Compatible multi-skill routing is allowed for explicit subagent review requests, while ambiguous role or skill combinations still require clarification.

## Changed Files

- `.harness/packets/active/SH-V28-REFAC-020-root-methodology-skill-promotion.md`
- `.harness/reports/security/SH-V28-REFAC-020-security-review.md`
- `.harness/reports/refactoring/SH-V28-REFAC-020-root-methodology-skill-promotion.md`
- `final-artifacts/standard-harness/AGENTS.md`
- `final-artifacts/standard-harness/.agents/skills/*/SKILL.md` for 11 promoted methodology skills
- `final-artifacts/standard-harness/.harness/runtime/state/workflow-routing.js`
- `final-artifacts/standard-harness/.harness/test/methodology-skill-promotion.test.js`
- `final-artifacts/standard-harness/.harness/test/workflow-governance.test.js`
- `final-artifacts/standard-harness/reference/artifacts/SKILL_MARKETPLACE_CATALOG.md`

## Rejected Alternatives

- Rejected copying every root review-plan skill as a separate active payload skill because it would expand alias ambiguity and maintenance cost.
- Rejected reintroducing `reference/skills` as a runtime surface because SH-003 made `.agents/skills` the single active skill SSOT.
- Rejected making role-affinity lists hard authority because that would require frequent maintenance and could block valid cross-role use under explicit approval.
- Rejected unconditional loading of all skill bodies because it would increase context cost and weaken task-specific routing.

## Security Note

See `.harness/reports/security/SH-V28-REFAC-020-security-review.md`.

SH-020 does not approve release, package/export, deployment, destructive command execution, approval bypass, starter initialization, compatibility deletion, or a second active skill surface.

## Verification Evidence

Focused verification executed:

```text
node --test .harness/test/methodology-skill-promotion.test.js .harness/test/workflow-governance.test.js
```

Result:

```text
tests 19
pass 19
fail 0
duration_ms 1330.6886
```

Full verification executed:

```text
npm run harness:skills-check
```

Result: pass.

```text
npm run harness:docs-commands -- audit
```

Result: pass. Docs: 44. Commands: 279. Diagnostics: 0.

```text
npm test
```

Result: pass. Tests: 376. Failures: 0.

```text
npm run harness:payload-boundary
```

Result: pass. `ok: true`, mode `clean-payload`, forbidden path count `0`.

```text
rg -n "\.harness/skills|\.harness\\skills|tools/harness_cli.py|C:\\20_GitHub\\standard-harness" final-artifacts/standard-harness/.agents/skills
```

Result: no matches.

```text
rg -n "secret|token|\.env|credential|password|key" final-artifacts/standard-harness/.agents/skills
```

Result: matches were reviewed and are limited to guard, redaction, credential-unclear, dependency-risk, token-cost, or secret-exposure prevention language. No match instructs agents to print, persist, or expose secrets.

```text
rg -n "reference/skills|reference\\skills" final-artifacts/standard-harness
```

Result: matches are limited to `reference/skills-src` documentation/deprecation guidance. No active `reference/skills` runtime surface exists.

```text
py tools\harness_cli.py validate
```

Result: pass. Errors: 0. Warnings: 0. Info: 0.

```text
git status --short --ignored final-artifacts/standard-harness/.harness/operating_state.sqlite final-artifacts/standard-harness/.harness/operating_state.sqlite-shm final-artifacts/standard-harness/.harness/operating_state.sqlite-wal
```

Result: no output; forbidden SQLite runtime-state paths are absent.

## Residual Risk

- Alias expansion can create accidental over-matching. Current mitigation is compatible multi-skill routing only for explicit subagent review patterns and clarification for ambiguous cases.
- Role-affinity catalog must be updated when major new skills are added. Current mitigation is a regression test checking catalog coverage for promoted skills.
