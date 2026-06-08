# Rule: Entry

## First action for agents

1. Read `AGENTS.md`.
2. Read state files and `ACTIVE_CONTEXT.json`.
3. Run or mentally apply route/risk classification.
4. Check for active packets and approval status.
5. Use the matching skill before acting.

## Useful commands

```bash
python tools/harness_cli.py doctor
python tools/harness_cli.py context --write
python tools/harness_cli.py status
python tools/harness_cli.py next
python tools/harness_cli.py validate
```

## Stop conditions

Stop when route, authority, approval, security, or verification path is unclear.
