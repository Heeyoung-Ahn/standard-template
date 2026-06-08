---
name: review-plan-engineering
description: Use to review implementation plans for technical correctness, task boundaries, dependencies, and verification.
source_inspiration: Gstack plan-eng-review + Compound ce-plan
---

# Engineering Plan Review

Check whether the plan is implementable without hidden ambiguity.

## Checklist

- Scope is bounded and maps to tasks.
- Acceptance criteria are observable.
- Dependencies and migration impacts are named.
- Verification is executable in the repository.
- Rollback or recovery exists for risky changes.
- No task requires unstated authority or missing context.

## Output

Return `approve`, `revise`, or `block` with specific fixes.
