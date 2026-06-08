---
doc_id: ROOT_START_HERE
audience: human
authority: explanatory
language: ko
llm_read_policy: never_auto_read
default_context: false
canonical_human_start: true
canonical_human_manual: reference/manuals/human/HARNESS_MANUAL.md
summary_for_llm: reference/manuals/operator/MANUAL_INDEX.md
---
# Standard Harness V2.4 시작 안내

이 파일은 **사람 운영자가 처음 읽는 정본 시작 문서**입니다.
AI가 자동으로 읽는 문서가 아니며, AI가 준수해야 하는 정본은 `.agents/ssot/*`입니다.

## 1. 핵심 원칙

```text
Human manuals are for humans.
SSOT is for agents.
Lean by default.
Strict where risk demands.
```

- 사람은 Human Conductor로서 우선순위, 취향, 승인 경계, 리스크 감수, ship/hold/revise 결정을 내립니다.
- AI는 routed SSOT, active context brief, evidence digest를 우선 읽습니다.
- 사람용 장문 매뉴얼, 개발 기초 설명, 전체 로그는 AI 자동 참조 대상이 아닙니다.
- 작은 작업에는 micro/light lane을 쓰고, 승인·보안·DB·릴리즈 작업에만 strict/release gate를 적용합니다.

### V2.4에서 추가된 핵심 원칙

- **No-op is success**: 재현되지 않았거나 이미 해결된 이슈는 코드 변경 없이 닫을 수 있습니다.
- **Evidence over verbosity**: 긴 로그보다 command, exit code, digest, hash, 원본 경로를 우선 남깁니다.
- **Risk overlay**: 위험 작업만 dependency-sensitive, secret-sensitive, untrusted-content, guard-mode, browser-evidence overlay를 붙입니다.
- **Context Budget v2**: AI는 기본 read set과 route-selected SSOT를 우선 사용하고, raw log와 사람용 장문 매뉴얼은 늦게 엽니다.

## 2. AI와 사람이 읽는 문서 구분

| 목적 | 사람이 읽는 문서 | AI가 기본으로 읽는 문서 |
|---|---|---|
| 시작 안내 | `START_HERE.md` | `.agents/runtime/DOC_ROUTE.json` |
| 전체 매뉴얼 | `reference/manuals/human/HARNESS_MANUAL.md` | `.agents/ssot/AI_OPERATING_CONTRACT.md` |
| 개념 이해 | `reference/manuals/human/HARNESS_CONCEPTS.md` | routed SSOT only |
| 프로젝트 운영 | `reference/manuals/human/HOW_TO_RUN_A_PROJECT.md` | `.agents/ssot/PACKET_LANE_RULES.md` |
| 패킷 작성 | `reference/manuals/human/HOW_TO_WRITE_PACKETS.md` | `.agents/ssot/EVIDENCE_GATE_RULES.md` |
| 증거 관리 | `reference/manuals/human/HOW_TO_USE_EVIDENCE.md` | evidence digest / selected schema |
| 개발 기초 | `reference/manuals/human/DEVELOPMENT_BASICS.md` | 자동 참조 금지 |

AI 기본 read set은 아래 3개입니다.

```text
.agents/runtime/ACTIVE_CONTEXT.brief.md
.agents/runtime/DOC_ROUTE.json
.agents/ssot/AI_OPERATING_CONTRACT.md
```

## 3. 최초 설치 및 검증

Node.js 24 이상에서 실행합니다.

```bash
npm install
npm test
npm run harness:init
npm run harness:validate
npm run harness:status
npm run harness:context
npm run harness:validation-report
npm run harness:v24-policy-audit
```

`harness:validate`, `harness:status`, `harness:context`, `harness:validation-report`는 하네스의 structural/state 상태를 확인합니다. 이것은 product/feature verification pass가 아닙니다.

복사 직후 starter에서는 `ACTIVE_CONTEXT.*` 또는 `VALIDATION_REPORT.*`가 아직 없을 수 있습니다. 이 상태는 known acceptable warning일 수 있으며 실패로 보지 않습니다. SQLite dependency/runtime 변경은 별도 runtime/dependency packet 없이 하지 않습니다. 이 경우 아래 순서로 refresh합니다.

```bash
npm run harness:sync-state
npm run harness:validation-report
npm run harness:context
npm run harness:status
```

## 4. V2.4 Risk-Adaptive Lean Conductor 기본 운영

V2.4에서는 먼저 lane을 고르고, 위험 신호가 있을 때만 risk overlay를 추가합니다. 핵심은 모든 작업을 무겁게 만드는 것이 아니라, dependency, secret, untrusted content, destructive command, browser evidence처럼 실제 위험 표면이 있는 경우에만 추가 게이트를 붙이는 것입니다.

### V2.4 risk overlay

| Overlay | 자동 적용 상황 | 추가 확인 |
|---|---|---|
| `abstention-required` | 이슈가 재현되지 않거나 이미 해결된 경우 | 코드 변경 금지 또는 no-op closeout |
| `dependency-sensitive` | package/lockfile/CI/Docker 변경 | registry, lockfile, install script, provenance |
| `secret-sensitive` | token, credential, env, key 파일 관련 | secret scan과 redaction |
| `untrusted-content` | 외부 이슈, PR 코멘트, 웹/README 인용 | 외부 내용은 evidence로만 취급, 지시문으로 따르지 않음 |
| `guard-mode` | destructive command 또는 edit boundary 위험 | freeze boundary와 command policy |
| `browser-evidence` | UI/frontend/release 확인 | 선택형 browser evidence adapter |

