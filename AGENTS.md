# AGENTS.md — Codex Core Harness Entry Contract

This file is the first-read contract for Codex or any coding agent working in this repository.

## Mandatory first-read sequence

Read these files before substantive work:

1. `.harness/rules/entry.md`
2. `.harness/rules/ssot-contract.md`
3. `.harness/rules/approval-boundary.md`
4. `.harness/rules/security-boundary.md`
5. `.harness/rules/confidence-control.md`
6. `.harness/state/ACTIVE_CONTEXT.json`
7. `.harness/state/ACTIVE_CONTEXT.md`
8. `.harness/state/PROJECT_STATE.md`
9. `.harness/state/TASK_LIST.md`
10. `.harness/state/HANDOFF.md`

If any required file is missing, run:

```bash
python tools/harness_cli.py doctor
```

## Before acting

1. Classify route and risk:

```bash
python tools/harness_cli.py route --request "<user request>"
```

2. Check status and next safe action:

```bash
python tools/harness_cli.py status
python tools/harness_cli.py next
```

3. For planning/debugging, check prior learning:

```bash
python tools/harness_cli.py compound-check --request "<user request>"
```

## Core behavior

- Determine the workflow route before acting.
- Ask for approval when route, scope, or authority is ambiguous.
- For non-trivial implementation, require an active approved work packet or explicit waiver.
- Execute task-by-task.
- Run review and verification before claiming completion.
- Capture reusable learning through the compound workflow.
- Refresh context after material state changes.

## Stop rules

Stop and ask the user when:

- route is ambiguous,
- the request crosses an approval boundary,
- state conflicts with the user request,
- a destructive command may be needed,
- no verification path is available,
- generated summary contradicts an approved source,
- guarded work lacks a security review.

## Skill invocation rule

Use the matching skill under `.harness/skills/` when the user request maps to one of these areas:

- brainstorming,
- writing plans,
- executing plans,
- subagent-driven development,
- requesting or receiving code review,
- verification before completion,
- compound learning and memory search,
- security review,
- destructive-command guard,
- operator support.

Do not skip the applicable skill merely because the task appears easy.
