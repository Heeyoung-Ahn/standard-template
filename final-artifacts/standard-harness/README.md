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

먼저 새 터미널에서 로컬 Node/npm을 확인한다.

```bash
node --version
npm --version
```

Windows 로컬 프로젝트라면 Node.js 다운로드 화면에서 `using Docker`를 고른 명령은 컨테이너용이다. Docker 안에서 개발할 계획이 아니라면 Windows installer 또는 nvm-windows 방식으로 Node.js 24 이상을 설치한다.

```bash
npm install
npm run harness:payload-boundary
npm test
npm run harness:validate
npm run harness:status
npm run harness:context
```

이 명령들은 reusable starter payload boundary, harness structural/state 상태와 starter consistency를 확인한다. product/feature verification pass는 별도 Tester/Reviewer evidence로 닫는다.

## Starter identity

- `npm run harness:codex-start`, `npm run harness:codex-ready`, and `npm run harness:codex-task` cover the Codex App quick start path.
- Init profile values use short IDs only: `PRF-10`, `PRF-9`, or comma-separated forms such as `PRF-10,PRF-9`. Profile filenames such as `PRF-10_BI_ANALYTICS_PLATFORM_PROFILE` are references, not CLI input values.
- Legacy diagnostic commands remain available for compatibility.
- Quick gate output is a focused precheck; packet-aware final decisions use `npm run harness:packet-preflight`.
- `harness:payload-boundary` is a clean reusable payload packaging check. Post-init runtime files belong to initialized projects, not release payloads.
- Browser smoke and HTTP smoke are separate evidence classes. If the agent fails to run the Codex Browser workflow, report `not_run_agent_error` instead of claiming the browser tool or product failed.
- Maintainer release notes are root repository artifacts and are intentionally not packaged into a clean starter payload.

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


## Codex 5-Minute Happy Path

This starter is Codex App-oriented at the product surface.

1. Run `npm run harness:codex-start` to confirm plugin, SSOT, and starter state.
2. Run `npm run harness:codex-ready` before implementation handoff. Treat `HOLD` as a stop condition.
3. After a packet is approved, run `npm run harness:codex-task -- --task <id> --apply` to create a Codex task brief.
4. Implement only inside the approved task brief boundary.
5. Before completion, run required evidence, reviewer, and readiness checks again.

Legacy `harness:v23`, `harness:v24`, `harness:v25`, `harness:v26`, and `harness:p2` commands remain available for diagnostics and compatibility, but new users should start with the `harness:codex-*` commands.

---

## Clean starter note

This package is a Standard Harness starter payload. It should remain free of product implementation files, project fixtures, generated SQLite state, validation run logs, active packet evidence manifests, browser screenshots, traces, and synthetic evidence.

Codex Browser evidence uses the canonical Codex-based intake path. Playwright is optional as a CI/headless fallback.

```bash
npm run browser:evidence:prompt -- --apply --packet <packet-path> --work-item <work-item-id> --base-url <app-url>
npm run browser:evidence:intake -- --apply --packet <packet-path> --work-item <work-item-id> --status pass --screenshot <png-paths> --observed-result "<observed result>" --scenario-result "<SCENARIO-ID>=pass:<observed behavior>" --console-errors none --network-errors none --output reference/evidence/manifests/<work-item-id>-browser.json
npm run browser:evidence:audit -- --packet <packet-path> --work-item <work-item-id> --strict
npm run harness:packet-preflight -- --stage closeout --packet <packet-path> --work-item <work-item-id> --strict-evidence-manifest --strict-browser-evidence
npm run docs:commands:check
```

Static HTTP/API smoke evidence is supporting evidence only; it is not sufficient for strict UI closeout.
