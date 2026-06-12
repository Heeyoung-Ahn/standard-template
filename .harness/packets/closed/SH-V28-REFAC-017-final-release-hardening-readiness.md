---
packet_id: SH-V28-REFAC-017
packet_type: work
title: 'Final release hardening and readiness'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-5', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Permanent-Guardrails-Against-Another-Broad-Refactor', '.harness/reports/refactoring/SH-V28-REFAC-014-release-readiness-summary.md#follow-up-routing', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#4-packet-dependency-order', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#16-packet-sh-v28-refac-017', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#17-rollup-verification-matrix', 'final-artifacts/standard-harness/reference/runtime/RUNTIME_BOUNDARY_NOTES.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-017

**Title:** Final release hardening and readiness  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved  
**Created:** 2026-06-12

## 1. Objective

Perform the real final release-readiness pass after all remaining implementation packets close, producing evidence-only readiness and security reports without modifying payload files.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-5`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Permanent-Guardrails-Against-Another-Broad-Refactor`, `.harness/reports/refactoring/SH-V28-REFAC-014-release-readiness-summary.md#follow-up-routing`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#4-packet-dependency-order`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#16-packet-sh-v28-refac-017`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#17-rollup-verification-matrix`, `final-artifacts/standard-harness/reference/runtime/RUNTIME_BOUNDARY_NOTES.md`.
- User approval source: user message, `SH-017 패킷을 승인합니다.`, received 2026-06-12.
- Related decisions: `SH-V28-REFAC-014` is already closed as early hardening only; this packet is report-only final readiness.
- Prior solution memories checked: audit, comprehensive plan, early 014 readiness summary, remaining packet plan, closed packet evidence, security reports, and runtime boundary notes.

## 3. Scope included

- Run final entry/skill/routing scan.
- Run final language-policy scan.
- Run final version identity and compatibility marker scan.
- Run final command taxonomy scan.
- Run final reference lifecycle and deprecation index scan.
- Run final runtime boundary scan.
- Run full final verification matrix.
- Produce `.harness/reports/refactoring/SH-V28-REFAC-017-final-release-readiness.md`.
- Produce `.harness/reports/security/SH-V28-REFAC-017-security-review.md`.
- Produce a prerequisite evidence ledger covering `SH-V28-REFAC-006` through `SH-V28-REFAC-016`, with `SH-V28-REFAC-014` recorded as early-hardening caveat evidence rather than full readiness evidence.
- Record raw generated security review path if the root security review command emits a timestamped report.

## 4. Scope excluded

- No payload file edits.
- No release, publication, deployment, or approval-state mutation.
- No compatibility deletion.
- No `npm run harness:init` against the reusable clean starter payload.
- No package/export/archive creation. Package/export status must be reported as not verified by this packet unless a separate package/export packet or explicit waiver exists.
- No catch-all cleanup. Any drift must be routed to a new explicit packet unless the user grants a narrow waiver.
- No `pass with caveats` for material readiness drift. Material unresolved drift forces a `block` decision until a follow-up packet is approved/closed or a narrow explicit waiver is recorded.

## 5. Acceptance criteria

