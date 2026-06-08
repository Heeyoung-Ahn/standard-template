---
packet_id: {{PACKET_ID}}
packet_type: review
title: '{{TITLE}}'
risk_mode: {{RISK_MODE}}
route: review
status: draft
approval_status: not_required
created: {{CREATED_AT}}
source_refs: {{SOURCE_REFS}}
authority: review_evidence_only
---
# REVIEW_PACKET: {{PACKET_ID}}

**Title:** {{TITLE}}  
**Risk Mode:** {{RISK_MODE}}  
**Status:** Draft  
**Created:** {{DATE}}

## Review target

TBD

## Review lenses

- engineering correctness
- security and abuse resistance
- developer experience
- operator clarity
- verification evidence
- downstream consistency

## Findings

| ID | Lens | Severity | Finding | Required fix | Status |
|---|---|---|---|---|---|
| R1 | TBD | TBD | TBD | TBD | open |

## Decision

- [ ] approve
- [ ] revise
- [ ] block

## Reviewer rule

Any material `fail` or `unverified` item means `revise` or `block`, not approve.