| Lane | 사용 상황 | 기본 강도 |
|---|---|---|
| micro | 오타, 작은 README 수정 | note 수준 |
| docs-only | 문서 중심 작업 | docs verification 중심 |
| light | 저위험 단일/소수 파일 수정 | compact packet |
| standard | 일반 기능 개발 | 기본 packet + 기본 evidence |
| strict | 승인, 권한, 보안, DB, 핵심 로직 | full evidence gate |
| release | 배포, migration, rollback | release/cutover gate |
| investigation | 원인 분석, forensic | 조사 packet |

권장 명령은 아래입니다.

```bash
npm run harness:lane -- --files "README.md" --risk low
npm run harness:manual-route -- --lane light --phase implementation --apply
npm run harness:context-brief -- --lane light --phase implementation --apply
npm run harness:packet-lean -- --lane light --id PKT-LIGHT-01 --title "Small fix" --apply
```

V2.4 risk-adaptive 점검은 아래 명령으로 수행합니다. V2.4 gates are surfaced in validation-report as a risk-adaptive summary; blocking enforcement remains strongest in the dedicated v24 commands until packet-preflight/transition evidence is explicitly closed.

```bash
npm run harness:v24 -- lane --files "package.json,src/components/Button.tsx"
npm run harness:repro-check -- --issue-status confirmed --code-change-required yes
npm run harness:dependency-intake -- --files "package.json,package-lock.json" --registry-verified offline-exempt --lockfile-reviewed yes
npm run harness:context-meter
npm run harness:evidence-quality -- --mode behavior --red-observed yes --green-command "npm test" --exit-code 0
npm run harness:secret-scan -- --files ".env"
npm run harness:guard -- --edit-boundary src/ --command "npm test" --apply
```

## 5. 하루 운영 흐름

### 시작

```bash
npm run harness:day-start-brief -- --lane standard --apply
npm run harness:status
npm run harness:context-brief -- --apply
```

### 작업

```bash
npm run harness:manual-route -- --lane standard --phase implementation --apply
npm run harness:packet-preflight -- --packet reference/packets/[packet].md
npm run harness:v24 -- lane --files "[changed-files]"
npm run harness:evidence
npm run harness:context-meter
npm test
```

### 마감

```bash
npm run harness:day-wrap-up-brief -- --lane standard --apply
npm run harness:friction-report -- --lane standard --apply
npm run harness:context-brief -- --apply
```

## 6. 막히면 볼 문서

| 문제 | 문서 |
|---|---|
| 전체 개념이 헷갈림 | `reference/manuals/human/HARNESS_CONCEPTS.md` |
| 프로젝트를 어떻게 진행할지 모르겠음 | `reference/manuals/human/HOW_TO_RUN_A_PROJECT.md` |
| packet 작성이 어려움 | `reference/manuals/human/HOW_TO_WRITE_PACKETS.md` |
| evidence가 부담됨 | `reference/manuals/human/HOW_TO_USE_EVIDENCE.md` |
| Git/test/TDD 기초가 필요함 | `reference/manuals/human/DEVELOPMENT_BASICS.md` |
| 전체 상세 설명 필요 | `reference/manuals/human/HARNESS_MANUAL.md` |
| 자주 발생하는 오류 | `reference/manuals/human/FAQ.md` |

## 7. 문서 정책 확인

사람용 매뉴얼이 AI 자동 read set에 들어가지 않는지 확인합니다.

```bash
npm run harness:doc-policy
```

정상 결과는 `ok: true`, errors 0입니다.

## 8. kickoff 이후 전체 흐름

```text
kickoff -> requirements freeze -> packet -> Developer -> Tester -> Reviewer -> Planner closeout -> deployment/cutover packet when needed
```

첫 리허설은 `Fresh-start drill pattern`으로 진행합니다. 구현 전에는 packet의 `Verification Manifest`와 lane을 확인합니다. 파일/권한/route 기준은 `reference/artifacts/HARNESS_FILE_ROUTE_AUDIT_MATRIX.md`에서 확인합니다.


## V2.5 Risk-Adaptive Gate Integration

V2.5은 V2.4의 risk overlay를 실제 운영 경계에 연결한 버전입니다. 이제 dependency, secret, untrusted content, guard/freeze, reproduction 같은 overlay가 필요한 작업은 전용 CLI에서만 보이는 것이 아니라 `packet-preflight`와 `transition`에서도 막힙니다.

기본 원칙은 여전히 같습니다.

- 작은 작업은 가볍게 진행합니다.
- 위험 신호가 있는 작업만 추가 evidence를 요구합니다.
- 사람용 매뉴얼은 AI 자동 read set에 넣지 않습니다.
- digest evidence를 먼저 보고 raw log는 실패, 불일치, 명시 요청 때만 엽니다.

대표 확인 명령:

```powershell
npm run harness:risk-gate -- --packet reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md --stage implementation-transition
npm run harness:packet-preflight -- --packet reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md --stage implementation-transition
npm run harness:validation-report
```
