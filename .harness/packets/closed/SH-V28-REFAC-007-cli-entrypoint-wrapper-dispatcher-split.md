---
packet_id: SH-V28-REFAC-007
packet_type: work
title: 'CLI entrypoint wrapper and dispatcher split'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F3', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-3', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#10-packet-sh-v28-refac-007']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-007

**Title:** CLI entrypoint wrapper and dispatcher split  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-12

## 1. Objective

Introduce a stable CLI entrypoint while preserving `dev05-cli.js` as a compatibility wrapper and separating dispatch/help concerns from command execution.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F3`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-3`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#10-packet-sh-v28-refac-007`.
- User approval source: 2026-06-12 explicit user approval: "SH-V28-REFAC-007 패킷을 승인합니다."
- Related decisions: `dev05-cli.js` must not be renamed or removed without a compatibility wrapper period.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Create `final-artifacts/standard-harness/.harness/runtime/state/harness-cli.js`.
- Create `cli-dispatch-table.js` and `cli-help.js`.
- Reduce `dev05-cli.js` to a compatibility wrapper where safe.
- Update package scripts only where wrapper parity is proven.
- Add smoke tests for stable entrypoint and compatibility wrapper parity.
- Produce security review for command dispatch changes.

## 4. Scope excluded

- No command deletion.
- No compatibility namespace removal.
- No deep runtime module decomposition beyond CLI dispatch/help boundaries.
- No public output change unless explicitly documented and tested.

## 5. Acceptance criteria

- [x] Stable CLI entrypoint exists.
- [x] `dev05-cli.js` remains usable as a compatibility wrapper.
- [x] Dispatch table and help rendering are separated from the compatibility wrapper.
- [x] Public command output remains stable unless intentionally documented.
- [x] Security report exists at `.harness/reports/security/SH-V28-REFAC-007-security-review.md` with reviewed command dispatch surfaces, pass/block decision, and residual risk.
- [x] Smoke commands and full tests pass where pass-capable in a clean starter; bootstrap-hold commands executed through the stable entrypoint and returned the existing expected hold/fail state.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Characterize current CLI behavior | current smoke commands have baseline output | smoke commands |
| T2 | Add stable entrypoint | `harness-cli.js` can run commands | targeted smoke |
| T3 | Extract dispatch/help modules | wrapper imports stable modules | tests |
| T4 | Preserve `dev05-cli.js` | legacy entrypoint still works | parity test |
| T5 | Security review | command dispatch boundaries reviewed | security report |
| T6 | Verify | smoke/docs/tests pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-007` and route validation passes.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm run harness:validate
npm run harness:status
npm run harness:codex-ready
npm run harness:v24
npm run harness:v28
npm run harness:docs-commands -- audit
npm test
```

Run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py security-review --path . --write-report
```

The guarded security review must be summarized in `.harness/reports/security/SH-V28-REFAC-007-security-review.md`. If the review blocks or requires scope changes, stop and route the finding before closeout.

## 9. Security considerations

- Guarded because CLI dispatch controls command execution and tool surfaces.
- Security report path: `.harness/reports/security/SH-V28-REFAC-007-security-review.md`.
- Review shell/tool invocation behavior and ensure no command gains broader authority.
- Preserve approval, packet, security, and evidence gates.

## 10. Compound learning target

Capture a reusable wrapper-first CLI migration pattern for legacy entrypoint names.

## Approval Evidence

- 2026-06-12: User said: "SH-V28-REFAC-007 패킷을 승인합니다."

- 2026-06-12T02:37:06Z: User said: SH-V28-REFAC-007 패킷을 승인합니다.

## Closeout Evidence

- Added stable entrypoint `final-artifacts/standard-harness/.harness/runtime/state/harness-cli.js`.
- Added dispatch table module `final-artifacts/standard-harness/.harness/runtime/state/cli-dispatch-table.js`.
- Added usage/help module `final-artifacts/standard-harness/.harness/runtime/state/cli-help.js`.
- Reduced `final-artifacts/standard-harness/.harness/runtime/state/dev05-cli.js` to a compatibility wrapper that delegates to `harness-cli.js`.
- Updated `final-artifacts/standard-harness/package.json` scripts to use `harness-cli.js` for harness/browser command surfaces while keeping `dev05-cli.js` available for direct legacy invocation.
- Updated runtime guidance strings to point recovery commands at `harness-cli.js`.
- Updated drift-validator required/sync path checks to include `harness-cli.js`, `cli-dispatch-table.js`, and `cli-help.js` while preserving `dev05-cli.js`.
- Added `final-artifacts/standard-harness/.harness/test/cli-entrypoint.test.js` for stable entrypoint, legacy wrapper parity, and package script migration.
- Added guarded security report `.harness/reports/security/SH-V28-REFAC-007-security-review.md`.

## Verification Evidence

- RED: `node --test .harness/test/cli-entrypoint.test.js` failed before implementation because `cli-dispatch-table.js` did not exist and `dev05-cli.js` was not a wrapper.
- GREEN targeted: `node --test .harness/test/cli-entrypoint.test.js`: pass, 2/2 tests.
- Targeted regression: `node --test .harness/test/release-hardening.test.js`: pass, 6/6 tests.
- Targeted runtime regression: `node --test .harness/test/cli-entrypoint.test.js .harness/test/context-repair.test.js .harness/test/active-context.test.js .harness/test/dev05-tooling.test.js`: pass, 75/75 tests.
- `npm run harness:v24`: pass through `harness-cli.js`.
- `npm run harness:v28`: pass through `harness-cli.js`.
- `npm run harness:docs-commands -- audit`: pass, 39 docs, 265 documented commands, 0 diagnostics.
- `npm run harness:doc-policy`: pass, 0 errors, 0 warnings.
- `npm test`: pass, 348/348 tests.
- `py tools\harness_cli.py security-review --path . --write-report`: completed with decision `review`; command findings 0; pre-existing secret-like test fixtures reviewed in the packet security report.

## Bootstrap-Hold Smoke Notes

- `npm run harness:validate` executed through `harness-cli.js` and returned the existing clean-starter `starter_bootstrap_pending` failure.
- `npm run harness:status` executed through `harness-cli.js` and returned the existing clean-starter `starter_bootstrap_pending` status failure.
- `npm run harness:codex-ready` executed through `harness-cli.js` and returned the existing clean-starter `HOLD` state.
- These outcomes preserve existing bootstrap semantics and are not entrypoint regressions.
