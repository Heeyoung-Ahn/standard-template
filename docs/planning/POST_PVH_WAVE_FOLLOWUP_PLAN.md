# Post-PVH Wave Follow-up Plan

## Purpose

PVH-PKT-001 through PVH-PKT-008 completed the first post-validation hardening wave. This follow-up plan converts the remaining review gaps into a second, narrower improvement wave.

This document is a planning artifact only. It does not authorize implementation. Each implementation packet below requires explicit user approval before code, runtime, test, or documentation changes begin.

## Source Basis

- `docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md`
- `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md`
- `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md` section `2. 검증 항목별 상세 결과`
- PVH-PKT-001 through PVH-PKT-008 closeout evidence
- Subagent review of the completed PVH wave
- Subagent review of root-harness strengths versus payload implementation
- Main-agent reflection analysis against the 24 "good harness" criteria

## Direction Principles

The prior validation report's section `2. 검증 항목별 상세 결과` remains the direction source for the payload harness. Follow-up packets must not weaken these properties:

| Direction | Meaning |
|---|---|
| Friction loop | Harness friction must become evidence, review, and reusable learning. |
| Long memory | Repeated issues must be managed as solution memory with freshness/staleness handling. |
| Compound engineering | Problems found during implementation must feed the next implementation. |
| TDD realism | Feature or harness changes must keep red/green evidence meaningful. |
| Confidence control | AI must not overclaim pass, completion, approval, or release readiness. |
| Anti-rubber-stamp | User suggestions and AI output must still pass evidence and approval boundaries. |
| Product verification | Harness structural validation and product behavior verification must remain separate. |
| Security and requirement review | Security, requirement trace, and closeout review must remain independent evidence. |
| Real browser evidence | Web/UI work needs real browser evidence or an honest blocked/warn state. |
| Skill invocation | Required skills/workflows must be visible and auditable. |
| Manual fidelity | Human manuals must match actual command behavior and failure modes. |
| Anti-spaghetti | Packet modeling, tests, and review must discourage tangled implementation. |
| Refactor awareness | Long-running projects should surface refactor candidates proactively. |
| AI-assisted review | AI/Judge output is advisory only and must not gain approval authority. |
| Token discipline | Context budget must control read scope and output size. |
| Maintenance docs | Closeout should produce or update maintainable documentation. |

## Follow-up Finding Summary

| Finding | Severity | Follow-up Target |
|---|---:|---|
| Directional pilot exists, but generated evidence is mostly a skeleton unless operators manually fill lanes. | P0 | Evidence ingestion and completed pilot report |
| Requirements-to-test-to-doc traceability exists in pieces, but not as an operator-visible matrix. | P0 | Requirement trace matrix |
| AI review packaging exists, but there is no complete provider-neutral advisory review runner. | P1 | AI review runner and disagreement handling |
| Operator must run several commands to understand readiness. | P1 | Unified operator digest |
| Refactor audit is lightweight and does not yet inspect structure debt deeply. | P1 | Structure debt audit |
| First-user experience is accurate but still dense. | P2 | First-run rehearsal and manual compression |
| Recovery/idempotency paths are important but not directly rehearsed in the follow-up wave. | P1 | Recovery and context-budget policy |
| Context budget hard-fail and role max-read policy remain mostly advisory. | P1 | Recovery and context-budget policy |
| Open risk blocking needs owner, impact, mitigation, and closeout decision visibility. | P1 | Requirement trace matrix and operator digest |
| Transition preflight parity must be preserved when digest surfaces recommend next actions. | P1 | Operator digest |
| Destructive, dependency, secret, and untrusted-content guard overlays need visible hold/block states. | P1 | AI review runner and operator digest |
| Reviewer profile and specialist/residual-risk disposition are not explicit enough in trace/digest outputs. | P1 | Requirement trace matrix and operator digest |
| Packaging, migration, and version-upgrade readiness need more than payload-boundary smoke. | P2 | Packaging and migration readiness smoke |

## Implementation Packets

### PVH-FUP-001 Directional Pilot Evidence Completion

Priority: P0  
Risk mode: guarded  
Route: execute after explicit approval

