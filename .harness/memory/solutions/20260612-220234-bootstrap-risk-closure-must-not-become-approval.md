---
solution_id: 20260612-220234-bootstrap-risk-closure-must-not-become-approval
title: 'Bootstrap risk closure must not become approval'
created: 2026-06-12T22:02:34Z
tags: ['PVH-PKT-002', 'risk-closure', 'approval-boundary']
authority: supporting_learning_only
promotion_status: note_only
---
# Solution Memory: Bootstrap risk closure must not become approval

**Date:** 2026-06-12  
**Tags:** PVH-PKT-002, risk-closure, approval-boundary  
**Authority:** Supporting learning only; not an approved requirement.

## Summary

PVH-PKT-002 added harness:risk close/defer so starter bootstrap risks can be disposed with reason and repository evidence while preserving approval boundaries.

## Symptoms

first-packet was blocked by open bootstrap risks; operators had no official close/defer CLI; generated summaries or unrelated approvals could be mistaken as evidence

## Root cause

risk registry had storage and readers but no bounded mutation command with evidence authority validation

## Failed attempts

TBD

## Solution

add harness:risk list/close/defer; require reason/evidence; require owner/date for defer; reject generated summary, rough agreement, unrelated approval, active context, handoff, validation report, absolute or missing paths; expose approvalBoundary false for Ready For Code, implementation, security, release, migration, and residual risk

## Verification

node --test .harness/test/bootstrap-risk-closure.test.js; npm.cmd test; docs:commands:check; fresh-copy init/risk close/first-packet preview smoke; payload-boundary; root validate

## Prevention

future risk/approval tools must emit explicit non-approval boundary fields and must test invalid evidence authorities before mutation

## Promotion rule

Do not promote this memory into a rule unless repeated, verified, and approved.
