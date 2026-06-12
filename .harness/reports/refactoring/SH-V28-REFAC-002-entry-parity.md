# SH-V28-REFAC-002 Entry Parity Matrix

**Packet:** `SH-V28-REFAC-002`  
**Target payload:** `final-artifacts/standard-harness`  
**Purpose:** Prove `.agents/rules/workspace.md` responsibilities are migrated, retired, or superseded before deleting the file.

| `workspace.md` responsibility | Disposition | Target / rationale |
|---|---|---|
| Entry load policy | Migrated | `AGENTS.md` will carry the complete Codex first-read load order. |
| Fresh copied starter fallback | Migrated | `AGENTS.md` will describe `START_HERE.md`, `harness:init`, and `harness:context` fallback when generated state is absent. |
| Truth ownership | Migrated | `AGENTS.md` will define governance Markdown, DB hot state, generated summaries, Active Context, reference material, and plugin material authority. |
| Conflict rule | Migrated | `AGENTS.md` will preserve generated-doc immutability, DB reconciliation, Active Context non-authority, and stale-context regeneration rules. |
| Minimal operating rules | Migrated | `AGENTS.md` will preserve user-order, route, workflow, profile, handoff, generated-state, reference-read, and Codex-only adapter rules. |
| Git and worktree discipline | Migrated | `AGENTS.md` will preserve branch/worktree expectations and exception recording. |
| Thin adapter pattern | Retired | Product is now Codex-only; `AGENTS.md` is no longer a thin adapter to `workspace.md`. |
| `reference/skills` as Codex plugin material authority | Superseded | `SH-V28-REFAC-003` will make `.agents/skills` the single active skill SSOT and reconcile plugin metadata. |

## Deletion Scope

- Delete only `final-artifacts/standard-harness/.agents/rules/workspace.md`.
- Do not delete `.agents/rules/` or any other file as part of this packet.
- Rollback path: restore the deleted file from version control if verification fails.

