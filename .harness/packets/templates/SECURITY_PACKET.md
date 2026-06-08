---
packet_id: {{PACKET_ID}}
packet_type: security
title: '{{TITLE}}'
risk_mode: {{RISK_MODE}}
route: review
status: draft
approval_status: not_required
created: {{CREATED_AT}}
source_refs: {{SOURCE_REFS}}
authority: security_evidence_only
---
# SECURITY_PACKET: {{PACKET_ID}}

**Title:** {{TITLE}}  
**Risk Mode:** {{RISK_MODE}}  
**Status:** Draft  
**Created:** {{DATE}}

## Security-sensitive surface

- auth / authorization:
- user data / privacy:
- secrets / credentials:
- external integrations:
- destructive operations:
- deployment / infrastructure:
- prompt or tool injection:

## Threats considered

| Threat | Relevant? | Mitigation | Evidence |
|---|---|---|---|
| prompt injection | TBD | TBD | TBD |
| shell injection | TBD | TBD | TBD |
| secret leakage | TBD | TBD | TBD |
| privilege escalation | TBD | TBD | TBD |
| data loss | TBD | TBD | TBD |
| supply-chain dependency risk | TBD | TBD | TBD |

## Required guard checks

- [ ] destructive-command guard run where needed
- [ ] secret scan run for touched paths
- [ ] dependency inventory checked if manifests changed
- [ ] least-privilege boundary checked
- [ ] rollback path exists

## Decision

- [ ] clear
- [ ] clear with conditions
- [ ] blocked
