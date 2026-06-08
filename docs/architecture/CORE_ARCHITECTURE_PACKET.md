# Core Architecture Packet — Codex 전용 차세대 하네스

**Packet ID:** CAP-001  
**Version:** v0.1-draft  
**Date:** 2026-06-08  
**Status:** Architecture Packet Draft  
**Primary audience:** 사용자 본인, Codex/Claude 등 구현 에이전트  
**Implementation authorization:** 이 패킷은 아키텍처 기준문서다. 코드 구현은 별도 Implementation Plan 승인 후 시작한다.

---

## 0. Executive Summary

새 하네스는 **Superpowers를 Core로 삼고**, Compound-engineering, Gstack, Standard-template의 강점을 계층형으로 흡수한다.

핵심 공식은 다음과 같다.

```text
Base workflow       = Superpowers
Iteration learning  = Compound-engineering
Review/Security     = Gstack
Context/Governance  = Standard-template
Operator support    = Standard-template 경량화
```

최종 목표는 “표준 템플릿을 더 크게 만드는 것”이 아니다. 목표는 **Codex가 장기 프로젝트에서 계획·구현·검토·학습을 반복하되, 사용자 승인 경계와 운영 상태를 잃지 않게 하는 경량 운영 하네스**를 만드는 것이다.

이 패킷의 핵심 판단은 다음이다.

| 판단 항목 | 결정 |
|---|---|
| 기반 구조 | Superpowers식 skill/workflow 기반 구조 |
| 기본 워크플로우 | spec → plan → execute → review → verify → compound |
| 장기 상태관리 | Standard-template의 Active Context / Project State / Task List 경량 흡수 |
| 학습 누적 | Compound의 `docs/solutions` 개념을 `memory/solutions`로 흡수 |
| 보안·검증 | Gstack의 destructive guard, security lens, multi-perspective review 흡수 |
| 비전공자 지원 | `OPERATOR_BOARD.md`, `APPROVAL_GUIDE.md`, `PROMPT_COOKBOOK.md` 제공 |
| 과통합 방지 | core / recommended / advanced 계층 분리 |

---

## 1. Source Basis

이 아키텍처는 첨부된 네 하네스의 구조 분석을 기준으로 한다.

| 하네스 | 주로 반영한 요소 | 근거 파일 예시 |
|---|---|---|
| Superpowers | skill 기반 개발 방법론, planning/execution/review/verification | `README.md`, `skills/writing-plans/SKILL.md`, `skills/executing-plans/SKILL.md`, `skills/verification-before-completion/SKILL.md` |
| Compound-engineering | compound loop, solution memory, confidence/review discipline | `docs/skills/ce-compound.md`, `docs/skills/ce-plan.md`, `docs/skills/ce-code-review.md`, `docs/skills/ce-doc-review.md` |
| Gstack | destructive command guard, multi-perspective review, context save/restore, security boundary | `careful/SKILL.md`, `guard/SKILL.md`, `review/SKILL.md`, `context-save/SKILL.md`, `context-restore/SKILL.md`, `ARCHITECTURE.md` |
| Standard-template | long context, explicit approval boundary, packet-before-code, operator manual | `START_HERE.md`, `.agents/rules/workspace.md`, `.agents/rules/HARNESS_OPERATING_CONTRACT.md`, `.agents/artifacts/*`, `.agents/runtime/ACTIVE_CONTEXT.*` |

---

## 2. Architecture Thesis

### 2.1 One-line thesis

```text
Superpowers처럼 작게 시작하고, Compound처럼 학습하며, Gstack처럼 검증하고, Standard-template처럼 장기 상태와 승인 경계를 지킨다.
```

### 2.2 Design intent

새 하네스는 다음 세 가지 실패를 방지해야 한다.

1. **Codex가 바로 코드로 뛰어드는 실패**
   - 요구사항·계획·승인 없이 구현을 시작하는 문제.
2. **장기 프로젝트에서 상태를 잃는 실패**
   - 다음 세션에서 무엇이 승인되었고 무엇이 남았는지 모르는 문제.
3. **AI가 검증 없이 확신하는 실패**
   - “될 것 같다”, “완료했다”는 말을 실제 검증 증거 없이 하는 문제.

### 2.3 Architecture identity

이 하네스는 다음 중간 형태를 지향한다.

| 극단 | 문제 | 새 하네스의 위치 |
|---|---|---|
| 얇은 skill 모음 | 장기 운영·승인·상태가 약함 | Superpowers core에 state/governance를 얹음 |
| 대형 운영 템플릿 | 진입 장벽과 문서 부담이 큼 | Standard-template 장점을 경량 계층으로 제한 |
| 자동화 도구 스위트 | 도구 의존성과 보안 리스크가 커짐 | Gstack의 guard/review 개념만 선별 |
| 회고 없는 반복 구현 | 같은 문제를 반복해서 조사함 | Compound memory loop를 내장 |

