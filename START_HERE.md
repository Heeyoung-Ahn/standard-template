# START_HERE - Operator Guide

Use this file when you are the human operator or planner for this repository.

## Project Boundary

This root repository is operated by Codex Core Harness v1.1.

The reusable product being built is `standard-harness`, located at:

```text
final-artifacts/standard-harness
```

Treat root harness files as operating controls for this production project, not as the product payload.

## First Commands

```bash
python tools/harness_cli.py doctor
python tools/harness_cli.py context --write
python tools/harness_cli.py status
python tools/harness_cli.py explain
```

## What To Approve

Approve implementation only when all are true:

1. There is a work packet.
2. The scope and exclusions are clear.
3. Acceptance criteria are observable.
4. Verification plan exists.
5. Risk mode is correct.
6. Security review exists for guarded or regulated work.

Safe phrase:

```text
I approve WORK_PACKET <id> for implementation within its stated scope.
```

Then the agent may record it:

```bash
python tools/harness_cli.py set-approval --id <id> --status approved --evidence "User explicitly approved WORK_PACKET <id>"
```

## Daily Operating Loop

1. `status` - see current state.
2. `next` - see next safe action.
3. `validate` - check whether route can proceed.
4. Approve or revise the packet.
5. After work, run verification and refresh state.

## Do Not Approve When

- The packet still says `TBD` in acceptance criteria or verification plan.
- The route is ambiguous.
- The agent says it is done without verification evidence.
- A security-sensitive change lacks a security report.

## Reusable Payload

For a new project, copy or package:

```text
final-artifacts/standard-harness
```

Do not use the repository root as the starter payload.
