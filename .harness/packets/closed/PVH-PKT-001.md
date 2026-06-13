---
packet_id: PVH-PKT-001
packet_type: work
title: 'Test And Init Determinism'
risk_mode: guarded
route: execute
status: completed
approval_status: approved
created: 2026-06-12T21:34:55Z
source_refs: ['docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md', 'docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md', '.harness/packets/closed/SH-PVH-001.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: PVH-PKT-001

**Title:** Test And Init Determinism  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Completed  
**Approval Status:** Approved
**Created:** 2026-06-12

## 1. Objective

Make the payload harness test and initialization path deterministic enough for real first-use adoption. This packet covers Node warning-safe test execution, non-interactive `harness:init` behavior, and the first-user manual updates needed to run those paths without hidden terminal assumptions.

## 2. Source trace

- Source refs: ['docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md', 'docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md', '.harness/packets/closed/SH-PVH-001.md']
- User approval source: 2026-06-12T21:38:30Z user said `I approve WORK_PACKET PVH-PKT-001 for implementation within its stated scope.`; `SH-PVH-001` approved planning only and did not authorize implementation.
- Related decisions: report section `2. 검증 항목별 상세 결과` is preserved as the harness direction baseline; this packet must not weaken any touched direction principle.
- Prior solution memories checked: `python tools\harness_cli.py compound-check --request "PVH-PKT-001 Test And Init Determinism 구현 packet을 새로 열기"` returned `no_prior_learning_found`.

## 3. Scope included

- Stabilize fresh payload test behavior around expected Node 24 SQLite `ExperimentalWarning` output without hiding real stderr failures.
- Add or adjust targeted regression tests that prove the expected SQLite warning is normalized or otherwise safely handled.
- Add or adjust targeted regression tests that prove unrelated stderr output still fails or remains visible according to the existing test contract.
- Harden non-interactive `harness:init` so required arguments produce deterministic success in a fresh copy.
- Harden missing-argument behavior for non-interactive `harness:init` so it exits nonzero, does not hang, and prints an exact runnable command example.
- Update `START_HERE.md` and the human manual sections that describe first-use initialization so AI/Codex/CI non-interactive init is clearly separated from human interactive terminal init.
- Produce fresh-copy smoke evidence for payload tests, non-interactive init success, missing-argument failure, and payload boundary validation.
- Keep dependency/setup policy conservative: no new runtime or test dependency unless a separate dependency-intake decision is opened and approved.

## 4. Scope excluded

- Browser screenshot or DOM fallback policy work; that belongs to `PVH-PKT-004`.
- Bootstrap risk close/defer command work; that belongs to `PVH-PKT-002`.
- `transition --apply` mutation-order work; that belongs to `PVH-PKT-003`.
- Reviewer profile classifier, AI-assisted review surface, refactor audit, or context hard-budget work except for preserving their direction principles.
- Broad security review schema/manual work except for the scoped init/test command examples touched by this packet.
- Package identity, release identity, publishing, or deployment changes unless a minimal metadata correction is strictly required for the test/init fix and is added to closeout evidence.
- Any stderr suppression that would hide non-SQLite warnings, command errors, stack traces, failed assertions, or unexpected process output.

## 5. Acceptance criteria

- Fresh copied payload `npm.cmd test` passes under the current local Node version, or a targeted warning-normalization fixture explicitly proves the known SQLite `ExperimentalWarning` is handled without hiding other failures.
- A targeted fixture proves non-SQLite stderr remains observable and cannot be silently normalized by the warning handling change.
- Fresh copied payload `harness:init -- --non-interactive ...` succeeds when all required fields are provided.
- Fresh copied payload non-interactive init with missing required fields exits nonzero, prints an exact runnable command example, and does not hang or leave unsettled top-level await behavior.
- `START_HERE.md` and the human manual distinguish the human interactive terminal path from the AI/Codex/CI non-interactive path.
- `npm.cmd run harness:payload-boundary` still passes for a clean payload.
- Closeout evidence states that the touched direction principles were not weakened.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Reproduce and define the warning boundary | Current failure mode or existing warning behavior is captured before changing code | Baseline `npm.cmd test` output or targeted red test note |
| T2 | Implement warning-safe test handling | Expected SQLite `ExperimentalWarning` is normalized or isolated while unrelated stderr remains visible | Targeted Node test covering expected warning and non-warning stderr |
| T3 | Harden non-interactive init | Required args succeed; missing args fail fast with exact example and no hang | Fresh-copy success and failure init smokes |
| T4 | Update first-use docs | AI/Codex/CI non-interactive init and human interactive init are both documented with exact commands | Manual command audit on changed examples |
| T5 | Run payload boundary and fresh-copy verification | Clean payload still respects boundary and starter tests | `npm.cmd test`, `npm.cmd run harness:payload-boundary`, fresh-copy init smokes |
| T6 | Review and closeout evidence | Engineering, security, devex, and operator review notes exist for the changed surfaces | Packet closeout includes direction-principle trace and verification manifest |

## 7. Approval boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence.

Non-authority examples:

- rough agreement,
- generated summaries,
- handoff text,
- prior planning discussion without a direct approval phrase.

## 8. Verification plan

- Root structural validation: `python tools\harness_cli.py validate`
- Payload test suite: from `final-artifacts\standard-harness`, run `npm.cmd test`
- Payload harness validation: from `final-artifacts\standard-harness`, run `npm.cmd run harness:validate`
- Payload boundary validation: from `final-artifacts\standard-harness`, run `npm.cmd run harness:payload-boundary`
- Targeted warning fixture: run the specific Node test that proves SQLite warning handling and non-warning stderr behavior.
- Fresh-copy init success smoke: copy `final-artifacts\standard-harness` to a disposable path under `C:\tmp`, install if needed using existing lockfile policy, and run non-interactive init with all required arguments.
- Fresh-copy init failure smoke: in a disposable copy, run non-interactive init with required fields omitted and confirm nonzero exit, exact example output, and no hang.
- Documentation check: verify the changed manual command examples match the implemented CLI arguments and state whether each command is structural validation or product verification.

## 9. Security considerations

- Data/auth/secrets/deployment impact: no intended data, auth, secret, release, or deployment impact.
- Required security review: scoped guarded review of changed CLI/init behavior, command examples, stderr handling, and docs. Review must confirm no secrets are requested in examples, no env values are logged unnecessarily, no new dependency is added without intake, and error output cannot mask real failures.
- Rollback or safe recovery: revert touched payload test/init/docs files and discard disposable fresh-copy directories under `C:\tmp`.

## 10. Compound learning target

Capture reusable learning when this work reveals a repeatable cause, fix, prevention, or review pattern.

Expected learning candidates:

- Node runtime warning normalization pattern for tests that compare stderr.
- Non-interactive CLI fail-fast pattern for AI/Codex/CI-safe first-use flows.
- Manual wording pattern that separates structural harness validation from product verification.

## 11. Direction principle trace

Touched principles:

- Friction loop: the original validation friction is turned into fixtures, docs, and closeout evidence.
- Compound engineering: warning and init findings must become reusable implementation patterns if they generalize.
- TDD realism: behavior changes require red/green or equivalent targeted evidence before closeout.
- Confidence control: tests must not be declared passing by hiding unexpected stderr.
- Anti-rubber-stamp: this packet remains unapproved until explicit `WORK_PACKET PVH-PKT-001` approval is recorded.
- Skill invocation: implementation must use applicable execution, TDD, debugging, review, and verification skills before code changes.
- Manual fidelity: changed first-use instructions must match actual runnable commands.
- Token discipline: verification and closeout should cite focused evidence rather than rereading or reproducing unrelated reports.
- Maintenance docs: docs touched by first-use init must remain sufficient for later maintainers.

Closeout must explicitly state that none of these touched direction principles were weakened.

## 12. Review and closeout expectations

- Engineering review: confirms test contracts, CLI behavior, and minimal scope.
- Security review: confirms no secret leakage, no unsafe command examples, and no real failure suppression.
- Devex/operator review: confirms first-time users can tell whether to approve, run init, run tests, or stop.
- Verification manifest: separates structural validation from product verification and includes fresh-copy evidence.

## 13. Closeout evidence

### Changed files

- `final-artifacts/standard-harness/.harness/test/cli-stderr-helpers.js`
- `final-artifacts/standard-harness/.harness/test/cli-stderr-helpers.test.js`
- `final-artifacts/standard-harness/.harness/test/cli-entrypoint.test.js`
- `final-artifacts/standard-harness/.harness/test/preflight-boundary.test.js`
- `final-artifacts/standard-harness/.harness/test/validator-boundary.test.js`
- `final-artifacts/standard-harness/.harness/test/init-project.test.js`
- `final-artifacts/standard-harness/.harness/test/template-health-docs.test.js`
- `final-artifacts/standard-harness/START_HERE.md`
- `final-artifacts/standard-harness/reference/manuals/human/HARNESS_MANUAL.md`
- `final-artifacts/standard-harness/reference/manuals/human/getting-started.md`
- `final-artifacts/standard-harness/verification/v2.8/docs_command_inventory.json`

### Red / green evidence

- RED baseline: original `npm.cmd test` in `final-artifacts/standard-harness` failed 3 tests because Node SQLite `ExperimentalWarning` stderr differed by PID or appeared where tests expected empty stderr.
- RED docs check: added doc test failed because `START_HERE.md` and human manual did not put AI/Codex/CI non-interactive init before the human interactive path.
- GREEN targeted warning tests: `node --test .harness/test/cli-stderr-helpers.test.js .harness/test/cli-entrypoint.test.js .harness/test/preflight-boundary.test.js .harness/test/validator-boundary.test.js` passed 14/14.
- GREEN init/docs tests: `node --test .harness/test/init-project.test.js .harness/test/template-health-docs.test.js` passed 33/33.

### Verification manifest

| Check | Result | Notes |
|---|---|---|
| Payload full tests | pass | `npm.cmd test` passed 381/381 in `final-artifacts/standard-harness`. |
| Clean payload boundary | pass | `npm.cmd run harness:payload-boundary` returned `ok: true` for `final-artifacts/standard-harness`. |
| Docs command audit | pass | `npm.cmd run docs:commands:check` returned `Result: pass`, diagnostics 0, and updated `verification/v2.8/docs_command_inventory.json`. |
| Fresh copy boundary | pass | `C:\tmp\pvh-pkt-001-smoke-20260613-064311`, `npm.cmd run harness:payload-boundary`, `ok: true`. |
| Fresh copy full tests | pass | `C:\tmp\pvh-pkt-001-smoke-20260613-064311`, `npm.cmd test`, 381/381 pass. |
| Fresh copy missing-args init | pass | `npm.cmd run harness:init -- --non-interactive --project-name "Missing Goals"` exited 1, printed missing flags and exact runnable example, and did not hang. |
| Fresh copy all-args init | pass | `npm.cmd run harness:init -- --non-interactive --project-name "PVH Smoke Project" --project-slug "pvh-smoke-project" --user-goal "사용자가 smoke 초기화를 확인한다." --ops-goal "운영자가 생성된 상태와 다음 행동을 확인한다." --approval-goal "PLN-00과 PLN-01 기준을 확인한다." --profiles none` exited 0. |
| Fresh copy post-init validation | pass | `npm.cmd run harness:validate` returned `ok: true`, `structuralReady: true`, `cutoverReady: true`. |
| Original clean payload validate | expected hold | `npm.cmd run harness:validate` returned `starter_bootstrap_pending`; this is expected pre-init clean-payload behavior, not product verification failure. |
| Root validation | pass | `python tools\harness_cli.py validate` returned errors 0, warnings 0. |

### Review results

- Engineering review: pass. The change is test/helper/docs scoped. Warning normalization is exact-block based and non-warning stderr remains observable.
- Security review: pass with existing-fixture caveat. See `.harness/reports/security/PVH-PKT-001-security-review.md`. The broader scan report `.harness/reports/security/SECURITY_REVIEW_20260612-214427.md` found two pre-existing fixture findings outside this packet's changed files.
- Devex/operator review: pass. First-use docs now show AI/Codex/CI non-interactive init before the human interactive path and explain the distinction.

### Direction principle closeout

No touched direction principle was weakened.

- Friction loop: the Node warning and init/manual friction now have regression tests and fresh-copy evidence.
- Compound engineering: reusable patterns were captured in a compound learning note for exact warning normalization and non-interactive init docs.
- TDD realism: baseline and doc failures were observed before the changes were closed as green.
- Confidence control: tests do not suppress arbitrary stderr; non-warning stderr remains visible.
- Anti-rubber-stamp: implementation only began after explicit `WORK_PACKET PVH-PKT-001` approval was recorded.
- Skill invocation: executing, TDD, security-review, and verification-before-completion procedures were used.
- Manual fidelity: updated commands were exercised by CLI tests and docs command audit.
- Token discipline: closeout cites focused command evidence instead of reproducing full logs.
- Maintenance docs: `START_HERE.md` and human manual surfaces now document AI/Codex/CI init behavior.


## Approval Evidence

- 2026-06-12T21:38:30Z: User said: I approve WORK_PACKET PVH-PKT-001 for implementation within its stated scope.
