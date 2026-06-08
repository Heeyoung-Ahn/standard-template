---
packet_id: {{PACKET_ID}}
packet_type: context
title: '{{TITLE}}'
risk_mode: {{RISK_MODE}}
route: context-refresh
status: draft
approval_status: not_required
created: {{CREATED_AT}}
source_refs: {{SOURCE_REFS}}
authority: context_summary_only
---
# CONTEXT_PACKET: {{PACKET_ID}}

**Title:** {{TITLE}}  
**Status:** Draft  
**Created:** {{DATE}}

## Context refresh summary

TBD

## Sources inspected

- TBD

## Updates made

- [ ] ACTIVE_CONTEXT.md
- [ ] ACTIVE_CONTEXT.json
- [ ] PROJECT_STATE.md
- [ ] TASK_LIST.md
- [ ] HANDOFF.md
- [ ] DECISION_LOG.md, if needed

## Drift check

- [ ] Active packets agree with PROJECT_STATE
- [ ] HANDOFF next workflow is valid
- [ ] Generated summaries are not treated as authority

## Authority warning

This packet summarizes current context. It does not override approved requirements, decisions, or packets.
