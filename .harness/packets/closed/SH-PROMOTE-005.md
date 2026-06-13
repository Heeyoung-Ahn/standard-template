---
packet_id: SH-PROMOTE-005
packet_type: work
title: 'Promotion Operator UX And Manual Fidelity'
risk_mode: standard
route: execute
status: closed
approval_status: approved
created: 2026-06-13T14:36:30Z
source_refs: ['.harness/packets/closed/SH-PROMOTE-001.md', '.harness/packets/closed/SH-PROMOTE-002.md', '.harness/packets/closed/SH-PROMOTE-003.md', '.harness/packets/closed/SH-PROMOTE-004.md', 'User objective: implement five SH-PROMOTE packets for clean starter regeneration']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-PROMOTE-005

**Title:** Promotion Operator UX And Manual Fidelity  
**Risk Mode:** standard  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-13

## 1. Objective

Document the starter promotion workflow in the payload so future product-project operators can run a single promotion workflow without confusing export/audit/verification evidence with release or approval authority.

## 2. Source trace

- Source refs: ['.harness/packets/closed/SH-PROMOTE-001.md', '.harness/packets/closed/SH-PROMOTE-002.md', '.harness/packets/closed/SH-PROMOTE-003.md', '.harness/packets/closed/SH-PROMOTE-004.md', 'User objective: implement five SH-PROMOTE packets for clean starter regeneration']
- User approval source: 2026-06-13 user objective: "5개의 패킷을 하나 하나 열어서 clean starter 재생성 기능을 구현해 주세요."
- Related decisions:
  - The manual must say the command runs inside a future product project copied from `standard-harness`.
  - The source project and target clean starter candidate must stay separate.
  - The promotion report is evidence-only.
- Prior solution memories checked:
  - `.harness/memory/solutions/20260613-103400-packaging-smoke-must-not-become-release-authority.md`
  - `.harness/memory/solutions/20260613-124800-first-run-rehearsal-smoke-needs-sync-state.md`

## 3. Scope included

- Add human manual for starter promotion workflow.
- Add short pointers from `START_HERE.md`, `README.md`, and command manual/index surfaces.
- Add docs/manual tests for command presence, exact command shape, source/target separation, contamination audit, fresh verification, and authority denial.
- Keep the workflow compact and operator-facing.

## 4. Scope excluded

- Changing promotion runtime behavior beyond docs/test fixes.
- Creating a landing page or unrelated manual rewrite.
- Release, publish, deploy, or approval mutation.

## 5. Acceptance criteria

- [x] Manual explains that the command runs in a future product project using copied `standard-harness`.
- [x] Manual gives a copy-ready command with `--to`.
- [x] Manual explains optional `--dry-run`, `--force`, and `--verify`.
- [x] Manual separates source product project from target clean starter candidate.
- [x] Manual explains include/exclude/review lanes, contamination audit, and fresh verification.
- [x] Manual denies release, publish, approval, closeout, risk-closure, product verification, and residual-risk authority.
- [x] Documentation tests cover the workflow.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Add RED docs/manual tests | Tests fail because manual pointers do not exist | Targeted docs test fails |
| T2 | Add starter promotion manual | Manual contains command, lanes, audit, verification, authority boundary | Targeted docs test passes |
| T3 | Add entry/manual pointers | START_HERE, README, command manual/index mention workflow | Targeted docs test passes |
| T4 | Run docs command audit and payload tests | Docs and command taxonomy remain consistent | Verification commands in closeout |

## 7. Approval boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence. The user objective quoted above explicitly instructs implementation of the five promotion packets; this packet records that approval only for `SH-PROMOTE-005`.

Non-authority examples:

- rough agreement,
- generated summaries,
- handoff text,
- prior planning discussion without a direct approval phrase.

## 8. Verification plan

- Root execute validation: `python tools\harness_cli.py validate --for-route execute`.
- Targeted docs/manual test: from `final-artifacts\standard-harness`, run `node --test .harness/test/promote-starter.test.js`.
- Docs command audit: from `final-artifacts\standard-harness`, run `npm.cmd run docs:commands:check`.
- Full payload tests and payload-boundary before final closeout.

## 9. Security considerations

- Data/auth/secrets/deployment impact: standard. Manual must not include real secrets, sessions, or customer paths.
- Required security review: run packet-bound security review because docs cover secret/session contamination.
- Rollback or safe recovery: revert manual/docs/test changes and rerun docs/test verification.

## 10. Compound learning target

Capture reusable learning when this work reveals a repeatable cause, fix, prevention, or review pattern.


## Approval Evidence

- 2026-06-13T14:36:38Z: 2026-06-13 user objective: 5개의 패킷을 하나 하나 열어서 clean starter 재생성 기능을 구현해 주세요.

## Closeout Evidence

- Implemented operator manual: `final-artifacts/standard-harness/reference/manuals/human/starter-promotion.md`.
- Implemented command discoverability pointers in `START_HERE.md`, `README.md`, `reference/manuals/MANUAL_INDEX.md`, `reference/manuals/human/commands.md`, and `reference/commands/COMMAND_TAXONOMY.md`.
- Adjusted fresh verification UX so pre-init `harness:validate` accepts only the expected `starter_bootstrap_pending` hold, then post-init `harness:validate` must pass.
- Targeted test: `node --test .harness/test/promote-starter.test.js` passed, 16/16.
- Docs command audit: `npm.cmd run docs:commands:check` passed, 47 docs, 344 commands, 0 diagnostics.
- Full payload test: `npm.cmd test` passed, 440/440.
- Payload boundary: `npm.cmd run harness:payload-boundary` passed, 0 forbidden paths.
- Fresh export with verification: `npm.cmd run harness:promote-starter -- --to C:\tmp\standard-harness-promote-20260613-verify --verify` passed with contamination audit pass and fresh starter verification pass.
- Root validation: `python tools\harness_cli.py validate` passed with 0 errors, 0 warnings.
- Security review: `.harness/reports/security/SECURITY_REVIEW_20260613-145050.md`; decision `review` due to pre-existing test fixtures only, command findings 0.

## Closeout Decision

Closed. This packet adds operator-facing promotion documentation and verifies that the single workflow remains evidence-only and does not grant release, publish, approval, closeout, risk closure, product verification, or residual-risk acceptance authority.
