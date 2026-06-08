---
name: memory-search
description: Use before planning or debugging to check whether prior solution memory overlaps the current request.
source_inspiration: Compound ce-compound and Standard-template Preventive Memory
---

# Memory Search

## Required use

Before non-trivial `plan`, `debug`, `execute`, or `compound` work, check prior solution memory:

```bash
python tools/harness_cli.py compound-check --request "<current request>"
```

## Interpretation

- `review_prior_learning`: inspect matching memories before planning.
- `no_prior_learning_found`: proceed, but capture learning if the work creates a reusable pattern.

## Promotion rule

Memory is supporting evidence only. Promote to a rule only after repeated verification and explicit approval.
