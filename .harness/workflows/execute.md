# Workflow: execute

Use this route only after explicit implementation approval or a narrow waiver.

## Required gate

```bash
python tools/harness_cli.py validate --for-route execute
```

If validation reports errors, do not execute.

## Execution loop

1. Work one task at a time.
2. Stay inside approved scope.
3. Run guard before destructive commands.
4. Run review for completed task.
5. Run verification before completion claim.
6. Update context and compound learning when applicable.
