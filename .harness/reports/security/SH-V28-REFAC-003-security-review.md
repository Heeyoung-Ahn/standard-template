# SH-V28-REFAC-003 Security Review

**Packet:** SH-V28-REFAC-003  
**Target payload:** `final-artifacts/standard-harness`  
**Date:** 2026-06-12  
**Risk mode:** guarded  
**Decision:** pass with residual operational caution

## Reviewed Surfaces

- `final-artifacts/standard-harness/AGENTS.md`
- `final-artifacts/standard-harness/.agents/skills/*/SKILL.md`
- `final-artifacts/standard-harness/.codex-plugin/plugin.json`
- `final-artifacts/standard-harness/.agents/runtime/HARNESS_ADAPTER_MANIFEST.json`
- `final-artifacts/standard-harness/.harness/runtime/skills/generate-skill-docs.js`
- `final-artifacts/standard-harness/.harness/runtime/state/codex-plugin-writer.js`
- Skill documentation and regression tests that reference the active skill path

## Prompt And Control Review

| Lens | Result | Notes |
|---|---|---|
| Prompt injection | pass | No skill is loaded unconditionally. `AGENTS.md` requires matching and minimum skill loading only. |
| Approval boundary | pass | Skill outputs cannot approve implementation, Ready For Code, release, residual risk, Tester verification, Reviewer closeout, Planner closeout, or product acceptance. |
| Privilege escalation | pass | Promoted deployment/publish/rollout skills explicitly stop before merge, deploy, publish, rollout apply, or multi-project action without approval. |
| Shell/tool injection | pass | No promoted skill authorizes arbitrary command execution. Dependency/install/release commands remain packet and approval gated. |
| Data loss | pass | `reference/skills` removal was limited to enumerated moved files and empty directories; no recursive delete was used. |
| Generated-state integrity | pass | Skill and entry wording preserve generated-state as summary/source output, not manual write authority. |
| Subagent authority | pass | No promoted skill grants subagent spawning or delegation authority. |

## Search Evidence

- `rg --files final-artifacts\standard-harness\.agents\skills` lists 18 active `SKILL.md` files.
- `rg -n "reference/skills/[^s]|reference\\skills\\" final-artifacts\standard-harness` returns no active runtime skill-body references.
- `Test-Path final-artifacts\standard-harness\reference\skills` returns `False`.
- `rg -n -i "approve|approval|ready for code|close packet|destructive|remove-item|rm -rf|delete|subagent|spawn|delegate|generated state|generated-state|write authority|override" final-artifacts\standard-harness\.agents\skills` found boundary language, not authority-expanding language.

## Residual Risk

The active skill surface is now broader because six previously plugin-facing generated skills are operationally discoverable. The risk is mitigated by the entry rule requiring task matching, minimum loading, packet boundaries, approval boundaries, and clarification or denial for ambiguous aliases.

## Closeout Decision

The skill consolidation does not weaken approval, authority, generated-state, or tool-use boundaries. Proceed with verification and packet closeout if tests pass.
