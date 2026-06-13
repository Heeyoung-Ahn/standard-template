# Recovery Diagnostics Must Be Report First

Date: 2026-06-13  
Packet: PVH-FUP-007  
Scope: Payload harness recovery rehearsal and context-budget policy

## Problem

Recovery and context-budget diagnostics are useful only if operators can trust that running them will not silently mutate state or convert a generated summary into authority. Strict context-budget enforcement also needs a clear hard-fail state without confusing advisory warnings with blockers.

## Reusable Pattern

- Make recovery commands report-first and read-only by default.
- Distinguish repair recommendation from repair authority with explicit `canRepair: false`.
- Classify drift, partial evidence, retryable transition failures, and unavailable state as separate finding codes with precise next actions.
- Keep context-budget modes explicit: `advisory`, `warn`, and `strict`.
- Let strict mode hard-fail with `ok: false`, `status: block`, `gateEffect: hard_fail`, and `exitCode: 1`.
- Feed recovery/context surfaces into digest as evidence while keeping digest authority fields false.

## Verification

- RED test: recovery rehearsal and context-budget policy builders were missing.
- GREEN tests: drift, packet/runtime mismatch, transition retry, partial pilot output, unavailable state, advisory/warn/strict budget modes, and digest no-repair authority all passed.
- CLI smoke passed for `npm run harness:recovery-rehearsal -- --apply`.
- CLI smoke passed for warn mode with `npm run harness:context-budget-policy -- --apply --mode warn --role reviewer --lane strict --read-files 9 --tokens 2500`.
- Strict hard-fail smoke returned `Result: fail`, `exitCode: 1`, and `gateEffect: hard_fail` without `--apply`.

## When To Reuse

Use this pattern for future recovery, repair, budget, migration, or generated-state diagnostics where operators need precise next actions without granting mutation or approval authority.
