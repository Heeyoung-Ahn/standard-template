---
solution_id: 20260613-082300-directional-pilots-must-separate-evidence-lanes
title: 'Directional pilots must separate evidence lanes'
created: 2026-06-13T08:23:00+09:00
tags: ['PVH-PKT-008', 'directional-pilot', 'evidence-boundary', 'product-verification', 'browser-evidence']
authority: supporting_learning_only
promotion_status: note_only
---
# Solution Memory: Directional pilots must separate evidence lanes

**Date:** 2026-06-13  
**Tags:** PVH-PKT-008, directional-pilot, evidence-boundary, product-verification, browser-evidence  
**Authority:** Supporting learning only; not an approved requirement.

## Summary

PVH-PKT-008 showed that a wave-level regression pilot is useful only if it separates evidence lanes instead of merging every result into one generic pass. Clean payload, initialized project, product behavior, harness validation, browser evidence, security review, compound learning, context budget, manual-following, and closeout preflight need distinct fields.

## Symptoms

A single "pilot passed" report can hide whether a result came from structural validation, product behavior, real browser evidence, or a blocked/warn environment state.

## Root cause

Regression pilots are persuasive artifacts. Without explicit lane labels and no-authority flags, future operators may over-read pilot output as approval, release readiness, risk closure, or product verification.

## Failed attempts

The initial RED fixture failed because no directional pilot builder/export existed. GREEN implementation added a bounded P2 command instead of broad validation-report rewiring.

## Solution

Add an evidence-only directional pilot report that:

- maps every direction principle to one or more evidence keys,
- separates clean-payload, initialized-project, product behavior, and harness validation lanes,
- preserves browser `warn`, `hold`, `blocked_environment`, and `not_run_agent_error` states,
- records security review, compound learning, context budget, manual-following, and closeout preflight as required evidence,
- denies approval, closeout, release, and risk-closure authority.

## Verification

RED/GREEN P2 conductor tests, CLI smoke, docs command audit, related browser/preflight/manual/context tests, full payload tests, payload boundary, root validation, and packet-bound security review.

## Prevention

Future pilot or wave-level reports should use evidence lanes and explicit authority-denial fields before they are used in closeout.

## Promotion rule

Do not promote this memory into a rule unless repeated, verified, and approved.