Goal: turn `harness:directional-pilot` from an evidence skeleton into a completed pilot evidence pipeline that can ingest actual verification results from a fresh copied payload run.

Scope included:

- Add an evidence ingestion path for directional pilot output.
- Support a JSON evidence file or manifest that records command, status, artifact path, and lane mapping.
- Validate evidence manifest fields for command, exit code, cwd, timestamp, artifact path, artifact existence, artifact hash when available, source lane, and generated-versus-manual provenance.
- Produce a completed Markdown report that distinguishes `pass`, `warn`, `hold`, `block`, `blocked_environment`, `not_run_agent_error`, and `not_required`.
- Keep clean-payload, initialized-project, product behavior, browser evidence, security review, context budget, compound learning, manual-following, and closeout-preflight lanes separate.
- Add a checked-in sample completed pilot fixture that does not contain secrets or raw browser/session data.
- Stabilize lane taxonomy and evidence key names so later trace-matrix and digest packets can consume pilot output without redefining schema.

Scope excluded:

- Live provider-backed AI review.
- New dependencies.
- Treating pilot output as approval, closeout, release, or risk acceptance.

Acceptance:

- `harness:directional-pilot -- --apply --evidence-file <file>` produces a completed JSON and Markdown report.
- A manually edited JSON file is not enough to produce a `pass` when required artifacts, exit codes, hashes, or provenance checks are missing.
- Completed JSON and Markdown outputs have golden assertions for required lanes, direction-principle evidence keys, product-versus-harness conclusions, and authority-denial text.
- Missing required lanes remain visible as `hold` or `warn`, not false `pass`.
- A fresh copied payload run can follow the guide and generate a complete report from recorded command results.
- Browser fallback evidence remains policy-bound and cannot be upgraded to pass unless the policy allows it.

Verification:

- Targeted RED/GREEN tests for evidence ingestion, artifact existence/hash checks, generated-versus-manual provenance, missing-lane handling, status classification, lane taxonomy compatibility, and authority denial.
- Golden/sample output tests for completed JSON and Markdown reports.
- Fresh copied payload pilot smoke.
- `npm.cmd test` in `final-artifacts/standard-harness`.
- `npm.cmd run harness:payload-boundary`.
- Root `python tools\harness_cli.py validate`.
- Packet-bound security review.

### PVH-FUP-002 Requirement Trace Matrix

Priority: P0  
Risk mode: guarded  
Route: execute after explicit approval

Goal: make requirements traceability visible as a first-class operator artifact: requirement -> packet -> implementation file -> test -> evidence -> documentation -> risk/review status.

Scope included:

- Add a trace matrix command or report builder.
- Parse existing packet fields, requirement references, verification manifests, evidence manifests, security review artifacts, and documentation links.
- Report missing links as `warn` or `hold` depending on lane strictness.
- Distinguish product requirement coverage from harness structural validation coverage.
- Include reviewer profile, specialist reviewer routing, security reviewer status, residual-risk disposition, risk owner, risk impact, mitigation, and closeout blocking decision fields when those artifacts exist.
- Add manual guidance for how to author traceable requirements and packet source refs.

Scope excluded:

- Full semantic requirement inference from arbitrary prose.
- Automatically approving requirement coverage.
- Rewriting old closed packets except for optional sample fixtures.

Acceptance:

- A sample product packet shows every requirement mapped to at least one test/evidence item.
- Missing test or evidence links are flagged with actionable next steps.
- The matrix explicitly states whether each row is product behavior, harness validation, security review, browser evidence, or documentation.
- Open critical risk rows expose owner, impact, mitigation, and whether implementation or closeout must remain blocked.
- Reviewer profile and specialist/residual-risk disposition are visible when required by the packet risk class.
- Generated trace output cannot mark a packet as complete.

Verification:

- Targeted tests for complete trace, missing evidence, missing doc, missing security review, and harness/product validation separation.
- Manual command audit.
- `npm.cmd test`.
- `npm.cmd run harness:payload-boundary`.
- Root validation and security review.

### PVH-FUP-003 Advisory AI Review Runner

Priority: P1  
Risk mode: guarded  
Route: execute after explicit approval

