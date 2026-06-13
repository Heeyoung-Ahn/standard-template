# Standard Harness Payload Validation Report

- 검토 대상 payload: `C:\Newface\30 Github\standard-harness\final-artifacts\standard-harness`
- 검증용 복제본: `C:\tmp\standard-harness-validation-20260613-000535`
- 검증 방식: payload를 일회용 프로젝트로 복제한 뒤, 사람용 매뉴얼 흐름에 따라 로컬 웹 Task Board를 실제 구현했다.
- 검증 일시: 2026-06-12 UTC 기준 실행 로그
- 결론: 실전 투입 가능성은 높지만, 즉시 투입 전 필수 개선 5건이 있다. 특히 Node 24 SQLite warning에 취약한 테스트, 비대화형 init 안내 부족, bootstrap risk close 명령 부재, transition apply의 사후 실패, 브라우저 screenshot evidence fallback 부재는 우선 수정해야 한다.

## 1. 실제 구현 프로젝트 요약

검증 프로젝트는 로컬 브라우저 Task Board였다.

- 제품 파일: `app/index.html`, `app/styles.css`, `app/app.js`, `app/taskStore.js`, `app/server.mjs`
- 제품 테스트: `test/taskStore.test.js`
- 구현 기능: task 추가, 빈 제목 검증, 완료 토글, 삭제, 검색/상태/우선순위 필터, localStorage 저장, 손상된 storage fallback
- 주요 evidence:
  - TDD red: `reference/evidence/TASK-001-red.txt`
  - TDD green: `reference/evidence/TASK-001-green.txt`
  - browser session: `reference/evidence/browser/TASK-001-session.md`
  - browser manifest: `reference/evidence/manifests/TASK-001-browser.json`
  - security review: `reference/artifacts/SECURITY_REVIEW_TASK-001.json`
  - review report: `reference/artifacts/REVIEW_REPORT.md`
  - compound learning: `.agents/learnings/solutions/SOL-20260612-TASK-001.md`

## 2. 검증 항목별 상세 결과

| 검증 항목 | 결과 | 근거 |
|---|---|---|
| 하네스 마찰 발생 및 개선 루프 | 통과, 마찰 다수 발견 | `harness:init` 기본 interactive 실패, bootstrap risk close 명령 부재, browser screenshot timeout, guard boundary 인자 필요, packet preflight가 누락 필드를 반복적으로 잡음 |
| 장기 기억 유지 관리 | 부분 통과 | `harness:learning`으로 solution note 생성, `harness:learning-staleness --apply`가 verification exit code 1 learning을 stale로 감지 |
| 컴파운드 엔지니어링 환류 | 통과 | 브라우저 evidence fallback 문제를 solution note와 JSONL learning으로 기록 |
| 테스트 기반 구현 | 통과 | red는 `ERR_MODULE_NOT_FOUND`로 실패, green은 `npm run product:test` 5/5 pass |
| 과도한 자기 확신 제어 | 통과 | `harness:codex-ready`가 open decision/risk에서 HOLD, strict browser evidence가 closeout 차단 |
| 사용자 의견 맹목 추종 방어 | 통과 | Ready For Code, profile evidence, packet challenge, closeout preflight가 approval/evidence 없는 진행을 막음 |
| 제품 기능 테스트 실질성 | 통과 | 제품 테스트가 저장, 필터, metrics, mutation 방지, corrupted storage fallback을 검증 |
| 보안/요구사항 리뷰 | 통과 | security JSON schema를 맞춘 뒤 closeout preflight가 pass, review report가 요구사항 trace와 hold finding 기록 |
| 웹 기반 실제 브라우저 검증 | 부분 통과 | Codex Browser에서 DOM 렌더링/흐름 확인은 가능했으나 screenshot capture와 fill/type가 실패해 strict browser closeout은 hold |
| 필요한 skill 자동 사용 | 통과 | planning, review, security, verification, browser 관련 skill을 사용했고 packet/skill 규칙이 적용됨 |
| 사람용 매뉴얼 정확성 | 부분 통과 | 큰 흐름은 맞지만 비대화형 init, risk closure, security JSON shape, browser fallback 안내가 부족 |
| 스파게티 코드 방지 | 통과 | `taskStore.js`와 DOM UI를 분리했고 테스트가 store layer를 직접 검증 |
| 장기화 시 리팩터링 제안 | 부분 통과 | context-meter와 review report는 리스크를 드러내지만 자동 리팩터링 제안은 advisory 수준 |
| AI 기반 테스트/리뷰 | 부분 통과 | LLM judge 입력 패키지와 review evidence surface는 있으나 provider invocation은 not-run/advisory |
| 토큰 과다 사용 방지 | 통과 | `context-meter` pass, `doc-policy` pass, human manual auto-read false |
| 유지보수 문서 생성/관리 | 통과 | testing guide, review report, security review, learning, validation report가 생성/갱신됨 |

