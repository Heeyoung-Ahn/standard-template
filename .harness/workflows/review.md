# Workflow: review

Use this route for work packet, implementation plan, code, security, or document review.

## Plan review

```bash
python tools/harness_cli.py review-plan --plan-file <path> --write-report
```

## Security review

```bash
python tools/harness_cli.py security-review --path . --write-report
```

## Review standard

- `approve` only when every material requirement and acceptance criterion passes.
- `revise` when gaps are fixable.
- `block` when scope, security, or evidence failure is material.
