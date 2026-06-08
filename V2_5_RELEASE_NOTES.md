---
doc_id: V2_5_RELEASE_NOTES
audience: human
authority: explanatory
language: ko
llm_read_policy: never_auto_read
default_context: false
---
# Standard Harness v2.5 Release Notes

V2.5 completes the V2.4.1 risk-adaptive work by removing the remaining auxiliary-only gate debt.

## What changed

- Added `.harness/runtime/state/risk-adaptive-gates.js` as the shared V2.5 risk-adaptive gate engine.
- Added `.harness/runtime/state/v2-5-risk-adaptive.js` and `npm run harness:v25` / `npm run harness:risk-gate`.
- Integrated required risk overlays into `packet-preflight` at `implementation-transition` and `closeout` stages.
- Integrated required risk overlays into `transition`, blocking Planner-to-Developer / Planner-to-Orchestrator delivery when required evidence is missing.
- Upgraded `validation-report` from advisory V2.4 summary to V2.5 gate summary that surfaces active-packet diagnostics and blocking status.
- Added `.agents/ssot/RISK_ADAPTIVE_GATE_RULES.md` as the concise agent SSOT for integrated gates.
- Preserved artifact-first / read-only behavior for standalone `v24` and compatible `v25` helper commands.

## Operator impact

V2.5 does not add a heavier default process. It makes the already-detected risk overlays enforceable at the right boundaries:

- implementation transition: dependency, secret, untrusted content, guard/freeze, and reproduction gates
- closeout: evidence quality, browser evidence, release/canary, and any remaining overlay gates

If a packet is low-risk and has no overlay, the lean V2.3/V2.4 operating path remains lean.

## Validation

- Full Node test runner: 276 passing tests.
- JS syntax check: 69 JavaScript files passed `node --check`.
- `harness:v24 policy-audit --all`: pass.
- V2.5 risk gate tests cover direct gate evaluation, packet-preflight integration, transition integration, validation-report surfacing, and the new `v25` namespace.
