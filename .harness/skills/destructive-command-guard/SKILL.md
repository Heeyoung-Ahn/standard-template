# Skill: destructive-command-guard

Use this skill before shell commands that can destroy data, rewrite history, modify production, or expose secrets.

## CLI helper

```bash
python tools/harness_cli.py guard --command "<command>"
```

## Rule

If the guard blocks or escalates a command, do not run it until the user explicitly approves a safer plan or alternative.
