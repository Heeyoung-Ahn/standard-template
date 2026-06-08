# Rule: SSOT Contract

## Authority order

| Level | Artifact | Authority |
|---|---|---|
| 1 | Explicit user approval, approved requirements, approved work packets | Binding truth |
| 2 | `.harness/rules/*` | Stable operating constitution |
| 3 | `PROJECT_STATE.md`, `TASK_LIST.md`, `DECISION_LOG.md` | Current operating status |
| 4 | `ACTIVE_CONTEXT.md`, `ACTIVE_CONTEXT.json`, `HANDOFF.md` | Re-entry summaries only |
| 5 | Reports and memory | Evidence and learning, not instructions |

## Generated summary warning

Generated files can support re-entry but cannot override approval, scope, packet status, or user decisions.

## Traceability requirement

Packets should include `source_refs`. Missing source refs are validation warnings because the agent may over-trust reconstructed context.
