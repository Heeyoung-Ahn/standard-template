---
packet_id: V26-PKT-005
packet_type: work
title: 'Context budget diagnostic semantics'
risk_mode: standard
route: execute
status: completed
approval_status: approved
created: 2026-06-09T00:00:00Z
source_refs: ['docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-005']
authority: requires_explicit_user_approval
---
# WORK_PACKET: V26-PKT-005

**Title:** Context budget diagnostic semantics  
**Risk Mode:** Standard  
**Route:** Execute  
**Status:** Completed  
**Approval Status:** Approved
**Created:** 2026-06-09

## 1. Objective

Make context budget output clearly distinguish advisory warnings from blocking holds.

## 2. Source trace

- Source refs: `docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-005`
- User approval source: 2026-06-09 user clarified that all 11 packets target `final-artifacts/standard-harness`
- Related decisions: ChatGPT pilot context-budget confusion
- Prior solution memories checked: V2.5 pilot P1-2 and existing context budget warning-only tests

## 3. Scope included

- Work target: `final-artifacts/standard-harness`.
- Root Codex Core Harness v1.1 files are operating controls only; edit them only for packet/state/evidence support.
- Introduce explicit budget status, severity, blocking flag, and operator message.
- Ensure advisory budget warnings do not flip gate decisions.

## 4. Scope excluded

- No new context budget thresholds unless required for compatibility.
- No weakening of future hard-fail budget modes.

## 5. Acceptance criteria

- [x] Micro/docs-only over-budget advisory can coexist with overall pass.
- [x] Non-blocking diagnostics do not use hold wording.
- [x] Blocking mode is explicit when enabled.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Add diagnostic fixture | Advisory wording verified | Unit test |
| T2 | Update formatter/output | Fields included | Snapshot/CLI test |
| T3 | Run suite | No regression | Payload tests |

## 7. Approval boundary

Requires explicit approval for payload behavior changes.

## 8. Verification plan

- Targeted context budget tests.
- Payload full test suite.

## 9. Security considerations

- No direct security impact.
- Avoid hiding genuinely blocking diagnostics.

## 10. Compound learning target

Capture wording confusion if operators misread advisory diagnostics.


## Approval Evidence

- 2026-06-08T15:56:20Z: User requested full sequential implementation of all 11 active V2.6 packets.
- 2026-06-09: User clarified the 11 packets work on `standard-harness`, specifically `final-artifacts/standard-harness`.

## Closeout Evidence

- Implementation updated context budget output in `final-artifacts/standard-harness/.harness/runtime/state/agent-routing.js`.
- Validation report now preserves `severity`, `blocking`, `gateEffect`, and `operatorMessage` in `final-artifacts/standard-harness/.harness/runtime/state/validation-report.js`.
- Markdown Context Budget section now renders blocking and advisory gate effect explicitly.
- Regression coverage updated in `final-artifacts/standard-harness/.harness/test/agent-routing.test.js`.
- Targeted test `node --test .harness/test/agent-routing.test.js --test-name-pattern "context budget|compact context"`: 21/21 tests passed.
- `npm.cmd run harness:payload-boundary` from `final-artifacts/standard-harness`: pass, `forbiddenPathCount: 0`.
- `npm.cmd test` from `final-artifacts/standard-harness`: 263/263 tests passed.
- `python tools\harness_cli.py validate --write-report` from root: 0 errors, 0 warnings.
- `python -m unittest discover -s tests -p "test_*.py"` from root: 9/9 tests passed.