---

## 3. Non-negotiable Design Constraints

이 패킷 이후 설계·구현은 다음 제약을 위반하지 않아야 한다.

| ID | 제약 | 설명 |
|---|---|---|
| C-01 | Superpowers가 base다 | Core는 skill/workflow 중심의 얇은 구조로 유지한다. |
| C-02 | No implicit approval | 사용자 승인을 문맥상 추정하지 않는다. |
| C-03 | Packet-before-code | 비단순 구현은 active packet 또는 approved plan 없이 시작하지 않는다. |
| C-04 | Evidence before completion | 검증 명령·리뷰·체크 결과 없이 완료를 주장하지 않는다. |
| C-05 | Generated docs are not authority | generated summary, active context, handoff는 정본이 아니다. |
| C-06 | Route ambiguity means stop | workflow route가 불명확하면 구현하지 않고 멈춘다. |
| C-07 | Core must stay small | 기본 진입 시 읽어야 할 파일 수를 제한한다. |
| C-08 | Security gates are risk-based | 모든 작업에 heavy security를 강제하지 않되, 위험 작업에는 gate를 강제한다. |
| C-09 | Planner-facing first | 비전공 기획자가 현재 상태와 승인 필요점을 알 수 있어야 한다. |
| C-10 | Learning must compound | 작업 후 배운 내용은 다음 계획의 grounding으로 승격될 수 있어야 한다. |

---

## 4. Scope

### 4.1 Included in Core Architecture

- Codex entry contract
- First-read load policy
- Workflow routing
- Core workflow: spec → plan → execute → review → verify → compound
- Active context and project state model
- Approval boundary
- Lightweight packet model
- Compound learning memory
- Review and security gate model
- Operator board model
- Minimal repository/file structure
- Implementation phases and acceptance criteria

### 4.2 Excluded from Core Architecture

다음은 Core에 넣지 않는다.

- Gstack 전체 GBrain 시스템
- Gstack 전체 browser daemon/tool suite
- Compound-engineering 전체 skill catalog
- Standard-template 전체 profile matrix
- Standard-template의 heavy runtime/DB 구조 전체
- Slack/Proof/telemetry 등 외부 서비스 의존 기능
- 특정 프레임워크 전용 템플릿
- 자동 배포·운영 자동화 전체

### 4.3 Optional or advanced later

- SQLite 기반 hot-state
- cross-repo memory sync
- browser QA automation
- full security dashboard
- regulated project audit profile
- advanced multi-agent orchestration
- IDE별 plugin package generator

---

## 5. Target User Model

### 5.1 Primary user

비전공자이지만 프로젝트 운영 책임을 가진 기획자 또는 예산·운영 담당자.

이 사용자는 다음을 알아야 한다.

- 지금 프로젝트가 어느 단계인지
- 무엇이 승인되었는지
- 어떤 작업이 아직 구현 금지인지
- Codex에게 무엇을 시켜도 되는지
- 위험한 변경인지 아닌지
- 다음 세션에서 어디서 재개해야 하는지

### 5.2 Primary agent

Codex 또는 Codex와 유사한 coding agent.

이 에이전트는 다음을 수행해야 한다.

- 현재 상태를 먼저 읽는다.
- route를 확정한다.
- 요구사항과 승인 경계를 확인한다.
- 구현 전 계획을 작성한다.
- 작업을 작은 단위로 수행한다.
- 검증 증거를 남긴다.
- 배운 내용을 memory에 반영한다.
- 다음 작업 baton을 남긴다.

---

## 6. Layered Architecture

## 6.1 Layer overview

```text
Layer 0. Entry Contract
Layer 1. Core Workflow
Layer 2. Context / State / Governance
Layer 3. Review / Verification / Security
Layer 4. Compound Learning Memory
Layer 5. Planner-facing Operator Console
Layer 6. Optional Advanced Extensions
```

### Layer 0. Entry Contract

**Origin:** Superpowers + Standard-template  
**Purpose:** Codex가 세션 시작 시 무엇을 읽고 어떤 규칙을 따라야 하는지 정의한다.

Responsibilities:

- AGENTS entry
- first-read policy
- workflow route resolution
- stop rule
- skill invocation rule

Core files:

```text
AGENTS.md
.harness/rules/entry.md
.harness/rules/ssot-contract.md
.harness/state/ACTIVE_CONTEXT.md
```

### Layer 1. Core Workflow

**Origin:** Superpowers + Compound-engineering  
**Purpose:** 요구사항에서 검증 완료까지의 기본 작업 흐름을 정의한다.

Core workflow:

```text
intake/spec
→ plan
→ execute
→ review
→ verify
→ compound
→ context update
```

Core files:

```text
.harness/workflows/spec.md
.harness/workflows/plan.md
.harness/workflows/execute.md
.harness/workflows/review.md
.harness/workflows/verify.md
.harness/workflows/compound.md
```

