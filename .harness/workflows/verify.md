# Workflow: verify

Use this route before claiming a packet or task is complete.

## Required evidence

- Commands run and results.
- Tests/build/lint/manual verification.
- Limitations or unverified areas.
- Security checks for guarded work.

## CLI support

```bash
python tools/harness_cli.py validate --write-report
python tools/harness_cli.py security-review --path . --write-report
```

Completion without verification evidence is not allowed.
