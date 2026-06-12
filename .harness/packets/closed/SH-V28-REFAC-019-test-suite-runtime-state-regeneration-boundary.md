---
packet_id: SH-V28-REFAC-019
packet_type: work
title: 'Test suite runtime-state regeneration boundary'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#Additional-Completion-Verification', '.harness/reports/refactoring/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#Follow-Up-Routing', '.harness/packets/closed/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#12-Closeout-evidence']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-019

**Title:** Test suite runtime-state regeneration boundary  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved  
**Created:** 2026-06-12

## 1. Objective

Prevent routine payload verification from leaving forbidden generated runtime state in the reusable `standard-harness` payload.

SH-018 proved that the known ignored runtime-state file can be removed and that `harness:validate` / `harness:validation-report` do not regenerate it. Additional completion verification found that `npm test` regenerates `final-artifacts/standard-harness/.harness/operating_state.sqlite`, causing a subsequent `npm run harness:payload-boundary` to block.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#Additional-Completion-Verification`, `.harness/reports/refactoring/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#Follow-Up-Routing`, `.harness/packets/closed/SH-V28-REFAC-018-clean-payload-runtime-state-remediation.md#12-Closeout-evidence`.
- User approval source: User said, "SH-019 패킷을 승인합니다. 구현을 진행하세요."
- Related decisions: `SH-V28-REFAC-018` is closed with `block` because `npm test` can regenerate forbidden clean-payload runtime state.

## 3. Scope included

- Identify which `npm test` pretest, test, helper, fixture, or runtime path creates `.harness/operating_state.sqlite` in the clean reusable payload.
- Change the minimum necessary payload test/runtime behavior so routine verification does not leave forbidden generated runtime state in `final-artifacts/standard-harness`; prefer test isolation or test-owned teardown over production runtime behavior changes, and preserve initialized-user runtime semantics.
- Preserve existing test semantics and the payload-boundary guard that blocks prebuilt runtime state.
- Update focused tests if needed to prove the recurrence is fixed.
- Update focused runtime/test documentation only if needed to clarify the clean-payload verification contract.
- Produce closeout evidence showing `npm test` followed immediately by `npm run harness:payload-boundary` passes.

## 4. Scope excluded

- No `npm run harness:init` against `final-artifacts/standard-harness`.
- No release, publication, deployment, package/export/archive creation, or approval-state mutation.
- No compatibility command deletion.
- No weakening or disabling `npm run harness:payload-boundary`.
- No broad cleanup of generated files as a substitute for fixing or bounding the recurrence source.
- No deletion of generated runtime state as the final fix unless it is narrowly scoped to test fixture teardown and proven not to mask real clean-payload blockers.
- No global `.gitignore` broadening for runtime-state artifacts as a substitute for boundary correctness.
- No root operating-harness code, tests, rules, state, package files, or tooling changes are authorized, except writing the SH-019 closeout evidence report if implementation is later approved.
- No final release-readiness claim.

## 5. Acceptance criteria

- [ ] The specific path that creates `.harness/operating_state.sqlite` during `npm test` is identified and documented.
- [ ] `npm test` passes.
- [ ] Immediately after `npm test`, all three SQLite runtime-state paths are absent: `.harness/operating_state.sqlite`, `.harness/operating_state.sqlite-shm`, `.harness/operating_state.sqlite-wal`.
- [ ] Immediately after `npm test`, `npm run harness:payload-boundary` passes with `ok: true` and forbidden path count `0`.
- [ ] `npm run harness:validate` and `npm run harness:validation-report` continue to return the expected clean-starter bootstrap holds without report writes.
- [ ] The payload-boundary test that blocks prebuilt runtime state still passes.
- [ ] Any cleanup introduced for tests is scoped to test-owned temporary or generated artifacts and cannot delete source, docs, schemas, package files, compatibility material, or arbitrary `.harness` content.
- [ ] No tracked payload files outside the narrow recurrence fix and focused test/doc evidence change are modified.
- [ ] Root repository changes are limited to the SH-019 evidence report and any separately approved packet-lifecycle record; no root harness code, tests, tools, rules, or state files are changed.
- [ ] Security note confirms no secrets, dependency changes, release/deploy actions, starter initialization, approval-state mutation, compatibility deletion, or boundary weakening.
- [ ] Closeout report records reproduction evidence, traced creation path, selected fix, rejected alternatives, final verification, residual risk, and explicit non-approval of release/package/export/final readiness.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Reproduce recurrence from a clean payload | `npm test` creates SQLite and `payload-boundary` blocks before the fix | exact command transcript |
| T2 | Trace creation source | narrowest reproducible writer identified by npm lifecycle stage, test file, and test name or helper/runtime function where applicable | targeted searches and focused command isolation |
| T3 | Choose narrow remediation strategy | selected fix does not weaken payload-boundary or mask runtime state | alternatives recorded |
| T4 | Apply recurrence fix | routine test verification no longer leaves clean-payload runtime state | focused code/test review |
| T5 | Verify no guard weakening | payload-boundary still blocks fixture/prebuilt runtime state | existing boundary tests |
| T6 | Run full verification | `npm test` then final payload-boundary passes | verification matrix |
| T7 | Write closeout evidence | recurrence source, fix, verification, and residual risk recorded | report review |

