---
doc_id: V2_4_IMPLEMENTATION_REPORT
audience: human
authority: release-evidence
language: ko
llm_read_policy: never_auto_read
default_context: false
---
# Standard Harness v2.4.1 Implementation Report

## 구현 범위

- 신규 런타임: `.harness/runtime/state/v2-4-risk-adaptive.js`
- CLI 통합: `.harness/runtime/state/dev05-cli.js`의 `v24` namespace
- 신규 npm scripts: `harness:v24`, `harness:repro-check`, `harness:dependency-intake`, `harness:context-meter`, `harness:evidence-quality`, `harness:secret-scan`, `harness:untrusted-scan`, `harness:guard`, `harness:task-brief` 등
- 신규 SSOT: Abstention, Supply Chain, Context Economy, Untrusted Content, Guard Mode rules
- SQLite schema v4: abstention, dependency intake, context usage, evidence quality, secret scan, untrusted content evidence tables 추가
- 신규 tests: v2.4 risk-adaptive runtime coverage, v2.4.1 hardening regression coverage, v2.4 operating-state evidence table coverage
- 신규 release note: `V2_4_RELEASE_NOTES.md`

## 구현된 v2.4 기능

| 기능 | 상태 | 주요 명령 |
|---|---|---|
| Risk overlay classifier | 구현 | `npm run harness:v24 -- lane` |
| Reproduction / Abstention Gate | 구현 | `npm run harness:repro-check`, `npm run harness:abstain` |
| Dependency Intake Gate | 구현 | `npm run harness:dependency-intake` |
| Context Budget v2 / Context Meter | 구현 | `npm run harness:context-meter`, `npm run harness:context-prune` |
| Evidence Quality Gate | 구현 | `npm run harness:evidence-quality` |
| Secret Scan | 구현 | `npm run harness:secret-scan` |
| Untrusted Content Scan | 구현 | `npm run harness:untrusted-scan` |
| Guard / Freeze Mode | 구현 | `npm run harness:guard`, `npm run harness:freeze` |
| Adapter Manifest | 구현 | `npm run harness:v24 -- adapter-manifest --apply` |
| Task Brief / Review Queue | 구현 | `npm run harness:task-brief`, `npm run harness:review-queue` |

## 검증 결과

검증 환경은 Node `v22.16.0`이며, 이 환경에서는 `node:sqlite`가 experimental warning을 출력합니다. 패키지 engine은 기존과 같이 Node 24+를 요구하므로 `npm test`의 pretest는 Node 24 미만에서 실패하도록 유지됩니다.

직접 실행한 테스트:

```bash
node --test .harness/test/*.test.js
```

결과:

```text
1..270
# tests 270
# suites 0
# pass 270
# fail 0
# cancelled 0
# skipped 0
# todo 0
```

추가 smoke:

```bash
node .harness/runtime/state/dev05-cli.js v24 policy-audit
npm run harness:v24 -- lane --files package.json,src/components/Button.tsx
npm run harness:context-meter
```

결과: v2.4 policy audit pass, dependency/browser overlay classification pass, default context-meter pass, micro/docs-only report pass, protected read-set prune pass, abstain --apply fail-closed pass.


## V2.4.1 보완

- micro/docs-only lane의 기본 read budget 충돌을 수정했습니다.
- context-prune이 protected read set을 제거하지 못하도록 보강했습니다.
- reproduction/abstention gate를 fail-closed로 조정했습니다.
- packet 생성 시 Reproduction Gate가 CLI 입력값을 정확히 반영하도록 수정했습니다.
- secret scan은 V2.2 redaction engine을 재사용하며 큰 입력은 fail-closed로 처리합니다.
- guard/freeze destructive command coverage에 Windows PowerShell, force push, cloud delete, DB destructive commands를 추가했습니다.
- `validation-report`에 V2.4 risk-adaptive summary를 추가해 기존 운영 루프에서도 현재 route/budget/overlay 상태를 볼 수 있게 했습니다.