Goal: complete the AI-assisted review surface as a provider-neutral advisory runner with redaction, prompt-injection containment, schema validation, and disagreement handling.

Scope included:

- Extend the current AI review package so it can be consumed by an offline/mock provider and, later, by a real provider adapter.
- Define input and output schemas for advisory findings.
- Add redaction and bounded transcript checks before model-facing package generation.
- Surface destructive-command, dependency/supply-chain, secret-sensitive, and untrusted-content overlays as evidence-only inputs.
- Add disagreement disposition fields: accepted, rejected, needs-human-review, deferred.
- Prove AI review output cannot approve implementation, close risks, release, or override human/reviewer authority.

Scope excluded:

- Real network/API calls.
- Credential handling.
- New runtime dependencies unless a later packet explicitly opens dependency intake.
- Making AI review mandatory for every packet.

Acceptance:

- Mock advisory review can read an AI review package and produce schema-valid findings.
- Prompt-injection-like text remains inert evidence.
- Secret-looking values are redacted or blocked before packaging.
- Destructive, dependency, secret, and untrusted-content overlays remain advisory evidence and cannot mutate guard, approval, risk, or release state.
- Disagreement handling is recorded without mutating approval state.

Verification:

- Targeted tests for schema validation, redaction, injection containment, disagreement disposition, and authority denial.
- Docs/manual audit for advisory-only language.
- `npm.cmd test`.
- Payload boundary and root validation.
- Packet-bound security review.

### PVH-FUP-004 Unified Operator Readiness Digest

Priority: P1  
Risk mode: guarded  
Route: execute after explicit approval

Goal: reduce operator friction by summarizing status, next action, risks, context budget, browser evidence, security review, trace matrix, and closeout readiness in one digest.

Scope included:

- Add a read-only digest command that aggregates existing surfaces.
- Show `decision`, `blocking`, `nextAction`, `validationKind`, and source artifact paths.
- Include a non-technical summary and a technical evidence table.
- Preserve raw artifact links so operators can inspect failures without reading all logs first.
- Distinguish structural validation from product verification.
- Display open risk owner, impact, mitigation, severity, and whether implementation or closeout remains blocked.
- Display reviewer profile, specialist reviewer routing, security reviewer status, and residual-risk disposition when present.
- Display destructive-command, dependency/supply-chain, secret-sensitive, and untrusted-content guard overlays as `hold` or `block` when applicable.
- Verify digest decisions stay consistent with authoritative packet-preflight, transition, risk-gate, and guard decisions.

Scope excluded:

- Mutating state.
- Closing packets, risks, decisions, or reviews.
- Replacing existing specific commands.

Acceptance:

- Digest gives a single next safe action for common states: ready, warn, hold, block, blocked environment.
- Digest points to the specific command needed to unblock each failing surface.
- Digest remains read-only.
- Output stays concise enough for context budget discipline.
- Digest cannot label a packet ready when authoritative transition, risk, guard, browser, trace, security, or closeout preflight surfaces would block it.
- Open critical risks produce visible blocking status with owner, impact, mitigation, and next action.
- Digest output includes authority-denial wording for approval, closeout, release, and residual-risk acceptance.

Verification:

- Targeted tests for ready, hold, block, warn, and missing-artifact states.
- Targeted tests for transition-preflight parity, risk-gate parity, guard-overlay parity, reviewer-profile display, and false-ready prevention.
- Golden output assertions for scope, decision, blocking, nextAction, validationKind, source paths, authority denial, and open-risk fields.
- `npm.cmd test`.
- Payload boundary and root validation.

### PVH-FUP-005 Structure Debt And Refactor Audit

Priority: P1  
Risk mode: standard  
Route: execute after explicit approval

Goal: strengthen anti-spaghetti and long-project refactor awareness by detecting structural debt beyond oversized file heuristics.

Scope included:

- Extend refactor audit to report oversized files, hotspot files, duplicate command wiring, circular imports where detectable, runtime/manual/test boundary violations, and repeated logic candidates.
- Output severity, rationale, source path, and recommended packet type.
- Keep findings advisory unless a packet explicitly enables strict thresholds.
- Add examples showing how to convert audit findings into a refactor packet.

