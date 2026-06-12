---
packet_id: SH-V28-REFAC-011
packet_type: work
title: 'Human manual split and operator index refresh'
risk_mode: standard
route: plan
status: draft
approval_status: not_approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F6', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-2', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#8-packet-sh-v28-refac-011']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-011

**Title:** Human manual split and operator index refresh  
**Risk Mode:** standard  
**Route:** plan  
**Status:** Draft  
**Approval Status:** Not approved  
**Created:** 2026-06-12

## 1. Objective

Reduce update risk in the large human manual by splitting it into navigable human-only chapters while keeping human manuals outside default AI context.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F6`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-2`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#8-packet-sh-v28-refac-011`.
- User approval source: pending explicit approval of `WORK_PACKET SH-V28-REFAC-011`.
- Related decisions: human-only documents should remain Korean.
- Prerequisites: `SH-V28-REFAC-006` command taxonomy is closed; `SH-V28-REFAC-012` starter seed/generated state semantics is closed.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Keep `final-artifacts/standard-harness/reference/manuals/human/HARNESS_MANUAL.md` as the canonical human manual index.
- Create or update human manual chapter files under `final-artifacts/standard-harness/reference/manuals/human/`:
  - `index.md`
  - `getting-started.md`
  - `operations.md`
  - `commands.md`
  - `troubleshooting.md`
- Preserve `final-artifacts/standard-harness/START_HERE.md` as the human first entry.
- Refresh human/operator navigation pointers that reference the manual split, including `final-artifacts/standard-harness/README.md`, `final-artifacts/standard-harness/START_HERE.md`, and relevant files under `final-artifacts/standard-harness/reference/manuals/operator/`.
- Link command-heavy material to `final-artifacts/standard-harness/reference/commands/COMMAND_TAXONOMY.md` after `SH-V28-REFAC-006`.
- Add tests that human manual chapters exist, carry human-only metadata, and are not default AI read files.
- Preserve command-documentation coverage by retaining command references in the manual chapters and command taxonomy links instead of deleting command explanations during the split.

## 4. Scope excluded

- No AI entry contract changes.
- No command behavior changes.
- No English rewrite of human-only manual content.
- No removal of command documentation.
- No generated runtime state files become manual authority sources.

## 5. Acceptance criteria

- [ ] Human manual is navigable by chapter.
- [ ] `START_HERE.md` remains the human first entry point.
- [ ] `HARNESS_MANUAL.md` is a canonical index, not a long-form duplicate of chapter content.
- [ ] Human-only docs remain outside default AI read set and are not added to the `AGENTS.md` mandatory first-read sequence.
- [ ] Human manual chapters declare human-only metadata such as `audience: human`, `language: ko`, `llm_read_policy: never_auto_read`, and `default_context: false`, unless an existing local schema requires equivalent fields.
- [ ] Human-only docs remain Korean unless quoted source text requires otherwise.
- [ ] No command documentation is lost: command-heavy sections link to `reference/commands/COMMAND_TAXONOMY.md`, command examples remain covered by the docs command audit, and removed duplicated text is replaced by chapter or taxonomy links.
- [ ] README, START_HERE, and operator manual navigation do not point readers to stale manual locations.
- [ ] Docs checks and tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Choose split model | `HARNESS_MANUAL.md` role is explicit | doc review |
| T2 | Create chapter files | chapter map exists under `reference/manuals/human/` | doc review |
| T3 | Move/summarize manual sections | chapter links replace duplication and `HARNESS_MANUAL.md` remains an index | docs review |
| T4 | Refresh navigation | README, START_HERE, and operator manual pointers target the split manual structure | docs review |
| T5 | Preserve command links | commands chapter links taxonomy and command references remain auditable | docs command audit |
| T6 | Add chapter/read-policy tests | missing chapters or default-read leakage fail | targeted test in `.harness/test/template-health-docs.test.js` or an equivalent focused test |
| T7 | Verify | docs/tests pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-011` and route validation passes.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm run harness:payload-boundary
npm run harness:doc-policy
npm run harness:docs-commands -- audit
npm test
```

## 9. Security considerations

- Standard risk, but manual wording must not weaken approval, security, evidence, or release gates.
- Human-only Korean documentation should not become default AI context.

## 10. Compound learning target

Capture a reusable pattern for maintaining large human manuals without expanding default AI load order.
