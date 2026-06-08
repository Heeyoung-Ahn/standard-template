# Workflow: context-refresh

Use this route after material changes to state, packets, decisions, or handoff.

## Commands

```bash
python tools/harness_cli.py context --write
python tools/harness_cli.py operator-board
python tools/harness_cli.py validate --write-report
```

## Required fields

`HANDOFF.md` must include:

- next workflow,
- next first action,
- must-read source,
- do-not-cross boundary.

`ACTIVE_CONTEXT.json` is for agent re-entry only and is never approval authority.
