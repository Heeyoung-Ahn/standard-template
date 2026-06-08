# Standard Harness V2.6 Release Hardening Plan

## Purpose

This plan consolidates the improvement items found during the latest starter-payload pilot and the parallel ChatGPT validation review.

It is a follow-up implementation plan for hardening the `standard-harness` product artifact after the V2.6 feature packets were completed. It does not implement the changes by itself.

## Sources

- Local pilot: expense approval MVP built from the final starter payload in a separate repository.
- Local harness evidence: init, tests, validation, sync-state, payload-boundary, packet closeout, and smoke checks.
- ChatGPT validation feedback pasted by the user.
- Current payload inspection of `final-artifacts/standard-harness/package.json`.
- Existing root plan: `docs/planning/V2_6_IMPLEMENTATION_PLAN.md`.

## Operating Boundary

- Root `Codex Core Harness v1.1` operates this repository.
- Product changes target `final-artifacts/standard-harness`.
- Pilot projects, reports, and planning artifacts stay outside the reusable payload unless an approved packet explicitly changes packaging.
- Implementation requires approved work packets. This document is only the implementation plan.

## Confirmed Findings

| Finding | Evidence | Impact |
|---|---|---|
| Payload release identity is stale | `final-artifacts/standard-harness/package.json` still reports `version: 2.5.0` | Operators cannot tell whether the payload is V2.5 or V2.6 |
| V2.6 release notes are missing | No V2.6 release-note artifact was identified in the payload | V2.6 changes are not auditable from the delivered starter |
| `harness:v26` namespace is undecided | Payload exposes `harness:v23`, `harness:v24`, and `harness:v25`, but no `harness:v26` | Users may assume V2.6 features are missing even if implemented behind older namespaces |
| Quick risk gate and integrated packet gates differ | ChatGPT found `v25 gate --packet` behavior differs from `packet-preflight`, `transition`, and `validation-report` | Operators can receive inconsistent go/no-go signals |
| Strict/high path is intentionally heavy but under-guided | Both pilots observed meaningful friction in high-risk or strict flows | Users may misread intentional safeguards as harness failure |
| Guard output mixes concerns | Destructive-command risk and approval-boundary risk can appear in one blended decision | Operators cannot quickly tell what must be approved or changed |
| Browser/manual smoke evidence was not reliably executed by the agent | Local pilot HTTP smoke passed, but Codex Browser smoke was not run because the agent failed to initialize the Browser plugin workflow | Reports can incorrectly label agent-process failure as platform unavailability |
| Payload-boundary semantics need clearer wording | Clean starter payload passed, while initialized pilot repo has expected runtime/project files | Users need to know the check is a clean-payload packaging check, not a post-init cleanliness assertion |
| Post-closeout active-lane/status selection can mislead | Local pilot sync-state selected a placeholder next lane after reviewer closeout | Next-action output can appear stale or unrelated after a packet closes |
| Non-interactive init behavior needs hardening | Pilot init required explicit non-interactive arguments | Automated pilots need deterministic init behavior and clearer errors |

## Goals

- Make the delivered starter identify itself consistently as V2.6.
- Make gate surfaces either share the same evaluator or clearly disclose their scope.
- Improve operator guidance for strict/high pilot flows without weakening strict gates.
- Split guard output into command risk, boundary risk, and final decision.
- Make Browser evidence execution and reporting explicit, reproducible, and hard to mislabel.
- Clarify payload-boundary and post-init expectations.
- Improve closeout/status next-action behavior.
- Preserve backward compatibility unless a packet explicitly deprecates an old namespace.

## Non-Goals

- Do not weaken approval, security, or strict/high risk controls.
- Do not copy root operating harness files into the starter payload.
- Do not change the expense approval MVP into a product deliverable.
- Do not treat HTTP smoke as a substitute for Browser smoke when UI evidence is required.

## Implementation Packets

### HRD-PKT-001 Release Identity And Notes

Priority: P0

Problem:

- The payload is presented as V2.6, but metadata still says 2.5.0 and no V2.6 release note is present.

Required behavior:

- Update payload version metadata to `2.6.0`.
- Add V2.6 release notes or a release manifest in the root maintainer/release docs, not inside the reusable starter payload.
- Update starter docs that mention the release version.
- Decide whether the CLI namespace remains `v25` for compatibility or gains a `v26` alias.

Acceptance:

- `final-artifacts/standard-harness/package.json` reports `2.6.0`.
- A V2.6 release-note artifact exists in root release docs.
- The clean starter payload does not contain maintainer release notes.
- Docs explain the relationship between V2.6 release identity and older command namespaces.
- Existing `harness:v23`, `harness:v24`, and `harness:v25` commands remain usable unless explicitly deprecated.

Verification:

- `cd final-artifacts/standard-harness; npm.cmd test`
- `cd final-artifacts/standard-harness; npm.cmd run harness:validate`
- `cd final-artifacts/standard-harness; npm.cmd run harness:payload-boundary`

