---
packet_id: SH-V28-REFAC-006
packet_type: work
title: 'Command surface taxonomy and compatibility policy'
risk_mode: standard
route: execute
status: closed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F2', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-2', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#6-packet-sh-v28-refac-006']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-006

**Title:** Command surface taxonomy and compatibility policy  
**Risk Mode:** standard  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-12

## 1. Objective

Make the standard-harness command surface understandable by classifying commands into concrete operator groups: core starter lifecycle, Codex workflow, evidence/review, security/risk gates, learning/operator diagnostics, compatibility namespaces, and maintenance/internal. Do this without removing or renaming existing scripts.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F2`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-2`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#6-packet-sh-v28-refac-006`.
- User approval source: 2026-06-12T02:14:35Z explicit approval of `WORK_PACKET SH-V28-REFAC-006`.
- Related decisions: compatibility commands such as `harness:v23` through `harness:v28` must remain until a separate approved deprecation packet.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Create `final-artifacts/standard-harness/reference/commands/COMMAND_TAXONOMY.md`.
- Create `final-artifacts/standard-harness/reference/commands/COMPATIBILITY_COMMAND_POLICY.md`.
- Classify every script in `final-artifacts/standard-harness/package.json` exactly once.
- Update README, START_HERE, operator quickstart, and human manual command pointers.
- Add or update tests that require command taxonomy coverage.

## 4. Scope excluded

- No script deletion.
- No command behavior changes.
- No compatibility namespace deprecation.
- No CLI entrypoint split; that belongs to `SH-V28-REFAC-007`.

## 5. Acceptance criteria

- [x] Every `package.json` script is classified once into one of these groups: core starter lifecycle, Codex workflow, evidence/review, security/risk gates, learning/operator diagnostics, compatibility namespaces, maintenance/internal.
- [x] No script is removed or renamed.
- [x] Compatibility commands are labeled as compatibility wrappers, not stale product identity.
- [x] Operator-facing docs show a minimal first-run command path before advanced commands.
- [x] Documentation command inventory still passes.
- [x] Payload tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Create command taxonomy document | required command groups exist and cover all scripts | taxonomy review |
| T2 | Create compatibility command policy | `harness:v23` through `harness:v28` lifecycle is explicit | policy review |
| T3 | Update operator-facing docs | README/START_HERE/operator docs point to taxonomy | docs review |
| T4 | Add taxonomy tests | missing classification fails tests | targeted test |
| T5 | Verify | docs and tests pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-006` and route validation passes.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm run harness:docs-commands -- audit
npm run harness:doc-policy
npm test
```

## 9. Security considerations

- This packet is standard risk because it changes docs and tests only.
- Do not weaken command compatibility, approval, security, or evidence gates through taxonomy wording.
- Do not remove, hide, or deprecate commands in this packet.

## 10. Compound learning target

Capture a reusable command taxonomy pattern that separates product identity from compatibility namespaces.


## Approval Evidence

- 2026-06-12T02:14:35Z: User said: WORK_PACKET SH-V28-REFAC-006 구현을 승인합니다.

## Closeout Evidence

- Created `final-artifacts/standard-harness/reference/commands/COMMAND_TAXONOMY.md`.
- Created `final-artifacts/standard-harness/reference/commands/COMPATIBILITY_COMMAND_POLICY.md`.
- Updated README, START_HERE, operator quickstart, and human manual pointers to the command taxonomy and compatibility policy.
- Added targeted coverage in `final-artifacts/standard-harness/.harness/test/template-health-docs.test.js` to require every `package.json` script to be classified exactly once.

## Verification Evidence

- `node --test .harness/test/template-health-docs.test.js` from `final-artifacts/standard-harness`: pass, 21/21 tests.
- `npm run harness:docs-commands -- audit` from `final-artifacts/standard-harness`: pass, 39 docs, 265 documented commands, 0 diagnostics.
- `npm run harness:doc-policy` from `final-artifacts/standard-harness`: pass, 0 errors, 0 warnings.
- `npm test` from `final-artifacts/standard-harness`: pass, 346/346 tests.