### Layer 2. Context / State / Governance

**Origin:** Standard-template  
**Purpose:** 장기 프로젝트 재진입, 승인 경계, 정본/파생물 구분을 관리한다.

Core files:

```text
.harness/state/PROJECT_STATE.md
.harness/state/TASK_LIST.md
.harness/state/DECISION_LOG.md
.harness/state/HANDOFF.md
.harness/packets/active/
.harness/packets/closed/
.harness/rules/approval-boundary.md
```

### Layer 3. Review / Verification / Security

**Origin:** Superpowers + Gstack + Compound-engineering  
**Purpose:** 검토·검증·보안 리스크를 작업 종료 전에 잡는다.

Core files:

```text
.harness/rules/security-boundary.md
.harness/workflows/security-review.md
.harness/workflows/destructive-command-guard.md
.harness/reports/reviews/
.harness/reports/security/
.harness/reports/validation/
```

### Layer 4. Compound Learning Memory

**Origin:** Compound-engineering + Standard-template  
**Purpose:** 작업 중 발견한 재사용 가능한 지식을 다음 작업의 grounding으로 승격한다.

Core files:

```text
.harness/memory/solutions/
.harness/memory/preventive-memory.md
.harness/memory/learning-index.md
```

### Layer 5. Planner-facing Operator Console

**Origin:** Standard-template  
**Purpose:** 비전공 운영자가 프로젝트를 통제할 수 있게 한다.

Core files:

```text
docs/operator/OPERATOR_BOARD.md
docs/operator/APPROVAL_GUIDE.md
docs/operator/PROMPT_COOKBOOK.md
START_HERE.md
```

### Layer 6. Optional Advanced Extensions

**Origin:** Gstack + Standard-template advanced profile  
**Purpose:** 대형/장기/보안민감 프로젝트에서만 켠다.

Potential files:

```text
.harness/extensions/gbrain-lite/
.harness/extensions/browser-qa/
.harness/extensions/security-dashboard/
.harness/extensions/regulated-profile/
```

---

## 7. Minimal Repository Structure

초기 구현은 다음 구조를 목표로 한다.

```text
AGENTS.md
README.md
START_HERE.md

.harness/
  rules/
    entry.md
    approval-boundary.md
    security-boundary.md
    ssot-contract.md
    route-resolution.md
    confidence-control.md

  state/
    ACTIVE_CONTEXT.md
    PROJECT_STATE.md
    TASK_LIST.md
    DECISION_LOG.md
    HANDOFF.md

  workflows/
    spec.md
    plan.md
    execute.md
    review.md
    verify.md
    compound.md
    context-refresh.md

  skills/
    writing-plans/
      SKILL.md
    executing-plans/
      SKILL.md
    verification-before-completion/
      SKILL.md
    compound-learning/
      SKILL.md
    security-review/
      SKILL.md
    destructive-command-guard/
      SKILL.md
    operator-support/
      SKILL.md

  packets/
    active/
    closed/
    templates/
      WORK_PACKET.md
      REVIEW_PACKET.md
      SECURITY_PACKET.md

  memory/
    solutions/
    preventive-memory.md
    learning-index.md

  reports/
    reviews/
    security/
    validation/

docs/
  operator/
    OPERATOR_BOARD.md
    APPROVAL_GUIDE.md
    PROMPT_COOKBOOK.md
```

---

## 8. File Responsibilities

| File / Folder | Responsibility | Authority level |
|---|---|---|
| `AGENTS.md` | Codex 진입점. 어디를 먼저 읽을지 지시 | Entry authority |
| `.harness/rules/entry.md` | 세션 시작·route resolution·stop rule | Harness rule authority |
| `.harness/rules/approval-boundary.md` | 승인 없이는 넘지 말아야 할 경계 정의 | Governance authority |
| `.harness/rules/ssot-contract.md` | 정본/파생물/메모리의 권한 차이 정의 | Governance authority |
| `.harness/rules/security-boundary.md` | 위험 명령·보안 검토 조건 정의 | Security authority |
| `.harness/state/ACTIVE_CONTEXT.md` | 다음 세션 재진입용 압축 요약 | Derived re-entry summary |
| `.harness/state/PROJECT_STATE.md` | 현재 목표·상태·단계 | Operational state |
| `.harness/state/TASK_LIST.md` | 진행 중/대기/완료 작업 목록 | Operational state |
| `.harness/state/DECISION_LOG.md` | 사용자 승인·주요 결정 기록 | Decision authority |
| `.harness/state/HANDOFF.md` | 다음 작업 baton | Derived handoff summary |
| `.harness/packets/active/*` | 현재 작업의 승인·범위·증거 | Work authority while active |
| `.harness/memory/solutions/*` | 재사용 가능한 해결 패턴 | Advisory memory |
| `.harness/memory/preventive-memory.md` | 반복 실수 방지 요약 | Advisory memory |
| `docs/operator/OPERATOR_BOARD.md` | 비전공 운영자가 보는 현재판 | Human-facing summary |

