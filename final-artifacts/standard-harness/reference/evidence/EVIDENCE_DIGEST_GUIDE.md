---
doc_id: EVIDENCE_DIGEST_GUIDE
audience: agent-and-human
authority: reference
language: en
llm_read_policy: route_selected
default_context: false
token_budget: 700
---
# Evidence Digest Guide

Evidence digest is the default evidence surface for the harness.

## Required Fields
- packet_id
- lane
- command or review source
- status: pass | fail | warning | not_required | unknown
- summary
- artifact_path
- sha256 when available

## Read Policy
- Read digest first.
- Open raw logs only when status is fail, unknown, mismatch, or a human explicitly requests details.
- Do not paste long logs into packet bodies.
