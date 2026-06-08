# TASK_LIST

| ID | Task | Status | Notes |
|---|---|---|---|
| H-001 | Initialize Core Harness v1 scaffold | done | Baseline files created. |
| H-002 | Upgrade to v1.1 enforcement layer | done | Added validate/status/context/security/memory/review/operator commands. |
| H-003 | Validate Codex Core Harness v1.1 scaffold | done | `doctor` and Python unit tests passed. |
| H-004 | Adapt harness to standard-harness production repository | done | Project state now identifies root as operating harness and `final-artifacts/standard-harness` as release payload. |
| H-005 | Create first real work packet | done | `WP-STANDARD-HARNESS-001` opened for artifact boundary and baseline. |
| SH-001 | Confirm standard-harness artifact boundary | done | Root Codex Core Harness v1.1 is operating harness; `final-artifacts/standard-harness` is product payload. |
| SH-002 | Establish V2.6 implementation backlog | done | See `docs/planning/V2_6_IMPLEMENTATION_PLAN.md`. |
| V26-PKT-000 | Artifact boundary and packaging guard | done | Payload boundary guard wired and verified; packet closed. |
| V26-PKT-001 | Command surface reconciliation | done | Compatibility map and regression requirements recorded; packet closed. |
| V26-PKT-002 | Validation report bootstrap consistency | done | Bootstrap-pending validation-report now holds read-only; packet closed. |
| V26-PKT-003 | Unified classifier for lane and gate commands | done | Shared classifier and v25 gate convergence implemented; packet closed. |
| V26-PKT-004 | Reviewer profile risk and CSO routing | done | Explicit risk/profile and expense approval routing implemented; packet closed. |
| V26-PKT-005 | Context budget diagnostic semantics | done | Advisory/blocking fields and operator wording implemented; packet closed. |
| V26-PKT-006 | Browser evidence trigger refinement | done | Browser evidence is now required only for UI paths or explicit user-facing signals; packet closed. |
| V26-PKT-007 | Repro and abstention gate | done | Repro-check and abstain no-change evidence surfaces implemented; packet closed. |
| V26-PKT-008 | Dependency, secret, untrusted, and guard surfaces | done | Dependency, secret, untrusted, and guard command surfaces implemented; packet closed. |
| V26-PKT-009 | E2E pilot hardening | done | Root-only expense approval HTTP pilot added and verified; packet closed. |
| V26-PKT-010 | Strict path documentation | done | Strict/high path and pilot evidence guidance documented; packet closed. |
| SH-003 | Add packaging/smoke automation | superseded-by-packet | Covered by `V26-PKT-000`. |

## Active locks

V2.6 packets `V26-PKT-000` through `V26-PKT-010` are closed. Work target was `final-artifacts/standard-harness`; root files remain operating harness/evidence support only.

## Handoff log

2026-06-09: User clarified that root Codex Core Harness v1.1 operates this project, while `final-artifacts/standard-harness` is the standard-harness product artifact.
2026-06-09: `WP-STANDARD-HARNESS-001` completed boundary/baseline setup and validation.
2026-06-09: `docs/planning/V2_6_IMPLEMENTATION_PLAN.md` was decomposed into V26-PKT-000 through V26-PKT-010.
2026-06-09: User clarified all 11 V2.6 packets work on `standard-harness` at `final-artifacts/standard-harness`.
2026-06-09: `V26-PKT-000` closed after payload boundary guard, command output, docs, payload tests, and root validation passed.
2026-06-09: `V26-PKT-001` closed after command compatibility map, pilot regression requirements, payload tests, and root validation passed.
2026-06-09: `V26-PKT-002` closed after bootstrap-pending validation-report short-circuit, fresh copy smoke, payload tests, and root validation passed.
2026-06-09: `V26-PKT-003` closed after shared classifier, v25 gate convergence, payload tests, and root validation passed.
2026-06-09: `V26-PKT-004` closed after reviewer-profile explicit risk/profile routing, expense approval fixtures, payload tests, and root validation passed.
2026-06-09: `V26-PKT-005` closed after context budget advisory/blocking semantics, payload tests, and root validation passed.
2026-06-09: `V26-PKT-006` closed after browser evidence trigger refinement, CLI smoke, payload tests, and root validation passed.
2026-06-09: `V26-PKT-007` closed after repro/abstention command surfaces, CLI smoke, payload tests, and root validation passed.
2026-06-09: `V26-PKT-008` closed after dependency/secret/untrusted/guard command surfaces, CLI smoke, payload tests, and root validation passed.
2026-06-09: `V26-PKT-009` closed after root-only expense approval HTTP pilot, payload separation check, payload tests, and root validation passed.
2026-06-09: `V26-PKT-010` closed after strict/high path documentation, pilot evidence guidance, payload tests, and root validation passed.
