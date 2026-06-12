---
packet_id: SH-V28-REFAC-002
packet_type: work
title: 'Codex-only entry contract consolidation'
risk_mode: guarded
route: plan
status: completed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F9', 'user:2026-06-12-codex-only-entry-clarification', 'user:2026-06-12-language-policy-clarification', 'final-artifacts/standard-harness/AGENTS.md', 'final-artifacts/standard-harness/.agents/rules/workspace.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-002

**Title:** Codex-only entry contract consolidation  
**Risk Mode:** guarded  
**Route:** plan  
**Status:** Completed  
**Approval Status:** Approved  
**Created:** 2026-06-12

## 1. Objective

Consolidate the standard-harness starter entry path around `AGENTS.md` for Codex-only operation, delete `.agents/rules/workspace.md` as an entry surface, and make the harness language policy visible from the entry contract.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F9`, user Codex-only clarification, current payload `AGENTS.md`, current payload `.agents/rules/workspace.md`.
- User approval source: user goal objective requested proceeding with all five packets under the root harness process after subagent review and main-agent review.
- Related decisions: standard-harness is now Codex-only; former Antigravity/Codex two-hop entry should be retired; `.agents/rules/workspace.md` should be deleted rather than retained as a tombstone or compatibility reference.
- Related language policy: human-only documents remain Korean; AI-only or AI/human shared documents use English; user-facing chat uses Korean; AI-to-AI work such as subagent prompts, delegated reviews, and inter-agent task instructions uses English.
- Prior solution memories checked: `no_prior_learning_found` during SH-V28-REFAC-001 addendum planning.

## 3. Scope included

- Move the complete Codex entry contract into `final-artifacts/standard-harness/AGENTS.md`.
- Create an entry parity matrix that lists every `workspace.md` responsibility as migrated to `AGENTS.md`, retired, or superseded.
- Delete `.agents/rules/workspace.md` from the payload after parity is proven.
- Update payload docs/tests that still treat `workspace.md` as constitutional entry.
- Add the harness language policy to the Codex entry contract.
- Preserve fresh-starter bootstrap fallback behavior.

## 4. Scope excluded

- No runtime decomposition.
- No command behavior removal.
- No skill surface consolidation beyond references needed by entry contract.
- No unrelated manual rewrite.
- No bulk translation of existing documents unless needed to satisfy the approved entry contract.

## 5. Acceptance criteria

- [ ] `AGENTS.md` is the complete Codex entry contract.
- [ ] Entry parity matrix proves no required `workspace.md` responsibility was lost.
- [ ] No required first-read instruction sends Codex from `AGENTS.md` to `workspace.md`.
- [ ] `.agents/rules/workspace.md` is deleted from the payload.
- [ ] Existing references to `workspace.md` are removed or updated; no required entry reference remains.
- [ ] `AGENTS.md` defines the harness language policy: human-only docs Korean; AI-only or AI/human shared docs English; chat Korean; AI-to-AI work English.
- [ ] Guarded review evidence confirms approval, generated-state, packet-before-code, role authority, and security boundaries were not weakened.
- [ ] Security report exists at `.harness/reports/security/SH-V28-REFAC-002-security-review.md` with packet id, reviewed surfaces, pass/block decision, and residual risk.
- [ ] Deletion of `.agents/rules/workspace.md` is scoped to that exact file, uses no broad recursive deletion, records `git diff` evidence, and can be rolled back from version control if verification fails.
- [ ] Fresh-starter bootstrap fallback remains documented.
- [ ] Payload tests and docs checks pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Build entry parity matrix | each `workspace.md` responsibility has migrate/retire/supersede disposition | matrix review |
| T2 | Replace two-hop entry contract | `AGENTS.md` contains complete Codex load order and stop rules | targeted file review |
| T3 | Add language policy to entry | `AGENTS.md` defines document/chat/subagent language rules | targeted language policy check |
| T4 | Delete `workspace.md` entry surface | file removed and required entry references updated | `rg "workspace.md"` review |
| T5 | Update docs/tests | README/manual/route audit/tests agree with Codex-only entry | targeted tests and docs audit |
| T6 | Run guarded review | no boundary weakening in entry/security/approval semantics | `.harness/reports/security/SH-V28-REFAC-002-security-review.md` |
| T7 | Verify baseline | no starter behavior regression | `npm test`; `npm run harness:docs-commands -- audit` |

## 7. Approval boundary

Implementation may not begin until this packet is explicitly approved. Approval of SH-V28-REFAC-001 does not approve this payload change.

## 8. Verification plan

- `npm run harness:doc-policy`
- `npm run harness:docs-commands -- audit`
- `npm test`
- Entry parity matrix review for `workspace.md` deletion.
- Targeted search for required `workspace.md` entry references.
- Targeted check that entry guidance preserves the language policy by audience and interaction type.
- `.harness/reports/security/SH-V28-REFAC-002-security-review.md` covering entry-contract, approval-boundary, generated-state, role-authority, packet-before-code semantics, exact deletion scope, and rollback evidence.

## 9. Security considerations

- This changes the Codex entry contract and is guarded because it affects every agent session.
- Do not weaken approval, generated-state, packet-before-code, or role authority rules during consolidation.
- Do not use broad recursive deletion for `workspace.md`; remove only `final-artifacts/standard-harness/.agents/rules/workspace.md` after parity is documented.

## 10. Verification evidence

- Entry parity matrix: `.harness/reports/refactoring/SH-V28-REFAC-002-entry-parity.md`.
- Security review: `.harness/reports/security/SH-V28-REFAC-002-security-review.md`.
- Deleted file: `final-artifacts/standard-harness/.agents/rules/workspace.md`.
- Deletion scope: exact single-file deletion only; no recursive delete used.
- Targeted search: `rg -n "workspace\\.md" final-artifacts\\standard-harness` returns only the explanatory `AGENTS.md` sentence saying there is no secondary `workspace.md` entry hop.
- Verification run:
  - `npm run harness:doc-policy` passed.
  - `npm run harness:docs-commands -- audit` passed with 39 docs, 265 command mentions, 0 diagnostics.
  - `npm test` passed 341/341.

## 11. Compound learning target

Capture a reusable rule for retiring mixed-adapter entry contracts when a starter becomes Codex-only.
