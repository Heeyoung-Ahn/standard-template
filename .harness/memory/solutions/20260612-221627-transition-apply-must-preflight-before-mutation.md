---
solution_id: 20260612-221627-transition-apply-must-preflight-before-mutation
title: 'Transition apply must preflight before mutation'
created: 2026-06-12T22:16:27Z
tags: ['PVH-PKT-003', 'transition', 'mutation-order']
authority: supporting_learning_only
promotion_status: note_only
---
# Solution Memory: Transition apply must preflight before mutation

**Date:** 2026-06-12  
**Tags:** PVH-PKT-003, transition, mutation-order  
**Authority:** Supporting learning only; not an approved requirement.

## Summary

PVH-PKT-003 hardened transition --apply so implementation-transition packet-preflight runs before DB/state writes. Blocked applies now return a named packet-preflight failure and leave owner, status, handoff, CURRENT_STATE, TASK_LIST, and ACTIVE_CONTEXT unchanged.

## Symptoms

Blocked implementation transition could advance owner or generated state before required packet-preflight diagnostics were enforced.

## Root cause

Transition apply built and applied state before invoking the stage-specific packet preflight contract for first implementation handoff.

## Failed attempts

TBD

## Solution

Run packet-preflight during apply plan construction for approved-delivery transitions, attach transitionPreflight and failedPreflight to output, and abort before mutation when the preflight is not ok. Keep closeout preflight opt-in with --preflight-stage closeout to avoid weakening existing low-risk closeout routes.

## Verification

node --test .harness/test/transition-apply-safety.test.js; node --test .harness/test/dev05-tooling.test.js .harness/test/packet-preflight.test.js .harness/test/agent-routing.test.js .harness/test/transition-boundary.test.js; npm.cmd test; npm.cmd run harness:payload-boundary; python tools/harness_cli.py validate

## Prevention

Any future mutating transition should evaluate blocking preflight gates inside plan construction before DB writes or generated-state refresh. Tests must snapshot DB and generated surfaces before blocked apply.

## Promotion rule

Do not promote this memory into a rule unless repeated, verified, and approved.
