# Standard Harness Starter

이 문서는 `standard-template/` source에서 읽을 때도, 설치된 새 프로젝트 루트에서 읽을 때도 같은 의미로 이해되게 작성한다.

- maintainer repo에서는 이 폴더가 실제 배포 payload source다.
- 설치된 프로젝트에서는 이 파일이 repo root의 `README.md`가 된다.
- 수동 설치를 해도 이 문서와 같은 파일들이 새 프로젝트 레포 루트로 들어간다.

## 이 하네스는 무엇인가

Standard Harness는 "AI에게 코딩을 시키는 템플릿"보다 "사람과 AI가 프로젝트를 통제 가능한 방식으로 함께 운영하는 프레임"에 가깝다.

- 사람은 Human Conductor로서 목표, 우선순위, 승인 경계, 리스크 감수, ship/hold/revise 결정을 맡는다.
- AI는 승인된 packet, routed SSOT, evidence digest, Active Context를 기준으로 구현, 테스트, 리뷰, handoff를 수행한다.
- 구현 속도보다 중요한 것은 범위 통제, 재진입 복원, 검증 가능성, closeout 품질이다.

`README.md`는 저장소 개요이고, `START_HERE.md`는 사람용 시작 정본이다. AI가 준수해야 하는 정본은 `.agents/ssot/*`이며, 사람용 장문 매뉴얼은 LLM 자동 참조 대상이 아니다. 최초 kickoff부터 매 작업 packet 운영, Tester/Reviewer closeout, deployment/cutover handoff까지의 전체 프로젝트 흐름 primary authority는 `reference/manuals/human/HARNESS_MANUAL.md`이며, 상세 chapter 시작점은 `reference/manuals/human/index.md`다.

## 왜 이런 구조를 택했는가

이 하네스는 일반적인 AI 협업의 반복 문제를 줄이기 위해 만들어졌다.

- Context Window 한계 대응: AI가 매번 전체 매뉴얼과 긴 히스토리를 읽지 않도록 `ACTIVE_CONTEXT`, routed SSOT, evidence digest 중심의 lean read set을 둔다.
- 재진입 안정성: 세션이 끊겨도 `ACTIVE_CONTEXT`, handoff, validation report, packet 상태만으로 "지금 어디까지 왔는지"를 복원하게 한다.
- 승인 경계 보존: conversational momentum만으로 구현, 배포, destructive change가 진행되지 않도록 packet, Ready For Code, reviewer closeout, release gate를 분리한다.
- 범위 오염 방지: packet이 현재 작업의 goal, in-scope, out-of-scope, acceptance, verification을 닫아 AI가 범위 밖으로 퍼지지 않게 한다.
- 검증 가능한 완료: "완료"는 코드 작성이 아니라 evidence와 closeout까지 포함한 상태로 정의한다.

## 이 하네스의 운영 철학

### 1. Lean by default, strict where risk demands

모든 작업을 무겁게 처리하지 않는다. 작은 문서 수정과 핵심 승인/보안/배포 작업을 같은 절차로 다루지 않기 위해 lane과 risk overlay를 둔다.

- 작은 작업은 micro/light lane으로 짧게 흐르게 한다.
- 승인, 권한, 보안, DB, release, destructive surface는 strict/release gate로 끌어올린다.
- 즉 "무조건 절차를 늘리는 하네스"가 아니라 "위험이 있을 때만 자동으로 엄격해지는 하네스"다.

### 2. Human plans, harnessed AI executes

사람은 무엇을 만들지와 어디까지 허용할지를 정한다. 하네스를 통한 AI는 그 경계 안에서 구현, 테스트, 리뷰, handoff를 수행한다.

- Planner가 packet과 approval boundary를 닫기 전에는 Developer로 넘어가지 않는다.
- Developer는 승인된 packet 범위 안에서만 구현한다.
- Tester는 packet acceptance와 verification scenario로 검증한다.
- Reviewer는 구현자와 분리된 관점에서 closeout 또는 remediation을 결정한다.
- 필요하면 Orchestrator가 Developer -> Tester -> Reviewer -> Planner closeout 흐름을 라우팅한다.