- [ ] Final readiness report includes a prerequisite ledger for `SH-V28-REFAC-006` through `SH-V28-REFAC-016`, including closeout status, verification evidence, security evidence where required, residual risk, and follow-up routing.
- [ ] `SH-V28-REFAC-014` is reviewed as early-hardening caveat evidence only; it is not treated as final readiness evidence or release approval.
- [ ] All packet-level verification for `SH-V28-REFAC-006` through `SH-V28-REFAC-016` has passed, or unresolved drift is routed to explicit follow-up packets and the final readiness decision is `block`.
- [ ] Final readiness report exists and states pass/block with evidence.
- [ ] Security review exists, records the raw generated security report path, separates known pre-existing test fixture findings from new findings, and confirms no release/deploy/approval mutation is implied.
- [ ] Language policy remains intact: human-only docs are Korean, AI-only or AI/human shared docs are English, user chat remains Korean, and AI-to-AI work remains English.
- [ ] Full readiness is not claimed if any Wave 2-4 packet remains incomplete.
- [ ] Any material unresolved drift, blocked security review, missing verification, incomplete prerequisite, source-ref conflict, new secret, destructive command concern, compatibility deletion, or approval-state mutation produces a `block` decision.
- [ ] Report-only boundary is proven with pre/post diff evidence: no changed paths under `final-artifacts/standard-harness`; allowed changed paths are only `.harness/reports/refactoring/SH-V28-REFAC-017-final-release-readiness.md`, `.harness/reports/security/SH-V28-REFAC-017-security-review.md`, and timestamped `.harness/reports/security/SECURITY_REVIEW_*.md` emitted by the root security-review command.
- [ ] Readiness report explicitly states `Package/export status: not verified by this packet; requires separate package/export packet or explicit waiver`.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Confirm dependencies | packets 006-016 are closed with ledger evidence; 014 is caveat evidence only | packet review |
| T2 | Capture pre-check diff boundary | working tree and payload diff baseline recorded | `git status --short`, `git diff --name-only -- final-artifacts/standard-harness` |
| T3 | Run final scans | entry/skill/routing/language/version/command/reference/runtime surfaces reviewed | targeted scan table |
| T4 | Run verification matrix | final commands produce evidence and expected starter holds are classified | verification commands |
| T5 | Write readiness report | pass/block decision is evidence-based and package/export status is bounded | report review |
| T6 | Write security review | authority boundaries are intact and fixture findings are dispositioned | security report |
| T7 | Closeout routing | unresolved drift has follow-up packet and readiness blocks where required | report review |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-017` and route validation passes.

Prerequisites:

- Implementation packet prerequisites: `WORK_PACKET SH-V28-REFAC-006` through `WORK_PACKET SH-V28-REFAC-013`, plus `WORK_PACKET SH-V28-REFAC-015` and `WORK_PACKET SH-V28-REFAC-016`, must be closed with passing evidence or explicitly waived.
- Historical caveat evidence: `WORK_PACKET SH-V28-REFAC-014` must be reviewed as early-hardening evidence. It is not full readiness evidence, release approval, publication approval, or deployment approval.
- Execution is blocked if any prerequisite remains active, blocks, drifts, or changes shared contracts that affect final readiness scope.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

Approval of `WORK_PACKET SH-V28-REFAC-017` authorizes only creating or updating:

- `.harness/reports/refactoring/SH-V28-REFAC-017-final-release-readiness.md`
- `.harness/reports/security/SH-V28-REFAC-017-security-review.md`
- timestamped `.harness/reports/security/SECURITY_REVIEW_*.md` emitted by the root security-review command

It does not authorize release approval, publication, deployment, payload edits, starter initialization, compatibility deletion, approval-state mutation, package/export/archive creation, or cleanup.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm run harness:validate
npm run harness:validation-report
npm run harness:status
npm run harness:packet-preflight
npm run harness:skills-check
npm run harness:doc-policy
npm run harness:docs-commands -- audit
npm run harness:payload-boundary
npm test
```