### HRD-PKT-002 Gate Semantics Reconciliation

Priority: P0

Problem:

- The quick lane/browser gate and integrated risk gates can produce different outcomes without explaining why.

Required behavior:

- Define gate classes:
  - Quick gate: focused classifier or narrow precheck.
  - Integrated gate: packet-aware blocking decision used by `packet-preflight`, `transition`, and `validation-report`.
- Either route quick gate through the integrated evaluator, or print a clear scope banner and the integrated command to run next.
- Ensure output includes declared lane, inferred lane, effective lane, classifier source, and blocking state.

Acceptance:

- Same packet fixture produces explainable results across `harness:risk-gate`, `packet-preflight`, `transition`, and `validation-report`.
- Any intentional difference is visible in output and documentation.
- No command silently reports a weaker decision as final when a stricter integrated gate is required.

Verification:

- Fixture: approval/RBAC/audit packet without explicit lane.
- Fixture: same packet with explicit `standard` lane but strict inferred risk.
- Fixture: browser-relevant UI packet and backend-only `app/approval.js` packet.

### HRD-PKT-003 Browser Evidence Execution And Reporting

Priority: P1

Problem:

- Browser/manual smoke was not executed during the pilot because the agent failed to initialize the Codex Browser workflow. The report wording made that look like a missing platform capability.

Required behavior:

- Add a Browser evidence checklist for Codex Browser plugin execution:
  - Start or identify local server.
  - Initialize Browser through the documented `node_repl` browser client workflow.
  - Open target URL in the in-app browser.
  - Capture at least navigation, key interaction, and visual/screenshot evidence when UI evidence is required.
- Add evidence states:
  - `passed`
  - `failed`
  - `not_required`
  - `blocked_environment`
  - `not_run_agent_error`
- Require reports to distinguish Browser plugin failure from application failure.
- Update pilot templates so HTTP smoke and Browser smoke are separate rows.

Acceptance:

- A UI packet cannot claim Browser evidence passed without Browser evidence artifacts or a documented non-required state.
- Agent-process mistakes are labeled `not_run_agent_error`, not `tool unavailable`.
- HTTP smoke remains useful but is not presented as Browser/manual smoke.

Verification:

- Local UI fixture with server on localhost.
- Browser-required packet with missing Browser evidence must hold or warn according to risk policy.
- Backend-only packet must not require Browser evidence by path name alone.

### HRD-PKT-004 Strict/High Pilot Operator Guidance

Priority: P1

Problem:

- Strict/high flows are correctly conservative, but pilot users need a clearer path for collecting evidence without mistaking safeguards for defects.

Required behavior:

- Add an operator guide for strict/high pilot execution.
- Explain required approvals, evidence bundle shape, security review expectations, and closeout sequence.
- Provide a minimal strict-packet template for small apps.
- Make clear which friction is intentional and which symptoms indicate a harness bug.

Acceptance:

- A requester/manager/finance MVP can be piloted in strict mode using the guide.
- The guide does not weaken approval or security boundaries.
- Pilot evidence can be reviewed without reading implementation internals first.

Verification:

- Dry-run packet review using the expense approval MVP scenario.
- `packet-preflight` output aligns with guide expectations.

### HRD-PKT-005 Guard Output Decomposition

Priority: P1

Problem:

- Guard output can blend destructive-command risk, approval-boundary risk, and final action into one message.

Required behavior:

- Split guard output into:
  - Command risk
  - Boundary risk
  - Required approval
  - Final decision
  - Safer alternative, when available
- Keep destructive command handling conservative.

Acceptance:

- Destructive command fixture reports command risk separately from scope/authority risk.
- Non-destructive boundary crossing fixture reports boundary risk without implying destructive command risk.
- Final decision is machine-readable and human-readable.

Verification:

- Fixture: recursive delete outside workspace.
- Fixture: write outside payload boundary.
- Fixture: allowed read-only command.

### HRD-PKT-006 Payload Boundary And Init Semantics

Priority: P1

Problem:

- `payload-boundary` passed on the clean starter but initialized pilot repositories naturally contain runtime, app, and evidence files.

Required behavior:

- Document `payload-boundary` as a clean-payload packaging check.
- Add output text that clarifies whether the command is being run against:
  - a clean payload,
  - an initialized project,
  - or a root operating repository.
- If feasible, add `--mode clean-payload` and `--mode initialized-project` behavior.

Acceptance:

- Clean starter payload can be verified without ambiguity.
- Post-init runtime files are not framed as release-payload pollution unless they are in a packaging context.
- Reports stop using one payload-boundary result to imply both clean and post-init states.

Verification:

- Fresh copied payload before init.
- Same payload after `harness:init`.
- Root repository with `final-artifacts/standard-harness`.

### HRD-PKT-007 Closeout Status And Next-Action Accuracy

Priority: P1

Problem:

- After packet closeout, `sync-state`/status can select a placeholder or next lane that does not match the latest handoff context.

