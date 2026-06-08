# Codex Core Harness v1.1

Codex Core Harness is the operating harness for this repository.

## Repository Purpose

This repository uses Codex Core Harness v1.1 to produce and improve `standard-harness`.

- Root files operate this production project.
- `final-artifacts/standard-harness` is the reusable `standard-harness` starter payload.
- Root operating-harness files must not be copied into the payload unless an approved packet explicitly allows it.

## Quick Start

```bash
python tools/harness_cli.py doctor
python tools/harness_cli.py context --write
python tools/harness_cli.py status
python tools/harness_cli.py next
python tools/harness_cli.py explain
```

For non-trivial work:

```bash
python tools/harness_cli.py new-packet --type work --title "Add invoice export" --risk standard --source-ref "user:2026-06-08"
python tools/harness_cli.py validate --for-route execute
```

Approve only with explicit evidence:

```bash
python tools/harness_cli.py set-approval --id WP-... --status approved --evidence "User explicitly approved WORK_PACKET WP-..."
```

## Authority Model

| Level | Artifact | Authority |
|---|---|---|
| 1 | Explicit user approval, approved packets, approved requirements | Binding authority |
| 2 | `.harness/rules/*` | Operating constitution |
| 3 | `.harness/state/PROJECT_STATE.md`, `TASK_LIST.md`, `DECISION_LOG.md` | Current project status |
| 4 | `.harness/state/ACTIVE_CONTEXT.md`, `.harness/state/ACTIVE_CONTEXT.json`, `HANDOFF.md` | Re-entry summaries; never approval sources |
| 5 | `.harness/memory/*`, reports | Supporting evidence and reusable learning |

## Repository Map

```text
AGENTS.md                       Agent entry contract
START_HERE.md                   Human/operator starting point
.harness/rules/                 Non-negotiable rules
.harness/state/                 Long-context state files
.harness/packets/               Active and closed work packets
.harness/reports/               Review, security, validation, operator reports
docs/                           Planning, architecture, and operator docs
final-artifacts/standard-harness Reusable standard-harness starter payload
pilot-projects/                 Root-only validation pilots, not starter payload
tools/harness_cli.py            Local harness utility CLI
tests/                          Stdlib tests for the utility CLI
```

## Constraints

- No implicit approval.
- No route guessing.
- No generated summary as authority.
- No completion claim without verification evidence.
- No non-trivial implementation without a work packet or approved plan.
- No guarded work without security review.
- No destructive command execution without guard review.
