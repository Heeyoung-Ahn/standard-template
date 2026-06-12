# SH-V28-REFAC-018 Clean Payload Runtime-State Remediation

**Date:** 2026-06-12  
**Packet:** `SH-V28-REFAC-018`  
**Decision:** block  
**Scope:** remove only the approved ignored SQLite runtime-state files from the reusable `standard-harness` payload working tree.

## Summary

SH-018 removed the known clean-payload blocker from `final-artifacts/standard-harness` and verified that the packet-required clean-starter smoke commands did not regenerate the approved SQLite runtime-state paths.

Additional completion verification found a material recurrence risk: `npm test` regenerated `.harness/operating_state.sqlite`, causing `npm run harness:payload-boundary` to fail with forbidden path count `1`. The same approved exact-path cleanup command restored clean payload state afterward, but SH-018 cannot fix the recurrence cause because payload runtime/test behavior changes are outside this packet.

This report does not approve release, package/export, deployment, final readiness, starter initialization, compatibility deletion, approval-state mutation, or payload code changes.

## Pre-Cleanup Inventory

Run from `C:\20_GitHub\standard-harness`:

```powershell
git status --short --ignored final-artifacts/standard-harness/.harness/operating_state.sqlite final-artifacts/standard-harness/.harness/operating_state.sqlite-shm final-artifacts/standard-harness/.harness/operating_state.sqlite-wal
```

Result:

```text
!! final-artifacts/standard-harness/.harness/operating_state.sqlite
```

Existence checks:

```text
operating_state.sqlite: True
operating_state.sqlite-shm: False
operating_state.sqlite-wal: False
```

`Get-Item -LiteralPath` found:

```text
C:\20_GitHub\standard-harness\final-artifacts\standard-harness\.harness\operating_state.sqlite
Length: 253952
```

Tracked payload diff before cleanup:

```powershell
git diff --name-only -- final-artifacts/standard-harness
```

Result: no output.

Route validation:

```powershell
py tools\harness_cli.py validate --for-route execute
```

Result:

```json
{
  "route": "execute",
  "summary": {
    "errors": 0,
    "warnings": 0,
    "info": 0
  },
  "issues": []
}
```

## Guard Decision

Guard command:

```powershell
py tools\harness_cli.py guard --command "Remove-Item -LiteralPath 'final-artifacts/standard-harness/.harness/operating_state.sqlite','final-artifacts/standard-harness/.harness/operating_state.sqlite-shm','final-artifacts/standard-harness/.harness/operating_state.sqlite-wal' -Force -ErrorAction SilentlyContinue"
```

Result:

```json
{
  "decision": "allow",
  "findings": []
}
```

## Remediation Action

Deletion command:

```powershell
Remove-Item -LiteralPath 'final-artifacts/standard-harness/.harness/operating_state.sqlite','final-artifacts/standard-harness/.harness/operating_state.sqlite-shm','final-artifacts/standard-harness/.harness/operating_state.sqlite-wal' -Force -ErrorAction SilentlyContinue
```

Command exit code: `1`.

Disposition: the nonzero exit was caused by absent sidecar targets in the exact approved path list. No wildcard deletion, recursive deletion, broad cleanup, or second cleanup loop was run.

## Post-Cleanup Inventory

Existence checks:

```text
operating_state.sqlite: False
operating_state.sqlite-shm: False
operating_state.sqlite-wal: False
```

Ignored status for approved paths:

```powershell
git status --short --ignored final-artifacts/standard-harness/.harness/operating_state.sqlite final-artifacts/standard-harness/.harness/operating_state.sqlite-shm final-artifacts/standard-harness/.harness/operating_state.sqlite-wal
```

Result: no output.

Tracked payload diff after cleanup:

```powershell
git diff --name-only -- final-artifacts/standard-harness
```

Result: no output.

## Verification

Initial payload boundary after cleanup:

```powershell
npm run harness:payload-boundary
```

Result:

```json
{
  "ok": true,
  "mode": "clean-payload",
  "forbiddenPathCount": 0,
  "findings": []
}
```