### 3. Context economy is a product feature

이 하네스는 context 절약을 부가 기능이 아니라 핵심 기능으로 본다.

- 사람용 장문 매뉴얼은 설명용이고, AI 기본 read set에 넣지 않는다.
- raw log 대신 digest를 먼저 읽고, 실패했을 때만 원문을 연다.
- generated summary는 재진입 보조수단이지 approval authority가 아니다.
- 문서 수를 줄이는 것이 아니라, 각 문서가 언제 읽혀야 하는지 라우팅하는 방식으로 context를 관리한다.

### 4. Friction is observed, recorded, and improved

하네스는 마찰을 실패로만 보지 않는다. 반복 마찰은 다음 개선의 입력으로 본다.

- day-start/day-wrap-up, friction report, preventive memory, learning surfaces를 통해 운영 부담을 기록한다.
- 같은 실수가 반복되면 trigger, rule, check method 수준으로 추상화해 재사용 가능한 교훈으로 남긴다.
- 즉, 이 starter 자체도 운영 중 쌓인 마찰과 회복 패턴을 반영해 계속 개선되는 구조다.

### 5. Compound Engineering and reusable learning

작업 하나를 끝내고 잊는 대신, 다음 작업 비용을 줄이는 교훈을 남긴다.

- validation, review, closeout, evidence, risk overlay 결과를 재사용 가능한 형태로 정리한다.
- 필요한 경우 compound learning으로 증상, 원인, 해결책, 예방 규칙을 남긴다.
- 단, 모든 작업에 장문 회고를 강제하지 않고 "재사용 가치가 있는 교훈"만 남긴다.

## 핵심 구조

### SSOT와 manual 분리

- `.agents/ssot/*`는 AI가 따르는 운영 정본이다.
- `START_HERE.md`, `HARNESS_MANUAL.md`는 사람을 위한 설명 문서다.
- human manual은 authority를 설명하지만 SSOT를 대체하지 않는다.

### Packet 중심 운영

Packet은 작업 지시서가 아니라 구현 전 계약서다.

- goal
- scope / out-of-scope
- acceptance
- approval boundary
- verification
- closeout 조건

이 계약이 닫히기 전에는 "뭘 만들지"보다 "무엇이 허용되는지"를 먼저 확정한다.

### Evidence-first closeout

이 하네스에서 완료는 코드 작성이 아니라 evidence를 갖춘 closeout이다.

- 테스트 통과
- validation/state consistency
- 필요 시 browser evidence
- reviewer 판단
- handoff와 next action 정리

`harness validation pass`는 harness structural/state validation만 뜻한다. product/feature verification pass는 별도 Tester/Reviewer evidence로 닫는다.

## Starter payload로서의 특성

이 패키지는 실제 프로젝트 코드가 아니라 "새 프로젝트를 시작하기 위한 reusable operating payload"다.

- clean starter payload는 generated runtime state, validation logs, browser artifacts, maintainer packet history를 싣지 않는다.
- `.harness/operating_state.sqlite`, `ACTIVE_CONTEXT.*`, `VALIDATION_REPORT.*`는 설치 후 생성되는 runtime output이다.
- root maintainer history, review evidence, walkthrough evidence, OPS/PLN packet history는 root-only이며 새 프로젝트 starter history로 복사하지 않는다.

repo-local `.harness/operating_state.sqlite`는 starter seed가 아니라 generated-only runtime state다. 새 프로젝트에서는 `INIT_STANDARD_HARNESS.cmd` 또는 `npm run harness:init`가 현재 repo 기준으로 새 sqlite state를 만든다.

`.agents/skills/*`는 active operational skill surface다. 모든 실행 가능한 skill body는 이 경로에 있고, `reference/skills-src/*`는 생성 원본으로만 유지된다.

Starter seed / generated state 경계는 `reference/runtime/STARTER_SEED_AND_GENERATED_STATE.md`가 정본이다. pre-init clean payload에서 `ACTIVE_CONTEXT.brief.md`는 starter seed read surface이며 live project truth가 아니다. 이 단계의 `starter_bootstrap_pending`은 예상 가능한 pre-init hold다. post-init project state는 `npm run harness:init` 이후 생성되는 runtime output으로 확인한다.

