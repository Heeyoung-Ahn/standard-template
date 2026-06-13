# Post-Validation Harness Hardening Plan

## Purpose

검증 보고서 `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md`에서 발견한 문제를 다음 하네스 개선 wave로 전환한다.

이 문서는 구현 자체가 아니라 구현 계획이다. 실제 변경은 active work packet `SH-PVH-001`이 명시 승인된 뒤 진행한다.

## Direction Principles

보고서의 `2. 검증 항목별 상세 결과`는 앞으로 만드는 하네스의 방향성 기준이다. 개선 작업은 아래 원칙을 약화시키면 안 된다.

| Direction | Meaning |
|---|---|
| Friction loop | 하네스 마찰은 숨기지 않고 evidence, review, learning으로 환류한다. |
| Long memory | 반복 문제는 solution note, learning, staleness check로 관리한다. |
| Compound engineering | 구현 중 문제는 다음 구현을 더 쉽게 만드는 패턴으로 승격한다. |
| TDD realism | 기능 변경은 red/green evidence를 남긴다. |
| Confidence control | AI가 완료/승인/통과를 과장하지 못하게 gate가 막는다. |
| Anti-rubber-stamp | 사용자 의견도 evidence와 approval boundary를 통과해야 한다. |
| Product verification | harness validation과 제품 기능 검증을 분리한다. |
| Security and requirement review | 보안, 요구사항 trace, closeout review는 독립 evidence로 남긴다. |
| Real browser evidence | 웹 UI는 HTTP smoke만으로 통과시키지 않는다. 실제 브라우저 또는 명확한 blocked state가 필요하다. |
| Skill invocation | 작업 성격에 맞는 skill/role/workflow가 자동으로 드러나야 한다. |
| Manual fidelity | 사람용 매뉴얼은 실제 명령, 실패 모드, 절차와 일치해야 한다. |
| Anti-spaghetti | packet modeling, module boundary, review가 코드 엉킴을 방지해야 한다. |
| Refactor awareness | 장기 프로젝트에서 누적 코드 상태와 리팩터링 후보를 능동적으로 드러낸다. |
| AI-assisted review | 기계적 테스트 외 AI judge/reviewer는 advisory와 authority boundary를 명확히 둔다. |
| Token discipline | context budget은 읽기 범위와 출력 범위를 억제한다. |
| Maintenance docs | 유지보수 문서는 closeout 산출물로 생성/갱신된다. |

## Source Findings

| Finding | Priority | Improvement Target |
|---|---:|---|
| Node 24 SQLite `ExperimentalWarning` 때문에 fresh payload test 3개 실패 | P0 | Test warning normalization |
| `harness:init` 기본 interactive 흐름이 Codex/CI에서 실패 | P0 | Non-interactive init hardening |
| bootstrap risk를 닫는 공식 명령/문서가 부족 | P0 | Risk closure command and manual |
| `transition --apply`가 validation 실패 후에도 상태를 먼저 바꿈 | P0 | Pre-apply validation ordering |
| Codex Browser screenshot timeout 시 strict evidence fallback 부재 | P0 | Browser DOM/session fallback |
| Reviewer profile classifier가 lightweight local app에 과잉 escalation | P1 | Negative-signal risk/profile classifier |
| `harness:guard`가 boundary 없이 실패할 때 next action이 부족 | P1 | Guard output and examples |
| Security review JSON 필수 필드가 manual에 부족 | P1 | Security schema example docs |
| Verification Manifest literal marker가 manual에 부족 | P1 | Packet/manual examples |
| LLM judge는 not-run/advisory 수준 | P2 | AI-assisted review path |
| context budget은 advisory 중심 | P2 | Optional hard budget policy |
| 리팩터링 제안은 수동 review 중심 | P2 | Boundary/coupling audit candidate |

## Cross-Cutting Implementation Policies

### Setup And Dependency Policy