Clean-starter validation:

```powershell
npm run harness:validate
```

Result: expected clean-starter hold, exit `1`.

```json
{
  "ok": false,
  "structuralReady": false,
  "cutoverReady": false,
  "findings": [
    {
      "code": "starter_bootstrap_pending",
      "severity": "error"
    }
  ]
}
```

Validation report:

```powershell
npm run harness:validation-report
```

Result: expected clean-starter hold, exit `1`.

```json
{
  "ok": false,
  "command": "validation-report",
  "markdownPath": null,
  "jsonPath": null,
  "report": {
    "gateDecision": "hold",
    "writeMode": "read-only-bootstrap-pending"
  }
}
```

Final post-validation recurrence check:

```text
operating_state.sqlite: False
operating_state.sqlite-shm: False
operating_state.sqlite-wal: False
```

Final tracked payload diff:

```powershell
git diff --name-only -- final-artifacts/standard-harness
```

Result: no output.

Final ignored status for approved paths:

```powershell
git status --short --ignored final-artifacts/standard-harness/.harness/operating_state.sqlite final-artifacts/standard-harness/.harness/operating_state.sqlite-shm final-artifacts/standard-harness/.harness/operating_state.sqlite-wal
```

Result: no output.

Final payload boundary:

```powershell
npm run harness:payload-boundary
```

Result:

```json
{
  "ok": true,
  "mode": "clean-payload",
  "forbiddenPathCount": 0,
  "findings": []
}
```

## Additional Completion Verification

Payload test suite:

```powershell
npm test
```

Result:

```text
tests 369
pass 369
fail 0
duration_ms 11368.7403
```

Post-test recurrence check:

```text
operating_state.sqlite: True
operating_state.sqlite-shm: False
operating_state.sqlite-wal: False
```

Post-test payload boundary:

```powershell
npm run harness:payload-boundary
```

Result:

```json
{
  "ok": false,
  "mode": "clean-payload",
  "forbiddenPathCount": 1,
  "findings": [
    {
      "severity": "block",
      "path": ".harness/operating_state.sqlite",
      "reason": "Generated runtime state must not be prebuilt into the reusable standard-harness payload."
    }
  ]
}
```

Disposition:

- The post-test regenerated file was removed using the same exact approved `Remove-Item -LiteralPath` cleanup command after a second guard decision of `allow`.
- Final restored-state recurrence check showed all three approved SQLite runtime-state paths absent.
- Final restored-state `npm run harness:payload-boundary` passed with `ok: true` and forbidden path count `0`.
- The recurrence cause is not fixed by SH-018 and must be routed to a follow-up packet.

## Security Note

- No secrets, dependency changes, deployment actions, release actions, package/export/archive actions, approval-state mutations, compatibility deletions, starter initialization, payload code edits, or payload documentation edits were introduced.
- The only attempted deletion targets were the three exact approved SQLite runtime-state paths.
- No wildcard deletion or recursive deletion was used.
- No generated SQLite runtime-state path was regenerated by `harness:validate` or `harness:validation-report`.
- `npm test` did regenerate `.harness/operating_state.sqlite`; this is a material follow-up blocker for final readiness because routine verification can recreate forbidden clean-payload runtime state.

## Residual Risk

- SH-018 proves the known ignored runtime-state blocker is absent after the specified smoke checks and after final restored-state cleanup. It does not prove package/export/archive readiness.
- `npm test` currently regenerates runtime state in the reusable payload when run from the payload root. This must be fixed or explicitly bounded before final release readiness can be claimed.

## Follow-Up Routing

Proposed follow-up: `SH-V28-REFAC-019-test-suite-runtime-state-regeneration-boundary`.

Required scope:

- Determine which test or pretest path opens/writes `.harness/operating_state.sqlite` in the clean reusable payload.
- Prevent routine verification from leaving forbidden generated runtime state in `final-artifacts/standard-harness`.
- Preserve the existing `npm test` pass behavior and `harness:payload-boundary` forbidden-state guard.
- Re-run `npm test` followed immediately by `npm run harness:payload-boundary`.
