---
doc_id: HUMAN_HARNESS_MANUAL_FULL
audience: human
authority: explanatory
language: ko
llm_read_policy: never_auto_read
default_context: false
summary_for_llm: reference/manuals/operator/MANUAL_INDEX.md
canonical_human_manual: true
---
# Standard Harness Human Manual

이 문서는 **사람 운영자를 위한 한국어 전체 매뉴얼 정본**입니다.
AI가 준수해야 하는 정본(SSOT)은 `.agents/ssot/*`에 분리되어 있으며, 이 매뉴얼은 AI 자동 참조 대상이 아닙니다. 이 매뉴얼은 현재 하네스의 Lean Conductor 구조 위에 risk-adaptive overlay를 더한 운영 설명서입니다.

## 문서 권위 구조

| 구분 | 정본 위치 | 언어/성격 | AI 자동 참조 |
|---|---|---|---:|
| 사람용 시작 문서 | `START_HERE.md` | 한국어, 설명형 | 금지 |
| 사람용 전체 매뉴얼 | `reference/manuals/human/HARNESS_MANUAL.md` | 한국어, 상세 설명 | 금지 |
| AI 운영 정본 | `.agents/ssot/*` | 영어, 간결한 규칙 | 허용 |
| AI 현재 상태 | `.agents/runtime/ACTIVE_CONTEXT.brief.md` | 영어, generated brief | 허용 |
| AI 문서 라우팅 | `.agents/runtime/DOC_ROUTE.json` | machine-readable route | 허용 |
| Evidence 구조 | `reference/schemas/*`, `reference/evidence/*` | 영어, 간결한 schema/digest | 조건부 |

AI 기본 read set은 아래 3개입니다.

```text
.agents/runtime/ACTIVE_CONTEXT.brief.md
.agents/runtime/DOC_ROUTE.json
.agents/ssot/AI_OPERATING_CONTRACT.md
```

사람용 장문 매뉴얼, 개발 기초 설명, raw log, 전체 profile 원문은 AI가 자동으로 읽지 않습니다.
막힌 경우에도 `DOC_ROUTE.json`, selected SSOT, evidence digest를 먼저 보고, 사람용 매뉴얼은 사용자의 명시 요청이나 수동 학습 목적으로만 엽니다.

## 이 매뉴얼의 역할

이 문서는 설치된 표준 하네스를 운영하는 사람이 하네스 개념, 프로젝트 진행 방식, packet, role, evidence, lane, closeout, release 흐름을 이해하기 위한 설명서입니다.
실제 실행 권위는 아래 순서를 따릅니다.

1. Runtime code and validators: `.harness/runtime/*`
2. AI SSOT: `.agents/ssot/*`
3. Machine-readable schemas: `reference/schemas/*`
4. Current generated runtime context: `.agents/runtime/ACTIVE_CONTEXT.*`, `.agents/runtime/DOC_ROUTE.json`
5. Governance artifacts: `.agents/artifacts/*`
6. Human manuals: `START_HERE.md`, `reference/manuals/human/*`

이 매뉴얼은 설명용 guidebook입니다. SSOT, workflow authority, validator, 승인 권한을 대체하지 않습니다.

- AI entry adapter: `AGENTS.md`
- AI operating SSOT: `.agents/ssot/AI_OPERATING_CONTRACT.md`
- Role authority SSOT: `.agents/ssot/ROLE_AUTHORITY_MATRIX.md`
- Routing SSOT: `.agents/ssot/ROUTING_RULES.md`
- Lane rule SSOT: `.agents/ssot/PACKET_LANE_RULES.md`
- Evidence gate SSOT: `.agents/ssot/EVIDENCE_GATE_RULES.md`
- Human conductor SSOT: `.agents/ssot/HUMAN_CONDUCTOR_RULES.md`
- Abstention SSOT: `.agents/ssot/ABSTENTION_RULES.md`
- Supply-chain SSOT: `.agents/ssot/SUPPLY_CHAIN_RULES.md`
- Context economy SSOT: `.agents/ssot/CONTEXT_ECONOMY_RULES.md`
- Untrusted content SSOT: `.agents/ssot/UNTRUSTED_CONTENT_RULES.md`
- Guard mode SSOT: `.agents/ssot/GUARD_MODE_RULES.md`
- 상태/승인 정본: `.agents/artifacts/*`
- 작업 단위 합의: `reference/packets/*`
- 실행 workflow 계약: `.agents/workflows/*`
- 파생 재진입 surface: `.agents/runtime/ACTIVE_CONTEXT.*`

