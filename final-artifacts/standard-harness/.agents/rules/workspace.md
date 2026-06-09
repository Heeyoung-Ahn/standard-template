---
trigger: always_on
---

# Workspace Constitution

This file is the constitutional entry point for Codex App sessions using standard-harness. Codex enters through `AGENTS.md`; this file remains the complete starter entry contract.

## Entry Load Policy

1. `.agents/rules/HARNESS_OPERATING_CONTRACT.md`
2. `.agents/rules/agent_behavior.md`
3. `.agents/runtime/ACTIVE_CONTEXT.json` when present; in a fresh copied starter before generated state exists, use `START_HERE.md`, this workspace contract, and `harness:init` or `harness:context` as the bootstrap fallback
4. the workflow file that matches the requested lane or `ACTIVE_CONTEXT.nextWork.workflow`
5. `.agents/artifacts/CURRENT_STATE.md` only when `ACTIVE_CONTEXT.reentryContract.mustReadNext`, packet evidence, or troubleshooting needs the compatibility view
6. `.agents/artifacts/TASK_LIST.md` only when `ACTIVE_CONTEXT.reentryContract.mustReadNext`, packet evidence, or troubleshooting needs the compatibility view
7. the minimum baseline artifacts required by the active task or `ACTIVE_CONTEXT.reentryContract.mustReadNext`
8. only the explicitly activated optional profile artifacts required by the active task
9. the active project packet and authoritative source artifacts when the task depends on them
10. only the additional reference material required by the active task

## Truth Ownership

- governance Markdown truth: `.agents/artifacts/*`
- hot operational DB state: `.harness/operating_state.sqlite`
- generated operational summaries: `.agents/runtime/generated-state-docs/*`
- Active Context: `.agents/runtime/ACTIVE_CONTEXT.json` and `.agents/runtime/ACTIVE_CONTEXT.md` are generated re-entry summaries and first-read re-entry contracts
- optional extension material: `reference/*`
- Codex plugin material: `.codex-plugin/plugin.json` and `reference/skills/*`

## Conflict Rule

- governance Markdown truth wins over generated docs
- DB hot-state must be reconciled to governance truth before gate close
- generated docs are never edited manually
- Active Context is never write authority
- Active Context must be regenerated when freshness drift appears before broad rereads continue
- In a fresh copied starter, missing `ACTIVE_CONTEXT.*` or `VALIDATION_REPORT.*` before init/context generation is expected, not a failed starter state

## Minimal Operating Rules

- respect explicit user orders exactly
- refresh target files and any compatibility views explicitly required by `ACTIVE_CONTEXT.reentryContract.mustReadNext` before writing; if Active Context does not exist yet in a fresh copied starter, bootstrap from `START_HERE.md` and regenerate context before broad work
- use the matching workflow before doing state-changing work
- treat `Core` as always active, `Optional Profile` as explicit-only, and `Project Packet` as required before project-specific code or cutover work
- keep handoff and lock changes explicit
- do not treat generated docs as editable operational truth
- do not load `reference/*` unless the current task actually needs it
- do not generate, route, or clean non-Codex adapter artifacts unless an explicit migration diagnostic asks for legacy inspection

## Git And Worktree Discipline

- Default-branch direct feature development is a strong-default no. Use a dedicated branch or worktree for new features, risky refactors, and parallel work unless an explicit exception is recorded.
- Strong-default worktree cases:
  - new feature implementation
  - risky refactor
  - parallel packet work
  - long-running investigation or remediation
- Explicit exception gates for staying on the current workspace/default branch:
  - narrow maintainer-only doc or template sync
  - very small emergency correction with low merge risk
  - local-only inspection or planning work that does not open implementation
- When using an exception, record the reason in the active packet, handoff, or closeout note so later reviewers can see why branch/worktree isolation was skipped.
- Before merge or handoff, review the diff, rerun the required checks, and make sure unrelated file drift is not riding along with the intended change.