Scope excluded:

- Large refactors in the audit packet itself.
- New heavy static-analysis dependencies.
- Automatic code rewriting.

Acceptance:

- Audit identifies at least sample fixtures for oversized, duplicated, and boundary-crossing patterns.
- Findings include clear next actions and do not block unrelated work by default.
- Strict mode can convert selected severe findings into `hold` without mutating code.

Verification:

- Targeted tests for each finding type and advisory/strict modes.
- Manual docs command audit.
- `npm.cmd test`.
- Payload boundary and root validation.

### PVH-FUP-006 First-Run Rehearsal And Manual Compression

Priority: P2  
Risk mode: standard  
Route: execute after explicit approval

Goal: make the first-user path shorter and more verifiable without weakening the detailed manuals.

Scope included:

- Add a 5-minute first-run rehearsal that uses non-interactive init, status, first-packet readiness, trace expectations, browser evidence states, and closeout caveats.
- Add a manual compression pass that points first-time users to one primary path and keeps advanced material behind links.
- Add a manual fidelity test that executes or preflights the first-run command blocks in a fresh copied payload.
- Keep explicit warning that `harness:validate` is not product verification.

Scope excluded:

- Removing detailed manuals.
- Changing runtime behavior unless a command example is invalid.
- Hiding strict/high-risk flows.

Acceptance:

- A new operator can follow one page without choosing among multiple competing quickstarts.
- Every command block in the rehearsal is executable, safely preflighted, or explicitly marked manual-only.
- The rehearsal maps each state to an exact next operator action.
- The rehearsal points packaging, migration, and version-upgrade concerns to the dedicated readiness smoke packet rather than hiding them behind payload-boundary pass.

Verification:

- Fresh copied payload manual rehearsal smoke.
- Docs command audit.
- Manual fidelity targeted tests.
- `npm.cmd test`.
- Payload boundary and root validation.

### PVH-FUP-007 Recovery And Context Budget Policy

Priority: P1  
Risk mode: guarded  
Route: execute after explicit approval

Goal: make recovery/idempotency and context-budget enforcement testable instead of relying on advisory documentation.

Scope included:

- Add a recovery rehearsal that covers `sync-state`, context repair, generated-artifact drift, active packet/runtime-state mismatch, failed transition retry, partial pilot output, and SQLite lock or unavailable-state scenarios where safely reproducible.
- Add report-first repair behavior: commands should diagnose and recommend repair before mutating state.
- Add role-based context budget policy with advisory, warn, and optional hard-fail modes.
- Add max-read settings by role/lane and tests proving hard-fail is not confused with advisory warnings.
- Feed recovery and context-budget state into the operator digest without giving the digest repair authority.

Scope excluded:

- Destructive database repair.
- Silent state mutation.
- Runtime dependency changes.
- Treating generated summaries as authority.

Acceptance:

- Recovery rehearsal can reproduce drift or partial-artifact scenarios and report a precise next action.
- Re-running repair-safe commands is idempotent or reports why it cannot proceed.
- Context budget advisory, warn, and hard-fail modes are distinct in output and exit behavior.
- Role/lane max-read violations can block only when strict policy is enabled.
- Recovery output cannot approve, close, release, or accept residual risk.

Verification:

- Targeted tests for drift detection, repair recommendation, idempotent retry, failed transition retry, partial pilot output, and unavailable/locked-state classification.
- Targeted tests for context budget advisory, warn, hard-fail, and role max-read policy.
- Digest integration fixture proving recovery/context holds are visible but read-only.
- `npm.cmd test`.
- Payload boundary and root validation.
- Packet-bound security review.

### PVH-FUP-008 Packaging, Migration, And Version Readiness Smoke

Priority: P2  
Risk mode: standard  
Route: execute after explicit approval

Goal: make release-payload packaging, migration notes, and version-upgrade readiness explicit enough for future maintainers.

Scope included:

- Add a packaging readiness smoke that goes beyond `harness:payload-boundary` by checking command taxonomy, package scripts, starter copy behavior, migration notes, version/change notes, and manual entry points.
- Add a migration/version checklist for payload runtime schema changes, command aliases, deprecated docs, and rollback notes.
- Add a sample release-readiness report that separates reusable payload checks from initialized-project checks.
- Ensure packaging readiness output remains evidence only and cannot deploy or publish.