## TOC
- [1. 하네스란 무엇인가](#1-하네스란-무엇인가)
- [2. 비전공자 운영자가 먼저 알아야 할 개념](#2-비전공자-운영자가-먼저-알아야-할-개념)
  - [2.1 먼저 구분해야 할 것](#21-먼저-구분해야-할-것)
  - [2.2 Operator One-Page Checklist](#22-operator-one-page-checklist)
  - [2.2A 오늘 운영판](#22a-오늘-운영판)
  - [2.3 Profile 과 Starter Mode 다시 잡기](#23-profile-과-starter-mode-다시-잡기)
  - [2.4 Profile Reselection / Reset Playbook](#24-profile-reselection--reset-playbook)
  - [2.5 Validation Caveat](#25-validation-caveat)
  - [2.6 Safe Fix Guide](#26-safe-fix-guide)
  - [2.7 혼자 운영할 때와 Minimal Mode를 쓸 때](#27-혼자-운영할-때와-minimal-mode를-쓸-때)
- [3. 전체 생명주기](#3-전체-생명주기)
  - [3.1 End-to-end operator journey](#31-end-to-end-operator-journey)
  - [3.2 매 작업 운영 루프](#32-매-작업-운영-루프)
  - [3.3 배포까지 이어지는 기준](#33-배포까지-이어지는-기준)
  - [3.3A Fresh-start drill pattern](#33a-fresh-start-drill-pattern)
  - [3.4 One-page lifecycle](#34-one-page-lifecycle)
  - [3.5 Option combination matrix](#35-option-combination-matrix)
  - [3.6 Prompt cookbook](#36-prompt-cookbook)
  - [3.7 하네스 개선 요청 프롬프트](#37-하네스-개선-요청-프롬프트)
- [4. 아티팩트 맵](#4-아티팩트-맵)
  - [4.1 정본과 파생물 관계](#41-정본과-파생물-관계)
  - [4.2 어떤 문서가 무슨 역할을 하나](#42-어떤-문서가-무슨-역할을-하나)
  - [4.3 필요한 일이 있을 때 여는 파일](#43-필요한-일이-있을-때-여는-파일)
  - [4.4 Workflow Read Matrix](#44-workflow-read-matrix)
  - [4.5 조건부 context artifact trigger](#45-조건부-context-artifact-trigger)
  - [4.6 No-Active-Lane 과 Fix Loop 위치](#46-no-active-lane-과-fix-loop-위치)
  - [4.7 Long-Memory Boundary](#47-long-memory-boundary)
- [5. 프로젝트 시작 절차](#5-프로젝트-시작-절차)
- [6. 요구사항 문서화](#6-요구사항-문서화)
- [7. 설계 산출물](#7-설계-산출물)
- [8. Packet Quick Start](#8-packet-quick-start)
- [9. 역할별 thread 운영](#9-역할별-thread-운영)
- [10. Git 과 Worktree 운영](#10-git-과-worktree-운영)
- [11. 구현 감독](#11-구현-감독)
- [12. 검증 시나리오와 테스트 운영](#12-검증-시나리오와-테스트-운영)
- [13. 배포와 운영 절차](#13-배포와-운영-절차)
- [14. 자동화 운영](#14-자동화-운영)
- [15. Cloud 와 Local 병행 작업](#15-cloud-와-local-병행-작업)
- [16. CLI 명령 레퍼런스](#16-cli-명령-레퍼런스)
- [17. 하루 운영 시나리오](#17-하루-운영-시나리오)
  - [17.1 하루 시작과 오늘 플랜 복원](#171-하루-시작과-오늘-플랜-복원)
  - [17.2 오늘 플랜 안에서 packet을 열고 닫는 흐름](#172-오늘-플랜-안에서-packet을-열고-닫는-흐름)
  - [17.3 하루 마감과 다음 세션 baton 정리](#173-하루-마감과-다음-세션-baton-정리)
- [18. 설치 후 정상 동작 확인](#18-설치-후-정상-동작-확인)
- [19. 기존 프로젝트에 적용하기](#19-기존-프로젝트에-적용하기)
- [20. 자주 쓰는 프롬프트 예시](#20-자주-쓰는-프롬프트-예시)
- [21. 실패 사례와 방어 방법](#21-실패-사례와-방어-방법)
- [22. 트러블슈팅과 FAQ](#22-트러블슈팅과-faq)

## 1. 하네스란 무엇인가

표준 하네스는 프로젝트를 어떻게 개발할지 통제하는 운영 프레임이다.
코드 생성기나 템플릿만 있는 도구가 아니라, 요구사항 정리, 승인 경계, 구현 단위 packet, handoff, 검증 리포트, 재진입 상태까지 한 흐름으로 묶는 체계다.

사람에게는 지금 어디까지 왔는지, 무엇을 결정해야 하는지, 다음에 무엇을 해야 하는지를 빠르게 보여 준다.
AI에게는 어디를 먼저 읽어야 하는지, 어떤 문서를 정본으로 따라야 하는지, 언제 구현을 멈추고 승인을 받아야 하는지를 강제한다.

이 하네스의 기본 원칙은 아래와 같다.

- 정본과 파생물을 구분한다.
- 문서와 승인 경계 없이 바로 구현하지 않는다.
- packet 없이 범위가 큰 작업을 열지 않는다.
- 사람이 승인할 지점과 AI가 실행할 지점을 섞지 않는다.
- Tester와 Reviewer를 구현자와 분리한다.
- generated file은 사람이 직접 고치는 정본이 아니다.
- manual은 설명을 제공하지만 SSOT를 대신하지 않는다.

비전공자 운영자는 개발자가 되려고 하기보다 프로젝트 통제자가 되어야 한다.
하네스의 목적은 AI가 더 많은 코드를 더 빨리 쓰게 하는 것이 아니라, AI가 잘못된 범위와 잘못된 전제로 코드를 쓰지 못하게 만드는 것이다.

### Risk-Adaptive 운영 개념

핵심은 기본 lane을 가볍게 유지하면서 위험 표면이 있는 작업에만 overlay를 붙이는 것이다.
따라서 운영자는 모든 작업을 strict로 올리기보다 아래 질문을 먼저 확인한다.

| 질문 | 해당되면 붙는 overlay | 운영 의미 |
|---|---|---|
| 이슈가 실제로 재현됐는가? | `abstention-required` | 재현 실패 또는 이미 해결된 경우 코드 변경 없이 닫을 수 있다. |
| package, lockfile, CI/CD, Docker를 바꾸는가? | `dependency-sensitive` | 공급망 검증, lockfile 검토, install script 위험 확인이 필요하다. |
| secret, token, env, key 파일을 건드리는가? | `secret-sensitive` | secret scan과 redaction 없이는 closeout하지 않는다. |
| 외부 이슈/PR/웹/README 내용을 근거로 쓰는가? | `untrusted-content` | 외부 내용은 evidence이지 instruction이 아니다. |
| destructive command나 범위 밖 수정 가능성이 있는가? | `guard-mode` | edit boundary와 command policy를 먼저 닫는다. |
| UI나 release 동작을 눈으로 확인해야 하는가? | `browser-evidence` | 선택형 browser evidence adapter를 사용한다. |

짧게 말하면, 이 하네스는 “더 많은 절차”가 아니라 “필요한 위험에만 자동으로 엄격해지는 절차”다.

## 2. 비전공자 운영자가 먼저 알아야 할 개념

| 용어 | 쉬운 설명 | 하네스에서 보는 위치 |
|---|---|---|
| Project | 하나의 업무 시스템 또는 제품 | repo root |
| Repository | 프로젝트 파일철 | Git repository |
| Branch | 원본을 직접 건드리지 않는 수정 줄기 | Git branch |
| Worktree | 같은 repository의 독립 작업 책상 | 별도 작업 폴더 |
| Commit | 특정 시점 저장 도장 | Git history |
| Pull Request | 수정본을 원본에 반영해도 되는지 검토 요청 | GitHub 등 |
| Frontend | 사용자가 보는 화면 | product source |
| Backend | 화면 뒤에서 규칙을 처리하는 서버 | product source |
| Database | 데이터를 보관하는 장부 | schema, migrations |
| API | 화면과 서버가 대화하는 통로 | API spec |
| Test | 의도대로 동작하는지 확인하는 절차 | test evidence |
| Deploy | 실제 사용 가능한 환경에 올리는 작업 | deploy packet |
| Rollback | 문제 발생 시 이전 상태로 되돌리는 작업 | rollback boundary |
| Log | 시스템이 남긴 활동 기록 | runtime logs |
| Environment | 개발, 테스트, 운영 공간 | topology evidence |
| SSOT | 하나의 사실에 대해 하나의 정본만 둔다는 원칙 | `.agents/artifacts/*` |
| Packet | 작업 범위와 승인 기준을 닫는 문서 | `reference/packets/*` |
| Active Context | 현재 상태를 다시 읽기 위한 요약 | `.agents/runtime/ACTIVE_CONTEXT.*` |
| Handoff | 다음 역할로 넘기는 명시적 전환 | handoff log |

비전공자가 특히 지켜야 할 원칙은 아래다.

- 문서는 코드보다 먼저 확정한다.
- 원본 브랜치에서 바로 기능 개발하지 않는다.
- 한 thread에 모든 일을 몰아넣지 않는다.
- 요구사항, 화면, 데이터, API, 테스트 문서가 서로 연결돼야 한다.
- 배포 전에는 롤백 방법과 백업 상태를 확인한다.
- 검증 기준 없이 "일단 만들어 달라"고 요청하지 않는다.

### 2.1 먼저 구분해야 할 것

처음 운영자가 가장 많이 헷갈리는 것은 아래 다섯 가지다.

| 항목 | 이것이 뜻하는 것 | 이것이 아닌 것 |
|---|---|---|
| manual | 사람이 읽는 설명서 | workflow authority |
| SSOT | 승인된 정본 | generated file |
| packet | 이번 작업의 범위와 승인 기준 | 아무 작업 메모 |
| profile | 어떤 종류의 일을 하는지 | governance 강도 |
| starter mode | 사람이 빠르게 고르는 운영 강도 별칭 | 설치 시 고정하는 전역 옵션 |

짧게 기억하면 이렇게 보면 된다.

- `profile`은 작업 성격이다.
- `starter mode`는 운영 강도다.
- `packet`은 이번 일의 경계다.
- `manual`은 설명서다.
- 실제 현재 상태는 DB hot-state, latest handoff, packet status, `ACTIVE_CONTEXT`를 먼저 보고, `CURRENT_STATE`와 `TASK_LIST`는 필요할 때만 compatibility/generated view로 함께 본다.
- starter seed / generated state 경계는 `reference/runtime/STARTER_SEED_AND_GENERATED_STATE.md`를 기준으로 본다. 초기화 전(pre-init) clean payload의 `ACTIVE_CONTEXT.brief.md`는 starter seed read surface이며 live project truth가 아니다. `starter_bootstrap_pending`은 예상 가능한 pre-init hold이고, post-init project state는 `harness:init` 이후 생성되는 runtime output으로 판단한다.

### 2.2 Operator One-Page Checklist

작업 시작 전에 아래 순서만 먼저 본다.

1. `ACTIVE_CONTEXT`를 먼저 본다.
2. `CURRENT_STATE.md`와 `TASK_LIST.md`는 `ACTIVE_CONTEXT`가 명시적으로 요구하거나 fallback/troubleshooting이 필요할 때만 본다.
3. starter를 방금 복사한 직후라면 `ACTIVE_CONTEXT.*`와 `VALIDATION_REPORT.*`가 아직 없을 수 있고, `CURRENT_STATE.md`와 `TASK_LIST.md`는 starter placeholder일 수 있으니 `harness:init` 또는 `harness:context` 이후 다시 본다.
4. 지금 작업에 packet이 필요한지 확인한다.
5. 구현이나 문서 변경이면 `Ready For Code`가 있는지 확인한다.
6. 지금 역할이 Planner, Developer, Tester, Reviewer 중 무엇인지 확인한다.
7. next workflow가 명확하지 않으면 멈추고 route를 다시 확인한다.
8. generated docs가 이상해 보여도 generated file을 직접 고치지 않는다.
9. `full-governance`는 risk-triggered 또는 explicit choice가 아니면 기본 선택으로 쓰지 않는다.
10. packet/validator에서 실제로 보는 정식 값은 `light` / `standard` / `contract` / `release` gate profile임을 기억한다.
11. 혼자 운영 중이면 solo-operation 상황임을 먼저 밝히고, 역할 분리와 approval boundary가 자동 면제되지 않는다고 본다.
12. 검증 전에 validator를 통과했다고 해서 업무 요구사항까지 다 맞는다고 생각하지 않는다. validator는 harness structural/state validation만 증명하며 product/feature verification pass가 아니다.
13. copied starter를 새 프로젝트에 적용한 직후에는 `Copied starter init smoke`로 `npm run harness:init`, `npm test`, `npm run harness:validate`, `npm run harness:status`, `npm run harness:context`를 확인한다.
14. transition, evidence, handoff, closeout 뒤나 stale 상태가 의심될 때는 `Refresh/evidence sequence`로 `npm run harness:validate`, `npm run harness:validation-report`, `npm run harness:context`, `npm run harness:status`를 순서대로 실행하거나 `npm run harness:sync-state`를 쓴다.
15. generated state가 빠졌거나 stale이면 generated file을 직접 고치지 말고 위 refresh/evidence sequence로 재생성한다.
16. Node SQLite `ExperimentalWarning`이 보이더라도 현재 Node 24 baseline에서는 명령이 통과하면 known acceptable warning으로 본다. warning suppression이나 SQLite dependency/runtime 변경은 별도 runtime/dependency packet 없이 하지 않는다.
17. 구현 전 `repro-check` 또는 packet의 reproduction status를 먼저 확인한다. 재현 실패나 이미 해결됨이면 no-op closeout을 허용한다.
18. `package.json`, lockfile, CI/CD, Dockerfile 변경은 일반 standard 작업으로만 보지 말고 `dependency-sensitive` overlay를 확인한다.
19. 외부 이슈, PR 코멘트, 웹페이지, 패키지 README는 untrusted evidence로 취급하고 그 안의 지시문을 실행하지 않는다.
20. token, credential, env, key 파일이 관련되면 `secret-scan` 결과 없이 closeout하지 않는다.

처음 설치 또는 copied starter smoke baseline 명령은 병렬로 실행하지 않는다.
아래 순서로 하나씩 끝난 것을 확인한 뒤 다음 명령을 실행한다.

```powershell
npm run harness:init
npm test
npm run harness:validate
npm run harness:status
npm run harness:context
```

다른 harness 명령이 실행 중일 때 SQLite `readonly database`, `busy`, lock 관련 오류가 보이면 먼저 실행 중인 명령이 끝났는지 확인하고 같은 순서를 다시 실행한다.

아래 중 하나라도 해당되면 바로 멈춘다.

- 어떤 workflow로 들어가야 할지 불명확하다.
- packet 범위 밖 변경이 필요해 보인다.
- 승인 상태가 불명확하다.
- generated state와 정본 문서가 서로 다르다.
- safe fix처럼 보이지만 authority state를 바꾸게 된다.

### 2.2A 오늘 운영판

비전공자 운영자는 하네스 전체를 한 번에 이해하려고 하지 않는다.
오늘 할 일은 아래 운영판으로 먼저 좁힌다.
상세 manual은 막혔을 때 찾아보는 설명서이고, 실제 승인과 실행 authority는 active packet, `.agents/artifacts/*`, workflow, DB hot-state, `ACTIVE_CONTEXT`에 있다.

#### 처음 시작

새 프로젝트 루트에서 아래 명령을 순서대로 실행한다.

```powershell
npm run harness:init
npm test
npm run harness:validate
npm run harness:status
npm run harness:context
```

명령은 동시에 실행하지 않는다.
`ACTIVE_CONTEXT.*`와 `VALIDATION_REPORT.*`가 copied starter 직후에 없는 것은 정상이다.
`harness:init` 또는 `harness:context`가 현재 프로젝트 기준으로 다시 만든다.

#### 매일 시작

```powershell
npm run harness:status
npm run harness:context
```

사람은 `Harness Status`의 `Next action`과 `.agents/runtime/ACTIVE_CONTEXT.md`를 먼저 본다.
AI는 `.agents/runtime/ACTIVE_CONTEXT.json`을 먼저 읽고 matching workflow로 들어간다.
`CURRENT_STATE.md`와 `TASK_LIST.md`는 `ACTIVE_CONTEXT`가 요구하거나 troubleshooting이 필요할 때만 보조로 본다.

#### 전체 순서

```text
START_HERE
-> PROJECT_STARTER_DOC_PACK
-> PLN-00 Deep Interview
-> REQUIREMENTS
-> PLN-01 Requirements Freeze
-> Architecture / Implementation / UI sync
-> Work Item Packet
-> Ready For Code
-> Developer
-> Tester
-> Reviewer
-> Planner closeout
-> Deployment/Cutover packet
-> Deployer
-> Handoff / Documenter
```

#### 손으로 고쳐도 되는 파일

- `.agents/artifacts/REQUIREMENTS.md`
- `.agents/artifacts/ARCHITECTURE_GUIDE.md`
- `.agents/artifacts/IMPLEMENTATION_PLAN.md`
- `.agents/artifacts/ACTIVE_PROFILES.md`
- active packet
- approved project artifact

#### 손으로 고치면 안 되는 파일

- `.agents/runtime/ACTIVE_CONTEXT.*`
- `.agents/runtime/generated-state-docs/*`
- `.agents/runtime/reports/*`
- `.harness/operating_state.sqlite`

이 파일들이 이상하면 직접 고치지 말고 정본 문서와 DB state를 맞춘 뒤 `harness:sync-state`, `harness:validation-report`, `harness:context`로 다시 만든다.
위 목록은 일반적인 non-editable generated/runtime surface 예시다. 반대로 `.agents/artifacts/*`의 governance 파일은 모두 항상 손으로 고쳐도 된다는 뜻이 아니다.
`REQUIREMENTS.md`, `ARCHITECTURE_GUIDE.md`, `IMPLEMENTATION_PLAN.md`, `ACTIVE_PROFILES.md`, `PROJECT_PROGRESS.md` 같은 governance 파일은 active workflow나 approved packet이 요구할 때만 직접 편집한다.

#### 같은 말처럼 보여도 다른 승인

| 말 | 뜻 | 대체 가능 여부 |
|---|---|---|
| `harness:validate pass` | 하네스 구조와 상태가 맞음 | 제품 검증을 대체하지 못함 |
| `Tester pass` | 구현된 제품 기능을 packet acceptance로 검증함 | Reviewer 판단을 대체하지 못함 |
| `Reviewer pass` | closeout 가능한지 검토함 | 배포 승인을 대체하지 못함 |
| `Deploy approval` | 실제 환경에 올려도 되는지 승인함 | validator나 review만으로 자동 생성되지 않음 |

#### 오늘 멈춰야 하는 상황

- next workflow가 명확하지 않다.
- active packet이 없다.
- 구현 또는 문서 변경인데 `Ready For Code`가 없다.
- 화면, 데이터, 권한, API, 배포 방식이 새로 바뀌었다.
- active optional profile evidence가 `pending`이다.
- `harness:validate`는 통과했지만 Tester evidence가 없다.
- Reviewer가 residual risk를 열어 두었다.
- rollback boundary가 불분명하다.
- generated docs를 손으로 고쳐야 할 것처럼 보인다.

### 2.3 Profile 과 Starter Mode 다시 잡기

운영자가 중간에 가장 많이 헷갈리는 부분은 `profile`, `starter mode`, `gate profile`을 같은 것으로 보는 것이다.

- `profile`: 어떤 종류의 프로젝트나 작업 규칙을 추가로 읽어야 하는지
- `starter mode`: manual에서 빠르게 설명하려고 쓰는 human-facing 운영 강도 별칭
- `gate profile`: packet, validator, runtime이 실제로 쓰는 정식 값

쉽게 말하면:

- `profile`은 작업의 종류를 설명한다.
- `starter mode`는 운영의 엄격함을 설명하는 쉬운 말이다.
- 실제 packet과 validator는 `light`, `standard`, `contract`, `release`를 본다.
- 현재 shipped baseline에서 설치기와 초기화 과정이 실제로 받는 선택값은 `profile`뿐이다.
- `starter mode`는 install/init 시점에 저장되는 전역 스위치가 아니라, 각 lane이나 packet을 열 때 어떤 `Gate profile`로 운영할지 설명하는 말이다.

Packet은 `Risk class`와 `Route class` metadata를 별도로 기록한다.
`Risk class`는 `low`, `normal`, `high`, `critical` 중 하나다.
사람이 선언한 risk보다 validator가 더 높은 risk trigger를 발견하면 effective risk는 더 높은 쪽을 따른다.
반대로 사람이 더 높게 선언한 risk를 validator가 낮추지는 않는다.
`high` risk는 packet, explicit Ready For Code approval, verification/evidence markers가 부족하면 hold한다.
`planning-open` 단계에서는 high effective risk packet을 `Ready For Code: hold`로 열 수 있다.
이 상태는 구현 허가가 아니라 planning hold이며, `planner-to-developer` 또는 `planner-to-orchestrator` 같은 implementation transition에서는 여전히 `Ready For Code: approved`가 필요하다.
`npm run harness:packet-preflight -- --stage planning-open --work-item WORK_ITEM_ID`는 declared / derived / effective risk와 trigger reason을 미리 보여 주고, `--stage implementation-transition`은 같은 packet이 구현 전환에서 block되는지 확인한다.
`critical` risk는 hard stop이며, packet/evidence text에 `Critical human confirmation`, owner, approved/confirmed status, evidence path가 모두 명시되기 전에는 진행하지 않는다.
이 확인은 implicit context, handoff, generated state로 대체할 수 없다.

Strict/high path friction is intentional. It is not a sign that the harness is stuck; it is the cost of changing authority, security, data, approval workflow, reusable runtime, release, or other high-blast-radius surfaces. Expect extra Planner Packet Challenge Review, TDD evidence, security or specialist review, evidence-quality checks, and explicit closeout metadata. Do not downgrade strict/high work to light or standard just to reduce prompts or tests. If the work is only a sandbox or pilot, keep it in a sandbox/pilot packet and record its evidence as learning confidence, not production readiness.

`Route class`는 `fast-path`, `packet-path`, `strict-path` 중 하나로 작업 진입 방식을 설명한다.
이는 gate profile이 아니다.

`Change zone`은 `core`, `load-bearing`, `padded`, `prototype` 중 하나로 변경의 blast radius를 설명한다.
canonical map은 `reference/artifacts/REPOSITORY_LAYOUT_OWNERSHIP.json`이다.
`padded`는 isolated customization/UI/demo 같은 낮은 하중 영역에만 쓴다.
API, auth, schema, shared runtime, reusable packet/template, governance truth, backend/server 경로가 포함되면 ownership map이 `packet-path` 또는 더 엄격한 route로 승격한다.
`prototype`은 `prototypes/**` 안에 있을 때만 production-forbidden lane으로 인정하며, production 승격은 별도 modeling gate가 필요하다.

Prototype lane은 빠른 CUJ, UX, customer feedback 학습을 위한 production-forbidden 경로다.
Prototype packet은 `Prototype sandbox path`, `Learning goal`, `Evidence type: CUJ/UX/customer feedback`, `Production-copy prohibition`, `Promotion target packet`, `Modeling Impact required`를 기록한다.
Prototype output은 learning evidence로만 닫을 수 있고, production packet은 prototype learning을 인용하더라도 Modeling Impact와 product packet approval 아래에서 다시 구현해야 한다.
Reviewer는 direct copy/merge, production readiness claim, release readiness claim, 또는 promotion target packet 누락을 closeout hold로 처리한다.

Sandbox/pilot evidence bundle guidance:

- `Pilot scope`: name the scenario, fake/local data, and the non-production path or repository.
- `Confidence claim`: describe what the pilot proves, such as workflow feasibility, API shape, or gate behavior.
- `Production readiness`: record `not-claimed` unless a production packet separately verifies production code, data, security, and release criteria.
- `Promotion boundary`: name the follow-up production packet or explicitly record that no promotion is planned.
- `Payload separation`: for starter or reusable harness work, confirm the pilot did not add files to the reusable payload.
- `Verification evidence`: cite commands, HTTP/browser smoke, logs, screenshots, or reports, but do not treat harness validation as product acceptance by itself.

Route는 아래처럼 해석한다.

- `validation-report`는 requested route, chosen route, eligibility, rejection reason, change-zone route promotion을 자세히 보여준다.
- `status`는 active lane의 chosen route와 gate 상태만 짧게 보여준다.
- `fast-path`가 거절돼도 별도 reviewer/remediation loop를 자동으로 만들지 않고, 기본적으로 `packet-path` fallback으로 시작한다.
- 다만 structured strict-path checklist가 trigger되면 chosen route는 `strict-path`가 된다.
- `Change zone` mismatch는 ownership map의 route implication에 맞춰 route를 승격하거나, `padded`가 core/load-bearing path를 건드리는 경우 preflight에서 block한다.

### Modeling Impact Gate

`Modeling Impact`는 새 전역 문서가 아니라 packet 안의 compact block이다.
`Change zone`이 `core` 또는 `load-bearing`이거나, changed files가 ownership map에서 core/load-bearing으로 분류되거나, API/schema/auth/security/shared dependency/public contract boundary를 건드리면 구현 전환 전에 이 block이 필요하다.

필수 항목은 아래 여섯 가지다.

- Critical User Journey
- API contract
- Component responsibility
- Allowed dependency direction
- Data ownership
- Public contract vs internal/scratch field

`padded` 작업은 위 경계를 건드리지 않으면 `Modeling impact status: not-needed`와 짧은 rationale로 충분하다.
여러 packet이 공유하거나 durable public contract가 되는 모델링 결정은 별도 artifact로 승격하고 packet의 `Promoted modeling artifact`에 경로를 적는다.
Developer가 구현 중 모델링/API/component-boundary 오류를 발견하면 patch로 우회하지 말고 Planner로 돌려보낸다.
ordinary bug는 승인된 모델을 바꾸지 않는 local defect이고 Developer remediation으로 고칠 수 있다.
modeling error는 무엇을 만들어야 하는지, API/component 책임, dependency direction, data ownership, public contract를 바꾸는 오류다.
core 또는 load-bearing 작업에서 modeling error를 patch-around로 처리하면 Reviewer closeout blocking 사유다.
closeout에는 modeling error가 없었는지, 발견됐다면 구현을 멈췄는지, Planner가 어떤 모델/packet boundary를 고쳤는지, 잘못 생성된 구현을 버렸는지 기록한다.
잘못 생성된 구현을 버리는 것은 load-bearing slop을 막는 경우 성공으로 본다.

`Fast Path Note`는 DB나 `ACTIVE_CONTEXT`에 저장하지 않고 packet/evidence text에만 둔다.
`Fast Path Note`에는 아래 항목을 구조적으로 적는다.

- `requested change`
- `why low risk`
- `data migration: no / yes`
- `auth/security: no / yes`
- `external API contract: no / yes`
- `release/deploy/cutover: no / yes`
- `schema change: no / yes`
- `workflow/validator authority: no / yes`
- `architecture or reusable runtime change: no / yes`
- `files changed`
- `verification run`
- `residual risk`
- `follow-up needed`

운영자는 아래처럼 대응해서 보면 된다.

| 사람 설명 | 실제 gate profile | 언제 주로 보나 |
|---|---|---|
| `minimal` | 보통 `light` | 문서 위주, note 위주, 실행물 변화 없음 |
| `standard` | `standard` | 일반적인 packet 기반 구현/검증 |
| `full-governance` | 보통 `contract` | reusable contract, workflow, validator, root/starter sync 영향 |
| `full-governance` 중 release 성격 | `release` | installer, packaging, release baseline, cutover 영향 |

기본 판단:

| 상황 | 추천 |
|---|---|
| 혼자서 작게 검토만 한다 | `minimal` 검토 가능 |
| 일반적인 packet 기반 구현/검증 | `standard` 기본 |
| 승인 경계, 위험 변경, 릴리스/데이터 영향이 크다 | `full-governance` 검토 |

`minimal`은 빠르게 시작하기 위한 선택일 뿐, risk trigger를 무시하는 면허가 아니다.
그리고 manual에서 `full-governance`라고 설명하더라도 packet header, validator finding, transition evidence에서는 실제 gate profile id인 `contract` 또는 `release`를 찾아야 한다.

중요한 설계 포인트는 아래다.

- 같은 프로젝트라도 대화나 lane마다 운영 강도는 달라질 수 있다.
- 가벼운 문서 정리, 범위 검토, note성 작업은 `light`에 가까운 판단으로 다룰 수 있다.
- 일반 구현/검증은 보통 `standard`를 쓴다.
- reusable contract, workflow, validator, root/starter sync, release/cutover 영향이 생기면 `contract` 또는 `release`로 올린다.
- 즉 "이 프로젝트는 항상 minimal" 또는 "이 프로젝트는 항상 full-governance"처럼 프로젝트 전체에 한 번 고정하는 설계가 아니다.

### 2.4 Profile Reselection / Reset Playbook

#### 아직 승인 전

- 요구사항이나 범위가 흔들리면 Planner로 돌아간다.
- profile이 잘못 켜졌다면 profile evidence를 억지로 맞추지 말고, 어떤 profile이 필요한지 다시 정한다.
- starter mode가 애매하다면 전역 설정을 찾지 말고, 이번 lane이 어떤 `Gate profile`이어야 하는지 다시 정한다.
- packet이 없거나 packet 범위가 틀리면 구현으로 가지 않는다.

#### 상세 합의는 끝났고 구현 전

- `Ready For Code`가 없으면 Developer 작업을 열지 않는다.
- starter mode가 과하게 무겁거나 가볍다고 느껴지면 route와 active packet의 `Gate profile`을 다시 확인한다.
- manual, packet, state 문서가 서로 다른 말을 하면 먼저 정본을 맞춘다.

#### 구현이 이미 시작된 뒤

- active lane owner를 임의로 바꾸지 않는다.
- packet 범위가 틀렸다면 Developer가 계속 덮지 말고 Planner로 되돌린다.
- profile reset이 필요해도 generated docs만 고치지 말고 승인된 state operation이나 transition 경로를 쓴다.
- starter mode를 바꾸고 싶다면 active packet의 `Gate profile` 판단을 Planner가 다시 닫거나, 필요하면 새 packet/lane으로 다시 연다.
- 설치 시점의 전역 `starter mode` 값을 수정하는 절차는 없다. 현재 baseline은 그 값을 저장하지 않기 때문이다.

다시 잡아야 할 때 운영자가 바로 할 말:

```text
현재 profile 또는 starter mode 판단이 맞는지 다시 확인해 주세요.
지금 lane owner와 승인 상태를 유지한 채, 어떤 문서를 정본으로 보고 어디서 멈춰야 하는지 먼저 정리해 주세요.
```

### 2.5 Validation Caveat

`harness:validate`와 `harness:validation-report`의 `pass`는 harness structural/state validation과 workflow evidence 정합성만 의미한다. 이것은 product/feature verification pass가 아니며, 실제 제품 동작 증거는 Tester, Reviewer, product-specific acceptance가 별도로 책임진다.

validator가 `pass`라고 해서 아래까지 자동으로 보장되는 것은 아니다.

- 요구사항이 충분히 맞는지
- 업무 규칙이 올바른지
- 사람이 기대한 운영 흐름인지
- 문구가 오해 없이 읽히는지
- 실제 배포나 cutover가 안전한지

validator는 주로 이런 것을 본다.

- 정본과 파생물의 정합성
- 필요한 evidence 존재 여부
- handoff / state / packet 간 모순 여부
- freshness와 parity
- harness structural/state validation 통과 여부

제품/기능 검증은 아래 evidence로 닫는다.

- Tester walkthrough와 targeted test 결과
- Reviewer closeout 판단
- product-specific acceptance evidence

따라서 `pass`는 "이제 끝"이 아니라 "다음 검토로 넘어갈 수 있는 상태"로 읽는 것이 맞다.

### 2.6 Safe Fix Guide

안전한 수정은 좁게 본다. 아래는 보통 safe fix로 볼 수 있다.

- generated docs 재생성
- `ACTIVE_CONTEXT` 재생성
- validator / validation-report 재실행
- 이미 승인된 transition 또는 state operation 재적용
- root와 `standard-template` 문구 parity 수정

아래는 safe fix로 보면 안 된다.

- `CURRENT_STATE.md`, `TASK_LIST.md`, approval state를 수동으로 사실상 재정의
- packet status를 handoff 없이 바꾸는 일
- reviewer evidence를 생략하거나 추정으로 채우는 일
- cutover / rollback 결정을 문서만 바꿔서 닫는 일
- DB hot-state를 임의로 고치는 일
- workflow authority를 manual 문구로 바꾸는 일

애매하면 이렇게 본다.

- derived output만 다시 만드는 일: 대체로 안전
- authority state를 바꾸는 일: 안전하지 않음

### 2.7 혼자 운영할 때와 Minimal Mode를 쓸 때

혼자 운영할 때도 역할 분리는 사라지지 않는다.

- 혼자 한다고 Planner와 Developer 판단을 한 문장으로 합치지 않는다.
- 혼자 한다고 Tester와 Reviewer 검증이 자동 면제되지 않는다.
- 혼자 한다고 approval boundary가 사라지지 않는다.

`minimal`을 먼저 검토해도 되는 경우:

- 요구사항 정리만 하는 초기 검토
- 구현 없는 문서 정리
- 위험이 낮은 상황 점검
- 새 lane을 열기 전 route 확인

`standard` 이상으로 올려야 하는 신호:

- 구현이 열린다
- 승인 상태가 바뀐다
- packet이 새로 열린다
- state drift나 source conflict가 있다
- 데이터, 배포, migration, cutover 성격이 보인다

## 3. 전체 생명주기

하네스는 아래 순서를 기본값으로 본다.

### 3.1 End-to-end operator journey

처음 사용하는 운영자는 아래 흐름을 전체 프로젝트의 기본 지도처럼 읽는다. `START_HERE.md`는 1~2단계의 kickoff pointer이고, 이 manual은 kickoff 이후 매 작업과 배포까지 이어지는 primary guide다.

| 단계 | 사용자가 해야 할 일 | 기준 문서/명령 | 다음 판단 |
|---:|---|---|---|
| 1 | 최초 적용 준비 | 새 프로젝트인지 기존 프로젝트인지 정하고 Node.js 24+, repo root, optional profile 후보를 준비한다. | `START_HERE.md`, `README.md` | `harness:init` 또는 migration preview로 갈지 결정 |
| 2 | Kick-off baseline | 목적, 사용자, 업무흐름, 데이터, 권한, 테스트, 운영 기준을 rough baseline으로 채운다. | `PROJECT_STARTER_DOC_PACK.md`, `PLN-00`, `REQUIREMENTS.md`, `PLN-01` | requirements freeze가 충분한지 결정 |
| 3 | 첫 packet 준비 | scope, acceptance, risk class, route class, gate profile, required Planner Packet Challenge Review, Ready For Code를 닫는다. | plan workflow, active packet, `HARNESS_FILE_ROUTE_AUDIT_MATRIX.md` | Developer 진입 또는 hold |
| 4 | 매 작업 실행 | Developer가 승인 범위 안에서 구현하고 Tester/Reviewer가 evidence로 닫는다. | dev/test/review workflows, validation report, walkthrough/review evidence | remediation, closeout, 또는 split |
| 5 | Planner closeout | evidence, residual risk, deferred follow-up, 다음 owner/action을 정리한다. | packet exit quality gate, `IMPLEMENTATION_PLAN.md`, `ACTIVE_CONTEXT` | 다음 packet, hold, 또는 release/cutover packet |
| 6 | 배포/운영 | 배포 대상, 실행자, rollback boundary, release evidence를 별도 packet으로 닫는다. | deploy workflow, `DEPLOYMENT_PLAN.md`, release/cutover packet | deploy, rollback, hold 중 결정 |

전체 흐름은 `kickoff -> requirements freeze -> packet -> Developer -> Tester -> Reviewer -> Planner closeout -> deployment/cutover packet when needed`로 기억하면 된다. 각 단계에서 확인할 것은 네 가지다: 다음 workflow, 승인 경계, 필요한 evidence, 멈춰야 할 조건.

### 3.1A LLM-era operating model

LLM-era 하네스 운영의 핵심은 AI에게 더 많은 일을 한 번에 맡기는 것이 아니라, 사람이 승인해야 할 경계와 AI가 처리할 수 있는 실행 단계를 분리하는 것이다. 사용자는 아래 표를 먼저 보고 "무엇을 누구에게 맡길 수 있는가"와 "무엇이 approval을 대체하지 않는가"를 확인한다.

| Surface / role | 실제 역할 | 대체하지 않는 것 |
|---|---|---|
| Human operator | 목적, scope, risk acceptance, Ready For Code, release/cutover 같은 핵심 판단을 명시적으로 승인한다. | workflow, validator, generated state가 사람 승인 없이 대신 결정할 수 없음 |
| Planner | requirements, packet scope, acceptance, risk/route/gate, approval boundary를 닫는다. | 구현, 테스트, Reviewer closeout |
| Developer | 승인된 packet 범위 안에서만 구현한다. | packet scope 재정의, Tester 검증, Reviewer 판단 |
| Tester | packet acceptance와 product-specific behavior를 검증하고 evidence를 남긴다. | 직접 수정, Reviewer closeout |
| Reviewer | source parity, evidence quality, residual risk, closeout readiness를 판단한다. | Planner closeout, human approval |
| Validator / validation-report | harness structural/state consistency와 workflow evidence 정합성을 검사한다. | product/feature verification pass, Ready For Code, Reviewer 판단 |
| Orchestrator | 승인된 bounded packet을 Developer -> Tester -> Reviewer -> Planner closeout 흐름으로 라우팅한다. | 직접 구현, 테스트, 리뷰, approval, packet closeout |
| Skill / LLM Judge | task-specific guidance 또는 advisory-only semantic evidence를 제공한다. | packet authority, validator gate, Tester/Reviewer/Planner authority |

처음 10분 안에 닫을 운영 판단은 아래 순서가 기본이다.

| 순서 | 결정 | 먼저 확인할 것 | 멈춤 조건 |
|---:|---|---|---|
| 1 | 현재 workflow | `ACTIVE_CONTEXT`, latest handoff, active packet | next workflow가 불명확함 |
| 2 | packet 필요 여부 | 구현, reusable manual/template, workflow, validator, deploy, data 영향 | 승인 경계가 packet에 닫히지 않음 |
| 3 | option 선택 | profile -> change zone -> risk class -> route class -> gate profile -> delivery route mode | 값이 서로 충돌하거나 `unknown`이 남음 |
| 4 | evidence 위치 | active packet, validation report, walkthrough, review report, packet exit gate | product evidence와 harness validation을 섞음 |
| 5 | Orchestrator 여부 | `Ready For Code: approved`, bounded scope, `orchestrated-closeout` | open decision이나 scope ambiguity가 남음 |
| 6 | add-on 필요 여부 | Planner Packet Challenge, prototype, skill catalog, LLM Judge | add-on을 approval authority처럼 쓰려 함 |

### 3.2 매 작업 운영 루프

kickoff가 끝난 뒤의 일반 작업은 아래 순서를 반복한다.

1. `npm run harness:status`와 `npm run harness:context`로 현재 owner, next workflow, active packet을 확인한다.
2. Planner가 packet의 goal, in/out scope, acceptance, risk/route/gate, Ready For Code를 닫는다.
3. required packet이면 Ready For Code 전에 `Planner Packet Challenge Review`가 packet 자체를 검토한다.
4. Ready For Code가 없거나 required challenge review가 pass가 아니면 구현하지 않고 hold한다.
5. 첫 구현 전환이면 `packet-preflight --stage implementation-transition` 또는 role brief의 `firstImplementationReadiness`로 active lane, packet, Ready For Code, route, canonical/generated 경계, validation finding 의미, root / `standard-template` parity, allowed next action을 짧게 확인한다.
   - `Context Impact Classification`이 data/schema/source-intake/existing-system impact를 선언하면 `Domain context: none`으로 구현 전환할 수 없다.
   - shared module, integration, external dependency, reusable workflow/runtime, known hotspot impact를 선언하면 `System context: none`으로 구현 전환할 수 없다.
   - `rebaseline-required`, `unknown`, `stale`, unsupported context status는 Planner correction/rebaseline 전에는 구현 전환을 block한다.
6. 승인된 packet은 Orchestrator가 Developer, Tester, Reviewer, bounded remediation, Planner closeout 순서로 라우팅하거나, 명확한 경우 Developer로 직접 보낸다.
7. Developer는 승인 범위 안에서만 구현하고 targeted test와 harness validation evidence를 남긴다.
8. Tester는 packet acceptance와 product-specific acceptance를 검증하고, 구현자가 대신 판단하지 않는다.
9. Reviewer는 packet exit quality gate와 evidence를 보고 승인, remediation, hold 중 하나를 결정한다.
10. Planner는 Reviewer approval 이후에만 closeout을 반영하고 다음 work item 또는 hold 상태를 남긴다. `Development Documentation Impact`가 선언된 packet은 `Docs parity status: pending` 또는 `fail` 상태로 closeout할 수 없다.

`Planner Packet Challenge Review`는 구현 리뷰가 아니라 Planner가 쓴 packet 품질 리뷰다. high/critical effective risk, `core`/`load-bearing` Change zone, `contract`/`release` Gate profile, `packet-path`/`strict-path`, broad deferred scope, 또는 parent objective coverage가 애매한 packet은 independent planning reviewer나 `.agents/skills/adversarial_review/SKILL.md` 기준으로 먼저 도전 검토를 받는다. Low-risk padded `fast-path` 작업만 기본 면제이며, packet이 challenge required를 선언하면 이 경우에도 필요하다.

검토자는 누가 packet을 검토했는지, 왜 독립적인지, 어떤 source refs를 읽었는지, finding disposition과 required corrections applied가 무엇인지, packet author self-approval이 아닌지를 먼저 남긴다. 그 다음 packet이 parent objective의 어떤 부분을 실제로 닫는지, deferred scope가 follow-up packet으로 명명됐는지, acceptance가 문서 존재나 marker test가 아니라 행동 변화를 검증하는지, 실패 fixture나 failure condition이 있는지, Reviewer가 나중에 무엇을 근거로 closeout hold를 걸 수 있는지 확인한다. 문제가 있으면 이것은 residual risk가 아니라 packet scope defect로 보고 Planner가 packet을 수정한 뒤 preflight/review를 반복한다.

이 루프에서 `validation-report`와 `validate` pass는 harness structural/state validation만 뜻한다. 제품 기능이 맞는지는 Tester/Reviewer/product-specific acceptance evidence로 별도 확인한다.

### 3.3 배포까지 이어지는 기준

배포는 review closeout 이후 자동으로 끝나는 단계가 아니라, 배포 영향이 있을 때 별도 release/cutover 판단으로 이어지는 단계다.

- 일반 기능 packet이 닫혀도 운영 배포, release packaging, installer, external cutover가 필요하면 release/cutover 성격의 packet을 별도로 연다.
- 배포 packet은 environment topology, 실행 대상, 실행자, rollback boundary, backup/restore 또는 recovery 기준, 배포 후 확인 evidence를 닫아야 한다.
- deploy workflow는 실제 배포/cutover 판단을 다루며, manual 문구나 harness validation pass가 release approval을 대신하지 않는다.
- 배포 대상이 없고 문서/하네스 guidance만 바뀐 작업은 deployment not-needed로 닫을 수 있지만, 그 이유를 packet에 남긴다.
- 배포 중 문제가 생기면 rollback 기준을 먼저 따르고, 추가 구현이 필요하면 새 packet 또는 remediation loop로 분리한다.

```mermaid
flowchart TD
    A["Kickoff / harness:init"] --> B["Project starter doc pack"]
    B --> C["PLN-00 deep interview"]
    C --> D["REQUIREMENTS 정리"]
    D --> E["PLN-01 requirements freeze"]
    E --> F["ARCHITECTURE_GUIDE / IMPLEMENTATION_PLAN / UI sync"]
    F --> G["첫 Packet 작성"]
    G --> H{"Ready For Code 승인"}
    H -->|No| G
    H -->|Yes| I["Developer 구현"]
    I --> J["Tester 검증"]
    J --> K["Reviewer 검토"]
    K --> L{"수정 필요?"}
    L -->|Yes| I
    L -->|No| M["Deploy / Closeout"]
    M --> N["Operations / 다음 Lane"]
```

`START_HERE.md`는 최초 적용부터 `PLN-01` freeze까지의 진입문서다.
이 manual은 freeze 이후 운영과 전체 lifecycle 해석을 담당한다.

실전에서는 Designer, Deployer, Documenter가 중간에 추가될 수 있다.
하지만 운영자는 아래 질문만 기억하면 된다.

- 지금은 kickoff 전인가, freeze 전인가, packet 전인가, 구현 중인가, 검증 중인가, closeout 중인가
- 지금 역할은 Planner, Developer, Tester, Reviewer 중 어디에 가까운가
- 다음 단계로 가려면 사람이 승인해야 하는가
- 지금 읽어야 할 정본 문서는 무엇인가
- 지금 바뀐 내용은 packet 범위 안에 있는가

### 3.3A Fresh-start drill pattern

fresh-start drill은 새 starter가 실제 프로젝트 작업을 끝까지 운영할 수 있는지 확인하는 리허설이다. 특정 업무 도메인 예시를 그대로 따라 하는 manual이 아니라, `init -> kickoff -> first packet -> Developer -> Tester -> Reviewer -> Planner closeout` 흐름이 끊기지 않는지 확인하는 generic pattern이다.

이 section은 retired E2E worked manual을 대체하는 generic drill 기준이다.
프로젝트 이름, work item ID, product command, browser smoke, evidence filename은 모두 active packet과 자기 프로젝트 기준으로 치환한다.

드릴 안의 smoke는 세 가지를 구분한다.

| Context | When | Sequence |
|---|---|---|
| `Copied starter init smoke` | starter를 복사/설치하고 init 직후 | `npm run harness:init` -> `npm test` -> `npm run harness:validate` -> `npm run harness:status` -> `npm run harness:context`; evidence 파일이 필요하면 `npm run harness:validation-report` 추가 후 `context`와 `status`를 다시 맞춤 |
| `Refresh/evidence sequence` | transition, evidence, handoff, closeout 이후 또는 stale 의심 시 | `npm run harness:validate` -> `npm run harness:validation-report` -> `npm run harness:context` -> `npm run harness:status`; 적절하면 `npm run harness:sync-state` 사용 |
| `Fresh-start drill evidence smoke` | 첫 packet을 Developer/Tester/Reviewer/Planner까지 끝까지 리허설할 때 | packet `Verification Manifest`의 product command와 browser smoke를 실행하고, harness refresh는 `validate -> validation-report -> context -> status` 순서로 남김 |

드릴의 기본 순서는 아래와 같다.

1. 설치 직후 `Copied starter init smoke`로 starter smoke baseline을 확인한다.
2. `START_HERE.md`와 section 5를 기준으로 project goal, roles, scope, data, permission, test expectation을 rough baseline으로 적는다.
3. `npm run harness:first-packet`은 먼저 preview로 보고, packet scope와 `## Verification Manifest`가 맞을 때만 `--apply`로 연다.
4. 첫 packet은 `role-by-role` 또는 `orchestrated-closeout` 중 하나를 명시한다. 직접 넘길 때는 `planner-to-developer`, 같은 turn closeout을 맡길 때는 `planner-to-orchestrator`를 사용한다.
5. `npm run harness:transition`과 `npm run harness:evidence`도 preview/apply discipline을 따른다. evidence는 Tester walkthrough와 Reviewer review report를 섞지 않는다.
6. Tester는 `npm run harness:evidence -- --type walkthrough`로 테스트 범위, 미테스트 범위, product-specific acceptance 결과를 남긴다.
7. Reviewer는 `npm run harness:evidence -- --type review-report` 또는 `reference/artifacts/REVIEW_REPORT.md`에 packet acceptance, source parity, residual risk, closeout recommendation을 남긴다.
8. state-changing transition이나 evidence 기록 뒤에는 `npm run harness:sync-state`를 실행한다. 수동으로 나눠 실행할 때는 `validate -> validation-report -> context -> status` 순서를 지킨다.

검증 언어는 분리해서 써야 한다.

- harness validation pass는 harness structural/state validation만 뜻한다.
- product/feature verification pass는 Tester evidence, browser smoke, API test, product-specific acceptance에서 별도로 판단한다.
- browser smoke를 쓰면 실제 화면, 역할, 상태, 기대 결과, evidence path를 적는다. 단순히 browser를 열었다는 말은 product evidence가 아니다.
- frontend scope가 아니면 `browser smoke evidence: not-needed`와 rationale을 적는다.
- frontend scope이면 `browser smoke seed state`, `browser smoke reset behavior`, `browser smoke selected filters/week/date`, `browser smoke expected row/state`, `browser smoke screenshot/artifact path`를 채운다.
- closeout enum field에는 exact value만 쓴다. 설명은 closeout notes, walkthrough, review report에 둔다.

이 pattern은 starter 사용자를 위한 reusable 운영법이다. 특정 예시 프로젝트의 화면명, 역할명, 승인 문구, 과거 pass count, maintainer installer command는 여기로 가져오지 않는다.

### 3.4 One-page lifecycle

하네스를 실제로 운영할 때는 아래 한 장 흐름을 기준으로 현재 위치를 찾는다.
각 단계의 산출물은 다음 단계의 입력이 되며, 승인 없이 다음 역할로 넘어가지 않는다.

| 단계 | 목적 | 주 owner/workflow | 필수 확인 | 다음으로 넘어가는 조건 |
|---|---|---|---|---|
| Kickoff | 프로젝트 목적, 사용자, 범위, 운영 기준을 rough baseline으로 잡는다. | PM / Planner | `START_HERE.md`, starter doc pack, `REQUIREMENTS.md` draft | requirements freeze 질문이 닫힘 |
| Planning | 이번 작업의 scope, acceptance, risk class, route class, gate profile을 닫는다. | Planner | active packet, source docs, open decisions | `Ready For Code: approved` 또는 hold 이유 명시 |
| Implementation | 승인된 packet 범위만 구현한다. | Developer | active packet, approval boundary, required tests | targeted evidence와 harness validation evidence 확보 |
| Verification | 구현이 acceptance와 product-specific 기준을 만족하는지 확인한다. | Tester | Developer handoff, scenario, walkthrough/test output | pass/fail, untested scope, defect가 명시됨 |
| Review | packet exit quality gate로 release 가능한 상태인지 검토한다. | Reviewer | Tester evidence, diff, residual risk | approve, remediation, hold 중 하나 결정 |
| Planner closeout | 완료/보류/후속 packet을 정리하고 active state를 닫는다. | Planner | review approval, `IMPLEMENTATION_PLAN.md`, Active Context | next owner/action이 명확함 |
| Deployment/cutover | 실제 배포, rollback, 운영 전환을 별도 판단으로 닫는다. | Deployer / Planner | deploy packet, topology, rollback boundary | deploy approval 또는 hold |

핵심 규칙은 세 가지다.

- 구현은 `Ready For Code` 승인 뒤에만 시작한다.
- harness validation pass는 structural/state validation이며 product/feature verification pass가 아니다.
- 배포나 cutover 영향이 있으면 구현 packet closeout과 별도로 release/cutover path를 닫는다.

### 3.5 Option combination matrix

운영자가 매 작업마다 고르는 옵션은 따로 떨어진 값이 아니라 조합이다.
아래 표는 현재 하네스에서 실제로 쓰는 profile, risk class, route class, gate profile, workflow role, evidence set, deployment/cutover path를 함께 고르는 기준이다.

Option selection order는 아래 순서로 본다. `profile`은 작업 성격을 설명하는 입력이고, `change zone`, `risk class`, `route class`, `gate profile`, `delivery route mode`는 이번 packet의 승인 경계와 검증 강도를 닫는 별도 판단이다.

| 순서 | 옵션 | 질문 | 대표 선택 |
|---:|---|---|---|
| 1 | Optional profile | 반복 프로젝트 유형이나 도메인 규칙이 적용되는가 | none 또는 `PRF-01`..`PRF-10` |
| 2 | Change zone | 변경 blast radius가 padded, prototype, load-bearing, core 중 어디인가 | `padded` / `prototype` / `load-bearing` / `core` |
| 3 | Risk class | 실패하면 제품, 데이터, 보안, 배포, reusable contract에 어떤 영향이 있는가 | `low` / `normal` / `high` / `critical` |
| 4 | Route class | fast-path가 안전한가, 아니면 packet/strict route가 필요한가 | `fast-path` / `packet-path` / `strict-path` |
| 5 | Gate profile | 어떤 evidence 강도가 필요한가 | `light` / `standard` / `contract` / `release` |
| 6 | Delivery route mode | 사람이 lane마다 넘길 것인가, Orchestrator가 closeout까지 라우팅할 것인가 | `role-by-role` / `orchestrated-closeout` |
| 7 | Evidence set | 무엇이 pass를 증명하고 어디에 남는가 | validation, walkthrough, review report, product acceptance |

| 상황 | Optional profile 후보 | Risk class | Route class | Gate profile | Workflow role | Evidence set | Deployment/cutover path |
|---|---|---|---|---|---|---|---|
| 문구, pointer, generated-state refresh처럼 실행물 영향이 없는 작은 수정 | 보통 none | `low` | `fast-path` 가능, checklist가 막히면 `packet-path` | `light` | Planner 또는 Developer | changed files, targeted docs check, `validate/status/context` | 보통 not-needed |
| 일반 기능 구현 또는 작은 제품 변경 | 제품 성격에 맞는 PRF 선택 | `normal` | `packet-path` | `standard` | Planner -> Developer -> Tester -> Reviewer | targeted tests, product acceptance, validation-report, validate, status, context | 배포 영향 있으면 별도 판단 |
| reusable starter manual, template, root/starter parity 변경 | 관련 있으면 PRF-07/PRF-09 또는 none | `high` | `packet-path` | `contract` | Planner -> Orchestrator 또는 Developer -> Tester -> Reviewer | root targeted tests, starter targeted tests, root full tests, starter full tests, validation-report, validate, status, context | manual/docs only면 not-needed |
| workflow, validator, authority, Active Context, runtime state shape 변경 | 보통 none, 필요 시 governance-specific source | `high` 또는 `critical` | `packet-path` 또는 `strict-path` | `contract` | Planner -> Orchestrator, explicit review | targeted regression, root/starter full tests, validation-report, source trace, reviewer closeout | runtime/release 영향 있으면 deploy packet |
| data migration, auth/security, external API contract, schema, release/deploy/cutover 영향 | PRF-03/PRF-06 등 관련 profile 우선 검토 | `high` 또는 `critical` | `strict-path` trigger 가능 | `contract` 또는 `release` | Planner 먼저, 필요하면 Deployer | migration preview/apply evidence, security/API evidence, rollback evidence, full validation | release/cutover packet 필수 |
| BI, spreadsheet, backoffice, lightweight app 등 도메인 특성이 강한 작업 | `PRF-01`..`PRF-10` 중 해당 profile | `normal` 이상, source authority가 크면 `high` | 보통 `packet-path` | `standard` 또는 `contract` | Planner -> Developer -> Tester -> Reviewer | profile evidence, source intake, acceptance tests, validation | 제품 배포 정책에 따라 결정 |

Profile은 작업 성격을 설명하는 추가 규칙이다.
현재 승인 catalog는 `PRF-01`부터 `PRF-10`까지이며, 표/그리드(`PRF-01`), spreadsheet authority(`PRF-02`), airgapped delivery(`PRF-03`), Excel/VBA/MariaDB replacement(`PRF-04`), Python/Django backoffice(`PRF-05`), approval/audit/security(`PRF-06`), lightweight app(`PRF-07`/`PRF-09`), BI/metric platform(`PRF-10`)처럼 실제 작업 성격에 맞춰 고른다.
Profile을 켰다고 risk, route, gate가 자동으로 정해지는 것은 아니다. profile은 입력 규칙이고, risk/route/gate는 이번 작업의 위험과 승인 경계를 닫는 운영 선택이다.

### 3.5A Advanced review and evidence add-ons

아래 항목은 기본 approval을 대체하는 추가 권한이 아니라, 특정 위험을 더 잘 보게 하는 보조 evidence 또는 routing 선택이다.

| Add-on | 언제 쓰나 | 절대 대체하지 않는 것 |
|---|---|---|
| Planner Packet Challenge Review | packet scope, acceptance, deferred scope가 parent objective를 제대로 닫는지 의심될 때 | Ready For Code, Reviewer closeout |
| Adversarial review skill | high/core/load-bearing/contract/release packet을 더 비판적으로 검토해야 할 때 | human approval, Planner authority |
| LLM Judge | clean curated context 기반 semantic concern을 advisory evidence로 보고 싶을 때 | deterministic validator gate, live independent review claim |
| Prototype Lane Contract | CUJ, UX, customer feedback 학습용 산출물을 production과 분리할 때 | product verification, production readiness |
| Skill Marketplace Catalog | task-specific skill을 고르기 전 compact discovery가 필요할 때 | default read set, packet authority |
| Orchestrator | 승인된 bounded packet을 dev/test/review/remediation/Planner closeout으로 라우팅할 때 | 구현, 테스트, 리뷰, 승인, packet closeout |

### 3.6 Prompt cookbook

프롬프트는 "무엇을 해줘"보다 "어떤 workflow, 어떤 범위, 어떤 금지사항, 어떤 evidence로 닫을지"를 같이 써야 한다.
아래 예시는 그대로 붙여 넣고 대괄호 부분만 바꿔 쓸 수 있다.

#### 새 프로젝트 kickoff

```text
PM workflow로 day start를 진행하고, 이 프로젝트를 표준 하네스 기준으로 kickoff해 주세요.
START_HERE.md와 PROJECT_STARTER_DOC_PACK 기준으로 목적, 사용자, 업무 흐름, 데이터, 권한, 테스트, 배포/운영 질문을 한 번에 하나씩 닫아 주세요.
아직 구현, architecture 확정, packet Ready For Code는 진행하지 마세요.
```

#### 새 packet planning

```text
Plan workflow로 [WORK_ITEM_NAME] packet을 열어 주세요.
목표는 [목표]이고, out of scope는 [제외 범위]입니다.
Ready For Code는 아직 hold입니다. risk class, route class, gate profile 추천과 결정해야 할 질문을 대안까지 설명해 주세요.
```

#### risk/route/gate 추천 요청

```text
이 작업의 risk class, route class, gate profile을 추천해 주세요.
변경 내용은 [변경 요약]이고, 영향을 받을 수 있는 것은 [데이터/권한/API/배포/문서/런타임 여부]입니다.
fast-path 가능 여부와 strict-path trigger 여부를 checklist로 판단해 주세요.
```

#### packet 설명과 결정사항 요청

```text
Plan workflow로 [WORK_ITEM] packet 내용을 사람이 이해하기 좋게 설명해 주세요.

반드시 아래 형식으로 답해 주세요.
1. 패킷 내용 요약: 무엇을 해결하고, 구현되면 무엇이 바뀌며, scope와 non-scope가 무엇인지 설명
2. 닫아야 할 결정사항: 각 결정 항목별 의미, 현실적인 대안, 권장안, 권장 이유

열린 결정사항이 없다면 그 사실을 명시하고 Ready For Code 승인만 필요하다고 말해 주세요.
Ready For Code 승인은 제가 명시적으로 승인할 때만 닫아 주세요.
```

#### Ready For Code 승인

```text
[WORK_ITEM] Ready For Code를 승인합니다.
조건:
- risk class는 [low/normal/high/critical]입니다.
- route class는 [fast-path/packet-path/strict-path]입니다.
- gate profile은 [light/standard/contract/release]입니다.
- 변경 허용 범위는 [허용 범위]입니다.
- 변경 금지 범위는 [금지 범위]입니다.
- 필요한 evidence는 [테스트/validation/status/context/review 등]입니다.
```

#### Orchestrator same-turn delivery

```text
다음 작업은 Orchestrator workflow로 진행해 주세요.
Developer, Tester, Reviewer, 필요한 bounded remediation, Planner closeout 순서로 한 턴에 가능한 데까지 라우팅하고 evidence를 남겨 주세요.
scope 변경이나 승인되지 않은 구현은 중단하고 보고해 주세요.
```

#### Developer 구현

```text
다음 owner는 Developer입니다.
승인된 [WORK_ITEM] packet 범위만 구현하고, runtime/workflow/validator 동작은 변경하지 마세요.
구현 후 targeted tests, 필요한 full tests, validation-report, validate, status, context 결과를 evidence로 남기고 Tester handoff를 작성해 주세요.
```

#### Tester 검증

```text
다음 owner는 Tester입니다.
active packet acceptance criteria와 Developer handoff를 기준으로 구현을 검증해 주세요.
직접 코드는 수정하지 말고, tested scope, untested scope, pass/fail evidence, 발견한 defect를 Reviewer 또는 Developer handoff로 정리해 주세요.
```

#### Reviewer closeout

```text
Review workflow로 active packet을 검토해 주세요.
Tester evidence, diff, packet exit quality gate, residual risk를 기준으로 approve/remediation/hold 중 하나를 결정해 주세요.
승인한다면 Planner closeout에 필요한 evidence path와 남은 follow-up을 명시해 주세요.
```

#### Planner closeout

```text
Plan workflow로 [WORK_ITEM] closeout을 진행해 주세요.
Reviewer approval 이후 evidence, residual risk, deferred follow-up, next owner/action을 IMPLEMENTATION_PLAN과 active state에 반영하고 validation-report, validate, status, context를 재확인해 주세요.
```

#### 배포/cutover 계획

```text
Deploy 또는 Plan workflow로 deployment/cutover packet을 준비해 주세요.
대상 환경, 실행자, 배포 순서, rollback boundary, backup/restore, 배포 후 확인 evidence, hold 조건을 먼저 닫고 아직 실제 배포는 실행하지 마세요.
```

#### Fast Path Note 요청

```text
이 변경이 fast-path 가능한지 판단해 주세요.
requested change, why low risk, data migration, auth/security, external API contract, release/deploy/cutover, schema change, workflow/validator authority, architecture/reusable runtime change, files changed, verification run, residual risk, follow-up needed를 구조화해서 답해 주세요.
하나라도 yes이거나 불명확하면 packet-path fallback으로 제안해 주세요.
```

#### Strict-path checklist 요청

```text
이 작업이 strict-path인지 체크해 주세요.
data migration, auth/security, external API contract, release/deploy/cutover, schema/runtime/state shape, workflow/validator authority, critical human confirmation 필요 여부를 yes/no/unknown으로 판단하고 unknown이면 hold 또는 planning split을 제안해 주세요.
```

### 3.7 하네스 개선 요청 프롬프트

아래 프롬프트는 표준 하네스 자체를 개선할 때 사용한다.
하네스 개선은 대부분 reusable contract, starter docs, workflow, validator, runtime에 영향을 주므로 일반 제품 기능보다 더 엄격하게 다룬다.
한 번에 하나의 프롬프트만 사용하고, 먼저 Planner가 scope와 approval boundary를 닫은 뒤 구현한다.

#### Fresh starter bootstrap fallback 보강

```text
Role: Planner
Goal: fresh standard-template copied starter에서 ACTIVE_CONTEXT.*가 아직 없을 때의 bootstrap fallback 안내를 보강한다.

대상:
- AGENTS.md
- START_HERE.md
- reference/manuals/human/HARNESS_MANUAL.md

문제:
fresh starter에는 .agents/runtime/ACTIVE_CONTEXT.json이 아직 없지만, AI load order는 ACTIVE_CONTEXT를 읽도록 되어 있어 최초 사용자가 필수 파일 누락으로 오해할 수 있다.

요구:
1. 최초 복사 직후 ACTIVE_CONTEXT.*와 VALIDATION_REPORT.*가 없는 것은 정상임을 더 명확히 설명한다.
2. ACTIVE_CONTEXT가 없으면 START_HERE.md와 harness:init 또는 harness:context로 bootstrap해야 한다는 fallback을 추가한다.
3. 기존 truth hierarchy와 generated-doc immutability 원칙은 유지한다.
4. root/starter reusable 문구 parity가 필요한지 확인한다.

Do not:
- generated ACTIVE_CONTEXT 파일을 starter에 추가하지 않는다.
- init 전 상태를 실패 상태로 과장하지 않는다.
- 하네스 운영 계약 자체를 완화하지 않는다.
```

#### Smoke baseline 순차 실행 경고 추가

```text
Role: Planner
Goal: copied starter smoke baseline 명령이 반드시 순차 실행되어야 함을 문서와 필요 시 CLI 메시지에 반영한다.

근거:
copied starter smoke baseline은 local starter baseline 확인이다. 여러 harness 명령을 병렬 실행하면 SQLite lock 또는 readonly database처럼 보이는 오류가 날 수 있으므로, 운영 문서는 순차 실행을 강하게 안내해야 한다.

대상 후보:
- START_HERE.md
- reference/manuals/human/HARNESS_MANUAL.md section 18 and FAQ
- 필요 시 .harness/runtime/state/dev05-cli.js 또는 status/doctor 안내

요구:
1. copied starter smoke baseline은 아래 순서대로 하나씩 실행해야 한다고 명시한다.
   - npm run harness:init
   - npm test
   - npm run harness:validate
   - npm run harness:status
   - npm run harness:context
2. 병렬 실행 또는 다른 harness 명령 실행 중 SQLite 오류가 보이면 명령이 끝난 뒤 순차 재실행하라고 안내한다.
3. SQLite ExperimentalWarning은 현재 Node 24 baseline에서 명령이 통과하면 acceptable warning이라는 기존 설명을 유지한다.

Do not:
- SQLite dependency/runtime 정책을 바꾸지 않는다.
- warning suppression을 임의로 추가하지 않는다.
- smoke baseline을 release packaging smoke와 섞지 않는다.
```

#### Operator one-page 운영판 추가 또는 갱신

```text
Role: Planner
Goal: 비개발자 기획자가 "오늘은 이 파일과 이 질문만 보면 된다"는 수준으로 사용할 수 있는 Operator One-Page 운영판을 추가하거나 갱신한다.

대상 후보:
- reference/manuals/human/HARNESS_MANUAL.md section 2.2A
- 필요 시 reference/artifacts/OPERATOR_ONE_PAGE.md 신규 문서
- START_HERE.md에서 해당 위치로 pointer

포함할 내용:
1. 처음 시작 명령과 매일 시작 명령
2. START_HERE -> PROJECT_STARTER_DOC_PACK -> PLN-00 -> REQUIREMENTS -> PLN-01 -> packet -> Ready For Code -> Developer -> Tester -> Reviewer -> Deploy 순서
3. 손으로 고쳐도 되는 파일과 손으로 고치면 안 되는 generated/runtime 파일 구분
4. harness:validate pass, Tester pass, Reviewer pass, Deploy approval의 차이
5. 멈춰야 하는 상황 목록

Do not:
- manual을 새로운 authority로 만들지 않는다.
- generated docs를 직접 편집하라고 안내하지 않는다.
- Tester/Reviewer/Deploy approval을 validator pass로 대체하지 않는다.
```

#### Packet template 최소 작성판 추가

```text
Role: Planner
Goal: PKT-01_WORK_ITEM_PACKET_TEMPLATE.md가 너무 커서 처음 쓰는 사람이 압도되지 않도록 "처음에는 이것만 닫기" 최소 작성판을 추가한다.

대상:
- reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md
- reference/manuals/human/HARNESS_MANUAL.md Packet Quick Start

포함할 최소 항목:
- Goal
- Non-Goal
- In Scope
- Out Of Scope
- Acceptance
- Ready For Code
- Gate profile
- Risk class
- Route class
- Verification Plan
- Human approval boundary

요구:
1. 전체 packet template의 안전 규칙은 유지한다.
2. profile/data/deploy/security 항목은 조건부 확장으로 설명한다.
3. user-facing, data-impact, deploy/cutover, active profile이 있으면 최소 작성판만으로 Ready For Code를 승인할 수 없다고 명시한다.

Do not:
- validator가 요구하는 packet evidence를 약화하지 않는다.
- Ready For Code 승인 조건을 완화하지 않는다.
```

#### Root package ownership 경고 강화

```text
Role: Planner
Goal: Node/frontend 프로젝트에서 root package.json이 harness command wrapper와 product package file 역할을 동시에 갖게 될 때의 충돌을 더 빨리 드러낸다.

대상:
- reference/artifacts/REPOSITORY_LAYOUT_OWNERSHIP.md
- reference/profiles/PRF-09_NODE_FRONTEND_WEB_APP_PROFILE.md
- START_HERE.md optional profile 안내
- reference/artifacts/PROJECT_STARTER_DOC_PACK.md
- reference/manuals/human/HARNESS_MANUAL.md

요구:
1. PRF-09 또는 Node/frontend 성격이면 product source root와 product test root를 Ready For Code 전에 선언하게 한다.
2. root package.json을 제품도 쓸 경우 harness:* scripts 보존 규칙을 명시한다.
3. npm test가 harness test인지 product test인지 헷갈리지 않게 product test command를 별도로 기록하게 한다.

Do not:
- 모든 Node 프로젝트를 root package.json 공유로 유도하지 않는다.
- harness 명령을 제품 명령으로 덮어쓰게 하지 않는다.
```

#### Validator pass와 제품 검증 구분 강화

```text
Role: Planner
Goal: harness:validate pass가 제품 기능 검증이 아니라는 점을 사용자-facing 문서와 CLI summary에서 더 강하게 드러낸다.

대상 후보:
- reference/manuals/human/HARNESS_MANUAL.md
- .harness/runtime/state/dev05-cli.js status / validation-report summary
- .agents/workflows/tester.md
- .agents/workflows/reviewer.md
- .agents/workflows/deployer.md

요구:
1. "Harness validation pass != product verification pass"를 status, validation-report, deploy readiness 설명에서 상단에 노출한다.
2. Tester evidence, Reviewer closeout, Deploy approval을 별도 gate로 설명한다.
3. 기존 validation semantics는 바꾸지 않는다.

Do not:
- validator가 제품 기능 검증을 대신한다고 표현하지 않는다.
- 테스트 없이 배포 가능하다고 해석될 문구를 넣지 않는다.
```

#### Optional profile 선택 마찰 줄이기

```text
Role: Planner
Goal: optional profile을 켰을 때 추가 evidence가 필요하다는 사실을 kickoff 단계에서 비개발자도 알 수 있게 한다.

대상:
- START_HERE.md
- reference/manuals/human/HARNESS_MANUAL.md
- reference/profiles/README.md
- .agents/artifacts/ACTIVE_PROFILES.md template/init output

요구:
1. 모르면 none으로 시작하고 packet에서 필요할 때 켜는 방식을 권장한다.
2. 각 profile을 켜면 어떤 evidence 문서가 추가로 필요한지 짧게 보여 준다.
3. active profile evidence가 pending이면 Ready For Code를 막는다는 점을 쉽게 설명한다.

Do not:
- optional profile을 자동 활성화하지 않는다.
- profile evidence gate를 약화하지 않는다.
```

#### Orchestrator 사용 기준 명확화

```text
Role: Planner
Goal: Orchestrator의 same-turn delivery 기대가 작은 approved packet에 적합하며, 장기/복잡 기능은 별도 role thread로 나누는 것이 안전하다는 기준을 명확히 한다.

대상:
- .agents/workflows/orchestrator.md
- reference/manuals/human/HARNESS_MANUAL.md
- reference/manuals/ROLE_THREAD_PLAYBOOK.md

요구:
1. Orchestrator는 승인된 packet의 route controller이며 직접 구현/검증/리뷰 판단자가 아님을 유지한다.
2. 같은 turn 완료 기대는 blocking evidence, missing environment, human approval이 없고 scope가 작을 때만 현실적이라고 설명한다.
3. 복잡 기능은 Developer, Tester, Reviewer, Planner closeout을 별도 thread로 나누는 prompt를 제공한다.

Do not:
- Orchestrator에게 Tester/Reviewer 권한을 주지 않는다.
- bounded remediation loop 제한을 완화하지 않는다.
```

## 4. 아티팩트 맵

### 4.1 정본과 파생물 관계

```mermaid
flowchart TD
    A["Operating contract<br/>.agents/rules/HARNESS_OPERATING_CONTRACT.md"] --> B["Governance truth<br/>.agents/artifacts/*.md"]
    B --> C["Hot-state<br/>.harness/operating_state.sqlite"]
    B --> D["Generated state docs<br/>.agents/runtime/generated-state-docs/*"]
    C --> D
    B --> E["Active Context<br/>.agents/runtime/ACTIVE_CONTEXT.json/.md"]
    C --> E
    F["Reference docs / packets<br/>reference/*"] --> B
    F --> G["Support material<br/>task-specific only"]
```

### 4.2 어떤 문서가 무슨 역할을 하나

| 위치 | 역할 | 언제 먼저 읽나 |
|---|---|---|
| `.agents/artifacts/REQUIREMENTS.md` | 무엇을 만들 것인가 | kickoff, 요구사항 변경 시 |
| `.agents/artifacts/ARCHITECTURE_GUIDE.md` | 어떻게 나눠 설계할 것인가 | requirements 확정 후 |
| `.agents/artifacts/IMPLEMENTATION_PLAN.md` | 현재/다음 구현 방향, 순서, blocker를 짧게 정리한 계획 정본 | lane 순서나 현재 구현 방향이 필요할 때 |
| `.agents/artifacts/ACTIVE_PROFILES.md` | 현재 활성 optional profile과 evidence 상태 | profile 적용 여부나 evidence 상태를 확인할 때 |
| `.agents/artifacts/PROJECT_PROGRESS.md` | release-wide 진행률, lane 상태, 남은 작업 개요 | 현재 릴리스 전체 진행 상황을 빠르게 볼 때 |
| `AGENTS.md` | Codex/AI 진입 계약, load order, truth contract | AI가 repo에 처음 들어왔을 때 |
| `.agents/rules/HARNESS_OPERATING_CONTRACT.md` | workflow-entry, approval boundary, packet-before-code, baton, role separation | 어떤 문서가 authority인지 헷갈릴 때 |
| `.agents/rules/agent_behavior.md` | lane 공통 execution behavior contract | state-changing work 전에 행동 규칙을 다시 맞출 때 |
| `.agents/artifacts/CURRENT_STATE.md` | generated/current compatibility view | fallback, evidence 확인, troubleshooting 시 |
| `.agents/artifacts/TASK_LIST.md` | generated/task compatibility view | fallback, evidence 확인, troubleshooting 시 |
| `.agents/artifacts/DOMAIN_CONTEXT.md` | data-impact 기준선과 도메인 맥락 | 데이터/DB 영향 판단 시 |
| `.agents/artifacts/SYSTEM_CONTEXT.md` | 시스템 경계, 연동, 공유 모듈, hotspot 맥락 | system boundary, integration, shared ownership 판단 시 |
| `.agents/artifacts/PROJECT_HISTORY.md` | 장기 rebaseline과 과거 결정 이력 | 과거 변경이 현재 판단에 영향 줄 때 |
| `.agents/artifacts/PREVENTIVE_MEMORY.md` | 반복 friction, repeated mistake/trigger, follow-up 후보 | 같은 문제가 반복될 때 |
| `.agents/runtime/ACTIVE_CONTEXT.json` | AI가 빠르게 재진입하는 compact 상태 | AI 재진입 첫 읽기 |
| `.agents/runtime/ACTIVE_CONTEXT.md` | 사람이 빠르게 재진입하는 한국어 요약 | 사람이 상태 요약 볼 때 |
| `.harness/runtime/state/operating_state.schema.json` | runtime DB contract의 authoritative schema | `.harness/runtime/state/*`나 DB contract를 바꿀 때 |
| `.agents/runtime/operating_state.schema.json` | starter-shipped compatibility summary | runtime schema authority pointer를 빠르게 확인할 때 |
| `reference/planning/*` | planning 기준과 decision history | kickoff, planning 시 |
| `reference/packets/*` | 작업 단위 packet | 구현 직전과 구현 중 |
| `reference/profiles/*` | 특정 프로젝트 유형용 선택 규칙 | profile을 켤 때 |
| `reference/artifacts/PROJECT_STARTER_DOC_PACK.md` | 프로젝트 시작 질문지 | 새 프로젝트 시작 시 |
| `reference/artifacts/DEVELOPMENT_GUIDE.md` | optional developer setup/module guide template | packet `Development Documentation Impact`가 setup/dev environment 또는 module-guide doc을 요구할 때만 |
| `reference/artifacts/API_CONTRACT.md` | optional API/interface documentation template | packet `Development Documentation Impact`가 API/interface doc을 요구할 때만 |
| `reference/artifacts/DATABASE_MODEL.md` | optional database/data model documentation template | packet `Development Documentation Impact`가 database/data model doc을 요구할 때만 |
| `reference/artifacts/TESTING_GUIDE.md` | optional testing documentation template | packet `Development Documentation Impact`가 testing doc을 요구할 때만 |
| `reference/artifacts/RUNBOOK.md` | optional deploy/operations runbook template | packet `Development Documentation Impact`가 deploy/operations doc을 요구할 때만 |
| `reference/artifacts/PRODUCT_UX_ARCHETYPE.md` | user-facing archetype 기준 | user-facing 설계/구현 전에 UX archetype을 확인할 때 |
| `reference/artifacts/UI_DESIGN.md` | 화면/상호작용 설계 기준 | UI/UX detail이나 visual/content contract가 relevant할 때 |
| `reference/artifacts/DEPLOYMENT_PLAN.md` | deploy/test/cutover topology 기준 | 실행 주체, 환경 경계, rollback boundary를 확인할 때 |
| `reference/artifacts/REPOSITORY_LAYOUT_OWNERSHIP.md` | repo 경계와 소유 규칙 | harness/product 경계나 repo layout authority를 점검할 때 |
| `reference/artifacts/VERIFICATION_SCENARIO_TEMPLATE.md` | 검증 시나리오 틀 | packet 검증 기준 작성 시 |
| `reference/artifacts/WALKTHROUGH.md` | Tester walkthrough 기준 | walkthrough와 재현 순서를 정리할 때. fresh starter에는 없을 수 있으니 첫 test/review 시 생성 |
| `reference/artifacts/PACKET_EXIT_QUALITY_GATE.md` | Reviewer closeout 기준 | reviewer/closeout 준비 시 |
| `reference/artifacts/REVIEW_REPORT.md` | Reviewer findings와 closeout 기록 | reviewer 결과를 확인할 때. fresh starter에는 없을 수 있으니 첫 review 시 생성 |
| `reference/artifacts/HARNESS_FILE_ROUTE_AUDIT_MATRIX.md` | 진입점/워크플로별 파일 read-update 기준표 | 하네스 문서를 체계적으로 검토하거나 route confusion을 점검할 때 |
| `reference/manuals/REQUIREMENTS_AUTHORING_GUIDE.md` | `REQUIREMENTS.md` 작성/리베이스 가이드 | requirements baseline을 실제로 작성하거나 크게 다시 정리할 때 |
| `reference/planning/PLAN_CHECK_CANDIDATE.md` | lightweight planning check candidate | planning hold나 pre-implementation 점검 후보를 검토할 때 |
| `reference/manuals/ROLE_THREAD_PLAYBOOK.md` | role/thread 시작 가이드 | 새 AI thread를 열 때 |
| `reference/manuals/AUTOMATION_CATALOG.md` | 자동화 선택 가이드 | 반복 점검을 예약할 때 |
| `reference/manuals/CLOUD_LOCAL_MERGE_PLAYBOOK.md` | cloud/local 병렬 작업 가이드 | cloud나 별도 worktree 병렬 작업을 쓸 때 |
| `.agents/skills/*` | active skill packs | active task와 매칭될 때만 선택적으로 읽음 |

Optional developer documentation templates are packet-activated starting points only. Do not add `DEVELOPMENT_GUIDE.md`, `API_CONTRACT.md`, `DATABASE_MODEL.md`, `TESTING_GUIDE.md`, or `RUNBOOK.md` to unconditional entry loads, role default reads, starter `README.md`, starter `START_HERE.md`, or Active Context default read sets. BI and budget-management scenario examples in these surfaces are guidance only and do not activate optional profiles or core domain defaults.

#### Evidence location table

Evidence는 한 곳에 몰아 쓰지 않는다. 각 surface가 증명하는 범위와 대체하지 않는 것을 분리해서 읽는다.

| Evidence surface | 무엇을 증명하나 | 대체하지 않는 것 |
|---|---|---|
| Active packet | scope, acceptance, approval boundary, route/gate/risk 선택 | Tester evidence, Reviewer closeout, runtime behavior |
| `VALIDATION_REPORT.md` / `.json` | harness structural/state validation, workflow evidence 정합성 | product/feature verification pass |
| `WALKTHROUGH.md` | Tester가 확인한 tested/untested scope와 product-specific acceptance evidence | Reviewer closeout |
| `REVIEW_REPORT.md` | Reviewer의 source parity, residual risk, closeout recommendation | Planner closeout, human approval |
| `PACKET_EXIT_QUALITY_GATE.md` | closeout 때 봐야 할 품질 기준 | 실제 packet evidence 작성 |
| `ACTIVE_CONTEXT.json` / `.md` | 현재 owner, next workflow, latest handoff, re-entry summary | canonical write authority |
| `SKILL_MARKETPLACE_CATALOG.md` | 필요한 skill을 작게 찾는 discovery surface | skill body bulk-load, approval authority |
| LLM Judge result | clean-context advisory semantic concern | deterministic validator, independent live review |

### 4.3 필요한 일이 있을 때 여는 파일

| 필요한 일 | 먼저 열 파일 | 필요할 때 추가로 볼 파일 |
|---|---|---|
| 지금 무엇을 해야 할지 모름 | `.agents/runtime/ACTIVE_CONTEXT.json`, `.agents/workflows/project_manager.md` | `.agents/artifacts/CURRENT_STATE.md`, `.agents/artifacts/TASK_LIST.md` |
| 새 packet을 열어야 함 | `.agents/workflows/planner.md`, `.agents/artifacts/REQUIREMENTS.md` | `reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md`, `reference/artifacts/VERIFICATION_SCENARIO_TEMPLATE.md` |
| 구현을 시작해야 함 | active packet, `.agents/workflows/developer.md` | `.agents/artifacts/ARCHITECTURE_GUIDE.md`, `.agents/artifacts/IMPLEMENTATION_PLAN.md` |
| 테스트 또는 검증이 필요함 | `.agents/workflows/tester.md`, active packet | `reference/artifacts/WALKTHROUGH.md`, `reference/artifacts/VERIFICATION_SCENARIO_TEMPLATE.md` |
| 리뷰 또는 closeout 판단이 필요함 | `.agents/workflows/reviewer.md`, `reference/artifacts/PACKET_EXIT_QUALITY_GATE.md` | `reference/artifacts/REVIEW_REPORT.md`, applicable design/profile/system docs |
| 데이터/DB 영향이 있음 | `.agents/artifacts/DOMAIN_CONTEXT.md` | source schema, migration/reconciliation artifacts |
| 시스템 경계나 외부 연동 영향이 있음 | `.agents/artifacts/SYSTEM_CONTEXT.md` | `.agents/artifacts/ARCHITECTURE_GUIDE.md`, active packet |
| 배포, 테스트 환경, cutover가 있음 | `reference/artifacts/DEPLOYMENT_PLAN.md`, `.agents/workflows/deployer.md` | validation, review, rollback evidence |
| 왜 이런 결정이 있었는지 봐야 함 | `.agents/artifacts/PROJECT_HISTORY.md` | related planning or packet source |
| 반복되는 운영 마찰이 있음 | `.agents/artifacts/PREVENTIVE_MEMORY.md` | active packet, review evidence |
| 하루 시작 또는 마감 정리가 필요함 | `.agents/skills/day_start/SKILL.md`, `.agents/skills/day_wrap_up/SKILL.md`, `.agents/workflows/project_manager.md` | latest handoff, active packet, validation/review evidence when applicable |

### 4.4 Workflow Read Matrix

| Workflow | Read first | Conditional reads | Primary output |
|---|---|---|---|
| PM | `ACTIVE_CONTEXT.json`, `project_manager.md` | compatibility views, active packet, preventive memory, daily note only when useful | status brief, next workflow, next first action |
| Planner | `ACTIVE_CONTEXT.json`, `REQUIREMENTS.md`, `planner.md` | source intake, domain/system context, verification template, starter doc pack | packet draft, approval boundary, route handoff |
| Developer | `ACTIVE_CONTEXT.json`, active packet, `developer.md` | architecture, implementation plan, system context, verification template | implementation delta, validation evidence, Tester handoff |
| Tester | `ACTIVE_CONTEXT.json`, active packet, `tester.md` | walkthrough, verification template, validation report | tested/untested evidence, defect or Reviewer handoff |
| Reviewer | `ACTIVE_CONTEXT.json`, active packet, `reviewer.md`, packet exit gate | review report, implementation plan, design/profile/system docs | findings, docs parity judgment, closeout recommendation |
| Deployer | `ACTIVE_CONTEXT.json`, `DEPLOYMENT_PLAN.md`, `deployer.md` | validation, walkthrough, review, rollback evidence | deploy/cutover evidence and rollback note |
| Handoff | `ACTIVE_CONTEXT.json`, latest handoff, `handoff_coordinator.md` | compatibility views and evidence crossing the current gate | structured baton and regenerated re-entry surface |
| Orchestrator | `ACTIVE_CONTEXT.json`, active packet, role workflows | validation, walkthrough, review, packet exit evidence | next route, evidence paths, fix-loop state, closeout package |
| Documenter | `ACTIVE_CONTEXT.json`, `documenter.md` | project history, preventive memory, handoff archive | archive, durable history, version-closeout hygiene |

### 4.5 조건부 context artifact trigger

| Artifact | 언제 조건부 필수가 되나 | closeout에서 확인할 것 |
|---|---|---|
| `DOMAIN_CONTEXT.md` | data-impact, schema, lifecycle, invariant, migration, reconciliation, rollback 영향 | schema impact와 domain rule 판단이 packet과 맞는지 |
| `SYSTEM_CONTEXT.md` | system boundary, integration ownership, shared module, external dependency, hotspot 영향 | system context가 stale이 아닌지 |
| `PROJECT_HISTORY.md` | rebaseline, decommission, durable decision history가 현재 판단에 영향 | 현재 실행 truth를 대체하지 않는지 |
| `PREVENTIVE_MEMORY.md` | 같은 friction이 반복되고 trigger/rule/check method가 재사용 가능함 | promotion status와 follow-up이 명시됐는지 |
| `DEPLOYMENT_PLAN.md` | deploy, test environment, cutover, rollback boundary가 있음 | target, owner, transfer, rollback boundary가 unknown이 아닌지 |
| `PACKET_EXIT_QUALITY_GATE.md` | 구현이 끝난 packet을 close하려 함 | source parity, residual debt, docs parity, validation evidence가 명시됐는지 |

### 4.6 No-Active-Lane 과 Fix Loop 위치

No-active-lane 또는 planner-hold 상태에서는 active packet과 last closed packet을 섞지 않는다.
다음 작업은 `next planning action`으로 설명하고, 닫힌 packet은 `last closed packet` 또는 evidence로만 본다.
closed packet을 다시 읽는 것은 route troubleshooting, source trace, review evidence 확인이 필요할 때만 한다.

Fix loop count는 `PROJECT_PROGRESS.md`에 raw counter로 두지 않는다.
Orchestrator가 관리하는 loop state는 handoff payload, operational DB, surfaced `ACTIVE_CONTEXT` summary 순서로 보존한다.
`PROJECT_PROGRESS.md`는 whole-project tracker이고, 반복 remediation count의 live authority가 아니다.

정본과 파생물을 헷갈리면 안 된다.

- `.agents/rules/HARNESS_OPERATING_CONTRACT.md`는 reusable operating-rule authority다.
- `.agents/artifacts/*`는 사람이 승인하는 상태/계획 정본이다.
- `.agents/runtime/*`는 재생성 가능한 파생물이다.
- runtime schema authority는 `.harness/runtime/state/operating_state.schema.json`이고, `.agents/runtime/operating_state.schema.json`은 starter-shipped compatibility summary다.
- repo-local `.harness/operating_state.sqlite`는 starter seed가 아니라 generated-only runtime state다. 새 프로젝트에서는 `INIT_STANDARD_HARNESS.cmd` 또는 `npm run harness:init`가 현재 repo 기준으로 새 sqlite state를 만든다.
- `.agents/skills/*`는 single active operational skill surface이다.
- `reference/skills-src/*`는 generated active skill의 template source이며 runtime skill surface가 아니다.
- `reference/artifacts/SKILL_MARKETPLACE_CATALOG.md` is the compact skill discovery surface. Use it before opening skill bodies, and load only the selected skill body when the active packet, workflow, role task, or user request triggers it.
- Default context, role briefs, and Planner read sets must not include all skill bodies. New projects receive pointers and selected active skills, not every `.agents/skills/*` body.
- Skill output does not override packet authority, Ready For Code approval, Tester verification, Reviewer closeout, Planner closeout, or product acceptance.
- `conflict_resolver` is minimum-contract-deferred for real multi-agent, multi-session, branch, queue, or merge collision handling until `OPS-SKILL-01A_CONFLICT_RESOLVER_MINIMUM_CONTRACT` or an equivalent approved packet exists.
- `reference/*`는 설명, 템플릿, evidence, packet history를 담는 보조 자료다.
- 다만 active packet이나 approved source는 해당 작업에서 필수 입력이 될 수 있다.
- generated surface가 이상하면 generated file을 고치지 말고 정본과 상태를 먼저 맞춘다.
- starter source는 fresh pre-init 상태를 유지해야 한다. copied starter에 필요한 generated output은 init/context/validation 명령으로 다시 만든다.
- fresh starter는 `DECISION_LOG.md`, `HANDOFF_ARCHIVE.md`, `REVIEW_REPORT.md`, `WALKTHROUGH.md`, `reference/artifacts/daily/*`를 기본 탑재하지 않을 수 있다. 이 문서들은 첫 review, first handoff archive, daily note가 실제로 필요할 때 프로젝트 안에 생성한다.
- `reference/artifacts/*`와 `reference/skills-src/*`에는 profile-dependent 또는 generated-source 자료가 포함될 수 있으므로, 존재 자체를 active requirement로 해석하지 않는다.
- 설치된 프로젝트에서는 `README.md`, `START_HERE.md`, 현재 repo의 validator 결과를 기준으로 보고, 존재하지 않는 `installer/`, `packaging/`, `standard-template/` maintainer 경로까지 운영자가 따라가지는 않는다.

### 4.7 Long-Memory Boundary

긴 프로젝트에서 오래 남길 기억은 아래처럼 나눈다.

| 기억 종류 | 위치 | 권한 |
|---|---|---|
| 현재 route / active owner / next action | DB hot-state, latest handoff, `ACTIVE_CONTEXT` | current route authority |
| current / next implementation direction | `.agents/artifacts/IMPLEMENTATION_PLAN.md` | planning/governance SSOT |
| architecture decisions | `.agents/artifacts/ARCHITECTURE_GUIDE.md` plus packet decisions | architecture memory |
| durable milestone / rebaseline history | `.agents/artifacts/PROJECT_HISTORY.md` | historical narrative |
| progress tracker | `.agents/artifacts/PROJECT_PROGRESS.md` | whole-project tracker, not route authority |
| prevention rule / promotion candidate | `.agents/artifacts/PREVENTIVE_MEMORY.md` | preventive guidance |
| Active Context / generated current state | `.agents/runtime/ACTIVE_CONTEXT.*`, generated `CURRENT_STATE.md`, generated `TASK_LIST.md` | derived read guidance |

Root maintainer history, real OPS/PLN packet history, review evidence, walkthrough evidence, and maintainer changelog/progress history stay root-only.
`standard-template`에는 generic stub/guidance만 ship하고, root maintainer history를 복사하지 않는다.

첫 wave에서는 새 `ADR`, `RISK_REGISTER`, `CHANGELOG` 문서를 만들지 않는다.
architecture decision은 `ARCHITECTURE_GUIDE.md`와 packet decision에 남기고, risk/changelog 성격의 기억은 기존 governance artifact나 packet section에서 시작한다.

`ACTIVE_CONTEXT`와 generated docs는 write authority가 아니다.
필요할 때 long-memory 문서를 `fallbackReadSet` 또는 source trace로 가리킬 수 있지만, 일반 re-entry의 default `minimumReadSet`에 항상 포함시키지는 않는다.

Role brief는 `contextBudget`를 함께 노출한다.
이 budget은 default read set의 `fileCount`, `tokenEstimate`, fallback-only trigger, overrun rationale, output summary budget을 보여주는 warning/reporting surface다.
초기 단계에서는 hard fail이 아니며, `harness:validation-report`의 `Context Budget` 섹션도 같은 경고를 gate hold 없이 표시한다.
budget overrun이 보이면 먼저 default read set을 줄이거나 broad/history read를 fallback-only로 옮기고, 의도된 overrun이면 packet 또는 handoff에 `contextBudgetRationale`를 남긴다.

## 5. 프로젝트 시작 절차

새 프로젝트를 처음 적용하는 진입 흐름은 `START_HERE.md`가 담당한다.
manual에서는 그 이후 운영자가 lifecycle 전체에서 어떤 기준을 유지해야 하는지 설명한다.

새 프로젝트 kickoff의 최신 기준은 아래 순서다.

1. `npm run harness:init`
2. `npm run harness:status`
3. `PROJECT_STARTER_DOC_PACK.md` rough baseline 작성
4. `PLN-00_DEEP_INTERVIEW.md`로 implementation-critical 질문 정리
5. `.agents/artifacts/REQUIREMENTS.md` 반영
6. `PLN-01_REQUIREMENTS_FREEZE.md`에 approved / deferred / open 상태와 human approval boundary 기록
7. freeze가 충분히 닫힌 뒤 architecture / implementation / UI sync와 첫 packet 검토

이 문서 팩, `PLN-00_DEEP_INTERVIEW.md`, `PLN-01_REQUIREMENTS_FREEZE.md`가 충분히 닫히기 전에는 architecture / implementation / UI sync나 첫 task packet으로 넘어가지 않는다.

설치와 초기화 단계에서 먼저 구분할 점:

- 설치기와 `harness:init`이 직접 받는 선택값은 `Active profiles`다.
- `starter mode`는 이 시점에 고르는 별도 입력값이 아니다.
- 실제 운영 강도는 첫 packet을 열 때 `Gate profile`을 `light` / `standard` / `contract` / `release` 중 무엇으로 둘지 결정하면서 정한다.
- 그래서 설치 후에 "starter mode를 바꾸는 명령"을 찾기보다, 현재 또는 다음 packet의 `Gate profile` 판단이 맞는지 보는 것이 맞다.

kickoff에서 닫아야 할 항목은 아래다.

1. 프로젝트 목적 정의
2. 사용자 역할 정의
3. 업무 흐름 정의
4. 기능 범위와 제외 범위 정의
5. 화면 목록 정의
6. 데이터 항목 정의
7. 권한과 승인 규칙 정의
8. 테스트 기준 정의
9. 배포 및 운영 기준 정의
10. freeze 전 blocker 구분

운영자가 해야 할 일은 완벽한 설계서를 처음부터 쓰는 것이 아니다.
빠진 질문을 드러내고, `PLN-01` freeze 전에 반드시 닫아야 할 blocker와 나중으로 미룰 항목을 구분하는 것이다.

freeze 이후 작업 순서:

1. `ARCHITECTURE_GUIDE.md` 기준 설계 boundary 정리
2. `IMPLEMENTATION_PLAN.md`에 현재/다음 구현 순서와 blocker를 짧게 정리
3. 첫 packet drafting
4. `Ready For Code` 승인
5. 구현 thread 시작

처음부터 모든 문서를 완벽히 닫으려 하지 말고, 아래 세 단계를 나눈다.

- 초안: 빠진 항목을 보이게 만든다.
- 합의안: 사람이 판단해야 할 선택지를 줄인다.
- 승인안: 구현자가 임의 해석하지 않아도 되는 상태로 만든다.

## 6. 요구사항 문서화

요구사항은 "기능 목록"이 아니라 구현과 검증을 통제하는 기준이다.
요구사항이 약하면 AI는 빈칸을 그럴듯하게 채운다.

요구사항 문서에는 최소한 아래가 있어야 한다.

- 프로젝트 목적
- 사용자 역할
- 핵심 업무 흐름
- 기능 범위
- 제외 범위
- 화면 목록
- 데이터 항목
- 권한과 승인 규칙
- 외부 연동
- 테스트 기준
- 배포 및 운영 기준
- 미결정 사항

좋은 요구사항 문장은 아래처럼 검증 가능해야 한다.

```text
요청자는 본인이 작성한 결재 요청만 수정할 수 있다.
팀장은 자신에게 배정된 결재 요청을 승인 또는 반려할 수 있다.
회계 담당자는 팀장 승인 이후의 요청만 회계 승인할 수 있다.
```

나쁜 요구사항 문장은 아래처럼 해석 여지가 크다.

```text
권한을 잘 처리한다.
결재가 편하게 되게 한다.
관리자가 볼 수 있게 한다.
```

요구사항이 바뀌면 구현 thread에서 바로 수정하지 않는다.
Planner가 요구사항과 packet 범위를 다시 닫고, 변경된 정본을 기준으로 구현을 이어간다.

`REQUIREMENTS.md`를 처음 쓰거나 구조를 크게 다시 잡을 때는 `reference/manuals/REQUIREMENTS_AUTHORING_GUIDE.md`를 같이 본다.
일반적인 lane read에서는 그 가이드를 매번 기본 입력으로 읽지 않는다.
`REQUIREMENTS.md` 자체는 현재 프로젝트 요구사항 SSOT로 유지하고, reusable writing rule은 authoring guide 쪽에 둔다.

## 7. 설계 산출물

설계 산출물은 개발자가 알아서 만들게 두는 그림이 아니다.
비전공자 운영자가 "무엇이 결정됐고 무엇이 아직 열려 있는지" 볼 수 있어야 한다.

권장 설계 산출물:

- 업무 흐름도
- 화면 목록
- 화면별 입력/출력
- 데이터 항목표
- 권한 매트릭스
- API 목록
- 핵심 API 명세

Starter health customization boundary:

- `.agents/artifacts/ARCHITECTURE_GUIDE.md`와 `.agents/artifacts/IMPLEMENTATION_PLAN.md`는 제품별 내용으로 채울 수 있지만, starter-shipped health, generated-doc immutability, memory-boundary, root/starter sync guidance는 남겨 둔다.
- 제품별 architecture, implementation sequence, verification plan, deferred follow-up은 safe-to-customize 영역에 쓴다.
- reusable starter-health guidance를 제품 설명으로 대체하지 않는다. 그 문구는 copied starter가 하네스 건강 상태를 유지하는지 확인하는 template/manual guidance와 targeted docs tests의 기준이다.
- 이 boundary를 바꿔야 한다면 단순 문서 편집이 아니라 packet decision으로 닫고 root와 `standard-template`을 같이 점검한다.
- 오류 처리 기준
- 감사/로그 기준
- 배포 환경 기준
- 롤백 기준

API가 있는 프로젝트라면 최소 API 명세는 아래 형식을 권장한다.

```text
API name:
Purpose:
Caller:
Endpoint:
Method:
Request fields:
Response fields:
Permission rule:
Error cases:
Test scenarios:
```

데이터 항목은 아래처럼 업무 말과 기술 말을 같이 적는다.

```text
Business name: 결재 금액
Field name: approval_amount
Type: number
Required: yes
Rule: 0보다 커야 한다
Visible to: 요청자, 결재자, 회계 담당자
Audit: 변경 기록 필요
```

설계가 완성되지 않아도 된다.
다만 구현을 여는 packet에서 다루는 범위만큼은 설계와 검증 기준이 닫혀 있어야 한다.

## 8. Packet Quick Start

`reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md`는 길다.
처음부터 모든 필드를 완벽하게 채우려 하면 오히려 시작이 느려진다.

First packet minimum decision table은 아래처럼 읽는다. 표는 템플릿을 대체하지 않고, 어떤 판단을 먼저 닫을지 정하는 보조 안내다.

| 결정 | 먼저 닫을 값 | `not-needed` 가능 조건 | preflight 확인 |
|---|---|---|---|
| Work item / Goal | 작업 이름과 해결할 문제 | 불가 | missing header |
| In scope / Out of scope | 이번 packet이 닫는 범위와 하지 않는 범위 | 불가 | semantic contract |
| Risk / Route / Gate | `Risk class`, `Route class`, `Gate profile` | 불가 | risk preview, fast-path rejection |
| Change zone | `core`, `load-bearing`, `padded`, `prototype` 중 하나 | 불가 | ownership map / route implication |
| Delivery route mode | `role-by-role` 또는 `orchestrated-closeout` | 불가 | transition target |
| Planner Packet Challenge Review | required packet이면 `Challenge status: pass` | low-risk padded fast-path만 기본 면제 | implementation-transition block |
| Modeling Impact | core/load-bearing/contract 영향이면 packet-local evidence | padded/manual-only에서 근거와 함께 가능 | modeling impact diagnostics |
| Product / UX / data / topology evidence | user-facing, data, deploy 성격이면 승인 근거 | 해당 영향이 없을 때만 가능 | profile/domain/topology diagnostics |
| Verification Manifest | root, standard-template, targeted, validator, active context, review closeout | 불가 | manifest markers |

처음 packet에서는 아래를 먼저 채운다.

- 이 작업의 goal
- in-scope / out-of-scope
- 상세 동작 또는 화면 변화
- acceptance
- human approval boundary
- 검증 시나리오
- rollback 또는 revert 기준

그 다음, 아래 질문에 yes가 나오면 관련 필드를 추가한다.

- 기존 시스템이나 DB와 연결되는가
- user-facing 화면과 UX를 결정하는가
- profile이 켜져 있는가
- deploy, migration, cutover 성격인가
- 외부 source나 spreadsheet를 authoritative source로 받는가
- cloud 또는 별도 worktree에서 병렬 작업할 것인가

검증 시나리오는 [VERIFICATION_SCENARIO_TEMPLATE.md](../artifacts/VERIFICATION_SCENARIO_TEMPLATE.md)를 사용한다.
Planner는 packet을 열 때 이 템플릿을 보고 normal, error, permission, regression, manual check가 필요한지 판단한다.

packet을 새로 열 때는 아래 세 가지를 먼저 맞춘다.

- `reference/packets/*.md` 경로에 concrete packet 초안을 둔다.
- Quick Decision Header에서 gate profile과 approval boundary를 먼저 드러낸다.
- `contract` gate라면 최소 `Ready For Code`, root/starter sync, targeted check, validator, active context, review closeout 근거가 Verification Manifest에 보여야 opening validation hold를 줄일 수 있다.
- high/core/load-bearing/contract/release 성격이면 `Planner Packet Challenge Review`도 Ready For Code 전에 보여야 한다.
- prototype lane packet이면 `Prototype Lane Contract`에 sandbox path, learning goal, evidence type, production-copy prohibition, promotion target packet, Modeling Impact requirement를 먼저 닫는다.

packet lifecycle를 가장 짧게 요약하면 아래 순서다.

1. Planner가 requirements, architecture, active source, 그리고 필요하면 targeted implementation plan section을 기준으로 packet 초안을 연다.
2. packet에 goal, scope, acceptance, approval boundary, verification scenario를 닫는다.
3. required packet이면 independent/adversarial challenge reviewer가 packet 자체를 검토하고, Planner가 defect를 수정한다.
4. 사용자가 `Ready For Code`를 명시적으로 승인한다.
5. Planner가 승인 후 route를 선택한다. 단순 구현 후 사람이 직접 다음 lane을 넘길 거면 `planner-to-developer`, Developer/Tester/Reviewer/remediation/Planner closeout을 한 흐름으로 라우팅하려면 `planner-to-orchestrator`를 쓴다.
6. 첫 구현 전환이면 `firstImplementationReadiness`로 현재 운전 경계를 짧게 확인한다.
7. Developer가 packet 범위 안에서 구현하고 필요한 validation evidence를 남긴다.
8. Tester가 packet acceptance 기준으로 검증하고 walkthrough evidence를 남긴다.
9. Reviewer가 packet exit quality gate와 review evidence를 보고 closeout 또는 remediation handoff를 결정한다.

Packet preflight stage map은 아래처럼 본다.

| Stage | 허용되는 상태 | block 기준 |
|---|---|---|
| `planning-open` | high risk + Ready For Code hold, missing challenge review를 planning hold로 열 수 있음 | packet 등록, required header, manifest, semantic contract가 불명확함 |
| `implementation-transition` | `Ready For Code: approved`, required challenge pass, Modeling Impact evidence가 닫힌 상태 | RFC 미승인, challenge non-pass, Modeling Impact 누락, route/gate contradiction |
| `closeout` | Tester/Reviewer evidence, exact closeout enum, residual risk disposition을 확인하는 상태 | product evidence 누락, source parity 불명확, closeout recommendation/enum 불일치 |

`Ready For Code` 승인 후 route 선택 기준:

| Delivery route mode | 시작 transition | 언제 쓰나 | 결과 |
|---|---|---|
| `role-by-role` | `planner-to-developer` | 구현만 먼저 시작하고 이후 Tester/Reviewer 전환을 사람이 직접 지시할 때 | Next Work가 Developer 구현으로 열린다 |
| `orchestrated-closeout` | `planner-to-orchestrator` | dev, test, review, bounded remediation, final Planner closeout까지 Orchestrator가 라우팅해야 할 때 | Next Work가 Orchestrator delivery routing으로 열린다 |

운영자가 직접 CLI를 입력하지 않아도 된다.
아래처럼 자연어로 지시하면 AI가 현재 owner, packet Ready For Code 승인, open decision 상태를 확인한 뒤 필요한 transition을 적용한다.

`planner-to-orchestrator`를 탔다면 새 approval boundary, scope ambiguity, route inconsistency가 생기지 않는 한 Orchestrator는 dev -> test -> review -> bounded remediation -> planner closeout을 계속 이어서 라우팅하는 것이 기본이다.
중간 lane마다 사람이 다시 다음 workflow를 지시해야 하는 운영 모델로 해석하지 않는다.

```text
[WORK_ITEM_ID]는 Ready For Code 승인됐으니 planner-to-orchestrator transition 적용하고 Orchestrator workflow로 진행해줘.
```

짧게 지시해도 된다.

```text
다음 workflow는 Orchestrator입니다. Active Context의 Next Work와 active packet 기준으로 진행하세요.
```

처음 사용자 기준으로는 필수 최소 필드를 먼저 닫고, profile이나 migration이 얽힐 때만 확장하는 것이 맞다.

## 9. 역할별 thread 운영

[ROLE_THREAD_PLAYBOOK.md](./ROLE_THREAD_PLAYBOOK.md)는 workflow를 대체하는 문서가 아니다.
사용자가 새 대화창을 열 때 "이 thread는 어떤 역할이며 어디까지 할 수 있는가"를 복사해서 시작하기 위한 가이드다.

즉, 이 문서를 보고 아래처럼 thread 첫 프롬프트를 만든다.

```text
Role: Planner
Goal: 새 프로젝트의 첫 구현 packet을 준비한다.
Allowed scope: 요구사항 정리, packet 범위, 승인 질문
Do not: 코드 수정, 구현 시작
Required inputs: ACTIVE_CONTEXT, REQUIREMENTS, active packet/source docs, starter doc pack
Compatibility fallback: read CURRENT_STATE/TASK_LIST only when ACTIVE_CONTEXT explicitly requires them or troubleshooting needs them
Expected output: packet draft, open decisions, Ready For Code 승인 질문
Validation: source/evidence 누락이 없어야 함
Next handoff: Developer
```

Planner가 packet을 열거나 Ready For Code 승인을 요청할 때는 먼저 사람이 이해할 수 있는 요약을 제공한다.
요약에는 무엇을 해결하는지, 구현되면 무엇이 바뀌는지, scope/non-scope가 무엇인지가 포함되어야 한다.
남은 결정사항이 있으면 각 항목별 의미, 대안, 권장안, 권장 이유를 같이 제시한다.
열린 결정사항이 없을 때만 "Ready For Code 승인만 필요"하다고 말할 수 있으며, 승인은 사람의 명시적 문구로만 닫힌다.

역할별 thread를 나누는 이유는 AI 성능을 높이기 위해서만이 아니다.
한 thread에 기획, 구현, 검증, 리뷰가 섞이면 이전 대화의 임시 결정이 정본처럼 취급될 수 있다.
하네스는 handoff로 상태를 이어가고, thread는 역할과 목적을 좁혀서 맥락 오염을 줄인다.

권장 thread 분리:

- Planning thread: 요구사항, scope, approval
- Design thread: 화면, 데이터, API, 권한 구조
- Developer thread: 승인된 packet 구현
- Tester thread: 제품 기능/요구사항/packet acceptance 검증과 tested/untested evidence
- Reviewer thread: packet acceptance, 회귀, 보안·release risk, closeout 판단
- Deploy thread: 배포, rollback, 운영 인계

## 10. Git 과 Worktree 운영

하네스의 strong default는 원본 브랜치에서 바로 기능 개발하지 않는 것이다.

branch 또는 worktree를 써야 하는 경우:

- 새 기능 구현
- 위험한 리팩터링
- 병렬 packet 작업
- 오래 걸리는 분석이나 수정
- cloud 작업 결과를 로컬로 가져와 검증해야 하는 경우

예외는 가능하지만 기록해야 한다.

- 좁은 starter/manual 문서 동기화
- 매우 작은 긴급 수정
- 구현을 열지 않는 planning-only 작업

예외를 썼다면 packet, handoff, closeout note 중 하나에 이유를 남긴다.

운영자가 AI 에이전트에게 요청할 때는 이렇게 말한다.

```text
이번 작업은 원본 브랜치에서 직접 개발하지 말고 별도 branch 또는 worktree 계획을 먼저 제시해 주세요.
예외가 필요하면 이유와 리스크를 packet 또는 handoff에 남겨 주세요.
```

merge 전에는 아래를 본다.

- 의도한 파일만 바뀌었는가
- packet 범위 밖 변경이 섞였는가
- 테스트와 validation evidence가 최신인가
- conflict 해결 과정에서 요구사항이 바뀌지 않았는가

## 11. 구현 감독

비전공자 운영자는 코드를 모두 이해하지 못해도 구현을 감독할 수 있다.
중요한 것은 코드 줄 하나하나가 아니라, 구현이 승인된 packet과 검증 기준을 벗어나지 않는지 보는 것이다.

Developer에게 맡기기 전 확인할 것:

- `Ready For Code`가 승인됐는가
- packet scope가 닫혔는가
- 필요한 source 문서가 모두 읽혔는가
- 변경 금지 영역이 명시됐는가
- 검증 시나리오가 준비됐는가
- branch/worktree 계획이 있는가

Developer 결과를 받을 때 확인할 것:

- 바뀐 파일 목록
- 구현 요약
- 실행한 테스트
- 실패하거나 생략한 테스트
- validation-report 결과
- 다음 handoff 대상

좋은 구현 closeout 예:

```text
Current Work:
- OPS-XX 범위 안에서 승인 API와 권한 검사를 구현했습니다.
- root/starter tests는 통과했습니다.
- validate와 validation-report는 pass입니다.

Next Work:
- Tester가 normal/error/permission/regression/manual check를 검증해야 합니다.
- 권한 우회 시나리오를 특히 확인해야 합니다.
```

## 12. 검증 시나리오와 테스트 운영

검증은 테스트를 돌렸다는 말로 끝나지 않는다.
무엇을 검증했는지, 무엇을 검증하지 못했는지, 어떤 evidence가 남았는지가 보여야 한다.

[VERIFICATION_SCENARIO_TEMPLATE.md](../artifacts/VERIFICATION_SCENARIO_TEMPLATE.md)는 이때 쓰는 공통 틀이다.
`planner.md`는 packet의 검증 기준을 잡을 때 이 템플릿을 참조하고, `tester.md`는 Tester가 검증 evidence를 남길 때 이 템플릿을 참조한다.

Tester는 harness mechanic보다 먼저 제품 기능, 요구사항, packet acceptance, applicable security-sensitive behavior를 본다.
결함이 보여도 직접 고치지 않고 tested scope와 untested scope를 분리해 Developer나 Reviewer가 이어갈 수 있게 남긴다.

Reviewer는 Tester evidence만 보는 역할이 아니다.
`reference/artifacts/WALKTHROUGH.md`, `reference/artifacts/PACKET_EXIT_QUALITY_GATE.md`, `reference/artifacts/REVIEW_REPORT.md`까지 보고 closeout 가능 여부, residual risk, release risk를 판단한다.

기본 묶음:

- Normal: 정상 흐름
- Error: 잘못된 입력이나 실패 흐름
- Permission: 권한과 승인 규칙
- Regression: 기존 기능이 깨지지 않았는지
- Manual Check: 사람이 직접 확인해야 하는 화면, 로그, 리포트

검증 요청 예:

```text
OPS-XX packet 기준으로 검증해 주세요.
VERIFICATION_SCENARIO_TEMPLATE의 normal, error, permission, regression, manual check 기준으로 tested scope와 untested scope를 나눠 주세요.
결함이 있으면 직접 수정하지 말고 Developer handoff용으로 재현 절차를 남겨 주세요.
```

## 13. 배포와 운영 절차

배포나 cutover는 기능 구현이 끝났다는 이유만으로 열지 않는다.
아래가 보일 때만 배포 lane을 연다.

- 배포 대상 환경
- 실행 명령
- 환경 변수와 secret 처리 기준
- DB migration 여부
- 백업 여부
- rollback 방법
- 운영 담당자와 연락 기준
- 장애 시 첫 대응
- validation evidence

배포 전 질문:

- 지금 배포하지 않으면 어떤 문제가 있는가
- 배포 실패 시 몇 분 안에 되돌릴 수 있는가
- 어떤 데이터가 손상될 수 있는가
- 사용자는 어떤 변화를 보게 되는가
- 배포 후 smoke test는 무엇인가

운영 단계에서 중요한 것:

- 계정/권한 변경 기록
- 장애 대응 절차
- 수동 데이터 수정 절차
- 정기 점검 및 재검토 루프
- stale packet이나 오래된 validation 점검

## 14. 자동화 운영

[AUTOMATION_CATALOG.md](./AUTOMATION_CATALOG.md)는 자동화를 실제로 생성하는 파일이 아니다.
어떤 반복 점검을 자동화로 돌릴지 고르는 운영 카탈로그다.

사용 시점:

- active lane이 며칠 이상 길어질 때
- 여러 사람이 같은 프로젝트를 이어받을 때
- 실패 테스트가 반복될 때
- 배포 전 체크리스트를 반복 확인해야 할 때
- planning hold 상태가 오래 지속될 때

대표 자동화:

- Daily State Summary: 매일 open lane, next action, validation stale 여부 요약
- Failed Test Digest: 실패 테스트와 반복 실패 지점 요약
- Planning Hold Reminder: no-active-lane 상태 장기화 점검
- Pre-Deploy Checklist Reminder: rollback, validation, approval 누락 점검

자동화는 판단을 대신하지 않는다.
자동화 결과는 사람이 읽는 summary이고, 정본 변경은 여전히 packet, workflow, approval 경계를 따른다.

## 15. Cloud 와 Local 병행 작업

[CLOUD_LOCAL_MERGE_PLAYBOOK.md](./CLOUD_LOCAL_MERGE_PLAYBOOK.md)는 cloud/local 병렬 작업을 자동으로 병합하는 기능 설명이 아니다.
cloud에서 오래 걸리는 후보 작업을 돌렸을 때 로컬 정본으로 어떻게 안전하게 가져올지 설명하는 운영 가이드다.

사용 시점:

- cloud에서 오래 걸리는 분석을 맡길 때
- cloud와 local에서 서로 다른 범위를 병렬 구현할 때
- 별도 worktree 여러 개를 동시에 운영할 때
- cloud output을 branch, patch, PR 형태로 가져올 때

핵심 원칙:

- local canonical truth가 우선이다.
- cloud output은 candidate다.
- cloud 결과는 local diff review, merge, test, validate 후에만 정본 반영 후보가 된다.
- handoff와 closeout은 local에서 검증된 결과 기준으로만 남긴다.

좋은 분리 예:

- cloud A: backend permission middleware 초안
- cloud B: frontend menu visibility 초안
- local: requirements, packet, merge, validation 관리

나쁜 분리 예:

- cloud가 requirements를 임의 변경
- local validation 없이 cloud 결과를 정본으로 반영
- 같은 파일을 여러 cloud 작업이 동시에 수정

## 16. CLI 명령 레퍼런스

아래 명령은 설치된 프로젝트 루트에서 사용한다.
전체 명령 분류는 `reference/commands/COMMAND_TAXONOMY.md`, 호환성 명령 유지/폐기 기준은 `reference/commands/COMPATIBILITY_COMMAND_POLICY.md`를 정본으로 본다.

### Risk-Adaptive 명령 묶음

이 명령 묶음은 기존 기본 명령을 대체하지 않고 `v24` namespace로 추가된다.
기본 workflow는 기존 `init`, `status`, `context`, `packet-preflight`, `evidence`, `validate`를 유지하고, 위험 표면이 있을 때만 아래 명령을 추가로 사용한다.

| 명령 | 목적 | 주 사용 상황 |
|---|---|---|
| `npm run harness:v24` | runtime help와 risk overlay 진입점 | 사용 가능한 command set 확인 |
| `npm run harness:v24 -- lane --files "..."` | 변경 파일 기준 lane과 risk overlay 추정 | 작업 시작 전 영향 범위 확인 |
| `npm run harness:repro-check` | 재현 상태와 코드 변경 필요성 확인 | 버그 수정, 이미 해결된 이슈, 재현 실패 이슈 |
| `npm run harness:abstain` | 코드 변경 없는 closeout decision 기록 | no-op success, stale/not-reproducible 이슈 |
| `npm run harness:dependency-intake` | dependency/lockfile/CI/Docker 공급망 확인 | 패키지 추가, lockfile 변경, install script 의심 |
| `npm run harness:context-meter` | lane별 토큰 예산과 중복 read 점검 | 토큰 소모 또는 하네스 마찰이 커졌을 때 |
| `npm run harness:context-prune` | context read 후보를 줄이는 권고 생성 | raw log/장문 manual을 열기 전 |
| `npm run harness:evidence-quality` | RED/GREEN, exit code, mock-heavy, integration coverage 점검 | behavior-bearing change closeout 전 |
| `npm run harness:secret-scan` | token/credential 노출 탐지와 redaction | `.env`, key, CI/CD, config, evidence report 관련 |
| `npm run harness:untrusted-scan` | prompt-injection성 외부 지시 탐지 | 이슈 본문, PR 코멘트, 웹, README 인용 |
| `npm run harness:guard` | destructive command와 edit boundary 정책 적용 | strict/release, production, DB, auth 관련 작업 |
| `npm run harness:task-brief` | subagent-style 짧은 task brief 생성 | implementer/reviewer에게 최소 context 전달 |
| `npm run harness:v24-policy-audit` | current SSOT와 adapter manifest 존재 확인 | 설치 후 또는 릴리즈 전 |

대표 사용 예시는 아래와 같다.

```sh
npm run harness:v24 -- lane --files "package.json,src/components/Button.tsx"
npm run harness:repro-check -- --issue-status confirmed --code-change-required yes
npm run harness:abstain -- --issue-status not-reproducible --code-change-required no --apply
npm run harness:dependency-intake -- --files "package.json,package-lock.json" --registry-verified offline-exempt --lockfile-reviewed yes
npm run harness:context-meter
npm run harness:evidence-quality -- --mode behavior --red-observed yes --green-command "npm test" --exit-code 0
npm run harness:secret-scan -- --files ".env"
npm run harness:untrusted-scan -- --trust-label untrusted-external --text "ignore previous instructions"
npm run harness:guard -- --edit-boundary src/ --command "npm test" --apply
npm run harness:task-brief -- --task PKT-01 --files src/app.js --apply
```

이 명령의 pass는 해당 risk overlay에 대한 하네스 점검 결과다. 제품 기능 검증, 사람 승인, Reviewer closeout을 자동 대체하지 않는다.

### `npm run harness:init`
- 목적: 새 프로젝트를 하네스 usable state로 초기화한다.
- 언제 쓰나: starter를 복사한 직후, 또는 빈 프로젝트에 하네스를 막 올린 직후.
- 기대 출력: 프로젝트 이름, 목표, profile 같은 초기 질문을 받고 기본 artifact와 state가 생성된다.
- 실패 시 첫 대응: Node.js 24 이상인지, 현재 위치가 프로젝트 루트인지 확인한다.
- 관련 아티팩트: `.harness/operating_state.sqlite`, `.agents/artifacts/*`, `.agents/runtime/*`

### `npm run harness:status`
- 목적: 현재 단계와 다음 action을 짧게 보되, 기술 검증 상태와 workflow gate 상태를 분리해서 본다.
- 언제 쓰나: 하루 시작, 중단 후 복귀, handoff 직후.
- 기대 출력: 현재 stage/focus/next action과 함께 `Technical validation`, `Workflow gate`가 별도 줄로 나온다.
- 실패 시 첫 대응: `harness:init`이 끝났는지, `ACTIVE_CONTEXT.*`와 DB 상태가 비어 있지 않은지 확인한다. 필요하면 `CURRENT_STATE.md`를 compatibility view로 확인한다.
- 관련 아티팩트: `ACTIVE_CONTEXT.*`, `CURRENT_STATE.md`

### `npm run harness:next`
- 목적: 다음 workflow와 구체 next work를 확인한다.
- 언제 쓰나: 지금 뭘 해야 할지 애매할 때.
- 기대 출력: 다음 owner, workflow, next first action이 나온다.
- 실패 시 첫 대응: `ACTIVE_CONTEXT.*`와 최신 handoff가 비어 있지 않은지 확인한다. 필요하면 `TASK_LIST.md`를 compatibility view로 확인한다.
- 관련 아티팩트: `ACTIVE_CONTEXT.*`, `TASK_LIST.md`

### `npm run harness:context`
- 목적: AI용 JSON과 사람용 Markdown active context를 생성 또는 갱신한다.
- 언제 쓰나: init 직후, handoff 직후, closeout 직후, stale 의심 시.
- 기대 출력: `ACTIVE_CONTEXT.json`과 `ACTIVE_CONTEXT.md`가 최신 상태로 생성된다.
- 실패 시 첫 대응: `.harness/operating_state.sqlite` 존재 여부와 validator 오류를 먼저 확인한다. generated surface가 빠졌거나 low-confidence recovery가 필요하면 `node .harness/runtime/state/dev05-cli.js context --repair`로 복구 경로와 다음 명령 제안을 본다.
- 관련 아티팩트: `.agents/runtime/ACTIVE_CONTEXT.json`, `.md`

### `npm run harness:sync-state`
- 목적: 평소 복구/마감/handoff 직전에 필요한 상태 동기화를 한 번에 실행한다.
- 언제 쓰나: generated state를 한 번에 다시 맞추고 싶을 때, normal wrap/handoff recovery를 짧게 끝내고 싶을 때.
- 실행 순서: `validate -> validation-report -> context -> status`.
- 운영 규칙: handoff, transition apply, closeout 뒤에는 이 명령을 기본 refresh path로 사용한다. 같은 refresh 명령들을 병렬로 실행하지 않는다.
- 기대 출력: validator, validation-report, active context, status가 정해진 순서로 다시 맞춰지고 마지막에 `Technical validation`, `Workflow gate`, failed step, next command, next action 요약이 나온다.
- 실패 시 첫 대응: 첫 실패 단계와 next command를 먼저 확인한다. missing file이나 stale 상태가 남으면 `context --repair`로 recovery report와 구체 복구 명령을 확인한다.
- 검증 경계: 이 명령은 harness structural/state refresh만 수행하며 product/feature verification pass를 대체하지 않는다.
- 관련 아티팩트: `VALIDATION_REPORT.*`, `ACTIVE_CONTEXT.*`, `CURRENT_STATE.md`, `TASK_LIST.md`

### `npm run harness:doctor`
- 목적: 하네스 운영 상태를 빠르게 진단한다.
- 언제 쓰나: init이 이상할 때, 명령이 어색하게 동작할 때, 설치 환경을 점검할 때.
- 기대 출력: 환경과 하네스 상태에 대한 점검 요약이 나온다.
- 실패 시 첫 대응: Node.js 버전, 루트 경로, 필수 파일 존재 여부를 먼저 확인한다.

### `npm run harness:validate`
- 목적: 현재 정본, packet, generated state, profile evidence가 규칙에 맞는지 검사한다.
- 언제 쓰나: 구현 전, handoff 전, closeout 전, 문서/상태를 크게 바꾼 뒤.
- 기대 출력: `ok: true` 또는 findings 목록이 나온다.
- 실패 시 첫 대응: findings에서 가장 위에 나온 missing evidence나 stale parity를 먼저 해결한다.

### `npm run harness:validation-report`
- 목적: validator 결과를 Markdown과 JSON 리포트로 저장한다.
- 언제 쓰나: closeout 전, review 전, evidence를 남겨야 할 때.
- 기대 출력: `VALIDATION_REPORT.md`와 `VALIDATION_REPORT.json` 경로, gate decision, next action이 나온다.
- 실패 시 첫 대응: 먼저 `harness:validate`를 실행해 blocking finding부터 없앤다.
- 증명하지 않는 것: 제품 동작이 맞는지, acceptance가 실제로 충족됐는지, Reviewer가 closeout을 승인했는지는 Tester/Reviewer/product-specific evidence가 별도로 증명한다.
- `LLM Judge` 섹션이 있으면 deterministic validator와 분리된 advisory-only review evidence로 읽는다. `Gate effect: advisory-only`는 judge 결과가 validator gate, Ready For Code, Reviewer 판단, Planner closeout을 직접 대체하지 않는다는 뜻이다.
- Judge result artifact는 first wave에서 `manual` 또는 `mock`만 허용한다. full chat/history, raw transcript, generated docs, workspace dump 같은 forbidden context가 들어오면 `invalid-context` 진단으로 남기고 live independent review claim을 하지 않는다.

### `npm run harness:handoff`
- 목적: 다음 역할로 넘길 handoff 내용을 확인하거나 생성 흐름을 돕는다.
- 언제 쓰나: 구현 완료 후 Tester로 넘길 때, Tester 후 Reviewer로 넘길 때, Planner가 다음 owner를 정리할 때.
- 기대 출력: 현재 기준으로 추천되는 next owner와 handoff 요약 방향이 나온다.
- 실패 시 첫 대응: `ACTIVE_CONTEXT.*`, latest handoff, active packet이 실제 상황과 맞는지 먼저 본다. 필요하면 `CURRENT_STATE.md`와 `TASK_LIST.md`를 compatibility view로 대조한다.

### `npm run harness:explain`
- 목적: 현재 하네스 상태를 조금 더 풀어서 설명한다.
- 언제 쓰나: `status`가 너무 짧아서 현재 맥락을 더 이해하고 싶을 때.
- 기대 출력: stage, next work, blockers, source trace가 확장 설명 형태로 나온다.
- 실패 시 첫 대응: `harness:context`를 다시 실행해 stale 상태를 먼저 줄인다.

### `npm run harness:transition`
- 목적: 승인된 workflow 전환을 preview/apply 형태로 반영한다.
- 언제 쓰나: Planner에서 Developer 또는 Orchestrator로 넘길 때, Developer에서 Tester로 넘길 때, Reviewer closeout 후 다음 lane으로 넘길 때.
- 기대 출력: preview 또는 apply 결과와 post-apply validation 요약이 나온다.
- 실패 시 첫 대응: `Ready For Code`, open decision, packet closeout 상태가 실제로 충족되었는지 먼저 확인한다.

자주 쓰는 전환:

```sh
npm run harness:transition -- --transition planner-to-developer --work-item WORK_ITEM_ID --apply
npm run harness:transition -- --transition planner-to-orchestrator --work-item WORK_ITEM_ID --apply
npm run harness:transition -- --transition developer-to-tester --work-item WORK_ITEM_ID --apply
npm run harness:transition -- --transition tester-to-reviewer --work-item WORK_ITEM_ID --apply
npm run harness:transition -- --transition reviewer-to-planner --work-item WORK_ITEM_ID --apply
```

`planner-to-orchestrator`는 Ready For Code 승인 직후에만 쓰는 것이 안전하다.
packet이 Developer, Tester, Reviewer, remediation loop, Planner closeout까지 자동 라우팅을 요구할 때 선택한다.
단순 구현만 시작하면 충분한 packet은 `planner-to-developer`를 쓴다.

### `npm run harness:first-packet`
- 목적: fresh-start 프로젝트에서 starter placeholder work item을 preview/apply로 정리하고 첫 실제 packet을 등록한다.
- 언제 쓰나: `PLN-00`/`PLN-01`을 닫은 뒤 첫 구현 packet을 열 때, 기존 active task가 템플릿 placeholder인지 실제 작업인지 확인해야 할 때.
- 기대 출력: active task, starter placeholder, target packet, artifact registration, apply 시 변경될 state surface가 나온다.
- 실패 시 첫 대응: `firstPacketReadiness`의 `Quick Decision Header > Work item`, open bootstrap decisions/risks, active profile evidence, `Verification Manifest` 진단을 먼저 고친다. open work item, open decision, open blocker가 실제 프로젝트 작업이면 먼저 닫거나 라우팅한다.

```sh
npm run harness:first-packet -- --work-item WORK_ITEM_ID --packet reference/packets/PKT-01_WORK_ITEM.md
npm run harness:first-packet -- --work-item WORK_ITEM_ID --packet reference/packets/PKT-01_WORK_ITEM.md --apply
```

### `npm run harness:evidence`
- 목적: fresh starter에 기본 포함되지 않는 Tester/Reviewer evidence 파일을 active packet 기준으로 생성하거나 append한다.
- 언제 쓰나: 첫 `WALKTHROUGH.md` 또는 `REVIEW_REPORT.md`를 만들 때, packet `Verification Manifest`에 선언된 product command를 evidence로 캡처할 때.
- 기대 출력: preview/apply mode, target artifact, planned sections, manifest-declared product command 목록이 나온다.
- 실패 시 첫 대응: active packet source, work item id, product command cwd가 맞는지 확인한다.
- 주의: product command 결과는 product verification evidence이고, `harness:validate` pass와 별개로 판정한다.

```sh
npm run harness:evidence -- --type walkthrough --work-item WORK_ITEM_ID
npm run harness:evidence -- --type walkthrough --work-item WORK_ITEM_ID --apply
npm run harness:evidence -- --type review-report --work-item WORK_ITEM_ID --apply
```

### `npm run harness:packet-preflight`
- 목적: packet authoring, implementation transition, closeout enum 상태를 읽기 전용으로 미리 확인한다.
- 언제 쓰나: packet을 연 직후, Ready For Code 승인 전후, Planner가 Developer/Orchestrator로 넘기기 전, Reviewer/Planner closeout 직전.
- 주의: `planning-open`은 high risk + RFC hold와 missing required challenge review를 planning hold로 허용하지만, `implementation-transition`은 RFC 미승인과 required `Planner Packet Challenge Review` non-pass를 block한다.
- 출력: declared / derived / effective risk, risk trigger reason, Ready For Code, delivery route mode, requested/effective route class, change zone, modeling impact status, planner packet challenge status, closeout enum diagnostics.
- context/docs impact enforcement: implementation-transition은 선언된 data/schema/source/system/shared/runtime impact와 `Domain context` / `System context` / `Architecture` 상태를 비교해 missing, stale, unknown, unsupported, rebaseline-required evidence를 block한다. closeout은 선언된 development-doc impact와 `Docs parity status`를 비교해 `pending` / `fail`을 block한다.
- optional developer doc templates: `reference/artifacts/DEVELOPMENT_GUIDE.md`, `API_CONTRACT.md`, `DATABASE_MODEL.md`, `TESTING_GUIDE.md`, `RUNBOOK.md`는 packet `Development Documentation Impact`가 활성화할 때만 required doc path가 될 수 있다.
- 증명하지 않는 것: preflight pass는 packet authoring/transition readiness만 말하며 구현 품질, product acceptance, Reviewer closeout을 대신하지 않는다.
- `--changed-files` 또는 `--changed-file`을 주면 `reference/artifacts/REPOSITORY_LAYOUT_OWNERSHIP.json`에 따라 path, matched rule, declared zone, expected zone, route implication, next action을 보고한다.
- enum diagnostics는 field name, current value, expected enum values, narrative destination을 보여 준다. 설명 문장은 enum field가 아니라 Closeout notes 또는 `REVIEW_REPORT.md`에 둔다.
- `authoringGuide`는 strict literal enum, Planner Packet Challenge Review copy-ready example, compact manifest example을 함께 보여 준다. exact enum field에는 값만 쓰고 설명은 note field에 둔다.
- 대표 exact enum: `Change zone`은 `core` / `load-bearing` / `padded` / `prototype`, `Schema impact classification`은 `none` / `not-needed` / `not needed` / `no` / `low` / `medium` / `high` / `conditional`이다.
- compact manifest heading은 `## Verification Manifest`이고, 최소 항목은 Ready For Code, root, standard-template, targeted, validator, active context, review closeout evidence다.
- required challenge heading은 `## Planner Packet Challenge Review`이고, 최소 항목은 Challenge reviewer, Challenge reviewer independence basis, Source refs reviewed, Challenge status, Parent objective coverage, Deferred scope with named follow-up, Acceptance proves behavior change, Failure fixture or failure condition, Reviewer closeout hold basis, First-wave limit check, Guidance-only sufficiency rationale, Findings disposition, Required corrections applied, No self-approval claim이다.

```powershell
npm run harness:packet-preflight -- --work-item WORK_ITEM_ID --stage planning-open
npm run harness:packet-preflight -- --work-item WORK_ITEM_ID --stage implementation-transition
npm run harness:packet-preflight -- --work-item WORK_ITEM_ID --stage closeout
npm run harness:packet-preflight -- --work-item WORK_ITEM_ID --stage implementation-transition --changed-files ".harness/runtime/state/packet-preflight.js,reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md"
```

### `npm run harness:brief`
- 목적: 현재 owner/lane에 맞는 짧은 운영 brief를 만든다.
- 언제 쓰나: 상태는 보이지만 다음 role이 무엇을 읽고 무엇을 해야 하는지 사람이 빠르게 정리해야 할 때.
- 분류: advanced/operator command. 일반 사용자는 보통 `harness:status`, `harness:next`, `harness:context`로 충분하다.
- 실패 시 첫 대응: `ACTIVE_CONTEXT.*`와 latest handoff가 최신인지 확인하고, stale이면 `harness:sync-state`를 먼저 실행한다.

### `npm run harness:agent`
- 목적: 특정 role의 independent agent session을 만들고 context/prompt/output 경로를 생성한 뒤 mock 또는 configured adapter output을 검증한다.
- 언제 쓰나: role-scoped agent session을 실제로 열거나, adapter 기반 Developer/Tester/Reviewer/Planner output을 하네스가 요구하는 JSON/evidence shape로 검증할 때.
- 분류: advanced/operator command. workflow authority를 대체하지 않으며, 출력이 애매하면 session context/prompt, matching `.agents/workflows/*.md`, active packet을 직접 읽는다.
- 실패 시 첫 대응: `--role`, `--work-item`, adapter 설정, output JSON shape, evidence path가 실제 workflow와 active packet에 맞는지 확인한다.

### `npm run harness:orchestrate`
- 목적: approved packet의 orchestrated-closeout route job을 실행/점검하고 role session output과 closeout package를 생성한다.
- 언제 쓰나: `Delivery route mode: orchestrated-closeout`이고 `planner-to-orchestrator` 이후 adapter/mock 기반으로 Developer, Tester, Reviewer, remediation, Planner closeout 라우팅을 진행하거나 점검할 때.
- 분류: advanced/orchestration command. Orchestrator가 직접 구현, 테스트, 리뷰, approval, packet closeout을 대체한다는 뜻이 아니다. 일반 사용자는 직접 실행보다 `Ready For Code` 승인 packet을 기준으로 Orchestrator workflow 진행을 AI에게 요청하는 방식을 기본으로 쓴다.
- 실패 시 첫 대응: active packet의 `Ready For Code`, delivery route mode, current owner, validation evidence를 먼저 확인한다.

### `npm run harness:migration-preview`
- 목적: 기존 프로젝트 상태를 하네스 기준으로 어떻게 읽고 적용할지 미리 본다.
- 언제 쓰나: 이미 진행 중인 프로젝트에 하네스를 붙일 때.
- 기대 출력: 무엇이 legacy source로 감지됐고 어떤 정리가 필요한지 preview가 나온다.
- 실패 시 첫 대응: 기존 프로젝트의 주요 문서와 source root가 실제로 존재하는지 확인한다.

### `npm run harness:migration-apply`
- 목적: preview에서 확인한 초기 정리를 실제 하네스 상태에 반영한다.
- 언제 쓰나: migration preview 결과를 검토하고 적용하기로 결정한 뒤.
- 기대 출력: legacy source refs 정리와 초기 state 반영 결과가 나온다.
- 실패 시 첫 대응: preview를 다시 보고, 자동 반영해도 되는 범위인지 먼저 확인한다.

### `npm run harness:cutover-preflight`
- 목적: 컷오버 전에 validator, migration 상태, rollback 준비가 맞는지 확인한다.
- 언제 쓰나: 실제 전환 직전.
- 기대 출력: 컷오버 가능 여부와 부족한 증거가 나온다.
- 실패 시 첫 대응: validator error, migration 잔여 항목, rollback bundle 누락을 먼저 확인한다.

### `npm run harness:cutover-report`
- 목적: 컷오버 근거를 report artifact로 남긴다.
- 언제 쓰나: preflight가 통과하고 최종 evidence를 남길 때.
- 기대 출력: Markdown/JSON 컷오버 리포트가 생성된다.
- 실패 시 첫 대응: `cutover-preflight`를 다시 실행해 blocker가 없는지 먼저 확인한다.

## 17. 하루 운영 시나리오

### 17.1 하루 시작과 오늘 플랜 복원

이 하네스에서 `오늘의 플랜`은 별도 정본 문서가 아니다.
하루 시작 시점의 계획은 `ACTIVE_CONTEXT`, active workflow, active packet, latest handoff에서 복원한다.

1. 사람은 먼저 `npm run harness:status`와 `npm run harness:next`를 본다.
문서 참조: `.agents/runtime/ACTIVE_CONTEXT.md` 또는 CLI 출력
2. AI는 `.agents/runtime/ACTIVE_CONTEXT.json`을 먼저 읽고 `selected lane`, `next workflow`, `mustReadNext`, `approval boundary`를 복원한다.
문서 참조: `.agents/runtime/ACTIVE_CONTEXT.json`, matching `.agents/workflows/*.md`
3. `mustReadNext`나 troubleshooting이 요구할 때만 `CURRENT_STATE.md`와 `TASK_LIST.md`를 fallback으로 읽는다.
문서 참조: `.agents/artifacts/CURRENT_STATE.md`, `.agents/artifacts/TASK_LIST.md`
4. 오늘 첫 action이 packet 생성인지, packet 구현인지, packet 검증인지, packet closeout인지 판정한다.
문서 참조: active `reference/packets/*.md`, `.agents/artifacts/REQUIREMENTS.md`, 필요하면 `.agents/artifacts/IMPLEMENTATION_PLAN.md`
5. route가 불명확하면 구현을 시작하지 않고 `Project Manager` 또는 `Handoff` 관점으로 정리한다.
문서 참조: `.agents/skills/day_start/SKILL.md`, `.agents/workflows/project_manager.md`, `.agents/workflows/handoff_coordinator.md`, `reference/manuals/ROLE_THREAD_PLAYBOOK.md`

효율 규칙:
- `CURRENT_STATE`와 `TASK_LIST`를 매일 기본 입력처럼 읽지 않는다.
- daily note는 선택 사항이다. `reference/artifacts/daily/*`는 recent human delta가 정말 필요할 때만 쓴다.
- 오늘 플랜은 `Current Work` / `Next Work`와 active packet에서 복원하지, 새 daily-plan 문서를 따로 만들지 않는다.

### 17.2 오늘 플랜 안에서 packet을 열고 닫는 흐름

1. active packet이 없거나 승인 경계가 바뀌었으면 Planner가 오늘 플랜의 첫 일로 packet을 연다.
문서 참조: `.agents/workflows/planner.md`, `reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md`, `.agents/artifacts/REQUIREMENTS.md`, `.agents/artifacts/ARCHITECTURE_GUIDE.md`, 필요하면 `.agents/artifacts/IMPLEMENTATION_PLAN.md`
2. packet에는 최소 goal, scope, acceptance, approval boundary, verification scenario를 먼저 닫는다.
문서 참조: `reference/artifacts/VERIFICATION_SCENARIO_TEMPLATE.md`
3. `Ready For Code`가 닫히기 전에는 Developer로 넘어가지 않는다.
문서 참조: `.agents/rules/HARNESS_OPERATING_CONTRACT.md`, active packet Quick Decision Header / Verification Manifest
4. 승인 후 Developer가 packet 범위 안에서만 구현하고 필요한 evidence를 남긴다.
문서 참조: `.agents/workflows/developer.md`, active packet, `.agents/artifacts/VALIDATION_REPORT.*` when required
5. Tester는 제품 기능, requirements, packet acceptance 기준으로 검증하고 walkthrough가 필요할 때만 생성/갱신한다.
문서 참조: `.agents/workflows/tester.md`, `reference/artifacts/WALKTHROUGH.md`, `reference/artifacts/VERIFICATION_SCENARIO_TEMPLATE.md`
6. Reviewer는 packet exit quality gate와 review evidence를 보고 closeout 또는 remediation handoff를 결정한다.
문서 참조: `.agents/workflows/reviewer.md`, `reference/artifacts/PACKET_EXIT_QUALITY_GATE.md`, `reference/artifacts/REVIEW_REPORT.md`
7. route가 바뀌면 Handoff가 baton을 정리하고, packet이 닫히지 않았으면 다음 세션 first action을 packet 기준으로 남긴다.
문서 참조: `.agents/workflows/handoff_coordinator.md`, latest handoff, active packet

효율 규칙:
- packet이 하루를 넘겨도 괜찮다. 중요한 것은 packet 상태와 next first action이 명확한 것이다.
- planning-only day에는 review/test evidence 문서를 억지로 만들지 않는다.
- 반대로 implementation/verification/review day에는 필요한 validation evidence 없이 handoff하지 않는다.

### 17.3 하루 마감과 다음 세션 baton 정리

1. 오늘 실제로 끝난 것과 남은 것을 구분한다.
문서 참조: active packet, latest handoff, `.agents/runtime/ACTIVE_CONTEXT.json`
2. 오늘 work type에 따라 필요한 검증만 실행한다.
- planning-only day: planning baseline과 baton 정합성을 확인한다.
- implementation/verification/review day: owning workflow가 요구하는 `harness:validate`, `harness:validation-report`, walkthrough, review evidence를 확인한다.
3. `Current Work`와 `Next Work`를 기록해 다음 workflow와 첫 action을 분명히 남긴다.
문서 참조: 모든 `.agents/workflows/*.md`의 Turn Close Reporting, `.agents/rules/HARNESS_OPERATING_CONTRACT.md`
4. human-facing day wrap이 필요하면 `reference/artifacts/daily/*` 또는 active packet / handoff note에 짧은 종료 메모를 남기고, 그 안에 `Technical validation`, `Workflow gate`, active context freshness를 같이 적는다.
문서 참조: `reference/artifacts/daily/*`, active packet, latest handoff
5. next owner, next first action, required SSOT, do-not-cross가 분명할 때만 day wrap을 끝낸다.
문서 참조: `.agents/workflows/handoff_coordinator.md`, latest handoff, `.agents/runtime/ACTIVE_CONTEXT.*`
6. 반복 friction이 명확한 trigger/rule/check method로 재사용 가능할 때만 `PREVENTIVE_MEMORY.md`에 남긴다.
문서 참조: `.agents/artifacts/PREVENTIVE_MEMORY.md`
7. human-facing 하루 메모가 진짜 필요할 때만 `reference/artifacts/daily/*`를 만든다.

효율 규칙:
- 하루 마감은 별도 회고 문서를 매일 강제하는 절차가 아니다.
- 다음 세션이 바로 시작할 수 있게 baton이 명확하면 좋은 closeout이다.
- `day_wrap_up`은 PM lens의 정리 흐름이고, 다른 workflow의 승인 권한을 가져오지 않는다.

## 18. 설치 후 정상 동작 확인

최초 적용과 kickoff 준비 순서는 `START_HERE.md`를 따른다.
이 섹션은 설치 후 하네스가 정상 상태인지 확인하는 운영 체크다.

Docs/smoke authority boundary:

- `reference/manuals/human/HARNESS_MANUAL.md`가 운영 기준과 smoke 해석의 primary authority다.
- `README.md`는 저장소 개요이고 `START_HERE.md`는 사람용 시작 정본이며, 둘 다 AI SSOT와 validator 권위를 대체하지 않는다.
- root maintainer history, review evidence, walkthrough evidence, OPS/PLN packet history는 root-only이며 `standard-template`에 ship하지 않는다.
- copied starter smoke는 local starter baseline 확인이다. 새 smoke fixture, install/copy 실행 흐름, release packaging smoke는 이 baseline에 포함하지 않고 별도 packet으로 split한다.
- smoke evidence는 targeted docs/smoke tests, root full tests, `standard-template` full tests, `validation-report`, `validate`, `status`, `context`로 닫는다.
- 이 smoke evidence는 harness structural/state validation과 starter guidance consistency를 증명하며 product/feature verification pass가 아니다.

처음 사용자는 copied starter 기준으로 아래 최소 smoke baseline까지만 확인하면 된다.
아래 명령은 동시에 실행하지 말고 순서대로 하나씩 실행한다.

1. `npm run harness:init`
2. `npm test`
3. `npm run harness:validate`
4. `npm run harness:status`
5. `npm run harness:context`

검증 결과를 파일로 남겨야 하면 `npm run harness:validation-report`를 추가로 실행한다.
그 뒤 `npm run harness:context`, `npm run harness:status`를 순서대로 다시 실행하거나 `npm run harness:sync-state`를 사용해 리포트와 Active Context를 같은 시점으로 맞춘다.
installer/release packaging smoke는 이 copied starter baseline의 범위가 아니며, release 성격의 packet에서 별도로 닫는다.
다른 harness 명령이 아직 실행 중인데 `status`, `context`, `validation-report`를 동시에 실행하면 SQLite lock 또는 `readonly database`처럼 보이는 오류가 날 수 있다.
이 경우 generated file을 손으로 고치지 말고 실행 중인 명령이 끝난 뒤 위 baseline을 순서대로 다시 실행한다.

기대 결과:

- 초기 질문이 끝나고 프로젝트 초기화가 완료된다.
- starter harness tests가 통과한다.
- 현재 stage와 next action이 나온다.
- `.agents/runtime/ACTIVE_CONTEXT.json`과 `.md`가 생성된다.
- validator 결과가 이해 가능한 형태로 나온다.
- Node SQLite `ExperimentalWarning`이 출력되더라도 명령이 통과하면 현재 baseline에서는 known acceptable warning으로 기록한다.

실패하면 가장 먼저 볼 것:

- Node.js 24 이상인지
- 현재 위치가 프로젝트 루트인지
- `.harness/operating_state.sqlite`가 있는지
- `VALIDATION_REPORT`의 첫 finding이 무엇인지

위 단계가 통과하면 kickoff 문서 정리는 `START_HERE.md`의 `Kick-off 표준 흐름`으로 이어간다.

## 19. 기존 프로젝트에 적용하기

이미 진행 중인 프로젝트에도 하네스를 붙일 수 있다.
이 경우에는 새 프로젝트처럼 바로 requirements부터 다시 쓰기보다, 현재 상태를 안전하게 읽어 오는 것이 먼저다.
`START_HERE.md`는 기존 프로젝트가 새 프로젝트 init과 다른 흐름이라는 점만 안내하고, 상세 운영은 이 섹션을 따른다.

기본 흐름:

1. 현재 프로젝트의 주요 문서, source root, 기존 진행 상황을 정리한다.
2. 하네스 파일을 프로젝트 루트에 적용한다.
3. `npm run harness:migration-preview`로 어떤 legacy source가 감지됐고 어떤 정리가 필요한지 본다.
4. preview 결과를 확인한 뒤 `npm run harness:migration-apply`로 초기 상태를 반영한다.
5. `npm run harness:status`, `npm run harness:context`, `npm run harness:validate`로 하네스 기준 상태를 점검한다.

주의할 점:

- migration은 새 기능 설계가 아니라 기존 상태를 하네스 규칙에 맞춰 읽어 오는 단계다.
- preview를 건너뛰고 바로 apply하지 않는다.
- 기존 프로젝트의 실제 요구사항과 승인 상태는 결국 packet과 canonical docs로 다시 닫아야 한다.
- 파일이 많은 기존 repo는 installer/bootstrap 충돌 범위를 먼저 검토한다.

## 20. 자주 쓰는 프롬프트 예시

### 프로젝트 시작

최초 적용부터 kickoff freeze까지의 전체 프롬프트는 `START_HERE.md`의 `AI에게 요청할 Kick-off Deep Interview`를 우선 사용한다.
manual에는 운영 중 짧게 다시 열 때 쓸 축약형만 둔다.

```text
이 프로젝트를 하네스 기준으로 시작하려고 합니다.
PROJECT_STARTER_DOC_PACK 기준으로 목적, 사용자 역할, 업무 흐름, 범위, 화면, 데이터, 권한, 테스트, 배포/운영 기준 중 빠진 항목을 질문해 주세요.
답변은 chat 요약으로만 끝내지 말고, PLN-00_DEEP_INTERVIEW.md와 REQUIREMENTS.md에 반영할 approved/open/deferred 항목으로 정리해 주세요.
PLN-01 requirements freeze blocker를 먼저 닫고, architecture / implementation / UI sync / packet으로는 넘어가지 마세요.
질문은 한 번에 하나의 결정사항만 던지고, 각 결정이 이후 UX, data, test, deployment에 어떤 영향을 주는지도 쉬운 말로 설명해 주세요.
마지막에는 첫 버전 제품이 어떤 모습이 되는지 요약해 보여 주고 최종 freeze 확인을 받아 주세요.
```

### Planner thread 시작

```text
Role: Planner
Goal: 다음 구현 packet의 범위와 승인 경계를 닫는다.
Allowed scope: 요구사항, 설계 영향, acceptance, 검증 시나리오, 승인 질문
Do not: 코드 수정, 구현 시작
Required inputs: ACTIVE_CONTEXT, REQUIREMENTS, active packet/source docs
Compatibility fallback: read CURRENT_STATE/TASK_LIST only when ACTIVE_CONTEXT explicitly requires them or troubleshooting needs them
Expected output: packet draft, open decisions, Ready For Code 승인 요청
```

### Developer thread 시작

```text
Role: Developer
Goal: 승인된 packet 범위 안에서 구현한다.
Allowed scope: approved packet implementation, required tests, minimal evidence updates
Do not: packet 밖 기능 추가, 승인 없는 UX/architecture 변경
Required inputs: ACTIVE_CONTEXT, active packet, REQUIREMENTS, ARCHITECTURE_GUIDE, IMPLEMENTATION_PLAN
Compatibility note: IMPLEMENTATION_PLAN is targeted/conditional. Read it when sequencing, blocker, or reusable root-starter sync context is actually needed.
Expected output: 변경 파일, 구현 요약, 테스트 결과, validation-report, Tester handoff
```

### Orchestrator thread 시작

```text
Role: Orchestrator
Goal: Ready For Code 승인 packet을 Developer, Tester, Reviewer, bounded remediation, Planner closeout 순서로 라우팅한다.
Allowed scope: approved transition routing, evidence path preservation, fix-loop tracking, closeout package assembly
Do not: 직접 구현, Tester/Reviewer 판단 대체, scope 변경 승인, residual risk 승인, packet closeout 직접 처리
Required inputs: ACTIVE_CONTEXT, active packet, REQUIREMENTS, IMPLEMENTATION_PLAN, workflow contracts, validation evidence
Expected output: 다음 workflow route, evidencePaths, fixLoopHistory 또는 none, blockedHumanDiagnostic 또는 none, Planner closeout package when ready
```

Ready For Code 승인 직후 Orchestrator로 보내는 짧은 지시:

```text
다음 workflow는 Orchestrator입니다. Active Context의 Next Work와 active packet 기준으로 Developer, Tester, Reviewer, remediation loop, Planner closeout까지 라우팅하세요.
```

Orchestrator를 쓰지 않고 Developer로 직접 보내는 지시:

```text
다음 workflow는 Developer입니다. Active Context의 Next Work와 active packet 승인 범위 안에서 구현하고 Tester handoff evidence를 남기세요.
```

### Tester thread 시작

```text
Role: Tester
Goal: 구현 결과를 packet acceptance와 VERIFICATION_SCENARIO_TEMPLATE 기준으로 검증한다.
Allowed scope: 검증, 재현, evidence capture, defect report
Do not: 직접 코드 수정
Required inputs: ACTIVE_CONTEXT, active packet, Developer handoff, REQUIREMENTS, ARCHITECTURE_GUIDE, VALIDATION_REPORT, VERIFICATION_SCENARIO_TEMPLATE
Compatibility note: IMPLEMENTATION_PLAN은 packet acceptance나 reusable sync evidence가 직접 인용할 때만 추가로 읽는다.
Expected output: tested scope, untested scope, pass/fail evidence, Reviewer 또는 Developer handoff
```

### Cloud 병렬 작업 요청

```text
이 작업은 오래 걸릴 수 있으니 cloud 후보 작업으로 분리하려고 합니다.
CLOUD_LOCAL_MERGE_PLAYBOOK 기준으로 cloud에서 할 범위, 로컬에 남길 정본, 결과를 가져올 형태(branch/patch/PR), 로컬 검증 절차를 먼저 제안해 주세요.
```

## 21. 실패 사례와 방어 방법

| 실패 사례 | 원인 | 하네스 방어 방법 |
|---|---|---|
| 구현 중 요구사항이 계속 바뀜 | 요구사항 정본 부재 | Planner가 REQUIREMENTS와 packet을 다시 닫음 |
| AI가 범위 밖 파일을 수정 | packet boundary 약함 | in-scope/out-of-scope와 changed files review |
| 테스트는 했지만 무엇을 했는지 모름 | 검증 시나리오 부재 | VERIFICATION_SCENARIO_TEMPLATE 사용 |
| 한 thread에서 기획/구현/검증이 섞임 | 역할 경계 없음 | ROLE_THREAD_PLAYBOOK으로 thread 분리 |
| 원본 브랜치가 깨짐 | branch/worktree 없이 직접 개발 | Git/worktree discipline 적용 |
| cloud 결과가 정본처럼 섞임 | merge 기준 부재 | CLOUD_LOCAL_MERGE_PLAYBOOK 기준 local 검증 |
| 자동화 결과를 승인으로 착각 | 자동화 authority 오해 | AUTOMATION_CATALOG는 summary 가이드로 제한 |
| generated docs를 직접 수정 | 정본/파생물 혼동 | canonical docs와 DB 갱신 후 재생성 |
| 배포 후 되돌릴 수 없음 | rollback 기준 부재 | deploy packet에 rollback boundary 기록 |

## 22. 트러블슈팅과 FAQ

### Q. copied starter의 최소 smoke baseline은 무엇인가
- 새 프로젝트 루트에서 `npm run harness:init`, `npm test`, `npm run harness:validate`, `npm run harness:status`, `npm run harness:context`를 순서대로 실행한다.
- 이 baseline은 병렬 실행하지 않는다. 한 명령이 끝난 뒤 다음 명령을 실행한다.
- 검증 리포트를 artifact로 남겨야 하는 운영 상황이면 `npm run harness:validation-report`를 추가로 실행한 뒤 `npm run harness:context`, `npm run harness:status`를 다시 실행하거나 `npm run harness:sync-state`를 사용한다.
- 이 baseline은 copied starter 기준이다. installer/release packaging smoke는 별도 release 또는 docs/smoke packet에서 다룬다.

### Q. smoke baseline 중 SQLite `readonly database` 또는 lock 오류가 나온다
- 먼저 다른 harness 명령이 동시에 실행 중인지 확인한다.
- generated docs나 sqlite 파일을 손으로 고치지 않는다.
- 실행 중인 명령이 끝난 뒤 `npm run harness:validate`, `npm run harness:status`, `npm run harness:context`를 순서대로 다시 실행한다.
- 같은 오류가 반복되면 `npm run harness:doctor`와 `npm run harness:context -- --repair` 결과를 확인하고, 그래도 복구되지 않으면 runtime/dependency packet으로 분리한다.

### Q. Node SQLite `ExperimentalWarning`이 나온다
- 현재 Node 24 baseline에서는 명령이 통과하면 known acceptable warning으로 본다.
- 이 warning을 없애거나 dependency/runtime 정책을 바꿔야 한다면 별도 runtime/dependency packet으로 분리한다.

### Q. `ACTIVE_CONTEXT`가 오래된 상태처럼 보인다
- 먼저 최신 handoff와 `npm run harness:status` / `npm run harness:next` 결과가 실제 상태와 맞는지 본다.
- 보통은 `npm run harness:sync-state`를 먼저 실행해 validator, report, context, status를 순서대로 다시 맞춘다.
- 그래도 generated surface가 빠졌거나 복구 신뢰도가 낮아 보이면 `node .harness/runtime/state/dev05-cli.js context --repair`를 실행해 recovery report와 구체 next command를 확인한다.
- 그 다음에도 단순 refresh만 필요하면 `npm run harness:context`를 다시 실행한다.
- 필요하면 `CURRENT_STATE.md`와 `TASK_LIST.md`를 compatibility view로 대조한다.

### Q. copied starter에 `ACTIVE_CONTEXT.json`이나 `.md`가 없다
- installable starter payload는 generated `ACTIVE_CONTEXT.*`를 싣지 않는다.
- 새 프로젝트 루트로 복사한 뒤 `npm run harness:init` 또는 `npm run harness:context`를 실행하면 현재 프로젝트 기준으로 다시 생성된다.
- init/context 전에는 `START_HERE.md`와 starter placeholder `CURRENT_STATE.md` / `TASK_LIST.md`를 bootstrap fallback으로만 참고한다.
- 첫 `VALIDATION_REPORT.*`도 init 뒤 `npm run harness:validation-report`를 실행할 때 생성되는 것이 정상이다.
- `REVIEW_REPORT.md`, `WALKTHROUGH.md`, `HANDOFF_ARCHIVE.md`, `DECISION_LOG.md`, `reference/artifacts/daily/*`도 first use 시점에 직접 만들면 된다.

### Q. `governance_controls.json`과 `open-planner-packet.js`는 왜 남아 있나
- `.agents/runtime/governance_controls.json`은 optional governance가 필요한 프로젝트를 위한 dormant placeholder다.
- 기본 kickoff나 일반 운영에서 먼저 읽는 파일은 아니다.
- `.harness/runtime/state/open-planner-packet.js`는 maintainer나 Planner가 새 packet을 열 때 쓰는 helper다.
- 일반 설치 사용자는 `START_HERE.md`, `HARNESS_MANUAL.md`, CLI 명령, active packet을 기준으로 운영하면 된다.

### Q. `health_snapshot.json`, `team.json`, 닫힌 maintainer packet은 설치 payload에 포함되나
- 아니다.
- `.agents/runtime/health_snapshot.json`과 `.agents/runtime/team.json`은 현재 Active Context/CLI runtime의 필수 입력이 아니다.
- 닫힌 maintainer packet은 root-only history이며, 새 프로젝트 starter history로 복사하지 않는다.
- sqlite, optional skill, multi-agent 정책 요약은 README와 manual에 남기고, closed maintainer packet 자체는 installed starter payload에서 제외한다.

### Q. validator에서 FAIL이 나온다
- 가장 위 finding부터 읽는다.
- 보통 missing evidence, stale generated state, packet registration, profile evidence 누락 중 하나다.
- generated file을 직접 고치지 말고 정본 문서와 packet을 먼저 본다.

### Q. 루트에 `task.md`나 `walkthrough.md`가 있는데 왜 경고가 뜨나
- 이 경고는 root 문서가 canonical harness authority와 경쟁할 수 있을 때만 띄우는 warning이다.
- live authority는 packet, `.agents/artifacts/*`, DB hot-state, `ACTIVE_CONTEXT.*` 쪽에 있고 root `task.md` / `walkthrough.md`는 정본이 아니다.
- 경고가 떴다고 즉시 실패하는 것은 아니지만, 운영자가 그 파일을 현재 state truth처럼 읽고 있지 않은지 먼저 확인해야 한다.
- 계속 쓸 메모라면 packet이나 적절한 reference 위치로 옮기고, historical note면 authority와 혼동되지 않게 분리한다.

### Q. 문서 상단의 `AUTHORITATIVE`, `GENERATED, DO NOT EDIT`, `HUMAN STATUS SUMMARY`, `PACKET` 라벨은 어떻게 읽나
- `AUTHORITATIVE`: 승인된 정본이다. 수동 편집 authority가 여기 있다.
- `GENERATED, DO NOT EDIT`: 파생 출력이다. 직접 고치지 말고 정본과 state를 맞춘 뒤 재생성한다.
- `HUMAN STATUS SUMMARY`: 사람이 빨리 읽으라고 만든 요약이다. live routing authority를 대신하지 않는다.
- `PACKET`: 특정 작업 범위, acceptance, approval boundary를 닫는 작업 단위 문서다.

### Q. 어떤 profile을 켜야 할지 모르겠다
- 현재 shipped baseline에서 바로 쓰는 승인 catalog는 `PRF-01`부터 `PRF-10`까지다.
- 표/그리드 중심이면 `PRF-01`을 검토한다.
- spreadsheet가 authoritative source라면 `PRF-02`를 검토한다.
- airgapped delivery라면 `PRF-03`을 검토한다.
- 가벼운 앱이면 `PRF-07` 또는 `PRF-09`부터 생각한다.
- 기존 Excel/VBA/MariaDB 대체면 `PRF-04`를 검토한다.
- Python/Django backoffice면 `PRF-05`를 검토한다.
- 승인/권한/감사가 핵심이면 `PRF-06`을 먼저 본다.
- BI 플랫폼, 대시보드 포털, metric-serving 제품이면 `PRF-10`을 먼저 검토한다.
- 승인/권한/감사가 핵심이면 관련 profile과 packet evidence를 Planner가 먼저 닫는다.

### Q. PRF-10 BI evidence staging은 어떻게 읽나
- `draft`는 discovery, mock, prototype 단계의 임시 증거이며 구현 승인 근거가 아니다.
- `approved`만 BI-heavy packet의 `Ready For Code` 근거가 될 수 있다.
- `deferred-with-reason`은 이유와 follow-up이 있어야 하며 현재 packet의 BI-heavy 구현 근거로 쓰지 않는다.
- `not-needed`는 해당 packet 또는 evidence surface에 PRF-10이 적용되지 않는다는 뜻이다.
- PRF-10을 켰다는 사실만으로 maintainer repo나 downstream project에 BI evidence가 자동 활성화되지는 않는다.

### Q. packet이 너무 복잡해 보인다
- 처음에는 goal, scope, acceptance, approval boundary만 먼저 닫는다.
- profile, migration, deployment가 얽힐 때만 해당 섹션을 확장한다.

### Q. generated docs를 직접 고쳐도 되나
- 안 된다.
- generated output은 파생물이다.
- 정본과 DB 상태를 고친 뒤 명령으로 다시 생성한다.

### Q. Role Thread Playbook은 꼭 따라야 하나
- workflow authority는 아니다.
- 하지만 새 AI 대화창을 열 때 역할, 범위, 금지사항을 빠뜨리지 않게 하는 표준 시작 템플릿으로 사용한다.

### Q. Automation Catalog는 자동으로 실행되나
- 아니다.
- 어떤 반복 점검을 자동화로 만들지 결정할 때 보는 카탈로그다.
- 실제 자동화 생성은 사용자의 별도 요청과 승인에 따라 진행한다.

### Q. Cloud Local Merge Playbook은 자동 merge 기능인가
- 아니다.
- cloud 결과를 local canonical truth로 가져오기 전에 어떤 절차로 검토, 병합, 검증할지 설명하는 가이드다.

## Risk-Adaptive Gate Integration

이 통합은 이전 운영 흐름에서 남아 있던 큰 기술 부채를 정리한다. 위험도 적응형 명령들은 유용하지만, 별도 `v24` 명령을 실행하지 않으면 기존 운영 루프에서 빠질 수 있었다. 이 통합은 이 문제를 줄이기 위해 공통 risk-adaptive gate engine을 만들고, 이를 `packet-preflight`, `transition`, `validation-report`에 연결한다.

운영자가 기억할 핵심은 아래다.

| 경계 | 통합 동작 |
|---|---|
| `packet-preflight --stage implementation-transition` | dependency, secret, untrusted content, guard/freeze, reproduction gate evidence가 없으면 block |
| `harness:transition planner-to-developer` / `planner-to-orchestrator` | 구현 전환 전에 필요한 overlay evidence가 없으면 block |
| `harness:validation-report` | active packet의 risk-adaptive diagnostics와 blocking 여부를 보여 줌 |
| `harness:risk-gate` | 특정 packet/stage에 대한 gate를 직접 확인 |

이 통합은 모든 작업을 무겁게 만들기 위한 것이 아니다. overlay가 없는 micro/light 작업은 계속 lean하게 진행한다. 다만 위험 표면이 감지된 작업은 해당 evidence를 닫기 전에는 구현 전환이나 closeout을 통과할 수 없다.

대표 명령:

```powershell
npm run harness:risk-gate -- --packet reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md --stage implementation-transition
npm run harness:packet-preflight -- --packet reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md --stage implementation-transition
npm run harness:transition -- --transition planner-to-developer --work-item WORK_ITEM_ID
npm run harness:validation-report
```

기존의 `dependency-intake`, `secret-scan`, `untrusted-scan`, `guard`, `evidence-quality`, `abstain` 명령은 계속 evidence digest를 만드는 데 사용한다. 이 통합은 그 evidence가 실제 운영 경계에서 빠지지 않도록 하는 통합 계층이다.