---

## 9. Authority Model

권한 충돌 시 다음 순서를 따른다.

| Rank | Source | Authority |
|---:|---|---|
| 1 | 사용자의 명시적 최신 지시 | 최상위 |
| 2 | 승인된 requirements / architecture / decision log / active packet | 프로젝트 정본 |
| 3 | `.harness/rules/*` | 하네스 운영 규칙 |
| 4 | `.harness/state/PROJECT_STATE.md`, `TASK_LIST.md` | 현재 운영 상태 |
| 5 | `ACTIVE_CONTEXT.md`, `HANDOFF.md` | 재진입용 파생 요약 |
| 6 | review/security/validation reports | 판단 근거 |
| 7 | memory/solutions, preventive memory | 참고 지식 |
| 8 | generated docs, logs, traces | 참고 자료 |

Critical rule:

```text
ACTIVE_CONTEXT, HANDOFF, generated docs는 편의를 위한 요약이지 승인·설계·구현의 정본이 아니다.
```

---

## 10. First-read Load Policy

Codex 세션 시작 시 다음 순서로 읽는다.

```text
1. AGENTS.md
2. .harness/rules/entry.md
3. .harness/state/ACTIVE_CONTEXT.md
4. .harness/state/PROJECT_STATE.md
5. .harness/state/TASK_LIST.md
6. active packet, if any
7. only task-specific required files
```

읽지 말아야 할 기본값:

```text
- entire docs folder
- entire memory folder
- all reports
- all closed packets
- all extension docs
```

읽기 원칙:

- 필요한 만큼만 읽는다.
- context를 넓히기 전에 route를 확정한다.
- Active Context가 오래되었거나 충돌하면 refresh workflow를 먼저 수행한다.
- 모순 발견 시 generated summary보다 decision log와 active packet을 우선한다.

---

## 11. Workflow Routing Model

## 11.1 Routes

| Route | Trigger | Required gate |
|---|---|---|
| `spec` | 요구사항 불명확, 신규 기능 구상 | 요구사항 확인 |
| `plan` | 구현 전 작업 분해 필요 | plan approval |
| `execute` | 승인된 plan 또는 packet 존재 | Ready For Code |
| `review` | diff, plan, architecture, PR 검토 | review checklist |
| `verify` | 완료 주장 전 | fresh evidence |
| `compound` | 작업 완료 후 학습 반영 | memory promotion check |
| `context-refresh` | 세션 재개, context drift | state consistency check |
| `security-review` | 보안·데이터·권한·destructive risk | security gate |

## 11.2 Route resolution rule

```text
If route is clear: use the matching workflow.
If route is unclear: stop, identify ambiguity, present options.
Do not guess implementation route.
```

## 11.3 Default route decision table

| User request type | Default route |
|---|---|
| “아이디어 정리”, “요구사항 잡자” | `spec` |
| “계획 세워줘”, “구조 잡아줘” | `plan` |
| “구현해”, “수정해” | `execute`, 단 approval check 필요 |
| “검토해”, “리뷰해” | `review` |
| “완료됐는지 확인해” | `verify` |
| “다음에 이어서 하게 정리해” | `context-refresh` 또는 `compound` |
| `rm`, migration, auth, payment, prod, data deletion | `security-review` 포함 |

---

## 12. Core Workflow Specification

## 12.1 Standard flow

```text
1. Intake
2. Spec clarification
3. Architecture or implementation plan
4. Human approval
5. Task-by-task execution
6. Review
7. Verification
8. Compound learning
9. Context update
10. Handoff
```

## 12.2 Implementation boundary

구현을 시작하려면 다음 조건이 모두 필요하다.

| Condition | Required? |
|---|---|
| Scope is known | Yes |
| Active packet or approved plan exists | Yes for non-trivial work |
| User has said Ready For Code or equivalent | Yes |
| Risk mode is classified | Yes |
| Security gate checked if needed | Yes |
| Worktree/branch discipline checked | Recommended core |

## 12.3 Completion boundary

완료를 주장하려면 다음이 필요하다.

| Claim | Required evidence |
|---|---|
| “구현 완료” | diff summary + plan checklist |
| “테스트 통과” | fresh test command output |
| “빌드 성공” | fresh build command output |
| “보안 문제 없음” | security checklist result; high-risk는 별도 review |
| “요구사항 충족” | requirement-by-requirement check |
| “다음 작업 준비됨” | updated Active Context + Handoff |

---

## 13. Packet Model

## 13.1 Packet types

