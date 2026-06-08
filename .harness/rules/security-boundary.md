# Rule: Security Boundary

## Guarded surfaces

Escalate to `guarded` or `regulated` mode for:

- authentication or authorization,
- user data or privacy,
- credentials/secrets,
- payments or billing,
- database migrations/destructive operations,
- production deployment,
- dependency or supply-chain changes,
- shell, prompt, or tool injection surfaces.

## Required checks

```bash
python tools/harness_cli.py security-review --path . --write-report
python tools/harness_cli.py guard --command "<command>"
```

For guarded work, implementation should not proceed until security findings are clear or explicitly accepted with mitigation.

## Destructive command rule

A command with `decision: block` must not be run. Replace it with a safer plan or obtain explicit, narrow user approval after explaining the risk.
