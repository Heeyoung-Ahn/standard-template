---
packet_id: SH-V28-REFAC-019
packet_type: work
title: 'Test suite runtime-state regeneration boundary'
risk_mode: guarded
route: plan
status: draft
approval_status: not_approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#Additional-Completion-Verification', '.harness/reports/refactoring/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#Follow-Up-Routing', '.harness/packets/closed/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#12-Closeout-evidence']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-019

**Title:** Test suite runtime-state regeneration boundary  
**Risk Mode:** guarded  
**Route:** plan  
**Status:** Draft  
**Approval Status:** Not approved  
**Created:** 2026-06-12

## 1. Objective

Prevent routine payload verification from leaving forbidden generated runtime state in the reusable `standard-harness` payload.

SH-018 proved that the known ignored runtime-state file can be removed and that `harness:validate` / `harness:validation-report` do not regenerate it. Additional completion verification found that `npm test` regenerates `final-artifacts/standard-harness/.harness/operating_state.sqlite`, causing a subsequent `npm run harness:payload-boundary` to block.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#Additional-Completion-Verification`, `.harness/reports/refactoring/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#Follow-Up-Routing`, `.harness/packets/closed/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#12-Closeout-evidence`.
- User approval source: pending explicit approval of `WORK_PACKET SH-V28-REFAC-019`.
- Related decisions: `SH-V28-REFAC-018` is closed with `block` because `npm test` can regenerate forbidden clean-payload runtime state.

## 3. Scope included

- Identify which `npm test` pretest, test, helper, fixture, or runtime path creates `.harness/operating_state.sqlite` in the clean reusable payload.
- Change the minimum necessary runtime/test behavior so routine verification does not leave forbidden generated runtime state in `final-artifacts/standard-harness`.
- Preserve existing test semantics and the payload-boundary guard that blocks prebuilt runtime state.
- Update focused tests if needed to prove the recurrence is fixed.
- Produce closeout evidence showing `npm test` followed immediately by `npm run harness:payload-boundary` passes.

## 4. Scope excluded

- No `npm run harness:init` against `final-artifacts/standard-harness`.
- No release, publication, deployment, package/export/archive creation, or approval-state mutation.
- No compatibility command deletion.
- No weakening or disabling `npm run harness:payload-boundary`.
- No broad cleanup of generated files as a substitute for fixing or bounding the recurrence source.
- No final release-readiness claim.

## 5. Acceptance criteria

- [ ] The specific path that creates `.harness/operating_state.sqlite` during `npm test` is identified and documented.
- [ ] `npm test` passes.
- [ ] Immediately after `npm test`, all three SQLite runtime-state paths are absent: `.harness/operating_state.sqlite`, `.harness/operating_state.sqlite-shm`, `.harness/operating_state.sqlite-wal`.
- [ ] Immediately after `npm test`, `npm run harness:payload-boundary` passes with `ok: true` and forbidden path count `0`.
- [ ] `npm run harness:validate` and `npm run harness:validation-report` continue to return the expected clean-starter bootstrap holds without report writes.
- [ ] No tracked payload files outside the narrow recurrence fix and focused test/doc evidence change are modified.
- [ ] Security note confirms no secrets, dependency changes, release/deploy actions, starter initialization, approval-state mutation, compatibility deletion, or boundary weakening.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Reproduce recurrence | `npm test` creates SQLite and `payload-boundary` blocks before the fix | `npm test`, `Test-Path`, `npm run harness:payload-boundary` |
| T2 | Trace creation source | exact test/helper/runtime path identified | targeted `rg`, focused instrumentation if needed |
| T3 | Apply narrow recurrence fix | routine test verification no longer leaves clean-payload runtime state | focused code/test review |
| T4 | Verify no guard weakening | payload-boundary still blocks fixture/prebuilt runtime state | existing boundary tests |
| T5 | Run full verification | `npm test` then final payload-boundary passes | verification matrix |
| T6 | Write closeout evidence | recurrence source, fix, verification, and residual risk recorded | report review |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-019` and route validation passes.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

If `python` is unavailable on a Windows host, use the Windows launcher equivalent: `py tools\harness_cli.py validate --for-route execute`.

Execution is blocked unless validation passes and any route ambiguity is resolved.

Approval of `WORK_PACKET SH-V28-REFAC-019` authorizes only the minimum necessary payload runtime/test/doc evidence changes required to prevent `npm test` from leaving forbidden generated runtime state. It does not authorize release approval, publication, deployment, package/export/archive creation, starter initialization, compatibility deletion, approval-state mutation, or payload-boundary weakening.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```powershell
npm test
Test-Path -LiteralPath .harness/operating_state.sqlite
Test-Path -LiteralPath .harness/operating_state.sqlite-shm
Test-Path -LiteralPath .harness/operating_state.sqlite-wal
npm run harness:payload-boundary
npm run harness:validate
npm run harness:validation-report
```

Run from `C:\20_GitHub\standard-harness`:

```powershell
git diff --name-only -- final-artifacts/standard-harness
py tools\harness_cli.py validate
```

Expected results:

- `npm test` passes.
- All three SQLite runtime-state paths remain absent immediately after `npm test`.
- `harness:payload-boundary` passes immediately after `npm test`.
- `harness:validate` and `harness:validation-report` remain expected clean-starter holds without generated report writes.
- Root validation remains clean.

## 9. Security considerations

- Guarded because this packet touches runtime/test behavior around generated state.
- Do not hide runtime state by weakening boundary checks or ignoring additional paths.
- Do not replace the fix with an unbounded cleanup command.
- Do not run starter initialization against the reusable clean payload.

## 10. Compound learning target

Capture a reusable pattern for verification commands that must not leave generated runtime state in clean starter payloads.
