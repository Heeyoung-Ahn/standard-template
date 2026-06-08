# Standard Harness v2 Release Notes

## Summary

Standard Harness v2 keeps the Standard Harness governance core and adds first-class evidence surfaces inspired by Superpowers, GStack CSO, and Compound Engineering.

## Implemented v2 changes

### P0 runtime hardening

- Added Node.js 24+ pretest guard: `.harness/runtime/state/check-node-version.js`.
- Added read-only empty-store behavior for validation/status-style reads through `createOperatingStateStore({ createIfMissing: false, migrate: false })`.
- Added schema version 3 with explicit migration wrapper and v2 evidence tables.
- Added `structuralReady` while preserving `cutoverReady` as a compatibility alias.
- Changed Active Context generation and validation so missing validation reports are listed as missing generated artifacts instead of forced into `mustReadNext` / `sourceTrace` before the report exists.

### P1 feature gates

- TDD evidence gate from Superpowers:
  - `.harness/runtime/state/tdd-evidence.js`
  - closeout diagnostics for RED/GREEN/REFACTOR evidence and approved exemptions.
- CSO security review gate from GStack:
  - `.harness/runtime/state/security-evidence.js`
  - packet-bound JSON report validation, high/critical finding blocking, file/line evidence requirement, and secret-like redaction checks.
- Parallel batch safety from Superpowers + Compound Engineering:
  - `.harness/runtime/state/parallel-batch.js`
  - file-overlap diagnostics and safe-policy checks.
- Compound learning closeout from Compound Engineering:
  - `.harness/runtime/state/compound-learning.js`
  - `npm run harness:learning` / `node .harness/runtime/state/dev05-cli.js learning` command.

## New packet-template surfaces

The work item packet template now includes:

- `## TDD Evidence Contract`
- `## CSO Security Review`
- `## Parallel Execution Plan`
- `## Compound Learning Closeout`

## Validation status in this build

Because this execution environment uses Node.js 22.16.0 and v2 intentionally requires Node.js 24+, `npm test` is expected to stop at the pretest guard. For code validation in this environment, the direct Node test runner was used:

```bash
node --test .harness/test/*.test.js
```

Result observed while building this package: 232/232 tests passed.

## Known limitations

- v2 evidence gates are implemented as packet-preflight/runtime modules and schema surfaces; they are not yet a full UI or dashboard.
- CSO review validation expects JSON reports and validates binding/evidence quality, but does not perform a full static application security test by itself.
- Parallel execution is guarded through plan validation; actual worktree orchestration must still be performed by the operator/agent workflow.
- Compound learning writes solution notes and indexes them through harness state/artifact metadata, but stale-learning scanning is reserved for a later release.


## v2.1 P2 follow-up

See `V2_1_RELEASE_NOTES.md`. v2.1 implements specialist reviewer selection, stale-learning scanning, automation candidate promotion, cross-tool adapter manifests, plan-as-code checks, and the P2 conductor dashboard. Direct runtime tests observed for this package: 239/239 passed.
