---
doc_id: OPERATOR_QUICKSTART
audience: human
authority: explanatory
language: ko
llm_read_policy: never_auto_read
default_context: false
---
# 운영자 Quickstart

1. `npm test`로 하네스 자체 상태를 확인합니다.
2. `harness:v23 lane`으로 작업 lane을 고릅니다.
3. `harness:v23 manual-route --apply`로 AI read set을 갱신합니다.
4. `harness:v23 context-brief --apply`로 최소 context를 만듭니다.
5. lane에 맞는 packet 또는 note를 작성합니다.
6. 완료 시 evidence digest와 learning 후보만 남깁니다.