## Codex 지향 표면

이 starter는 product surface 기준으로 Codex App 지향성을 가진다.

- `harness:codex-start`는 starter/plugin/SSOT 상태를 짧게 점검한다.
- `harness:codex-ready`는 구현 시작 전에 hard gate를 읽기 좋게 보여 준다.
- `harness:codex-task`는 승인된 task brief를 생성해 구현 thread에 넘긴다.
- Codex Browser evidence는 canonical UI evidence intake 경로로 취급한다.

다만 Codex 명령은 approval authority를 대체하지 않는다. `codex-ready`는 readiness dashboard이지 implementation approval이나 closeout approval이 아니다.

## 이 README가 다루지 않는 것

이 문서는 "왜 이런 하네스인가"를 소개하는 문서다. 실제 설치 절차, smoke 명령, 첫 kickoff, packet 운영, 역할별 흐름은 아래 문서를 기준으로 본다.

1. `START_HERE.md` - 사람용 시작 정본
2. `reference/manuals/human/HARNESS_MANUAL.md` - 사람용 매뉴얼 canonical index
3. `reference/manuals/human/index.md` - 사람용 chapter index
4. `reference/manuals/human/commands.md` - 명령 중심 상세 매뉴얼
5. `reference/manuals/human/post-validation-coverage-map.md` - 실제 검증 이후 개선 명령 순서와 evidence 해석
6. `reference/manuals/human/starter-promotion.md` - 미래 product project에서 개선된 harness만 target clean starter candidate로 export하는 `harness:promote-starter` workflow
7. `reference/commands/COMMAND_TAXONOMY.md` - AI/maintainer용 명령 분류 정본
8. `reference/commands/COMPATIBILITY_COMMAND_POLICY.md` - AI/maintainer용 호환성 명령 정책
9. 필요한 경우 `reference/manuals/human/HARNESS_CONCEPTS.md`, `HOW_TO_RUN_A_PROJECT.md`, `HOW_TO_WRITE_PACKETS.md`

## Non-goals

이 하네스는 아래를 목표로 하지 않는다.

- 사람 승인 없이 AI가 연속 구현을 밀어붙이게 하는 것
- 모든 작업에 같은 무게의 절차를 강제하는 것
- raw chat/history를 정본으로 취급하는 것
- generated file을 사람이 직접 고쳐 운영 상태를 맞추게 하는 것
- harness validation을 product acceptance나 release approval로 오해하게 만드는 것

## 한 줄 요약

Standard Harness는 "사람이 계획과 승인 경계를 닫고, 하네스를 통한 AI가 구현·테스트·리뷰를 수행하며, Active Context와 evidence로 재진입과 closeout을 통제하는" 프로젝트 운영 starter payload다.

## README Traceability

아래 표는 이 README의 핵심 주장과, 그 주장을 실제로 뒷받침하는 구현 파일 / 테스트 / 운영 명령을 1:1로 대응시킨다.