Required behavior:

- Review active-lane selection after reviewer closeout.
- Prefer the latest authoritative handoff or explicit next packet over placeholder lanes.
- If no next packet exists, say so directly instead of implying an upstream planning gate is active.

Acceptance:

- Closing the final active packet leaves status in a clear "no active packet / ready for planning" state.
- Placeholder lanes are not selected as active work unless explicitly activated.
- `next` and `status` agree.

Verification:

- Fixture: reviewer closeout followed by planner handoff.
- Fixture: no active packets.
- Fixture: multiple candidate next packets with one explicit active packet.

### HRD-PKT-008 Non-Interactive Init Hardening

Priority: P2

Problem:

- Automated pilots need deterministic starter initialization.

Required behavior:

- Detect non-interactive terminals.
- Either default to safe non-interactive behavior with required flags, or fail with a precise command example.
- Document required init arguments for automation.

Acceptance:

- `harness:init` does not hang in non-interactive contexts.
- Missing required automation inputs produce a clear error.
- Existing interactive behavior remains available for humans.

Verification:

- Non-interactive init with all required flags.
- Non-interactive init missing project name.
- Interactive init smoke, if available.

### HRD-PKT-009 Regression Pilot Refresh

Priority: P2

Problem:

- The pilot successfully exercised the starter, but the next release needs a repeatable regression path that includes the new hardening items.

Required behavior:

- Maintain an expense approval MVP pilot scenario outside the payload.
- Include requester, manager, finance roles; CRUD; approve/reject transitions; RBAC; audit log; CSV export; and one no-change investigation packet.
- Include both HTTP smoke and Browser smoke evidence.
- Include clean-payload and post-init boundary checks as separate rows.

Acceptance:

- A future agent can run the pilot from instructions without reconstructing the scenario.
- Pilot report explicitly marks pass/fail/blocked/not-required for each evidence class.
- Browser evidence is executed or correctly classified.

Verification:

- Product domain tests.
- Harness validation and sync-state.
- HTTP smoke.
- Codex Browser smoke for the UI flow.

## ChatGPT Feedback Disposition

| ChatGPT item | Disposition |
|---|---|
| Version metadata mismatch | Covered by `HRD-PKT-001` |
| Missing V2.6 release notes | Covered by `HRD-PKT-001` |
| V25 namespace versus V26 alias | Covered by `HRD-PKT-001` |
| Quick gate differs from integrated gates | Covered by `HRD-PKT-002` |
| Strict/high path is heavy but improved | Covered by `HRD-PKT-004` |
| Guard output mixes destructive and boundary judgement | Covered by `HRD-PKT-005` |
| Previous V2.5 issues mostly improved | Preserved as baseline; regression coverage in `HRD-PKT-009` |

## Recommended Order

1. `HRD-PKT-001` Release identity and notes.
2. `HRD-PKT-002` Gate semantics reconciliation.
3. `HRD-PKT-003` Browser evidence execution and reporting.
4. `HRD-PKT-005` Guard output decomposition.
5. `HRD-PKT-006` Payload boundary and init semantics.
6. `HRD-PKT-007` Closeout status and next-action accuracy.
7. `HRD-PKT-004` Strict/high pilot operator guidance.
8. `HRD-PKT-008` Non-interactive init hardening.
9. `HRD-PKT-009` Regression pilot refresh.

## Release Verification Matrix

| Area | Command or check | Expected |
|---|---|---|
| Root harness validation | `python tools/harness_cli.py validate --write-report` | pass |
| Payload tests | `cd final-artifacts/standard-harness; npm.cmd test` | pass |
| Payload validation | `cd final-artifacts/standard-harness; npm.cmd run harness:validate` | pass or documented bootstrap state |
| Payload boundary | `cd final-artifacts/standard-harness; npm.cmd run harness:payload-boundary` | clean-payload pass |
| Release identity | inspect package and release notes | V2.6 identity consistent |
| Gate semantics | quick gate and integrated gates on same fixtures | explainable and non-contradictory |
| Browser evidence | local UI smoke through Codex Browser | passed or correctly classified |
| Guard output | destructive and boundary fixtures | split risk sections |
| Closeout status | close final packet then `sync-state`, `status`, `next` | no misleading active placeholder |
| Init automation | non-interactive init fixture | no hang; clear defaults or clear error |

## Approval Boundary

This plan should be converted into one or more approved work packets before implementation.

Suggested packet grouping:

- P0 release/gate packet: `HRD-PKT-001` and `HRD-PKT-002`.
- P1 evidence/operator packet: `HRD-PKT-003`, `HRD-PKT-004`, and `HRD-PKT-005`.
- P1/P2 lifecycle packet: `HRD-PKT-006`, `HRD-PKT-007`, and `HRD-PKT-008`.
- Regression packet: `HRD-PKT-009`.

## Current Status

Created as a root planning artifact after the starter-payload pilot and ChatGPT comparison review.

No implementation changes have been made by this plan.
