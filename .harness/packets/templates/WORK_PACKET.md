---
packet_id: {{PACKET_ID}}
packet_type: work
title: '{{TITLE}}'
risk_mode: {{RISK_MODE}}
route: {{ROUTE}}
status: draft
approval_status: not_approved
created: {{CREATED_AT}}
source_refs: {{SOURCE_REFS}}
authority: requires_explicit_user_approval
---
# WORK_PACKET: {{PACKET_ID}}

**Title:** {{TITLE}}  
**Risk Mode:** {{RISK_MODE}}  
**Route:** {{ROUTE}}  
**Status:** Draft  
**Approval Status:** Not approved  
**Created:** {{DATE}}

## 1. Objective

Describe the outcome in one or two concrete sentences.

## 2. Source trace

- Source refs: {{SOURCE_REFS}}
- User approval source: TBD
- Related decisions: TBD
- Prior solution memories checked: TBD

## 3. Scope included

- TBD

## 4. Scope excluded

- TBD

## 5. Acceptance criteria

- [ ] TBD

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | TBD | TBD | TBD |

## 7. Approval boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence.

Non-authority examples:

- rough agreement,
- generated summaries,
- handoff text,
- prior planning discussion without a direct approval phrase.

## 8. Verification plan

- TBD

## 9. Security considerations

- Data/auth/secrets/deployment impact: TBD
- Required security review: depends on risk mode
- Rollback or safe recovery: TBD

## 10. Compound learning target

Capture reusable learning when this work reveals a repeatable cause, fix, prevention, or review pattern.