Run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py security-review --path . --write-report
```

The guarded security review must be summarized in `.harness/reports/security/SH-V28-REFAC-017-security-review.md`. If the review blocks or requires scope changes, stop and route the finding before closeout.

Also run from `C:\20_GitHub\standard-harness`:

```bash
git status --short
git diff --name-only -- final-artifacts/standard-harness
```

Expected clean-starter holds:

- `npm run harness:validate` may return `starter_bootstrap_pending` with exit 1 on the clean pre-init reusable starter. This is an expected hold, not a final-readiness failure, if no `harness:init` was run and no generated runtime state was written.
- `npm run harness:validation-report` may return `writeMode: read-only-bootstrap-pending`, null report paths, and exit 1 on the clean pre-init reusable starter. This is an expected hold, not a final-readiness failure, if no `harness:init` was run and no generated runtime state was written.
- `npm run harness:packet-preflight` may fail without an explicit packet/work item argument. Treat this as command-shape evidence only unless a packet/work-item fixture is supplied.

### 8.1 Targeted final scan table

| Surface | Command / review input | Expected evidence path | Pass / hold / block rule |
|---|---|---|---|
| Codex entry contract | review `final-artifacts/standard-harness/AGENTS.md` and targeted `rg` for required `workspace.md` entry references | readiness report entry scan section | Pass if `AGENTS.md` is the Codex entry center and `workspace.md` is not a required entry hop; block if Codex entry depends on deleted/legacy entry material. |
| Skill surface | review `final-artifacts/standard-harness/.agents/skills` plus `npm run harness:skills-check` | readiness report skill scan section | Pass if `.agents/skills` is active operational surface and generated skill docs are fresh; block on missing active skill bodies or stale generated docs. |
| Role/workflow routing | review `final-artifacts/standard-harness/.agents/workflows` and alias-routing tests | readiness report routing scan section | Pass if canonical job-title workflow names and aliases remain documented/test-covered; block on ambiguous PM/developer/documenter/day-start/day-wrap-up routing. |
| Language policy | `npm run harness:doc-policy` plus review human/manual and AI/shared surfaces | readiness report language-policy section | Pass if human-only docs remain Korean where intended and AI/shared docs remain English; block on policy drift that changes default AI read scope or human manual authority. |
| Version identity | targeted `rg` for user-facing V2.6/V2.7 drift and compatibility marker classification | readiness report version-identity section | Pass if V2.8 is current product identity and older markers are compatibility/schema/history markers; block on user-facing stale identity. |
| Command taxonomy | review `reference/commands/COMMAND_TAXONOMY.md`, `reference/commands/COMPATIBILITY_COMMAND_POLICY.md`, and `npm run harness:docs-commands -- audit` | readiness report command-taxonomy section | Pass if every public script is classified and documented commands exist; block on missing scripts, unclassified public commands, or compatibility deletion. |
| Reference lifecycle | review `reference/REFERENCE_LIFECYCLE_INDEX.md` and `reference/DEPRECATION_CANDIDATES.md` | readiness report reference-lifecycle section | Pass if major reference sections have lifecycle categories and deprecations are candidate-only; block on deletion without approved packet. |
| Runtime boundary | review `reference/runtime/RUNTIME_BOUNDARY_NOTES.md` plus boundary tests | readiness report runtime-boundary section | Pass if public wrappers and internal helper ownership are documented; block on undocumented critical-path rewiring or weakened gates. |
| Test taxonomy | review `.harness/test/TEST_TAXONOMY.md` and `npm test` | readiness report test-taxonomy section | Pass if compatibility/current/security/docs tests are classified and full suite passes; block on removed assertions or unclassified compatibility fixtures. |
| Starter seed/generated state | review `reference/runtime/STARTER_SEED_AND_GENERATED_STATE.md`, `harness:payload-boundary`, and expected bootstrap hold outputs | readiness report starter-semantics section | Pass if clean payload remains pre-init and generated state is not treated as source authority; block if `harness:init` or generated-state writes mutate the reusable payload. |
| Report-only boundary | `git status --short`; `git diff --name-only -- final-artifacts/standard-harness` | readiness report no-payload-edit section | Pass if no payload files changed; block if any payload file changed without a new explicit waiver. |

## 9. Security considerations

- Guarded because readiness reports can be misread as release approval.
- Security report path: `.harness/reports/security/SH-V28-REFAC-017-security-review.md`.
- Report must not publish, deploy, release, mutate approval state, initialize the clean starter, or delete compatibility material.
- Any unresolved approval, security, destructive command, or compatibility deletion concern must block readiness or route to a new packet.
- Known pre-existing test fixture secret-like findings must be separated from new findings. New or unexplained secret findings, deploy/release mutation, approval-state mutation, destructive command risk, compatibility deletion, or fixture expansion blocks readiness.
- The readiness report must explicitly state that package/export/archive readiness is not verified by SH-017.

## 10. Compound learning target

Capture a final-readiness pattern that stays evidence-only and cannot become unbounded cleanup.

## 11. Closeout evidence

Closed: 2026-06-12  
Closeout decision: block

Reports:

- `.harness/reports/refactoring/SH-V28-REFAC-017-final-release-readiness.md`
- `.harness/reports/security/SH-V28-REFAC-017-security-review.md`
- `.harness/reports/security/SECURITY_REVIEW_20260612-083550.md`

Verification results:

- `py tools\harness_cli.py validate --for-route execute`: pass, 0 errors / 0 warnings.
- `npm run harness:validate`: expected clean-starter hold, `starter_bootstrap_pending`, exit 1.
- `npm run harness:validation-report`: expected clean-starter hold, `writeMode: read-only-bootstrap-pending`, null report paths, exit 1.
- `npm run harness:status`: expected clean-starter hold, technical validation blocker count 1, exit 1.
- `npm run harness:packet-preflight`: expected command-shape fail without packet/work item argument, exit 1.
- `npm run harness:skills-check`: pass.
- `npm run harness:doc-policy`: pass.
- `npm run harness:docs-commands -- audit`: pass, 44 docs / 279 commands / 0 diagnostics.
- `npm run harness:payload-boundary`: block, forbidden path count 1.
- `npm test`: pass, 369/369.
- `py tools\harness_cli.py security-review --path . --write-report`: review, known pre-existing fixture findings only.

Block reason:

- `npm run harness:payload-boundary` found generated runtime state at `final-artifacts/standard-harness/.harness/operating_state.sqlite`.
- The file is ignored by Git, so `git diff --name-only -- final-artifacts/standard-harness` remained empty, but clean-payload readiness is still blocked.
- SH-017 is report-only and did not remove the file.

Follow-up routing:

- Proposed follow-up: `SH-V28-REFAC-018-clean-payload-runtime-state-remediation`.
- Required before final release readiness can be claimed: approve a cleanup/remediation packet, remove or prevent ignored generated runtime state from the reusable payload, rerun `npm run harness:payload-boundary`, and rerun the final readiness evidence needed by that packet.

Authority boundary:

- SH-017 did not publish, deploy, release, mutate approval state, run `harness:init`, delete compatibility material, create package/export archives, or edit payload files.
- SH-017 does not claim package/export readiness.
