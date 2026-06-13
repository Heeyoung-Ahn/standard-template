---
solution_id: 20260612-224255-negative-classifier-signals-must-not-hide-positive-risk
title: 'Negative classifier signals must not hide positive risk'
created: 2026-06-12T22:42:55Z
tags: ['PVH-PKT-005', 'reviewer-profile', 'classifier-precision', 'confidence-control']
authority: supporting_learning_only
promotion_status: note_only
---
# Solution Memory: Negative classifier signals must not hide positive risk

**Date:** 2026-06-12  
**Tags:** PVH-PKT-005, reviewer-profile, classifier-precision, confidence-control  
**Authority:** Supporting learning only; not an approved requirement.

## Summary

PVH-PKT-005 refined reviewer-profile classification so explicit local-only/no-external-surface evidence can reduce noisy reviewer escalation, while strong approval, RBAC, permission, audit, security, data, release, migration, external-integration, core, contract, and high/critical risk signals still escalate.

## Symptoms

Lightweight browser-only work using localStorage and ordinary product-evidence wording over-selected governance, release/SRE, data-correctness, CSO, or staff reviewers because broad keyword patterns treated negated phrases such as no auth, no DB, no API, no deploy, and no audit log as positive risk evidence.

## Root cause

The reviewer classifier used one-layer keyword matching and did not separate positive signals, negative signals, and suppressed recommendations. Operators could see the final reviewer list, but not why a generic term was escalated or why a reviewer was intentionally omitted.

## Failed attempts

TBD

## Solution

Add a bounded signal model with `reviewerSignals.positive`, `reviewerSignals.negative`, and `reviewerSignals.suppressed`. Strip explicit negated phrases before positive matching and use stronger governance patterns when local-only suppression is active. Preserve explicit high-risk/profile-driven escalation before suppression.

## Verification

node --test .harness/test/v2-p2-conductor.test.js; related reviewer/risk classifier tests; npm.cmd run docs:commands:check; npm.cmd test; npm.cmd run harness:payload-boundary; python tools/harness_cli.py validate

## Prevention

Future classifiers that reduce friction should record both why escalation happened and why it was suppressed. Negative signals must be explicit, auditable, and unable to override strong positive high-risk evidence.

## Promotion rule

Do not promote this memory into a rule unless repeated, verified, and approved.
