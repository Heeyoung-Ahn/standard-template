---
packet_id: V26-PKT-007
packet_type: work
title: 'Repro and abstention gate'
risk_mode: standard
route: execute
status: completed
approval_status: approved
created: 2026-06-09T00:00:00Z
source_refs: ['docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-007']
authority: requires_explicit_user_approval
---
# WORK_PACKET: V26-PKT-007

**Title:** Repro and abstention gate  
**Risk Mode:** Standard  
**Route:** Execute  
**Status:** Completed  
**Approval Status:** Approved
**Created:** 2026-06-09

## 1. Objective

Provide first-class evidence gates for investigation outcomes and no-code-change abstention.

## 2. Source trace

- Source refs: `docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-007`
- User approval source: 2026-06-08T15:56:20Z explicit approval for sequential implementation of all 11 V2.6 packets.
- Related decisions: both pilots identified repro/abstention as important
- Prior solution memories checked: V2.5 pilot repro/abstention notes, `docs/planning/V2_6_IMPLEMENTATION_PLAN.md`, existing payload `v2-5-gates.js` command surface.

## 3. Scope included

- Work target: `final-artifacts/standard-harness`.
- Root Codex Core Harness v1.1 files are operating controls only; edit them only for packet/state/evidence support.
- Define repro/abstention schema or command surface.
- Block implementation when code-change requirement is unknown.
- Require evidence for not-reproducible no-change outcomes.

## 4. Scope excluded

- No unrelated bug-fix workflow redesign.
- No product-specific duplicate-approval implementation.

## 5. Acceptance criteria

- [x] `code_change_required: unknown` blocks implementation.
- [x] Not-reproducible apply without evidence fails.
- [x] Abstain-no-change records no changed product files.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Add schema/fixtures | Required fields enforced | Unit tests |
| T2 | Add command/gate | Decisions returned consistently | CLI tests |
| T3 | Add no-change proof | Changed-files evidence checked | Fixture tests |

## 7. Approval boundary

Requires explicit approval because it changes implementation gating.

## 8. Verification plan

- Targeted repro/abstention tests.
- Payload full test suite.

## 9. Security considerations

- Helps prevent unnecessary changes under uncertainty.

## 10. Compound learning target

Record cases where no-code-change decisions lacked evidence.


## Approval Evidence

- 2026-06-08T15:56:20Z: User requested full sequential implementation of all 11 active V2.6 packets.

## Closeout Evidence

- RED: `node --test .harness/test/repro-abstention-gate.test.js` failed 0/3 before implementation because `repro-check` and `abstain` were unsupported.
- GREEN: `node --test .harness/test/repro-abstention-gate.test.js` passed 3/3.
- CLI smoke: `v25 repro-check --code-change-required unknown` returned `decision: investigate` and `implementationAllowed: false`.
- CLI smoke: `v25 abstain --apply --issue-status not-reproducible --code-change-required no` failed with missing evidence fields.
- CLI smoke: evidence-backed `v25 abstain --apply` in a temporary copied payload wrote an abstention report with `changedProductFiles: []`.
- Payload boundary: `npm.cmd run harness:payload-boundary` passed with `forbiddenPathCount: 0`.
- Payload full suite: `npm.cmd test` passed 268/268.
- Root validation: `python tools\harness_cli.py validate --write-report` passed with 0 errors and 0 warnings.
- Root tests: `python -m unittest discover -s tests -p "test_*.py"` passed 9/9.