### 6.1 Investigation checklist

Start from a clean payload state:

```powershell
Test-Path -LiteralPath .harness/operating_state.sqlite
Test-Path -LiteralPath .harness/operating_state.sqlite-shm
Test-Path -LiteralPath .harness/operating_state.sqlite-wal
npm run harness:payload-boundary
```

The initial clean-state checks must all return `False`. If any return `True`, do not run `npm test` yet. Either stop and report that reproduction preconditions are not met, or perform only guard-approved exact-path diagnostic cleanup of the three SQLite runtime-state files, then repeat the clean-state checks.

Then reproduce:

```powershell
npm test
Test-Path -LiteralPath .harness/operating_state.sqlite
npm run harness:payload-boundary
```

Trace candidate writers from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```powershell
rg -n "operating_state|sqlite|open.*state|stateStore|create.*state|ensure.*state|bootstrap" .harness/runtime .harness/test package.json
```

Before each isolated stage, assert all three SQLite runtime-state paths are absent. After each stage, check all three paths immediately. If any path appears, stop that stage and record that stage as the creation source before running additional commands. Any diagnostic cleanup between stages must use the guard-approved exact `-LiteralPath` deletion for only the three SQLite paths and must be recorded as diagnostic cleanup, not as the fix.

If the broad trace is inconclusive, isolate npm lifecycle stages in this order:

```powershell
npm run pretest
Test-Path -LiteralPath .harness/operating_state.sqlite
Test-Path -LiteralPath .harness/operating_state.sqlite-shm
Test-Path -LiteralPath .harness/operating_state.sqlite-wal

npm run harness:skills-check
Test-Path -LiteralPath .harness/operating_state.sqlite
Test-Path -LiteralPath .harness/operating_state.sqlite-shm
Test-Path -LiteralPath .harness/operating_state.sqlite-wal

node --test .harness/test/*.test.js
Test-Path -LiteralPath .harness/operating_state.sqlite
Test-Path -LiteralPath .harness/operating_state.sqlite-shm
Test-Path -LiteralPath .harness/operating_state.sqlite-wal
```

Run `npm run harness:skills-check` separately only if `npm run pretest` creates state and finer attribution is needed.

If individual test isolation is needed, list test files and run likely state-related files one at a time:

```powershell
Get-ChildItem .harness/test -Filter "*.test.js" | Select-Object Name
node --test .harness/test/<specific-file>.test.js
Test-Path -LiteralPath .harness/operating_state.sqlite
Test-Path -LiteralPath .harness/operating_state.sqlite-shm
Test-Path -LiteralPath .harness/operating_state.sqlite-wal
```

If a test file contains multiple state-store tests, use `node --test --test-name-pattern "<pattern>" .harness/test/<specific-file>.test.js` or temporary non-payload diagnostic instrumentation that is removed before closeout.

Any test fixture teardown must delete only paths resolved under a test-created temp root, verified with `path.resolve(target).startsWith(path.resolve(tempRoot) + path.sep)`, except for the separately guard-approved diagnostic deletion of the three payload-root SQLite runtime-state files. Teardown must not remove the payload `.harness` directory or arbitrary `.harness` children.