- Product payload changes must keep the current dependency-free starter posture unless a packet explicitly opens dependency intake.
- Any new package, runtime, browser automation dependency, or Node flag wrapper must include dependency rationale and rollback.
- Setup docs must distinguish root maintainer commands from payload user commands.
- Fresh-copy verification is required for init, test, payload-boundary, and browser evidence changes.

### Security, Permission, Secret, And Injection Policy

- Approval, risk, transition, guard, and browser evidence changes are guarded surfaces.
- Security review must scan for secret exposure, permission/approval bypass, prompt/tool injection wording, and false pass states.
- Browser/session evidence must not store secrets, raw cookies, credentials, or unbounded transcripts.
- Any AI-assisted review path must treat model output as advisory and must not grant approval, closeout, or release authority.

### Rollback And Migration Policy

- Runtime changes must be patch-level and reversible by reverting the touched files in `final-artifacts/standard-harness`.
- State/schema changes must include migration/backward-compatibility notes and a fixture proving old starter state is still readable or fails clearly.
- Manual/doc changes must keep old command aliases unless a packet explicitly deprecates them.
- No packet may copy root operating harness files into the reusable payload as a rollback shortcut.

### Observability And Operator Policy

- Every changed command must print: scope, decision, blocking state, next action, and whether the result is structural validation or product verification.
- CLI-facing packets must include golden/sample output assertions for `scope`, `decision`, `blocking`, `nextAction`, and `validationKind`.
- Reports must use operator-readable states: `pass`, `warn`, `hold`, `block`, `not_required`, `blocked_environment`, `not_run_agent_error`.
- Non-technical operators must be able to tell whether the next step is approve, revise packet, run verification, or stop.

### Direction Principle Closeout Policy

- Every implementation packet must list which Direction Principles it touches.
- Packet closeout must explicitly state that no touched Direction Principle was weakened.
- If a change intentionally narrows a Direction Principle, it must return to planning and require explicit user approval before implementation continues.

## Implementation Packets

### PVH-PKT-001 Test And Init Determinism

Priority: P0

Required behavior:

- Fresh payload `npm test` must not fail only because Node emits SQLite experimental warnings.
- Non-interactive `harness:init` must fail fast with a precise example or run deterministically when required flags are present.
- Manual quickstart must show AI/Codex/CI non-interactive init first.

Acceptance:

- Fresh copied payload `npm.cmd test` passes under current Node or warning normalization is explicitly tested.
- Non-interactive init with all required flags succeeds.
- Non-interactive init missing required fields exits with a clear command example.
- `START_HERE.md` and human manual explain interactive vs non-interactive init.

Verification:

- `cd final-artifacts/standard-harness; npm.cmd test`
- Fresh copy init smoke with `--non-interactive`.
- Targeted Node test for CLI stderr warning normalization.

### PVH-PKT-002 Bootstrap Risk Closure And Approval Boundary

Priority: P0

Required behavior:

- Operators can close or defer bootstrap risks through a documented command without direct DB scripting.
- Decision/risk closure remains auditable and cannot be used to bypass approval.

Acceptance:

- A starter initialized with bootstrap risk can be moved to first-packet readiness through official CLI only.
- Closure requires reason/evidence.
- Closure fails without explicit reason and evidence.
- Closure cannot use generated summaries, rough agreement, or unrelated user approval as evidence.
- `defer` and `close` are distinct: deferred risks require follow-up owner/date and remain visible as non-closed.
- Risk history is append-only or otherwise audit-replayable.
- Manual documents the command and stop conditions.

Verification:

- Fresh copy: init, status shows open risk, close risk through CLI, `harness:first-packet` can proceed.
- Negative fixture: close unknown risk fails.
- Negative fixture: close known risk without evidence fails.
- Negative fixture: generated summary or vague agreement cannot close approval/security-required risk.
- Audit fixture: closure/defer history remains visible after state sync.

### PVH-PKT-003 Transition Apply Safety

Priority: P0

