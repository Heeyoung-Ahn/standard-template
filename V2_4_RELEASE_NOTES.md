---
doc_id: V2_4_RELEASE_NOTES
audience: human
authority: release-note
language: ko
llm_read_policy: never_auto_read
default_context: false
---
# Standard Harness v2.4 Release Notes

V2.4는 V2.3의 Lean Conductor 방향을 유지하면서 최신 AI-assisted 개발 리스크를 줄이기 위한 Risk-Adaptive 버전입니다.

## 핵심 변경

- `harness:v24` 런타임 추가: risk overlay 기반으로 필요한 게이트만 붙입니다.
- Reproduction / Abstention Gate 추가: 재현되지 않았거나 이미 해결된 이슈에서 불필요한 코드 변경을 막습니다.
- Dependency Intake Gate 추가: 신규 패키지, lockfile, CI/CD, Docker 변경을 공급망 표면으로 분류합니다.
- Context Budget v2 추가: lane별 target token과 max document를 낮추고 duplicate read를 경고합니다.
- Evidence Quality Gate 추가: RED/GREEN, mock-heavy, integration coverage, exit code evidence를 점검합니다.
- Secret Scan, Untrusted Content Scan, Guard/Freeze Mode 추가: 토큰·credential 노출, prompt injection, destructive command 위험을 차단합니다.
- Adapter Manifest 추가: Claude/Codex/OpenCode/Gemini/Kiro 등 host별 managed artifact 경계를 기록합니다.
- Task Brief / Review Queue 추가: subagent-style implementer, spec reviewer, quality reviewer 흐름을 800~1200 token 내 brief로 생성합니다.

## 핵심 명령

```bash
npm run harness:v24
npm run harness:repro-check -- --issue-status confirmed --code-change-required yes
npm run harness:abstain -- --issue-status not-reproducible --code-change-required no --repro-command "npm test" --observed "no failure" --rationale "issue not reproducible" --apply
npm run harness:dependency-intake -- --files package.json,package-lock.json --registry-verified offline-exempt --lockfile-reviewed yes
npm run harness:context-meter
npm run harness:evidence-quality -- --mode behavior --red-observed yes --green-command "npm test" --exit-code 0
npm run harness:secret-scan -- --files .env
npm run harness:untrusted-scan -- --trust-label untrusted-external --text "..."
npm run harness:guard -- --edit-boundary .harness --command "npm test" --apply
npm run harness:task-brief -- --task PKT-01 --files src/app.js --apply
```

## 설계 원칙

- No-op is success when evidence proves no code change is required.
- Evidence over verbosity.
- Dependency, plugin, CI/CD, browser, and token surfaces are security surfaces.
- Strict only when risk requires it; otherwise keep the lane lean.

## 호환성

- 기존 v2.3 명령은 유지됩니다.
- v2.4는 신규 `v24` command namespace로 추가되어 점진 도입할 수 있습니다.
- 기본 Node engine 요구사항은 기존과 동일하게 Node 24+입니다.


## V2.4.1 patch

- Adjusted micro/docs-only context budgets to match the protected minimal read set.
- Protected `ACTIVE_CONTEXT.brief.md`, `DOC_ROUTE.json`, and `AI_OPERATING_CONTRACT.md` from context pruning.
- Tightened Abstention/Repro Gate: unknown code-change need blocks implementation, and `abstain --apply` now requires explicit evidence fields.
- Aligned risk-adaptive packet output with user-supplied reproduction gate values.
- Expanded guard command coverage for PowerShell, cloud delete, force push, and database destructive commands.
- Secret scan now reuses the V2.2 redaction engine and fails closed on over-large scan inputs.
- Updated dependency-intake examples to include explicit lockfile review.
- Removed dated generated context-meter sample reports from the starter.
- Clarified that V2.4 default CLI outputs are artifact-first and do not create SQLite state unless a future explicit state-recording option is added.