| Packet | Purpose | Required when |
|---|---|---|
| `WORK_PACKET` | 일반 기능·수정·리팩터 작업 | 비단순 구현 |
| `REVIEW_PACKET` | 계획·코드·문서 리뷰 | review 요청 |
| `SECURITY_PACKET` | 보안·권한·데이터·destructive risk | 고위험 작업 |
| `CONTEXT_PACKET` | 장기 중단 후 재개 | context drift 발생 |

## 13.2 Lightweight WORK_PACKET template

```markdown
# WORK_PACKET: <short-name>

## 1. Objective
- What this work changes:
- Why it matters:

## 2. Scope
### Included
-

### Excluded
-

## 3. Authority Sources
- Requirements:
- Decisions:
- Architecture:
- Related packets:

## 4. Approval Boundary
- Planning approved: yes/no
- Ready For Code: yes/no
- Do-not-cross boundary:

## 5. Risk Mode
- simple / standard / guarded / regulated
- Security gate required: yes/no
- Destructive command risk: yes/no

## 6. Execution Plan
- Task 1:
- Task 2:
- Task 3:

## 7. Verification Plan
- Test command:
- Build command:
- Manual check:
- Review required:

## 8. Completion Evidence
- Diff summary:
- Verification output:
- Review result:

## 9. Compound Learning
- New solution memory needed: yes/no
- Preventive memory update needed: yes/no

## 10. Handoff
- Next workflow:
- Next first action:
- Must-read source:
- Do-not-cross boundary:
```

## 13.3 Packet lifecycle

```text
draft → planned → approved → active → review → verified → compounded → closed
```

Rules:

- `draft` packet cannot authorize code.
- `planned` packet needs user approval before execution.
- `approved` packet still needs risk check before implementation.
- `closed` packet must include evidence and handoff.
- packet cannot silently change scope; scope change returns to plan/spec.

---

## 14. Risk Modes

## 14.1 Mode definitions

| Mode | Use when | Required gates |
|---|---|---|
| `simple` | 문서 수정, 소규모 설명, low-risk change | verify only |
| `standard` | 일반 기능·버그 수정·리팩터 | packet + plan + review + verify |
| `guarded` | auth, data, migration, destructive command, prod-like risk | security review + destructive guard + scoped edits |
| `regulated` | 감사·승인·권한·재무·개인정보 등 고통제 프로젝트 | full evidence + decision log + review chain |

## 14.2 Default risk triggers

다음이 있으면 최소 `guarded`로 올린다.

- `rm -rf`, recursive delete
- `DROP TABLE`, `DROP DATABASE`
- migration touching production-like data
- auth / permission / role policy
- payment / billing / budget-impact logic
- personal data / secrets / credentials
- `git push --force`, `git reset --hard`
- `kubectl delete`, infrastructure deletion
- shell execution from user-controlled input
- prompt injection surface

---

## 15. Review and Security Gates

## 15.1 Review layers

| Review type | Origin | When used |
|---|---|---|
| Self-review | Superpowers verification discipline | every non-trivial task |
| Code/doc review synthesis | Compound | plan/code/doc quality check |
| Multi-perspective review | Gstack | complex architecture or product decision |
| Security lens | Gstack | guarded/regulated risk |
| Operator review | Standard-template | non-engineer approval boundary |

## 15.2 Multi-perspective review roles

| Lens | Review question |
|---|---|
| Product/CEO lens | Is this the right problem and scope? |
| Engineering lens | Is the architecture coherent and maintainable? |
| DevEx lens | Can future agents/developers work with this easily? |
| Security lens | What can break, leak, delete, or be abused? |
| Operator lens | Can a non-engineer know what to approve? |

## 15.3 Destructive command guard

Initial guard patterns:

| Pattern | Risk |
|---|---|
| `rm -rf`, `rm -r`, recursive delete | irreversible local deletion |
| `DROP TABLE`, `DROP DATABASE` | data loss |
| `git reset --hard` | loss of uncommitted work |
| `git checkout .`, `git restore .` | loss of uncommitted work |
| `git push --force` | remote history rewrite |
| `kubectl delete` | infrastructure impact |
| credential file edits | secret exposure |
| production config edits | live system impact |

Required behavior:

```text
Warn before destructive execution.
Require explicit confirmation for high-risk one-way actions.
Prefer dry-run or backup path when available.
Record the reason in the active packet.
```

---

## 16. Compound Learning Model

## 16.1 Purpose

작업 후 배운 내용을 다음 작업에 재사용하기 위한 구조다. 단순 회고가 아니라, 이후 planning 단계의 grounding으로 쓰기 위한 memory layer다.

## 16.2 Solution memory structure

```text
.harness/memory/solutions/
  YYYY-MM-DD-short-slug.md
```

Template:

```markdown
# Solution: <short title>

## Problem signature
- Symptom:
- Context:
- Trigger:

## Root cause
-

## What did not work
-

## Working solution
-

## Verification evidence
-

## Prevention
-

## Applicability
- Use when:
- Do not use when:

## Related files / packets
-

## Last verified
- Date:
- Method:
```