Required behavior:

- `transition --apply` must not mutate DB/state when implementation-transition or closeout diagnostics are blocking.
- If apply is blocked, output names the failed preflight and leaves active owner/stage unchanged.

Acceptance:

- Regression fixture reproduces blocked implementation-transition and proves state unchanged.
- Successful transition still writes handoff/state as before.

Verification:

- Targeted Node test around transition apply ordering.
- `npm.cmd test`.

### PVH-PKT-004 Browser Evidence Fallback And Classification

Priority: P0

Required behavior:

- UI closeout distinguishes `pass`, `warn`, `blocked_environment`, `not_run_agent_error`, and `not_required`.
- Codex Browser DOM/session evidence can be recorded honestly when screenshot capture fails.
- Browser policy explicitly defines when non-screenshot evidence can satisfy strict closeout as `pass` or `conditional_pass`.
- If strict policy requires screenshots or traces, DOM/session fallback may satisfy "evidence captured" but must remain `warn`, `hold`, or `blocked_environment` rather than a false pass.
- The reason must distinguish product failure from evidence tooling failure.

Acceptance:

- Browser manifest schema and audit output accept DOM/session transcript as a first-class non-screenshot evidence type.
- Strict pass is allowed only when the active policy config declares the captured evidence type sufficient.
- DOM/session fallback states cannot be mislabeled as pass when screenshot/trace evidence is required.
- Browser evidence sanitizes cookies, storage values, headers, credential fields, and prompt/tool-injection text.
- Transcript length and raw DOM/session capture are bounded.
- Manual includes screenshot success path and fallback path.

Verification:

- Fixture with screenshot path passes.
- Fixture with policy-approved DOM/session evidence returns `conditional_pass` or `pass` as configured.
- Fixture with DOM/session-only evidence under screenshot-required policy returns expected warn/hold with no missing-artifact confusion.
- Fixture with true tooling failure returns `blocked_environment` or `not_run_agent_error`.
- Redaction fixture proves cookies, localStorage secrets, headers, credential fields, and prompt-injection strings are not stored as executable/raw evidence.
- Packet preflight reports actionable next step.

### PVH-PKT-005 Reviewer Profile And Risk Classifier Precision

Priority: P1

Required behavior:

- Classifier considers negative signals such as `local-only`, `no auth`, `no DB`, `no API`, `no deploy`, `no external network`.
- Lightweight local apps do not require governance/release/data reviewers solely due terms like evidence, approval, or localStorage.
- Security-sensitive content still escalates.

Acceptance:

- Local task-board fixture recommends QA/UX/staff at most, not release/data/governance by default.
- Approval/RBAC/audit fixture still escalates to governance/CSO.
- Output explains positive and negative classifier signals.

Verification:

- Reviewer-profile fixture tests.
- Regression test for high-risk approval workflow.

### PVH-PKT-006 Guard, Security Review, And Packet Manual Fidelity

Priority: P1

Required behavior:

- `harness:guard` failure without boundary includes exact corrective examples.
- Security review manual includes valid JSON field names and minimal pass example.
- Packet/manual examples include literal markers such as `targeted test` and `handoff`.
- Human manual provides a single first-time-user runbook with decision states and exact next operator action for `pass`, `warn`, `hold`, `block`, `blocked_environment`, `not_run_agent_error`, and `not_required`.
- Manual command blocks and example artifacts used in the first-user flow are executable or preflighted in a fresh payload.

Acceptance:

- Guard output tells the operator what to run next.
- Human manual examples pass packet/security preflight.
- Docs clarify `harness:validate` is structural/state validation, not product verification.
- `START_HERE.md`, closeout manual, security review example, packet example, and browser fallback example are covered by manual fidelity checks.

Verification:

- Guard fixture without boundary.
- Security review example fixture.
- Docs command audit plus targeted fresh-payload manual test.
- Manual examples copied into fresh payload and executed or preflighted where safe.