| README 핵심 주장 | 구현 파일 | 테스트 | 운영 명령 |
|---|---|---|---|
| Context Window 한계 대응: `ACTIVE_CONTEXT`, routed SSOT, evidence digest 중심 lean read set | `AGENTS.md`, `.agents/runtime/DOC_ROUTE.json`, `.harness/runtime/state/active-context.js`, `.harness/runtime/state/v2-3-lean-manuals.js`, `.harness/runtime/state/v2-4-risk-adaptive.js` | `.harness/test/active-context.test.js`, `.harness/test/v2-3-lean-manuals.test.js`, `.harness/test/v2-4-risk-adaptive.test.js`, `.harness/test/template-health-docs.test.js` | `npm run harness:context`, `npm run harness:context-brief`, `npm run harness:doc-policy`, `npm run harness:context-meter` |
| 재진입 안정성: 세션이 끊겨도 `ACTIVE_CONTEXT`, handoff, validation report, packet 상태로 복원 | `.harness/runtime/state/active-context.js`, `.harness/runtime/state/context-repair.js`, `.harness/runtime/state/validation-report.js`, `.harness/runtime/state/transition-commands.js` | `.harness/test/active-context.test.js`, `.harness/test/context-repair.test.js`, `.harness/test/init-project.test.js`, `.harness/test/agent-routing.test.js` | `npm run harness:context`, `npm run harness:status`, `npm run harness:handoff`, `npm run harness:validation-report`, `npm run harness:sync-state` |
| 승인 경계 보존: conversational momentum만으로 구현/배포/파괴적 변경을 진행하지 않음 | `.agents/workflows/planner.md`, `.agents/workflows/developer.md`, `.agents/workflows/reviewer.md`, `.harness/runtime/state/packet-preflight.js`, `.harness/runtime/state/transition-commands.js`, `.harness/runtime/state/v2-5-gates.js` | `.harness/test/workflow-governance.test.js`, `.harness/test/packet-preflight.test.js`, `.harness/test/v2-7-gate-semantics.test.js`, `.harness/test/lane-classifier-gate.test.js` | `npm run harness:packet-preflight`, `npm run harness:transition`, `npm run harness:risk-gate`, `npm run harness:guard` |
| 범위 오염 방지: packet이 goal / scope / acceptance / verification을 닫음 | `reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md`, `.harness/runtime/state/transition-commands.js`, `.harness/runtime/state/packet-preflight.js` | `.harness/test/workflow-governance.test.js`, `.harness/test/packet-preflight.test.js`, `.harness/test/generated-state-docs.test.js` | `npm run harness:first-packet`, `npm run harness:packet-preflight`, `npm run harness:transition` |
| 검증 가능한 완료: 완료는 evidence와 closeout까지 포함한 상태 | `.harness/runtime/state/validation-report.js`, `.harness/runtime/state/browser-evidence.js`, `.harness/runtime/state/tdd-evidence.js`, `reference/artifacts/PACKET_EXIT_QUALITY_GATE.md` | `.harness/test/v2-evidence-gates.test.js`, `.harness/test/v2-8-browser-evidence.test.js`, `.harness/test/template-health-docs.test.js` | `npm run harness:validation-report`, `npm run browser:evidence:audit`, `npm run harness:evidence`, `npm run harness:packet-preflight -- --stage closeout` |
| Lean by default, strict where risk demands | `.harness/runtime/state/v2-4-risk-adaptive.js`, `.harness/runtime/state/v2-5-gates.js`, `.harness/runtime/state/risk-adaptive-gates.js`, `.harness/runtime/state/packet-preflight.js` | `.harness/test/v2-4-risk-adaptive.test.js`, `.harness/test/v2-5-risk-adaptive-gates.test.js`, `.harness/test/risk-classifier.test.js`, `.harness/test/lane-classifier-gate.test.js` | `npm run harness:lane`, `npm run harness:manual-route`, `npm run harness:risk-gate`, `npm run harness:packet-preflight` |
| Human plans, harnessed AI executes | `.agents/workflows/planner.md`, `.agents/workflows/developer.md`, `.agents/workflows/tester.md`, `.agents/workflows/reviewer.md`, `.agents/workflows/orchestrator.md`, `.harness/runtime/state/transition-commands.js` | `.harness/test/workflow-governance.test.js`, `.harness/test/agent-routing.test.js`, `.harness/test/codex-ready-dashboard.test.js` | `npm run harness:transition`, `npm run harness:brief`, `npm run harness:agent`, `npm run harness:orchestrate` |
| Context economy is a product feature | `AGENTS.md`, `.agents/runtime/CONTEXT_BUDGET.json`, `.harness/runtime/state/v2-3-lean-manuals.js`, `.harness/runtime/state/v2-4-risk-adaptive.js` | `.harness/test/agent-routing.test.js`, `.harness/test/v2-3-lean-manuals.test.js`, `.harness/test/v2-4-risk-adaptive.test.js` | `npm run harness:context-meter`, `npm run harness:context-prune`, `npm run harness:doc-policy`, `npm run harness:context-brief` |
| Friction is observed, recorded, and improved | `.harness/runtime/state/v2-3-lean-manuals.js`, `.harness/runtime/state/v2-p2-conductor.js`, `.agents/artifacts/PREVENTIVE_MEMORY.md`, `.agents/artifacts/SYSTEM_IMPROVEMENT_LEDGER.md` | `.harness/test/v2-p2-conductor.test.js`, `.harness/test/template-health-docs.test.js`, `.harness/test/retrospective-skill.test.js` | `npm run harness:friction-report`, `npm run harness:day-start-brief`, `npm run harness:day-wrap-up-brief`, `npm run harness:automation-candidates` |
| Compound Engineering and reusable learning | `.harness/runtime/state/compound-learning.js`, `.harness/runtime/state/learning-surface.js`, `.harness/runtime/state/v2-p2-conductor.js`, `.agents/skills/retrospective/SKILL.md` | `.harness/test/v2-evidence-gates.test.js`, `.harness/test/learning-surface.test.js`, `.harness/test/v2-p2-conductor.test.js`, `.harness/test/v2-2-hardening.test.js` | `npm run harness:learning`, `npm run harness:learn`, `npm run harness:learn-search`, `npm run harness:learning-staleness` |
| SSOT와 manual 분리 | `.agents/ssot/*`, `AGENTS.md`, `.harness/runtime/state/v2-3-lean-manuals.js`, `START_HERE.md`, `reference/manuals/human/HARNESS_MANUAL.md` | `.harness/test/v2-3-lean-manuals.test.js`, `.harness/test/template-health-docs.test.js` | `npm run harness:doc-policy`, `npm run harness:context-brief` |
| Packet 중심 운영 | `reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md`, `.harness/runtime/state/open-planner-packet.js`, `.harness/runtime/state/packet-preflight.js`, `.harness/runtime/state/transition-commands.js` | `.harness/test/packet-preflight.test.js`, `.harness/test/workflow-governance.test.js`, `.harness/test/generated-state-docs.test.js` | `npm run harness:first-packet`, `npm run harness:packet-preflight`, `npm run harness:transition` |
| Evidence-first closeout | `.harness/runtime/state/validation-report.js`, `.harness/runtime/state/browser-evidence.js`, `reference/artifacts/PACKET_EXIT_QUALITY_GATE.md`, `.agents/workflows/reviewer.md` | `.harness/test/v2-8-browser-evidence.test.js`, `.harness/test/v2-evidence-gates.test.js`, `.harness/test/workflow-governance.test.js` | `npm run harness:validation-report`, `npm run browser:evidence:intake`, `npm run browser:evidence:audit`, `npm run harness:packet-preflight -- --stage closeout` |
| Starter payload는 clean reusable operating payload다 | `.harness/runtime/state/payload-boundary.js`, `.harness/runtime/state/init-project.js`, `AGENTS.md` | `.harness/test/payload-boundary.test.js`, `.harness/test/init-project.test.js`, `.harness/test/template-health-docs.test.js`, `.harness/test/release-hardening.test.js` | `npm run harness:payload-boundary`, `npm run harness:init`, `npm run harness:doctor` |
| 미래 product project에서 개선된 harness만 다음 clean starter 후보로 재생성 | `.harness/runtime/state/promote-starter.js`, `.harness/runtime/state/promotion-boundary.js`, `reference/manuals/human/starter-promotion.md` | `.harness/test/promote-starter.test.js` | `npm run harness:promote-starter -- --to <new-clean-starter-path>` |
| Codex 지향 표면: `codex-start`, `codex-ready`, `codex-task`, browser evidence | `.harness/runtime/state/codex-ready-dashboard.js`, `.harness/runtime/state/dev05-cli.js`, `.harness/runtime/state/browser-evidence.js` | `.harness/test/codex-ready-dashboard.test.js`, `.harness/test/v2-7-gate-semantics.test.js`, `.harness/test/v2-8-browser-evidence.test.js` | `npm run harness:codex-start`, `npm run harness:codex-ready`, `npm run harness:codex-task`, `npm run browser:evidence:prompt` |