## 16.3 Promotion rule

새 memory entry는 다음 중 하나 이상이면 만든다.

- 같은 오류를 반복 방지할 가치가 있음
- 5분 이상 절약 가능한 해결법임
- 프로젝트 고유 quirks를 발견함
- 보안·권한·데이터 관련 예방 지식임
- 후속 작업 planning에 반복 참조될 가능성이 높음

## 16.4 Memory hygiene

- 중복 memory는 만들지 않는다.
- 오래된 memory는 `last verified`를 표시한다.
- memory는 authority가 아니다.
- requirements나 architecture를 memory가 덮어쓸 수 없다.
- memory가 현재 정본과 충돌하면 정본이 이긴다.

---

## 17. Long Context Model

## 17.1 Required state files

| File | Purpose | Max length guideline |
|---|---|---:|
| `ACTIVE_CONTEXT.md` | 다음 세션 첫 읽기 요약 | 200~400 lines |
| `PROJECT_STATE.md` | 현재 프로젝트 단계·목표·상태 | 100~250 lines |
| `TASK_LIST.md` | task ledger | 100~300 lines |
| `DECISION_LOG.md` | 승인·결정 이력 | append-only |
| `HANDOFF.md` | 다음 작업 baton | 20~50 lines |

## 17.2 ACTIVE_CONTEXT minimum schema

```markdown
# ACTIVE_CONTEXT

## Current objective
-

## Current workflow
-

## Current packet
-

## Latest approved decisions
-

## Open tasks
-

## Blockers / risks
-

## Must-read next
-

## Do-not-cross boundary
-

## Freshness
- Last updated:
- Source artifacts checked:
```

## 17.3 Handoff baton format

HANDOFF는 짧아야 한다.

```markdown
# HANDOFF

- Next workflow:
- Next first action:
- Must-read source:
- Do-not-cross boundary:
```

Rule:

```text
Handoff is a baton, not a second architecture document.
```

---

## 18. Planner-facing Operator Console

## 18.1 OPERATOR_BOARD purpose

비전공 운영자가 아래 질문에 즉시 답할 수 있어야 한다.

- 지금 프로젝트는 어디까지 왔는가?
- 지금 승인해야 할 것은 무엇인가?
- Codex가 구현해도 되는가?
- 현재 위험도는 무엇인가?
- 다음에 어떤 문서를 읽어야 하는가?
- 멈춰야 하는 이유가 있는가?

## 18.2 OPERATOR_BOARD template

```markdown
# Operator Board

## 1. Current status
- Project phase:
- Active workflow:
- Active packet:
- Risk mode:

## 2. Decision needed from operator
- Decision:
- Options:
- Recommended option:
- Consequence if delayed:

## 3. Approval boundary
- Planning approved: yes/no
- Ready For Code: yes/no
- Do-not-cross:

## 4. Current work queue
| Priority | Task | Owner | Status | Next action |
|---|---|---|---|---|

## 5. Risks
| Risk | Level | Mitigation |
|---|---|---|

## 6. What to ask Codex next
```text
<copy-ready prompt>
```
```

## 18.3 Approval guide principles

`APPROVAL_GUIDE.md`는 다음을 설명해야 한다.

- “방향 동의”와 “구현 승인”은 다르다.
- “계획 승인”과 “Ready For Code”는 다르다.
- 고위험 작업은 별도 security gate가 필요하다.
- Codex가 “완료”라고 해도 evidence를 확인해야 한다.

---

## 19. AI Overconfidence Controls

이 하네스의 중요한 목적 중 하나는 AI가 검증 없이 확신하는 문제를 줄이는 것이다.

## 19.1 Required rules

```text
No implicit approval.
No route guessing.
No completion claim without fresh evidence.
No generated summary as authority.
No implementation without approved boundary.
No silent scope expansion.
No destructive action without warning and explicit confirmation.
```

## 19.2 Claim discipline

| Forbidden pattern | Required replacement |
|---|---|
| “아마 됩니다” | “검증 전이므로 미확정입니다” |
| “완료했습니다” without evidence | “변경은 했지만 검증은 아직입니다” |
| “문맥상 승인된 것 같습니다” | “명시 승인이 없어 구현 불가입니다” |
| “문제 없어 보입니다” | “검토 기준 A/B/C는 통과, D는 미검증입니다” |
| “테스트는 통과할 것입니다” | 실제 test command 결과를 제시 |

## 19.3 Stop conditions

Codex는 다음 상황에서 멈춰야 한다.

- route가 불명확함
- user approval boundary가 불명확함
- active packet과 user instruction이 충돌함
- security-sensitive change인데 security gate가 없음
- 반복 실패가 3회 이상 발생함
- verification command가 실패함
- memory/solution이 정본과 충돌함

