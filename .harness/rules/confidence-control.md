# Rule: Confidence Control

## Purpose

Prevent the agent from over-claiming certainty, approval, or completion.

## Required pattern

For uncertain or high-impact work, separate:

- confirmed facts,
- assumptions,
- estimates,
- unresolved risks,
- verification evidence.

## Completion claim rule

Do not claim completion until there is verification evidence. Use:

```bash
python tools/harness_cli.py validate --write-report
```

and include the relevant tests, checks, or manual validation performed.

## Review standard

Any material `fail` or `unverified` item must result in `revise` or `block`, not approval.
