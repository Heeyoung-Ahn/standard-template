---
doc_id: V2_3_RELEASE_NOTES
audience: human
authority: release-note
language: ko
llm_read_policy: never_auto_read
default_context: false
---
# Standard Harness v2.3 Release Notes

V2.3는 V2.2의 evidence hardening을 유지하면서 토큰 소모와 하네스 마찰을 줄이는 Lean Conductor 버전입니다.

## 핵심 변경

- AI SSOT와 사람용 매뉴얼 분리
- 사람용 매뉴얼은 한국어 중심, 충분한 설명으로 재구성
- AI SSOT, reference, evidence 문서는 영어·간결 원칙 적용
- LLM이 사람용 장문 매뉴얼을 자동 참조하지 않도록 `DOC_ROUTE.json`과 read policy 도입
- lane 기반 packet template 추가
- `harness:v23` 명령 추가
- `ACTIVE_CONTEXT.brief.md` 기본화
- friction report와 manual-route 기능 추가

## 원칙

Strict where risk demands. Lean by default. Human manuals for humans. SSOT for agents.

## V2.3 manual alignment patch

- Root `START_HERE.md` is the canonical human start document.
- There is no separate `reference/manuals/human/START_HERE.md`.
- The canonical human full manual is `reference/manuals/human/HARNESS_MANUAL.md`.
- The legacy `reference/manuals/HARNESS_MANUAL.md` path was removed; active code, tests, docs, and generated references point to the canonical human manual path.
- AI runtime authority remains `.agents/ssot/*`; human manuals remain `llm_read_policy: never_auto_read`.
