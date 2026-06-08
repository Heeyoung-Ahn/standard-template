# Workflow: compound

Use this route after solving a repeatable issue or discovering a durable prevention rule.

## Before planning

```bash
python tools/harness_cli.py compound-check --request "<current request>"
```

## After solving

```bash
python tools/harness_cli.py compound --title "<solution title>" --body "<summary>" --tag "<topic>"
```

## Promotion rule

New learning is supporting evidence only. Promote to a rule only after repetition, verification, and explicit approval.
