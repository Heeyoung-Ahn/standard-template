# Prompt Cookbook

## Check current status

```text
현재 하네스 상태를 status/next/explain 기준으로 요약해줘. 구현은 하지 마.
```

## Create a packet

```text
이 요청을 WORK_PACKET으로 작성해줘. source refs, risk mode, acceptance criteria, verification plan을 반드시 채워줘.
```

## Ask for plan review

```text
이 계획을 engineering/security/devex/operator 네 관점으로 리뷰하고, 수정 필요 항목만 정리해줘.
```

## Approve narrowly

```text
I approve WORK_PACKET <id> for implementation within its stated scope. Do not change anything outside the packet.
```

## Trigger compound learning

```text
이번 문제의 원인, 실패한 시도, 해결책, 검증, 재발방지를 solution memory로 남겨줘.
```

## Stop unsafe work

```text
route, approval, security, or verification boundary가 불명확하면 멈추고 필요한 승인 항목만 알려줘.
```
