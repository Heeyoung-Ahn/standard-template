---
name: review-plan-security
description: Use for auth, data, secret, deployment, destructive, or externally exposed changes.
source_inspiration: Gstack cso, guard, careful
---

# Security Plan Review

Check abuse resistance and operational safety before implementation.

## Checklist

- Auth and authorization paths are explicit.
- User data and privacy surfaces are identified.
- Secrets are not logged, printed, committed, or passed to untrusted tools.
- Shell/prompt injection surfaces are considered.
- Destructive commands require guard review.
- Dependency or supply-chain changes are inventoried.
- Rollback path exists.

## CLI support

```bash
python tools/harness_cli.py security-review --path . --write-report
```