Do not add broad instrumentation that writes artifacts into the reusable payload unless it is removed before closeout.

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-019` and route validation passes.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

If `python` is unavailable on a Windows host, use the Windows launcher equivalent: `py tools\harness_cli.py validate --for-route execute`.

Execution is blocked unless validation passes and any route ambiguity is resolved.

Approval of `WORK_PACKET SH-V28-REFAC-019` authorizes only the minimum necessary payload runtime/test/doc evidence changes required to prevent `npm test` from leaving forbidden generated runtime state. It does not authorize release approval, publication, deployment, package/export/archive creation, starter initialization, compatibility deletion, approval-state mutation, or payload-boundary weakening.

## 8. Stop rules

Stop and return to the user if route validation fails, the recurrence source cannot be identified, the only available fix would weaken `harness:payload-boundary`, the fix requires `npm run harness:init`, deletion outside test-owned temporary/generated artifacts would be needed, guard review blocks a proposed deletion, any compatibility command deletion is required, any secret/dependency/deploy/release surface appears, `npm test` cannot be kept passing, or final `npm test` followed by `npm run harness:payload-boundary` still fails.

## 9. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```powershell
npm test
Test-Path -LiteralPath .harness/operating_state.sqlite
Test-Path -LiteralPath .harness/operating_state.sqlite-shm
Test-Path -LiteralPath .harness/operating_state.sqlite-wal
npm run harness:payload-boundary
npm run harness:validate
npm run harness:validation-report
Test-Path -LiteralPath .harness/operating_state.sqlite
Test-Path -LiteralPath .harness/operating_state.sqlite-shm
Test-Path -LiteralPath .harness/operating_state.sqlite-wal
npm run harness:payload-boundary
npm test
Test-Path -LiteralPath .harness/operating_state.sqlite
Test-Path -LiteralPath .harness/operating_state.sqlite-shm
Test-Path -LiteralPath .harness/operating_state.sqlite-wal
npm run harness:payload-boundary
```

Run from `C:\20_GitHub\standard-harness`:

```powershell
git diff --name-only -- final-artifacts/standard-harness
git status --short --ignored final-artifacts/standard-harness/.harness/operating_state.sqlite final-artifacts/standard-harness/.harness/operating_state.sqlite-shm final-artifacts/standard-harness/.harness/operating_state.sqlite-wal
py tools\harness_cli.py validate
git status --short
```

Expected results:

- `npm test` passes.
- All three SQLite runtime-state paths remain absent immediately after `npm test`.
- `harness:payload-boundary` passes immediately after `npm test`.
- `harness:validate` and `harness:validation-report` remain expected clean-starter holds without generated report writes.
- A second `npm test` followed by `harness:payload-boundary` also passes, proving the fix is stable across repeated verification.
- Root validation remains clean.

## 10. Security considerations

- Guarded because this packet touches runtime/test behavior around generated state.
- Do not hide runtime state by weakening boundary checks or ignoring additional paths.
- Do not replace the fix with an unbounded cleanup command.
- Do not run starter initialization against the reusable clean payload.
- If a deletion command is proposed during implementation, run `python tools/harness_cli.py guard --command "<exact command>"` or `py tools\harness_cli.py guard --command "<exact command>"` before executing it, and stop if the guard blocks.
- Any deletion must use exact `-LiteralPath` targets and must not use wildcard or recursive deletion unless a separate explicit approval is obtained.

## 11. Closeout evidence requirements

Write `.harness/reports/refactoring/SH-V28-REFAC-019-test-suite-runtime-state-regeneration-boundary.md` with:

- initial reproduction transcript,
- creation-source trace,
- changed files and rationale,
- rejected alternatives,
- security note,
- final verification transcript,
- command exit codes, including expected nonzero clean-starter holds for `harness:validate` and `harness:validation-report`,
- `git status --short --ignored` evidence for the three SQLite runtime-state paths after final verification,
- final `git diff --name-only -- final-artifacts/standard-harness` and root `git status --short` evidence,
- explicit disposition of whether final-state cleanup, broad after-test cleanup, `.gitignore` broadening, and payload-boundary weakening were considered and rejected or bounded, with the reason each does not satisfy the clean-payload contract,
- residual risks,
- explicit statement that SH-019 does not approve release, package/export, deployment, final readiness, starter initialization, approval-state mutation, compatibility deletion, or payload-boundary weakening.

Do not mutate approval status or close/archive this packet under SH-019 implementation authority. After the closeout report exists and verification is satisfied, return to the user/operator with a recommended close or block decision. Any packet status or approval-state mutation requires separate explicit operator approval.

## 12. Compound learning target

Capture a reusable pattern for verification commands that must not leave generated runtime state in clean starter payloads.

## 13. Closeout evidence

Closed: 2026-06-12  
Closeout decision: pass

Report:

- `.harness/reports/refactoring/SH-V28-REFAC-019-test-suite-runtime-state-regeneration-boundary.md`

Root cause:

- `preflight-boundary.test.js` test `packet-preflight and validation-report CLI contracts keep headings and trailing JSON` ran CLI commands from the reusable payload root.
- The `validation-report` command returned the expected bootstrap hold but created `.harness/operating_state.sqlite` in the clean payload.

Fix:

- The CLI contract test now runs against a test-owned copied starter temp root created with `seedStarterRepo()`.
- The test asserts that the reusable payload root does not contain `.harness/operating_state.sqlite` after the CLI contract check.
- No production runtime behavior, payload-boundary logic, dependency, release, package/export, deployment, starter initialization, compatibility surface, or root operating-harness code was changed.

Verification results:

- Focused test-name run: pass, 1/1.
- `node --test .harness/test/preflight-boundary.test.js`: pass, 7/7.
- First `npm test`: pass, 369/369.
- Immediate post-test SQLite state: all three approved runtime-state paths absent.
- Immediate post-test `npm run harness:payload-boundary`: pass, `ok: true`, forbidden path count 0.
- `npm run harness:validate`: expected clean-starter hold, `starter_bootstrap_pending`, exit 1.
- `npm run harness:validation-report`: expected clean-starter hold, `writeMode: read-only-bootstrap-pending`, null report paths, exit 1.
- Post-validate/report SQLite state: all three approved runtime-state paths absent.
- Post-validate/report `npm run harness:payload-boundary`: pass, `ok: true`, forbidden path count 0.
- Second `npm test`: pass, 369/369.
- Final SQLite state: all three approved runtime-state paths absent.
- Final `npm run harness:payload-boundary`: pass, `ok: true`, forbidden path count 0.
- `py tools\harness_cli.py validate`: pass, 0 errors / 0 warnings / 0 info.

Authority boundary:

- SH-019 did not approve release, package/export, deployment, final readiness, starter initialization, approval-state mutation beyond this explicit closeout, compatibility deletion, or payload-boundary weakening.
