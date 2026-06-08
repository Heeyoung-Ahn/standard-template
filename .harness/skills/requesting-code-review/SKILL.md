---
name: requesting-code-review
description: Use after completing a task, before closing a packet, or before risky changes are accepted.
source_inspiration: Superpowers requesting-code-review + Compound ce-code-review
---

# Requesting Code Review

## Review request payload

Provide the reviewer with only the evidence needed:

- work packet path and packet id,
- changed files or diff range,
- acceptance criteria,
- verification evidence,
- known risks and exclusions.

## Required lenses

- requirement coverage,
- implementation correctness,
- security and data risk,
- maintainability,
- verification sufficiency,
- downstream consistency.

## Decision rule

Any material gap is `revise` or `block`. Do not approve with material caveats.
