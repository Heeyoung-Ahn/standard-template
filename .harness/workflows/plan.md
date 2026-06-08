# Workflow: plan

Use this route when turning approved or near-approved requirements into an implementation plan.

## Required pre-checks

```bash
python tools/harness_cli.py compound-check --request "<current request>"
python tools/harness_cli.py route --request "<current request>"
```

If prior learning exists, inspect it before drafting the plan.

## Plan requirements

- Objective and source refs.
- Scope included and excluded.
- Task list with observable acceptance checks.
- Verification plan.
- Risk mode and required gates.
- Security considerations for guarded/regulated work.
- Operator-readable approval boundary.

## Exit criteria

- Work packet exists for non-trivial implementation.
- User explicitly approves before execution.
