# Approval Guide

## Why approval must be explicit

This harness separates idea approval, requirements approval, plan approval, and implementation approval. The agent must not infer implementation permission from agreement with a direction.

## Safe approval phrases

```text
I approve WORK_PACKET <id> for implementation within its stated scope.
```

```text
I approve tasks T1-T3 in WORK_PACKET <id>. Do not execute T4.
```

```text
I waive the work-packet requirement for this simple edit only.
```

## Unsafe phrases

These are not implementation approval:

- "좋아요"
- "진행 방향은 맞습니다"
- "계획은 승인합니다"
- "대충 그렇게 해주세요"
- silence or no objection

## Recording approval

```bash
python tools/harness_cli.py set-approval --id <id> --status approved --evidence "User explicitly approved WORK_PACKET <id>"
```

## Before approving

Run:

```bash
python tools/harness_cli.py validate
python tools/harness_cli.py explain
```

For guarded work, also run:

```bash
python tools/harness_cli.py security-review --path . --write-report
```