### PVH-PKT-007 Memory, Refactor, And AI Review Surfaces

Priority: P2

Required behavior:

- Long-running projects get a lightweight boundary/coupling/refactor audit command or report template.
- AI-assisted review path documents provider invocation, input package, advisory authority, and disagreement handling.
- Learning staleness distinguishes intentionally failing hold-pattern learnings from stale active fixes, or documents why they remain stale.
- Context budget policy supports advisory, warn, and optional hard-fail modes with role-based max-read settings.

Acceptance:

- Refactor audit identifies oversized/hotspot/runtime-boundary files without requiring full implementation context.
- LLM judge docs show what is allowed input and why output is advisory.
- AI review output cannot set approval, closeout, release, or risk-closure authority.
- AI review input package redacts secrets, excludes unbounded transcripts, handles prompt-injection text as evidence only, and records disagreement disposition.
- Learning docs describe active, stale, hold-pattern, and retired states.
- Context budget fixtures prove advisory, warn, and hard-fail behavior without confusing advisory warnings for blocking holds.

Verification:

- Refactor audit fixture or dry-run report.
- LLM judge docs/manual audit plus fixtures for redaction, prompt-injection handling, disagreement handling, and authority non-escalation.
- Learning-staleness fixture for hold-pattern note.
- Context budget fixtures for advisory, warn, hard-fail, and role-specific max-read policy.

### PVH-PKT-008 Directional Regression Pilot

Priority: P1

Required behavior:

- Maintain a repeatable validation pilot that exercises the direction principles in this plan.
- Pilot must include TDD, browser evidence, security review, compound learning, manual-following, context budget, and closeout preflight.

Acceptance:

- Future agents can run the pilot from instructions without reconstructing the scenario.
- Pilot report maps results to every direction principle.
- Clean-payload and initialized-project checks are separated.
- Earlier packet closeouts include a per-packet Direction Principle trace; this full pilot verifies the combined wave after P0/P1/P2 surfaces land.

Verification:

- Fresh copied payload pilot run.
- Product test pass.
- Harness validation and packet closeout evidence.
- Browser evidence pass or correctly classified blocked/warn state.

## Recommended Execution Order

1. `PVH-PKT-001` Test and init determinism.
2. `PVH-PKT-002` Bootstrap risk closure.
3. `PVH-PKT-003` Transition apply safety.
4. `PVH-PKT-004` Browser evidence fallback.
5. `PVH-PKT-005` Reviewer profile precision.
6. `PVH-PKT-006` Guard/security/manual fidelity.
7. `PVH-PKT-007` Memory/refactor/AI review surfaces.
8. `PVH-PKT-008` Directional regression pilot.

## Verification Matrix

| Verification Area | Command or Check | Expected |
|---|---|---|
| Root harness state | `python tools/harness_cli.py validate` | pass before and after packet work |
| Root unit tests | `python -m unittest discover -s tests -p "test_*.py"` | pass |
| Payload tests | `cd final-artifacts/standard-harness; npm.cmd test` | pass |
| Payload boundary | `cd final-artifacts/standard-harness; npm.cmd run harness:payload-boundary` | pass in clean-payload mode |
| Fresh starter init | copied payload non-interactive init | succeeds or clear missing-args failure |
| First packet readiness | copied payload first-packet flow | no DB scripting required |
| Transition safety | blocked transition fixture | no state mutation |
| Browser fallback | DOM/session-only fixture | honest warn/hold, not false pass |
| Reviewer precision | local-only task fixture | no over-escalated release/data/governance |
| Guard usability | missing boundary fixture | exact next command shown |
| Manual fidelity | examples from manual | commands and schema validate |
| Directional pilot | repeat validation app | maps to all direction principles |
| Guarded packet security review | each guarded implementation packet | packet-bound security review evidence exists before closeout |

## Finding-To-Packet Traceability

