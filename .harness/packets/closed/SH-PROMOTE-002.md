---
packet_id: SH-PROMOTE-002
packet_type: work
title: 'Promotion Export Command'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-13T14:27:52Z
source_refs: ['.harness/packets/closed/SH-PROMOTE-001.md', 'User objective: implement five SH-PROMOTE packets for clean starter regeneration', 'final-artifacts/standard-harness payload boundary']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-PROMOTE-002

**Title:** Promotion Export Command  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-13

## 1. Objective

Add the payload `harness:promote-starter` export command so a future product project can recreate a clean starter candidate in a separate target directory from reusable harness/starter files only.

## 2. Source trace

- Source refs: ['.harness/packets/closed/SH-PROMOTE-001.md', 'User objective: implement five SH-PROMOTE packets for clean starter regeneration', 'final-artifacts/standard-harness payload boundary']
- User approval source: 2026-06-13 user objective: "5개의 패킷을 하나 하나 열어서 clean starter 재생성 기능을 구현해 주세요."
- Related decisions:
  - The command runs from a future product project that was originally created from `standard-harness`.
  - The command must not clean or mutate the source product project.
  - The command must create/recreate starter scaffolding in a separate `--to` target.
- Prior solution memories checked:
  - `.harness/packets/closed/SH-PROMOTE-001.md`
  - `.harness/memory/solutions/20260613-103400-packaging-smoke-must-not-become-release-authority.md`

## 3. Scope included

- Add `harness:promote-starter` package script in the payload.
- Add CLI dispatch through `harness-cli.js`.
- Add dry-run promotion planning output.
- Add export implementation for include paths from the boundary contract.
- Recreate clean starter placeholders and empty runtime directories.
- Block unsafe target paths.
- Preserve no-source-mutation behavior.

## 4. Scope excluded

- Contamination audit lanes beyond basic exclude enforcement.
- Fresh starter verification command execution.
- Release, publish, deployment, or approval mutation.
- Destructive cleanup of a source product project.
- Copying root operating harness files into the payload.

## 5. Acceptance criteria

- [ ] `npm run harness:promote-starter -- --dry-run --to <path>` returns planned include/exclude/review output without writing the target.
- [ ] `npm run harness:promote-starter -- --to <path>` writes a clean starter candidate to a safe target.
- [ ] Export uses allowlist classification and skips excluded contamination.
- [ ] Target safety blocks missing `--to`, source root, and non-empty target without `--force`.
- [ ] Export recreates starter placeholders for runtime directories without generated state.
- [ ] Source project is not mutated.
- [ ] CLI output keeps no-authority fields explicit.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Add RED export command tests | Tests fail because command/export functions do not exist | `node --test .harness/test/promote-starter.test.js` fails |
| T2 | Implement planner/dry-run | Dry-run reports include/exclude/review without writes | Targeted test passes |
| T3 | Implement safe export | Safe target gets clean starter candidate | Targeted test passes |
| T4 | Wire CLI and package script | `harness:promote-starter` is callable | CLI smoke |
| T5 | Run packet verification | Targeted tests pass | Verification commands in closeout |

## 7. Approval boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence. The user objective quoted above explicitly instructs implementation of the five promotion packets; this packet records that approval only for `SH-PROMOTE-002`.

Non-authority examples:

- rough agreement,
- generated summaries,
- handoff text,
- prior planning discussion without a direct approval phrase.

## 8. Verification plan

- Root execute validation: `python tools\harness_cli.py validate --for-route execute`.
- Targeted RED/GREEN test: from `final-artifacts\standard-harness`, run `node --test .harness/test/promote-starter.test.js`.
- CLI smoke: from `final-artifacts\standard-harness`, run `npm.cmd run harness:promote-starter -- --dry-run --to <temp-path>`.

## 9. Security considerations

- Data/auth/secrets/deployment impact: guarded because the command copies files and must avoid secrets/session/runtime contamination.
- Required security review: packet-bound review before closeout.
- Rollback or safe recovery: revert promotion command/module/package script changes and rerun targeted tests.

## 10. Compound learning target

Capture reusable learning when this work reveals a repeatable cause, fix, prevention, or review pattern.

## 11. Closeout Evidence

Closed: 2026-06-13 KST

### Implemented

- Added payload export command module at `final-artifacts/standard-harness/.harness/runtime/state/promote-starter.js`.
- Wired `promote-starter` into `cli-dispatch-table.js` and `harness-cli.js`.
- Added package script `harness:promote-starter`.
- Added dry-run planning, target safety, allowlist export, package script merge, clean runtime placeholders, and no-source-mutation behavior.

### TDD Evidence

- RED: `node --test .harness/test/promote-starter.test.js` failed with `ERR_MODULE_NOT_FOUND` for missing `promote-starter.js`.
- GREEN: `node --test .harness/test/promote-starter.test.js` passed with 8 tests.

### Verification Evidence

- `python tools\harness_cli.py validate --for-route execute` passed.
- `node --test .harness/test/promote-starter.test.js` passed.
- `npm.cmd run harness:promote-starter -- --dry-run --to C:\tmp\standard-harness-promote-smoke` passed.

### Security Evidence

- Security review: `.harness/reports/security/SECURITY_REVIEW_20260613-143032.md`.
- Decision: `review`.
- Findings are existing payload test fixtures:
  - `final-artifacts\standard-harness\.harness\test\dev05-tooling.test.js:576`
  - `final-artifacts\standard-harness\.harness\test\v2-2-hardening.test.js:77`
- No command guard findings were reported.


## Approval Evidence

- 2026-06-13T14:27:59Z: 2026-06-13 user objective: 5개의 패킷을 하나 하나 열어서 clean starter 재생성 기능을 구현해 주세요.