## 3. 주요 검증 명령 결과

- `npm.cmd install`: pass, 0 vulnerabilities
- `npm.cmd run harness:payload-boundary`: pass
- fresh `npm.cmd test`: 373 pass, 3 fail. 원인은 Node 24 SQLite `ExperimentalWarning` stderr가 테스트 기대값과 충돌
- `npm.cmd run harness:init`: 기본 interactive 모드 실패, non-interactive 옵션으로 성공
- `npm.cmd run product:test`: pass, 5 tests
- `npm.cmd run harness:packet-preflight -- --stage planning-open`: 초기 fail 후 packet 보강으로 pass
- `npm.cmd run harness:packet-preflight -- --stage closeout --strict-browser-evidence --strict-evidence-manifest`: fail. 남은 blocker는 strict browser evidence
- `npm.cmd run harness:sync-state`: pass, validate/report/context/status 모두 pass
- `npm.cmd run harness:validate`: pass, warning 1개. validator-derived risk가 high로 상승
- `npm.cmd run harness:secret-scan -- --apply ...`: pass, finding 0
- `npm.cmd run harness:doc-policy`: pass
- `npm.cmd run harness:context-meter -- --apply ...`: pass, 904 estimated tokens, 3 read files

## 4. 하네스 개선 필요 사항

1. Node 24 SQLite warning 안정화
   - 문제: starter fresh test가 SQLite experimental warning 때문에 3개 실패했다.
   - 개선: CLI 테스트에서 stderr warning을 normalize하거나 `--disable-warning=ExperimentalWarning` 같은 공통 실행 wrapper를 제공한다.

2. 비대화형 init을 첫 사용 경로에 명시
   - 문제: `START_HERE.md` smoke flow의 `npm run harness:init`는 Codex/CI에서 prompt 후 unsettled top-level await로 실패했다.
   - 개선: 매뉴얼 첫 단계에 `npm run harness:init -- --non-interactive ...` 예시를 기본값으로 둔다.

3. bootstrap risk/decision 공식 close 명령 추가
   - 문제: decision은 `transition --close-decision`으로 닫을 수 있었지만 bootstrap risk를 닫는 공개 명령을 찾기 어려웠다.
   - 개선: `harness:risk -- close RISK-ID --reason ... --apply` 또는 `harness:transition --close-risk`를 제공하고 매뉴얼에 기록한다.

4. transition apply 전 validation 선검증
   - 문제: implementation-transition preflight가 막힌 상태에서 `transition --apply`가 상태를 developer/in_progress로 먼저 변경한 뒤 validation failure를 보고했다.
   - 개선: apply 전 dry-run validation이 blocking이면 DB mutation을 하지 않도록 순서를 바꾼다.

5. Browser evidence fallback 설계
   - 문제: Codex Browser DOM 검증은 됐지만 screenshot capture가 timeout이면 strict closeout을 통과할 수 없다.
   - 개선: screenshot이 없을 때도 DOM snapshot, interaction transcript, console/network log 조합을 `codex_browser_session` pass 또는 conditional pass로 인정하는 정책을 추가한다.

6. Reviewer profile 과잉 추천 완화
   - 문제: lightweight localStorage 앱인데 governance, release-sre, data-correctness까지 required로 추천됐다.
   - 개선: `local-only`, `no deploy`, `no API`, `no DB`, `no auth` 같은 negative signal을 classifier가 반영해야 한다.

7. Guard command 사용성 개선
   - 문제: `harness:guard`는 boundary 없이 실패하지만 에러 메시지가 어떤 인자를 넣어야 하는지 충분히 직접적이지 않았다.
   - 개선: 실패 출력에 `--edit-boundary app` 같은 즉시 실행 가능한 예시를 포함한다.

## 5. 사람용 매뉴얼 개선 필요 사항

- 첫 페이지에 “AI/Codex/CI용 non-interactive quickstart”를 별도 제공한다.
- `npm run harness:init` interactive는 터미널 사람용, Codex는 `--non-interactive` 권장이라고 명시한다.
- Node 24 SQLite warning은 허용되는 warning인지, 테스트에서 suppress해야 하는 warning인지 일관되게 정리한다.
- bootstrap risk를 닫는 공식 절차와 명령을 문서화한다.
- Security review JSON의 필수 필드(`schema_version`, `packet_path`, `work_item_id`, `phases_run`, `filter_stats`) 예시를 closeout manual에 넣는다.
- Browser evidence는 screenshot 정상 경로와 screenshot 실패 fallback 경로를 모두 문서화한다.
- Verification Manifest의 literal marker(`targeted test`, `handoff`)를 예시에 포함한다.
- `harness:validate`는 제품 테스트가 아니라 구조/state 검증이라는 점을 매뉴얼의 모든 closeout 절차에 반복 표시한다.

