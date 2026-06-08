---
name: subagent-driven-development
description: Use when an approved implementation plan has independent tasks that benefit from isolated implementer and reviewer passes.
source_inspiration: Superpowers subagent-driven-development
---

# Subagent-Driven Development

## Principle

For approved multi-task implementation, isolate each task from session drift: implementer pass, specification review, quality/security review, then verification.

## Required preconditions

- An approved work packet or explicit waiver exists.
- Tasks are separable enough to review independently.
- Verification evidence is defined for each task.

## Per-task loop

1. Implement only the current task scope.
2. Self-check against the work packet acceptance criteria.
3. Run a spec-compliance review.
4. Run quality/security review if risk is standard or higher.
5. Fix material issues before moving to the next task.
6. Update task status and verification evidence.

## Block conditions

- Missing approval.
- Ambiguous task boundary.
- Security-sensitive change without security review.
- No available verification path.
