---
packet_id: V26-PKT-008
packet_type: work
title: 'Dependency, secret, untrusted, and guard surfaces'
risk_mode: guarded
route: execute
status: completed
approval_status: approved
created: 2026-06-09T00:00:00Z
source_refs: ['docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-008']
authority: requires_explicit_user_approval
---
# WORK_PACKET: V26-PKT-008

**Title:** Dependency, secret, untrusted, and guard surfaces  
**Risk Mode:** Guarded  
**Route:** Execute  
**Status:** Completed  
**Approval Status:** Approved
**Created:** 2026-06-09

## 1. Objective

Expose or map first-class V2.6 command surfaces for dependency intake, secret scan, untrusted content scan, and guard/freeze checks.

## 2. Source trace

- Source refs: `docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-008`
- User approval source: 2026-06-08T15:56:21Z explicit approval for sequential implementation of all 11 V2.6 packets.
- Related decisions: ChatGPT pilot confirmed these surfaces in V2.5 ZIP
- Prior solution memories checked: V2.5 pilot command examples, `docs/planning/V2_6_IMPLEMENTATION_PLAN.md`, existing payload `v2-5-gates.js`.

## 3. Scope included

- Work target: `final-artifacts/standard-harness`.
- Root Codex Core Harness v1.1 files are operating controls only; edit them only for packet/state/evidence support.
- Define compatibility aliases or native commands.
- Add fixtures for dependency, fake secrets, prompt injection, and destructive command samples.
- Keep destructive examples non-executing.

## 4. Scope excluded

- No real dependency addition unless approved by dependency intake.
- No destructive command execution.

## 5. Acceptance criteria

- [x] Missing dependency evidence blocks dependency gate.
- [x] Fake high-confidence secrets block.
- [x] Prompt-injection-like untrusted text blocks or requires digest-only handling.
- [x] Destructive command fixtures block outside approved boundary.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Split fixture families | Each command family has tests | Targeted tests |
| T2 | Implement/map surfaces | CLI commands available | CLI tests |
| T3 | Confirm guard safety | Destructive samples are not executed | Test review |

## 7. Approval boundary

Requires explicit approval and security-minded review because this changes safety gates.

## 8. Verification plan

- Targeted tests per command family.
- Payload full test suite.
- Manual review of destructive fixtures.

## 9. Security considerations

- This is a security-sensitive packet.
- Do not print real secrets.
- Do not execute destructive commands.

## 10. Compound learning target

Capture gate-family separation if combined surfaces create maintenance friction.


## Approval Evidence

- 2026-06-08T15:56:21Z: User requested full sequential implementation of all 11 active V2.6 packets.

## Closeout Evidence

- RED: `node --test .harness/test/security-command-surfaces.test.js` failed 0/5 before implementation because the command surfaces were unsupported.
- GREEN: `node --test .harness/test/security-command-surfaces.test.js` passed 5/5.
- CLI smoke: `v25 dependency-intake` blocked missing `--registry-verified` and `--lockfile-reviewed yes`; reviewed offline-exempt evidence passed.
- CLI smoke: `v25 secret-scan` blocked a fake `STRIPE_SECRET_KEY` fixture and returned redacted finding metadata only.
- CLI smoke: `v25 untrusted-scan` blocked prompt-injection-like text and required digest-only handling.
- CLI smoke: `v25 guard` blocked a `Remove-Item -Recurse -Force` fixture with `executed: false`.
- Payload boundary: `npm.cmd run harness:payload-boundary` passed with `forbiddenPathCount: 0`.
- Payload full suite: `npm.cmd test` passed 273/273.
- Root validation: `python tools\harness_cli.py validate --write-report` passed with 0 errors and 0 warnings.
- Root tests: `python -m unittest discover -s tests -p "test_*.py"` passed 9/9.

