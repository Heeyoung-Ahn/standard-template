# Rule: Route Resolution

## Routes

`brainstorm`, `spec`, `plan`, `execute`, `review`, `verify`, `compound`, `context-refresh`.

## CLI support

```bash
python tools/harness_cli.py route --request "<user request>"
```

If the CLI reports `stop_for_route_confirmation`, do not guess. Ask the user to choose the route or proceed with non-mutating planner fallback only.

## Planner fallback

Allowed for:

- clarifying requirements,
- comparing options,
- decomposing follow-up work,
- reviewing scope.

Not allowed for:

- code/document mutation needing approval,
- approval-state changes,
- release/deploy/data-impact work.