---

## 20. Skill Set

## 20.1 Core skills

| Skill | Origin | Purpose |
|---|---|---|
| `writing-plans` | Superpowers | 구현 전 계획 작성 |
| `executing-plans` | Superpowers | 승인된 plan을 task-by-task 실행 |
| `verification-before-completion` | Superpowers | 완료 주장 전 fresh evidence 요구 |
| `compound-learning` | Compound | 작업 후 solution memory 생성 |
| `security-review` | Gstack | 보안·권한·데이터 변경 검토 |
| `destructive-command-guard` | Gstack | 위험 명령 경고/차단 |
| `operator-support` | Standard-template | 운영자판·승인 가이드 갱신 |
| `context-refresh` | Standard-template + Gstack | 장기 context 재진입/갱신 |

## 20.2 Recommended skills

| Skill | Purpose |
|---|---|
| `multi-perspective-review` | CEO/engineering/design/devex/security lens |
| `doc-review` | 문서 품질·정합성 검토 |
| `code-review` | 코드 변경 리뷰 |
| `worktree-discipline` | default branch 직접 구현 방지 |
| `solution-overlap-detection` | 기존 solution memory 중복 확인 |

## 20.3 Advanced skills

| Skill | Purpose |
|---|---|
| `persistent-memory-sync` | cross-session/cross-machine memory |
| `browser-qa` | 브라우저 기반 UI 검증 |
| `security-dashboard` | 대형 프로젝트 보안 증적 |
| `regulated-audit-pack` | 감사·승인 증적 관리 |

---

## 21. AGENTS.md Draft

초기 `AGENTS.md`는 길면 안 된다. 다음 정도가 적합하다.

```markdown
# AGENTS.md

This repository uses the Codex Core Harness.

## First read
1. `.harness/rules/entry.md`
2. `.harness/state/ACTIVE_CONTEXT.md`
3. `.harness/state/PROJECT_STATE.md`
4. `.harness/state/TASK_LIST.md`
5. Active packet under `.harness/packets/active/`, if any

## Core rules
- Do not implement without an approved plan or active packet for non-trivial work.
- Do not infer user approval from context.
- If the workflow route is unclear, stop and ask.
- Before claiming completion, run fresh verification and report evidence.
- Generated summaries are not authority.
- Risky or destructive operations require security review and explicit confirmation.

## Default workflow
spec → plan → execute → review → verify → compound → context update

## Human-facing status
Update `docs/operator/OPERATOR_BOARD.md` when the operator needs to know current status, approval needs, or next prompt.
```

---

## 22. Implementation Phases

## Phase 0 — Scaffold

Objective:

- Repository skeleton 생성
- core files placeholder 작성
- no external dependency baseline 확보

Deliverables:

- `AGENTS.md`
- `.harness/rules/*`
- `.harness/state/*`
- `.harness/workflows/*`
- `docs/operator/*`

Acceptance criteria:

- 새 프로젝트에서 first-read path가 깨지지 않음
- Codex가 최소 파일만 읽고 현재 route를 판단 가능
- operator가 `OPERATOR_BOARD.md`에서 상태 확인 가능

## Phase 1 — Core workflow rules

Objective:

- spec/plan/execute/review/verify/compound workflow 문서 작성

Acceptance criteria:

- 각 workflow의 trigger, input, output, stop condition이 명확함
- non-trivial work는 plan/packet 없이 execute 불가
- verification-before-completion 규칙이 포함됨

## Phase 2 — Context and governance

Objective:

- ACTIVE_CONTEXT, PROJECT_STATE, TASK_LIST, DECISION_LOG, HANDOFF의 포맷 확정

Acceptance criteria:

- 정본/파생물 권한 구분이 문서화됨
- handoff가 architecture를 재정의하지 못함
- decision log에 approval record를 남기는 방식이 있음

## Phase 3 — Review and security

Objective:

- review/security/destructive guard workflow 작성

Acceptance criteria:

- risk mode 분류 가능
- destructive command patterns 명시
- guarded/regulated 작업의 추가 gate가 명확함

## Phase 4 — Compound memory

Objective:

- solution memory와 preventive memory 구조 작성

Acceptance criteria:

- memory entry template 존재
- promotion rule 존재
- memory authority limitation 명시
- duplicate/overlap check rule 존재

## Phase 5 — Operator support

Objective:

- 비전공자 운영판과 prompt cookbook 작성

Acceptance criteria:

- 운영자가 “승인 필요/구현 가능/위험/다음 요청”을 구분 가능
- copy-ready prompt가 제공됨
- “방향 동의 vs 구현 승인” 차이를 설명함

## Phase 6 — Harness validation

Objective:

- 샘플 작업으로 하네스 전체 flow 검증

Acceptance criteria:

