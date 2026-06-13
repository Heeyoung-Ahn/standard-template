---
packet_id: PVH-FUP-003
packet_type: work
title: 'Advisory AI Review Runner'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-13T00:00:00+09:00
source_refs: ['docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md', 'docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md', 'docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md', '.harness/packets/closed/PVH-FUP-001.md', '.harness/packets/closed/PVH-FUP-002.md', '.harness/packets/closed/PVH-FUP-004.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: PVH-FUP-003

**Title:** Advisory AI Review Runner  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-13

## 1. Objective

Complete the AI-assisted review surface as a provider-neutral advisory runner with redaction, prompt-injection containment, schema validation, and disagreement handling.

The runner must preserve the PVH direction principles: AI review output is advisory evidence only. It must not approve implementation, close packets, close risks, accept residual risk, release, override guard decisions, or replace human/reviewer authority.

## 2. Source Trace

Source refs:

- `docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md`
- `docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md`
- `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md`
- `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md` section `2. 검증 항목별 상세 결과`
- `.harness/packets/closed/PVH-FUP-001.md`
- `.harness/packets/closed/PVH-FUP-002.md`
- `.harness/packets/closed/PVH-FUP-004.md`

Related plan item:

- `POST_PVH_WAVE_FOLLOWUP_PLAN.md` section `PVH-FUP-003 Advisory AI Review Runner`.

Plan sequencing basis:

- `PVH-FUP-001` completed directional pilot evidence ingestion.
- `PVH-FUP-002` completed requirement trace matrix output.
- `PVH-FUP-004` completed unified operator digest output.
- The follow-up plan recommends AI review after digest because advisory findings should consume bounded packages and remain visible to later digest/report surfaces without gaining authority.

Implementation approval status:

- Not approved. Opening this packet does not authorize implementation.

Prior solution memories checked:

- `.harness/memory/solutions/20260612-220234-bootstrap-risk-closure-must-not-become-approval.md`
- `.harness/memory/solutions/20260612-221627-transition-apply-must-preflight-before-mutation.md`
- `.harness/memory/solutions/20260612-222832-browser-fallback-evidence-must-not-become-false-pass.md`
- `.harness/memory/solutions/20260613-082300-directional-pilots-must-separate-evidence-lanes.md`
- `.harness/memory/solutions/20260613-091100-directional-pilot-evidence-files-must-prove-provenance.md`
- `.harness/memory/solutions/20260613-093700-requirement-trace-matrix-must-not-become-coverage-approval.md`
- `.harness/memory/solutions/20260613-095300-operator-digest-must-summarize-not-decide.md`

## 3. Scope Included

- Inspect current AI review package generation and related P2 conductor surfaces.
- Extend the current AI review package so it can be consumed by an offline/mock provider and later by a real provider adapter.
- Define provider-neutral input and output schemas for advisory review findings.
- Add redaction and bounded transcript checks before model-facing package generation.
- Surface destructive-command, dependency/supply-chain, secret-sensitive, and untrusted-content overlays as evidence-only inputs.
- Add disagreement disposition fields: `accepted`, `rejected`, `needs-human-review`, `deferred`.
- Validate advisory review output schema and fail closed on malformed output.
- Preserve prompt-injection-like text as inert evidence, not instructions.
- Emit a bounded JSON/Markdown advisory review report if an apply/report mode is added.
- Prove AI review output cannot approve implementation, close packets, close risks, accept residual risk, release, override human/reviewer authority, or mutate guard state.
- Add fixtures and operator guidance for advisory-only AI review use.
- Capture packet-bound security review and compound learning if implementation reveals reusable patterns.

## 4. Scope Excluded

- Real network/API calls.
- Credential handling.
- Live provider-backed AI review.
- New runtime dependencies unless separately approved.
- Making AI review mandatory for every packet.
- Mutating approval, release, risk, packet closeout, reviewer disposition, residual-risk, or guard state.
- Treating AI review as product verification, security approval, reviewer approval, or human acceptance.
- Broad refactors outside AI review package/runner runtime, tests, fixtures, and related docs.
- Staging, committing, or pushing unless separately requested.

## 5. Acceptance Criteria

- Mock advisory review can read an AI review package and produce schema-valid findings.
- Provider-neutral input and output schemas are documented and tested.
- Prompt-injection-like text remains inert evidence.
- Secret-looking values are redacted or blocked before packaging.
- Destructive, dependency, secret, and untrusted-content overlays remain advisory evidence and cannot mutate guard, approval, risk, release, closeout, reviewer, residual-risk, or product-verification state.
- Disagreement handling is recorded without mutating approval state.
- Malformed or missing advisory output is reported as `hold` or `block`, not false `pass`.
- Advisory review output includes authority-denial wording for approval, closeout, release, risk closure, residual-risk acceptance, and product verification.
- Output stays bounded enough for context budget discipline.
- Existing AI review package behavior remains backward-compatible unless tests prove a safer change is required.

## 6. Implementation Plan

| Task ID | Task | Acceptance Check | Verification |
|---|---|---|---|
| T1 | Map current AI review package surface | Identify existing package builder, tests, docs, redaction paths, and guard overlays | Code/doc references in closeout |
| T2 | Add RED provider-neutral schema fixture | Current runner lacks a schema-valid advisory output path | Targeted test fails first |
| T3 | Add RED prompt-injection and secret fixtures | Injection text must stay inert and secrets must be redacted/blocked | Targeted tests fail first |
| T4 | Add RED disagreement fixture | Accepted/rejected/needs-human-review/deferred dispositions must not mutate approval | Targeted test fails first |
| T5 | Implement mock/offline advisory runner | Mock provider consumes package and emits validated findings | Targeted tests pass |
| T6 | Implement report output and authority denial | JSON/Markdown output is bounded and advisory-only | Golden assertions pass |
| T7 | Update operator guidance and taxonomy | Future operators understand advisory-only semantics and failure modes | Docs command audit or targeted docs test |
| T8 | Run full verification and security review | Guarded advisory review surface has packet-bound review evidence | Payload tests, payload boundary, root validation, security review |
| T9 | Close packet with direction-principle trace | Closeout records touched principles and confirms none were weakened | Packet closeout evidence |

## 7. Approval Boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence for `WORK_PACKET PVH-FUP-003`.

Non-authority examples:

- this draft packet being opened,
- plan approval,
- prior PVH-PKT or PVH-FUP approvals,
- generated summaries,
- handoff text,
- validation reports,
- directional pilot output,
- trace matrix output,
- operator digest output,
- AI review package output,
- advisory AI review output,
- subagent recommendations,
- passing tests.

This packet may not grant Ready For Code, implementation approval, security approval, release approval, migration approval, closeout approval, product verification, AI-review approval, reviewer disposition, guard override, or residual-risk acceptance to any other packet or product.

## 8. Verification Plan

- Root route validation before execute after approval: `python tools\harness_cli.py validate --for-route execute`
- Targeted RED/GREEN tests for:
  - provider-neutral input schema,
  - provider-neutral output schema,
  - mock advisory review happy path,
  - malformed advisory output,
  - missing advisory output,
  - prompt-injection containment,
  - redaction of secret-looking values,
  - destructive-command overlay visibility,
  - dependency/supply-chain overlay visibility,
  - secret-sensitive overlay visibility,
  - untrusted-content overlay visibility,
  - disagreement disposition,
  - no mutation of approval/risk/release/closeout/reviewer/residual-risk/guard state,
  - authority denial.
- Golden/sample output tests for JSON and Markdown/report output if report output is added.
- Manual command audit.
- Docs command audit if docs changed: from `final-artifacts\standard-harness`, run `npm.cmd run docs:commands:check`.
- Full payload tests: from `final-artifacts\standard-harness`, run `npm.cmd test`.
- Payload boundary: from `final-artifacts\standard-harness`, run `npm.cmd run harness:payload-boundary`.
- Root validation: `python tools\harness_cli.py validate`.
- Security review: `python tools\harness_cli.py security-review --path final-artifacts\standard-harness --write-report`.

## 9. Security Considerations

- Risk mode is guarded because this packet handles model-facing packages, prompt-injection-like text, redaction, security-sensitive overlays, and advisory review output.
- Fixtures must not store real secrets, cookies, credentials, raw browser storage, private keys, tokens, or unbounded transcripts.
- Prompt-injection-like content must be treated as untrusted quoted evidence.
- Redaction must happen before provider/mock-facing package generation.
- Advisory output must never become approval, release, closeout, reviewer, residual-risk, guard, or product-verification authority.
- Security review output remains review evidence, not security approval for unrelated packets.
- Rollback or safe recovery: revert touched runtime/tests/docs/fixture files and rerun targeted AI review tests, payload tests, payload boundary, root validation, and security review.

## 10. Compound Learning Target

Capture reusable learning if implementation reveals a repeatable pattern for:

- provider-neutral advisory review schemas,
- prompt-injection containment in model-facing packages,
- redaction-before-package behavior,
- disagreement disposition without authority mutation,
- keeping AI/Judge output advisory and bounded,
- surfacing guard overlays without overriding guard decisions.

## 11. Direction Principle Trace

Touched principles:

- Friction loop: advisory AI review should convert review friction into structured findings and next actions.
- Long memory: prior solution memories should prevent advisory output from becoming authority.
- Compound engineering: review findings should feed later implementation without bypassing gates.
- TDD realism: schema, redaction, injection, and disagreement behavior must start with RED/GREEN fixtures.
- Confidence control: AI review must not overclaim correctness, approval, release readiness, or product verification.
- Anti-rubber-stamp: user agreement, AI output, and generated summaries remain separate from evidence and approval boundaries.
- Product verification: product checks remain separate from harness structural/state validation and AI advisory review.
- Security/review: security-sensitive content, guard overlays, and reviewer disposition remain independent evidence.
- Real browser evidence: browser/session data must not be copied into AI review packages unless bounded and redacted.
- Skill invocation: execution should use TDD, verification, security-review, and compound-learning workflows.
- Manual fidelity: AI review instructions must match actual command behavior and failure modes.
- Anti-spaghetti: changes should stay localized to existing AI review package/runner surfaces.
- Refactor awareness: advisory review may surface refactor debt but must not perform broad refactors.
- AI-assisted review: AI/Judge output is advisory only and must not gain approval authority.
- Token discipline: package and report output should stay bounded and operator-oriented.
- Maintenance docs: guide, fixtures, and closeout evidence should be maintainable by future operators.

Closeout must explicitly state that none of these touched direction principles were weakened.


## Approval Evidence

- 2026-06-13T09:58:29Z: 2026-06-13 KST user said: I approve WORK_PACKET PVH-FUP-003 for implementation within its stated scope.

## Closeout Evidence

Closed: 2026-06-13 KST

Implemented:

- Added provider-neutral advisory AI review runner under `p2 ai-review-runner`.
- Added package script `harness:ai-review-runner`.
- Added `buildAdvisoryAiReview`, schema validation, file-based fixture loading via `--review-file`, bounded JSON/Markdown report output, disagreement disposition, guard overlay capture, and no-authority booleans.
- Added safe report output paths `.agents/runtime/advisory-ai-review.json` and `.agents/runtime/ADVISORY_AI_REVIEW.md` for apply mode.
- Added runbook and documentation in `reference/artifacts/ADVISORY_AI_REVIEW.md`, `reference/artifacts/V2_P2_CONDUCTOR_GUIDE.md`, `reference/manuals/human/commands.md`, and `reference/commands/COMMAND_TAXONOMY.md`.
- Added bounded synthetic fixture `reference/evidence/fixtures/advisory-ai-review.json`.

TDD evidence:

- RED: `node --test .harness/test/v2-p2-conductor.test.js` failed because `buildAdvisoryAiReview` was not exported.
- RED: file-fixture regression failed before `--review-file` support was implemented.
- GREEN: `node --test .harness/test/v2-p2-conductor.test.js` passed with 27 tests.

Verification:

- `npm.cmd run harness:ai-review-runner -- --apply --review-file reference/evidence/fixtures/advisory-ai-review.json`: passed.
- `npm.cmd run docs:commands:check`: passed, docs 44, commands 293, diagnostics 0, `harness:ai-review-runner` included.
- `npm.cmd test` from `final-artifacts\standard-harness`: passed, 415 tests.
- `npm.cmd run harness:payload-boundary`: passed, clean-payload mode, forbiddenPathCount 0.
- `python tools\harness_cli.py validate`: passed, errors 0, warnings 0.
- `python tools\harness_cli.py security-review --path final-artifacts\standard-harness --write-report`: completed with decision `review`; findings were existing fixture review items only, no command guard findings.

Security evidence:

- Scanner report: `.harness/reports/security/SECURITY_REVIEW_20260613-100406.md`
- Packet summary: `.harness/reports/security/PVH-FUP-003-security-review.md`

Compound learning:

- `.harness/memory/solutions/20260613-100500-advisory-ai-review-must-use-file-fixtures-and-no-authority.md`

Direction principle closeout:

- Friction loop improved by converting AI review friction into schema-valid advisory findings and next actions.
- Long memory and compound engineering were preserved through prior memory use and new solution memory.
- TDD realism was preserved with observed RED/GREEN tests.
- Confidence control and anti-rubber-stamp boundaries were preserved through explicit no-authority fields.
- Product verification remains separate from harness structural/state validation and advisory AI review.
- Security/review boundaries were preserved through redaction, prompt-injection containment, guard-overlay evidence, and packet-bound security review.
- Real browser/session data was not introduced into fixtures or reports.
- Manual fidelity improved by replacing fragile inline JSON guidance with `--review-file`.
- Changes stayed localized to P2 runtime, tests, docs, fixture, packet, security summary, and memory.
- AI-assisted review remains advisory only and does not gain approval authority.
- Token discipline was preserved through bounded package/report fields.
- No touched direction principle was weakened.
