---
solution_id: 20260612-225710-guard-output-must-name-next-operator-action
title: 'Guard output must name next operator action'
created: 2026-06-12T22:57:10Z
tags: ['PVH-PKT-006', 'guard', 'manual-fidelity', 'operator-next-action']
authority: supporting_learning_only
promotion_status: note_only
---
# Solution Memory: Guard output must name next operator action

**Date:** 2026-06-12  
**Tags:** PVH-PKT-006, guard, manual-fidelity, operator-next-action  
**Authority:** Supporting learning only; not an approved requirement.

## Summary

PVH-PKT-006 showed that guard/manual friction is reduced when blocked states include a machine-readable reason code, a human-readable next action, and safe corrective examples. A generic "resolve boundary" message is not enough for first-time operators.

## Symptoms

`harness:guard` could correctly block a missing boundary, but the operator had to infer whether to choose a different boundary, create one, or allow a new boundary. Manual examples also lacked a single state-to-next-action table for first-time operators.

## Root cause

Guard output and manual examples described policy intent but did not consistently map each blocked or non-pass state to an exact next operator action.

## Failed attempts

TBD

## Solution

Add explicit `nextActionCode`, `nextAction`, and `correctiveExamples` to guard output. Add a first-time operator state runbook and a minimal security review JSON example that distinguishes structural/state validation from product behavior verification.

## Verification

node --test .harness/test/v2-4-risk-adaptive.test.js .harness/test/template-health-docs.test.js; related guard/docs/browser/preflight/evidence tests; npm.cmd run docs:commands:check; npm.cmd test; npm.cmd run harness:payload-boundary; python tools/harness_cli.py validate

## Prevention

Future guard or manual changes should make each non-pass state actionable without implying approval, product verification, or security clearance.

## Promotion rule

Do not promote this memory into a rule unless repeated, verified, and approved.
