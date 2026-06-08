---
packet_id: V26-PKT-000
packet_type: work
title: 'Artifact boundary and packaging guard'
risk_mode: standard
route: plan
status: completed
approval_status: approved
created: 2026-06-09T00:00:00Z
source_refs: ['docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-000']
authority: requires_explicit_user_approval
---
# WORK_PACKET: V26-PKT-000

**Title:** Artifact boundary and packaging guard  
**Risk Mode:** Standard  
**Route:** Plan  
**Status:** Completed  
**Approval Status:** Approved
**Created:** 2026-06-09

## 1. Objective

Add a repeatable packaging guard that keeps root Codex Core Harness v1.1 operating files out of the `standard-harness` product payload.

## 2. Source trace

- Source refs: `docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-000`
- User approval source: 2026-06-09 user clarified that all 11 packets target `final-artifacts/standard-harness`
- Related decisions: root operates production repo; `final-artifacts/standard-harness` is product payload
- Prior solution memories checked: V2.5 pilot findings and root/payload boundary correction history in this thread

## 3. Scope included

- Work target: `final-artifacts/standard-harness`.
- Root Codex Core Harness v1.1 files are operating controls only; edit them only for packet/state/evidence support.
- Define product payload allow/deny rules.
- Add a smoke or manifest check for `final-artifacts/standard-harness`.
- Document the rebuild boundary for release payloads.

## 4. Scope excluded

- No V2.6 runtime behavior changes.
- No publication or external release.
- No copying root operating harness files into payload.

## 5. Acceptance criteria

- [x] Packaging guard fails if root-only paths such as root `.harness/`, `tools/`, `tests/`, or `docs/planning` enter payload.
- [x] `final-artifacts/standard-harness` still passes its npm test.
- [x] Root docs state the operating-harness/product-payload boundary.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Define payload manifest/check | Guard identifies allowed product paths | Targeted guard test |
| T2 | Wire smoke command | Command runs from root against payload | Root command output |
| T3 | Document boundary | README/START_HERE/handoff stay consistent | Doc review |

## 7. Approval boundary

Implementation requires explicit approval. This packet does not approve payload rebuild or release.

## 8. Verification plan

- Run root Codex Core Harness tests.
- Run payload npm tests.
- Run packaging guard against a clean payload and a deliberate contamination fixture.

## 9. Security considerations

- Data/auth/secrets/deployment impact: none expected.
- Required security review: not required unless guard executes shell commands beyond read-only checks.
- Rollback or safe recovery: remove the guard wiring and revert docs.

## 10. Compound learning target

Record a reusable prevention rule for root/payload confusion if the guard catches contamination.


## Approval Evidence

- 2026-06-08T15:56:19Z: User requested full sequential implementation of all 11 active V2.6 packets.
- 2026-06-09: User clarified the 11 packets work on `standard-harness`, specifically `final-artifacts/standard-harness`.

## Closeout Evidence

- Implementation changed `final-artifacts/standard-harness/.harness/runtime/state/payload-boundary.js` to use a Windows-safe CLI entrypoint and produce machine-readable command output.
- Regression coverage added in `final-artifacts/standard-harness/.harness/test/payload-boundary.test.js` for command output.
- User-facing smoke docs updated in `final-artifacts/standard-harness/README.md` and `final-artifacts/standard-harness/START_HERE.md`.
- `npm.cmd run harness:payload-boundary` from `final-artifacts/standard-harness`: pass, `forbiddenPathCount: 0`.
- `npm.cmd test` from `final-artifacts/standard-harness`: 256/256 tests passed.
- `python -m unittest discover -s tests -p "test_*.py"` from root: 9/9 tests passed.
- `python tools\harness_cli.py validate --write-report` from root: 0 errors, 0 warnings.

