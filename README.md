# Standard Harness Starter

이 문서는 `standard-template/` source에서 읽을 때도, 설치된 새 프로젝트 루트에서 읽을 때도 같은 내용으로 이해되게 작성한다.

- maintainer repo에서는 이 폴더가 실제 배포 payload source다.
- 설치된 프로젝트에서는 이 파일이 repo root의 `README.md`가 된다.
- 수동 설치를 해도 이 문서와 같은 파일들이 새 프로젝트 레포 루트로 들어간다.

## 처음 보는 사람은 이것만 본다

읽는 순서는 아래로 고정한다.

1. `START_HERE.md` - 사람용 시작 정본
2. `reference/manuals/human/HARNESS_MANUAL.md` - 사람용 전체 매뉴얼
3. 필요한 경우 `reference/manuals/human/HARNESS_CONCEPTS.md`, `HOW_TO_RUN_A_PROJECT.md`, `HOW_TO_WRITE_PACKETS.md`

`README.md`는 저장소 개요이고, `START_HERE.md`는 사람용 시작 정본이다.
AI가 준수해야 하는 정본은 `.agents/ssot/*`이며, 사람용 장문 매뉴얼은 LLM 자동 참조 대상이 아니다.
최초 kickoff부터 매 작업 packet 운영, Tester/Reviewer closeout, deployment/cutover handoff까지의 전체 프로젝트 흐름은 `reference/manuals/human/HARNESS_MANUAL.md`를 사람용 primary guide로 본다.

## 기본 smoke 명령

```bash
npm install
npm test
npm run harness:validate
npm run harness:status
npm run harness:context
```

이 명령들은 harness structural/state 상태와 starter consistency를 확인한다. product/feature verification pass는 별도 Tester/Reviewer evidence로 닫는다.


## V2.4 Risk-Adaptive 명령

V2.4는 V2.3의 lean routing을 유지하면서 risk overlay를 붙여 필요한 게이트만 실행한다. 기본 흐름은 `harness:v24`이고, 특수 표면은 아래 명령으로 evidence digest를 만든다.

```bash
npm run harness:v24
npm run harness:repro-check
npm run harness:dependency-intake
npm run harness:context-meter
npm run harness:evidence-quality
npm run harness:secret-scan
npm run harness:untrusted-scan
npm run harness:guard
npm run harness:task-brief
```

상세 변경은 `V2_4_RELEASE_NOTES.md`를 본다. 사람용 문서이므로 LLM 기본 read set에는 포함하지 않는다.

## 이 starter에 남기는 것

- `AGENTS.md`
- `.agents/*`
- `.harness/runtime/*`
- `.harness/test/*`
- `reference/*` 중 starter가 실제로 쓰는 reusable 자료
- `README.md`
- `START_HERE.md`
- `reference/manuals/human/HARNESS_MANUAL.md`
- `INIT_STANDARD_HARNESS.cmd`
- `package.json`

## 이 starter에 두지 않는 것

- maintainer repo 전용 generated runtime output
- generated runtime reports such as `.agents/runtime/reports/*`, `.agents/runtime/recovery-reports/*`, `.agents/runtime/agent-traces/*`
- prebuilt `VALIDATION_REPORT.*`
- prebuilt `ACTIVE_CONTEXT.*`
- `.agents/runtime/health_snapshot.json`
- `.agents/runtime/team.json`
- repo-local `.harness/operating_state.sqlite`
- pre-seeded `reference/artifacts/DECISION_LOG.md`, `HANDOFF_ARCHIVE.md`, `REVIEW_REPORT.md`, `WALKTHROUGH.md`
- pre-seeded `reference/artifacts/daily/*`
- closed maintainer packets such as `OPS-33` and `OPS-34`
- empty `reference/legacy`, `reference/mockups`, `reference/reports` placeholder
- release 중간산출물

repo-local `.harness/operating_state.sqlite`는 starter seed가 아니라 generated-only runtime state다. 새 프로젝트에서는 `INIT_STANDARD_HARNESS.cmd` 또는 `npm run harness:init`가 현재 repo 기준으로 새 sqlite state를 만든다.

`.agents/skills/*`는 active operational skill surface로 남기고, `reference/skills/*`는 optional reference library로 유지한다. 현재 baseline에서는 optional skill deletion/consolidation을 하지 않는다.

## V2.5 Risk-Adaptive Gate Integration

V2.5 keeps V2.4's risk-adaptive overlay model, but required overlays are no longer only auxiliary CLI checks. `packet-preflight`, `transition`, and `validation-report` now surface or enforce the integrated V2.5 gate engine.

Common checks:

```bash
npm run harness:risk-gate -- --packet reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md --stage implementation-transition
npm run harness:packet-preflight -- --packet reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md --stage implementation-transition
npm run harness:validation-report
```

Standalone `v24` commands remain available for creating digest evidence. V2.5 is the boundary integration layer.