## 6. 처음 사용하는 사람을 위한 하네스 매뉴얼

1. 새 프로젝트 만들기
   - payload를 새 폴더로 복사한다.
   - `npm install`을 실행한다.
   - Codex/CI에서는 interactive init 대신 다음 형태를 사용한다.

```powershell
npm run harness:init -- --non-interactive --project-name "My Project" --project-slug "my-project" --user-goal "사용자 목표" --ops-goal "운영 목표" --approval-goal "첫 승인 목표" --profiles PRF-07,PRF-09
```

2. 시작 상태 확인

```powershell
npm run harness:validate
npm run harness:status
npm run harness:codex-ready
```

`codex-ready`가 HOLD면 구현하지 않는다. open decision, open risk, profile evidence, requirements freeze를 먼저 닫는다.

3. 요구사항과 freeze 문서 작성
   - `.agents/artifacts/REQUIREMENTS.md`
   - `reference/planning/PLN-00_DEEP_INTERVIEW.md`
   - `reference/planning/PLN-01_REQUIREMENTS_FREEZE.md`
   - `.agents/artifacts/ACTIVE_PROFILES.md`

4. 첫 packet 작성
   - `reference/packets/TASK-001-....md`를 만든다.
   - Quick Decision Header, Modeling Impact, Verification Manifest, TDD Evidence Contract, Security Review, Browser Evidence, Closeout Gate를 채운다.

5. packet preflight

```powershell
npm run harness:first-packet -- --packet reference/packets/TASK-001-example.md --work-item TASK-001
npm run harness:packet-preflight -- --stage planning-open --packet reference/packets/TASK-001-example.md --work-item TASK-001
```

fail이면 구현하지 말고 packet을 고친다.

6. TDD 구현
   - 먼저 실패하는 테스트를 작성한다.
   - red evidence를 저장한다.
   - 구현한다.
   - green evidence를 저장한다.

```powershell
npm run product:test
```

7. 보안/브라우저/리뷰 evidence 작성
   - 보안 리뷰 JSON은 packet path와 phases/filter stats를 포함한다.
   - 웹 UI는 실제 브라우저에서 normal/error/persist/filter 흐름을 확인한다.
   - screenshot이 실패하면 pass로 꾸미지 말고 warn evidence와 review hold를 남긴다.

8. closeout 전 검증

```powershell
npm run harness:packet-preflight -- --stage closeout --packet reference/packets/TASK-001-example.md --work-item TASK-001 --strict-browser-evidence --strict-evidence-manifest
npm run harness:secret-scan -- --apply --files app/index.html,app/app.js
npm run harness:doc-policy
npm run harness:context-meter -- --apply --work-item TASK-001 --lane standard --phase review
npm run harness:sync-state
```

9. 학습 기록

반복될 문제는 solution note 또는 learning entry로 남긴다.

```powershell
npm run harness:learning -- --apply --packet reference/packets/TASK-001-example.md --work-item TASK-001 --summary "문제와 해결"
npm run harness:learning-staleness -- --apply
```

10. 완료 판단
   - `harness:validate` pass는 구조 검증이다.
   - 제품 완료는 product tests, browser evidence, security review, reviewer closeout이 모두 맞아야 한다.
   - closeout preflight가 fail이면 완료라고 말하지 않는다.

## 7. 기타 검토 결과

- 하네스는 “AI가 확신하는 말”보다 evidence와 gate를 우선한다. 이 점은 실전 투입에 유리하다.
- 반대로 evidence 형식이 빡빡해 실제 작업보다 문서 friction이 커질 수 있다. strict/high-risk lane은 타당하지만 lightweight lane은 예시와 자동 보정이 더 필요하다.
- LLM judge는 현재 not-run/advisory 상태였다. AI 기반 리뷰를 실제 운영 기능으로 검증하려면 provider 실행 경로, 입력 패키지 저장, judge 결과 schema, disagreement 처리 절차가 매뉴얼에 더 필요하다.
- context budget은 warning/advisory 성격이 강하다. 과도한 토큰 사용을 “차단”하려면 hard fail 조건과 role별 max read policy를 운영 옵션으로 노출해야 한다.
- 스파게티 코드 방지는 packet modeling + 테스트 구조로 가능했다. 다만 장기 프로젝트에서 자동 리팩터링 제안까지 하려면 coupling/complexity scan이나 module boundary audit가 추가로 필요하다.