Scope excluded:

- Publishing to npm or any external registry.
- Production deployment.
- New release automation requiring credentials.
- Breaking old command aliases unless a future packet explicitly deprecates them.

Acceptance:

- Packaging smoke reports payload boundary, starter copy, command taxonomy, docs entry points, migration notes, and version notes.
- Missing migration or rollback notes produce `warn` or `hold` with an exact next action.
- Release-readiness output cannot claim production deployment readiness.
- Manual first-run rehearsal links to packaging readiness for maintainers without burdening first-time product builders.

Verification:

- Targeted tests for complete packaging readiness, missing migration notes, missing rollback notes, command taxonomy drift, and authority denial.
- Fresh copied payload packaging smoke.
- Docs command audit.
- `npm.cmd test`.
- Payload boundary and root validation.

## Recommended Execution Order

1. `PVH-FUP-001 Directional Pilot Evidence Completion`
2. `PVH-FUP-002 Requirement Trace Matrix`
3. `PVH-FUP-004 Unified Operator Readiness Digest`
4. `PVH-FUP-003 Advisory AI Review Runner`
5. `PVH-FUP-005 Structure Debt And Refactor Audit`
6. `PVH-FUP-007 Recovery And Context Budget Policy`
7. `PVH-FUP-008 Packaging, Migration, And Version Readiness Smoke`
8. `PVH-FUP-006 First-Run Rehearsal And Manual Compression`

Rationale:

- The pilot and trace matrix close the biggest evidence gaps first.
- The operator digest should then consume those new surfaces.
- AI review and structure debt audit are important but advisory; they should land after evidence and trace foundations.
- Recovery/context policy and packaging readiness land before manual compression so the first-run material can point to the final command surface without overloading beginners.
- Manual compression is last so it documents the final command surface of this follow-up wave.

## Verification Matrix

| Area | Command or check | Expected |
|---|---|---|
| Root state | `python tools\harness_cli.py validate` | pass |
| Payload tests | `cd final-artifacts\standard-harness; npm.cmd test` | pass |
| Payload boundary | `cd final-artifacts\standard-harness; npm.cmd run harness:payload-boundary` | pass |
| Directional pilot | `npm.cmd run harness:directional-pilot -- --apply --evidence-file <fixture>` | complete report, no false pass |
| Requirement trace | trace matrix command/report | product/harness/security/browser/doc lanes visible |
| AI review | advisory mock review | schema-valid, redacted, no approval authority |
| Operator digest | digest command | next safe action and blockers visible |
| Structure debt | refactor audit command | advisory findings with packet recommendations |
| Recovery/idempotency | recovery rehearsal | drift/partial/unavailable states report precise next actions |
| Context budget policy | context budget strict fixture | advisory, warn, and hard-fail modes remain distinct |
| Packaging readiness | packaging smoke | payload boundary, migration notes, version notes, and command taxonomy visible |
| Manual fidelity | fresh copied payload rehearsal | command blocks pass or are honestly classified |
| Security review | `python tools\harness_cli.py security-review --path final-artifacts\standard-harness --write-report` | no unresolved touched-file critical finding |

## Approval Boundary

This plan does not authorize implementation.

Opening a packet from this plan authorizes drafting only. Implementation requires a separate explicit approval that names the work packet, for example:

```text
I approve WORK_PACKET PVH-FUP-001 for implementation within its stated scope.
```

Non-authority examples:

- this plan,
- prior PVH-PKT approvals,
- generated summaries,
- subagent recommendations,
- validation reports,
- directional pilot output,
- AI review output,
- operator digest output.

## Proposed Next Packet

Open `PVH-FUP-001 Directional Pilot Evidence Completion` first.

Reason:

- It directly addresses the strongest remaining subagent finding.
- It converts PVH-PKT-008 from a runnable evidence skeleton into a completed evidence loop.
- It creates the regression evidence substrate that later trace matrix, operator digest, AI review, and manual fidelity packets can reuse.