| Report finding / direction gap | Packet | Required behavior | Acceptance check | Verification check | Priority |
|---|---|---|---|---|---|
| Node 24 SQLite warning breaks fresh tests | PVH-PKT-001 | Normalize or suppress expected warning without hiding real stderr failures | Fresh payload tests pass under current Node | `npm.cmd test` in fresh payload plus targeted stderr fixture | P0 |
| Non-interactive init fails in Codex/CI | PVH-PKT-001 | Deterministic non-interactive init or precise fail-fast command | Required flags succeed; missing flags show exact example | Fresh copy init smoke | P0 |
| Bootstrap risk closure requires DB scripting | PVH-PKT-002 | Official close/defer command with audit evidence | Close/defer requires reason/evidence and preserves history | Positive and negative risk closure fixtures | P0 |
| Transition apply mutates before blocking validation | PVH-PKT-003 | Validation-first, mutation-second transition apply | Blocked transition leaves state unchanged | Transition ordering regression fixture | P0 |
| Browser screenshot timeout blocks honest closeout | PVH-PKT-004 | Policy-defined screenshot and DOM/session fallback states | Pass only when policy allows; otherwise honest warn/hold/block | Screenshot, conditional DOM/session, blocked environment, redaction fixtures | P0 |
| Reviewer profile over-escalates lightweight local app | PVH-PKT-005 | Positive and negative classifier signals | Local-only fixture avoids release/data/governance over-escalation | Reviewer-profile fixtures | P1 |
| Guard output lacks exact next action | PVH-PKT-006 | Guard examples and command output fields | Missing-boundary output includes exact corrective command | Guard fixture and golden output assertions | P1 |
| Security review JSON/manual examples incomplete | PVH-PKT-006 | Executable security review and packet examples | Example artifacts pass preflight/schema checks | Fresh-payload manual fidelity test | P1 |
| Manual lacks single first-time operator path | PVH-PKT-006 | One runbook maps states to next operator action | `pass/warn/hold/block/blocked_environment/not_run_agent_error/not_required` each has next action | Manual command/example audit | P1 |
| Context budget is advisory only | PVH-PKT-007 | Optional hard-fail and role max-read policy | Advisory/warn/hard-fail are distinct | Context budget fixtures | P2 |
| AI review path is not executable enough | PVH-PKT-007 | Advisory AI review with redacted inputs and authority limits | AI cannot approve/close/release/close risk | LLM judge fixtures and docs audit | P2 |
| Refactor proposal is manual-only | PVH-PKT-007 | Lightweight boundary/coupling/refactor audit surface | Hotspot/oversized files identified without full-context read | Refactor audit fixture/report | P2 |
| Direction principles need regression coverage | PVH-PKT-008 | Repeatable pilot maps every principle | Pilot report covers all direction principles | Fresh payload pilot and closeout preflight | P1 |

## Non-Technical Operator Summary

This hardening wave is intended to make the harness stricter where it protects users, and clearer where the previous validation run showed confusing friction.

The expected operator experience after this wave:

1. A new user can initialize the starter without hanging in an automated/Codex session.
2. Tests do not fail just because Node printed an expected experimental warning.
3. A blocked risk, transition, browser test, or security review says exactly what to fix next.
4. A browser evidence problem is not confused with an application bug.
5. The harness continues to prevent unapproved implementation, weak testing, weak review, and overconfident AI claims.

## Approval Boundary

This plan does not authorize implementation.

Approval of active packet `SH-PVH-001` authorizes this planning artifact and packet sequence only.

Implementation of payload/runtime changes requires separate approval of the relevant `PVH-PKT-*` implementation packet, or an explicit user approval that names the exact `PVH-PKT-*` tasks to execute.

Plan acceptance may use:

```text
I approve WORK_PACKET SH-PVH-001 as the post-validation hardening plan. Do not implement until the relevant PVH-PKT implementation packet is separately approved.
```

Implementation approval must use a later, narrower phrase that names the implementation packet or selected task IDs.
