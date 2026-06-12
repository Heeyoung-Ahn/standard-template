# SH-V28-REFAC-002 Security Review

**Packet:** `SH-V28-REFAC-002`  
**Reviewed surfaces:** `AGENTS.md`, `.agents/rules/workspace.md`, entry references, docs/tests that define first-read behavior  
**Decision:** pass for implementation with scoped deletion controls

## Review

- Prompt/control surface: `AGENTS.md` becomes the complete Codex entry contract. The change must preserve approval, generated-state, packet-before-code, role authority, and conflict stop rules.
- Deletion scope: only `final-artifacts/standard-harness/.agents/rules/workspace.md` may be removed.
- Destructive-command boundary: use a single-file deletion through patch tooling. Do not use recursive deletion.
- Rollback: restore the deleted file from version control if verification fails.
- Generated-state boundary: generated runtime docs and Active Context remain non-authority and must not be edited manually.

## Residual Risk

Entry references to `workspace.md` may remain in long human manuals or traceability tables. These must be updated or reclassified by targeted search and docs tests before closeout.

