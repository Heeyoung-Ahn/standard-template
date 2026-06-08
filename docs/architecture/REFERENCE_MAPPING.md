# Reference Mapping

This file documents the source patterns used to raise Core Harness v1.1 completeness.

| Source harness | Referenced areas | v1.1 implementation |
|---|---|---|
| Superpowers | `skills/brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development`, `requesting-code-review`, `receiving-code-review`, `verification-before-completion` | Added route and skill coverage for brainstorm, subagent task loops, code review request/reception, and verification gate. |
| Compound-engineering | `ce-brainstorm`, `ce-plan`, `ce-work`, `ce-compound`, `ce-code-review`, `ce-doc-review` | Added compound memory front matter, `memory-search`, `compound-check`, source trace, and learning promotion rule. |
| Gstack | `guard`, `careful`, `review`, `plan-eng-review`, `plan-devex-review`, `cso`, `context-save`, `context-restore` | Added destructive guard, security review report, secret scan, dependency inventory, review lenses, and context JSON refresh. |
| Standard-template | `HARNESS_OPERATING_CONTRACT`, `workspace.md`, `CURRENT_STATE`, `TASK_LIST`, `PREVENTIVE_MEMORY`, packet templates, operator manual | Added approval boundary enforcement, packet lifecycle, SSOT order, HANDOFF minimum fields, operator board, approval guide, and status/next/explain commands. |

## Copy policy

The harness adopts concepts and operational patterns, not the full external systems. Advanced or high-friction capabilities remain optional extensions rather than core requirements.