- sample feature가 spec→plan→execute→review→verify→compound를 통과
- Active Context와 Handoff가 갱신됨
- memory promotion이 필요한 경우 생성됨
- operator board가 갱신됨

---

## 23. Definition of Done for Core Harness v1

Core Harness v1은 다음을 만족해야 완료로 본다.

| ID | Completion criterion |
|---|---|
| D-01 | 새 프로젝트에서 `AGENTS.md`만 읽어도 first-read route가 연결된다. |
| D-02 | 비단순 구현은 active packet 또는 approved plan 없이 시작할 수 없도록 규칙화되어 있다. |
| D-03 | `ACTIVE_CONTEXT.md`, `PROJECT_STATE.md`, `TASK_LIST.md`, `DECISION_LOG.md`, `HANDOFF.md`가 존재하고 책임이 구분된다. |
| D-04 | generated summary와 authority source의 차이가 명확하다. |
| D-05 | verification-before-completion 규칙이 모든 완료 주장에 적용된다. |
| D-06 | guarded risk 작업은 security review와 destructive guard를 요구한다. |
| D-07 | 작업 완료 후 compound memory 생성 여부를 판단한다. |
| D-08 | 비전공 운영자가 `OPERATOR_BOARD.md`에서 현재 상태와 승인 필요점을 알 수 있다. |
| D-09 | core/recommended/advanced 기능이 분리되어 있다. |
| D-10 | 초기 core는 외부 서비스 없이 동작한다. |

---

## 24. Architecture Risks and Mitigations

| Risk | Why it matters | Mitigation |
|---|---|---|
| 과통합 | 네 하네스의 장점을 모두 넣으면 다시 무거워짐 | core/recommended/advanced 분리 |
| Standard-template 재비대화 | 장기 상태관리 계층이 전체를 지배할 수 있음 | operator/context/governance로 역할 제한 |
| Gstack 과의존 | 대형 tool suite가 core를 복잡하게 함 | guard/review/security lens만 core로 선별 |
| Compound memory 오염 | 잘못된 해결책이 계속 재사용될 수 있음 | last verified, applicability, authority limitation |
| 비전공자 혼란 | 문서가 많으면 운영자가 다시 길을 잃음 | OPERATOR_BOARD를 단일 운영판으로 유지 |
| Codex 과신 | 검증 없이 완료 주장 가능 | evidence-before-completion hard gate |
| route guessing | 잘못된 workflow로 구현 시작 가능 | route ambiguity stop rule |

---

## 25. Open Design Decisions

후속 구현 전 결정해야 할 사항이다.

| ID | Decision | Options | Recommendation |
|---|---|---|---|
| O-01 | state 파일 형식 | Markdown only / Markdown+JSON / SQLite | v1은 Markdown only 또는 Markdown+JSON |
| O-02 | plugin packaging | Codex plugin / repo template / both | v1은 repo template, 이후 Codex plugin |
| O-03 | destructive guard 구현 | 문서 규칙 / shell hook / MCP/tool hook | v1은 문서+체크리스트, v2에서 hook |
| O-04 | memory search | 수동 index / script search / vector search | v1은 learning-index.md + grep |
| O-05 | language | Korean-first / English-first / bilingual | 운영판은 Korean-first, skill/rule은 bilingual 가능 |
| O-06 | packet strictness | always packet / risk-based packet | risk-based packet |
| O-07 | subagent model | required / optional | optional, available when host supports it |

---

## 26. Recommended Next Packet

이 Core Architecture Packet 다음에는 다음 패킷을 작성한다.

```text
Packet ID: IMP-001
Title: Core Harness v1 Implementation Plan
Goal: 이 아키텍처를 실제 파일 구조와 초기 문서 세트로 구현하기 위한 task-by-task plan 작성
Boundary: 구현 코드는 아직 작성하지 않고, 파일 생성/수정 계획만 확정
Required approval: Implementation Plan approval + Ready For Code
```

IMP-001의 task 구조는 다음을 권장한다.

1. Scaffold file tree
2. Write entry/rules layer
3. Write state templates
4. Write workflow docs
5. Write packet templates
6. Write review/security docs
7. Write compound memory docs
8. Write operator docs
9. Validate with sample scenario
10. Update final handoff

---

## 27. Final Architecture Decision

최종 결정은 다음이다.

```text
Adopt Superpowers as the thin execution core.
Integrate Compound-engineering as the learning and iteration loop.
Integrate Gstack as the review/security gate layer.
Integrate Standard-template as the long-context, approval, and operator-support layer.
Keep the default harness small; activate heavier controls only by risk and project scale.
```

이 설계가 지켜야 할 가장 중요한 균형은 다음이다.

```text
Codex가 읽기 쉬울 만큼 작고,
장기 프로젝트를 잃지 않을 만큼 충분하며,
비전공 운영자가 통제할 만큼 명확하고,
위험 작업을 막을 만큼 엄격해야 한다.
```
