---
solution_id: 20260612-231500-ai-review-and-refactor-surfaces-must-remain-advisory
title: 'AI review and refactor surfaces must remain advisory'
created: 2026-06-12T23:15:00Z
tags: ['PVH-PKT-007', 'ai-review', 'refactor-audit', 'authority-boundary', 'context-budget', 'learning-lifecycle']
authority: supporting_learning_only
promotion_status: note_only
---
# Solution Memory: AI review and refactor surfaces must remain advisory

**Date:** 2026-06-12  
**Tags:** PVH-PKT-007, ai-review, refactor-audit, authority-boundary, context-budget, learning-lifecycle  
**Authority:** Supporting learning only; not an approved requirement.

## Summary

PVH-PKT-007 showed that useful AI-review, refactor-audit, learning-staleness, and context-budget surfaces need explicit authority limits in their machine-readable output. Advisory findings reduce long-project friction only when they cannot be mistaken for approval, closeout, release, risk closure, or product verification.

## Symptoms

Long-running harness projects need help spotting stale memory, refactor hotspots, token pressure, and review concerns. Without strong output fields, those aids can be over-read as workflow authority or as proof that behavior/security/product verification passed.

## Root cause

AI and audit surfaces are persuasive by default. If their outputs do not encode `advisory_only`, read-only mutation policy, redaction expectations, prompt-injection treatment, and deterministic-disagreement disposition, future operators may treat them as gate decisions.

## Failed attempts

TBD

## Solution

Keep these surfaces executable and testable, but encode their limits:

- AI review packages redact bounded input, detect prompt-injection signals, and set authority flags such as `canSetApproval`, `canClosePacket`, `canRelease`, `canCloseRisk`, and `canOverrideReviewer` to false.
- Deterministic blocking evidence wins over a non-blocking AI review result.
- Refactor audit reports hotspot evidence only and returns read-only, advisory authority metadata.
- Learning lifecycle scanning distinguishes active stale fixes from `hold-pattern` and `retired` notes.
- Context budget policy separates advisory/warn/hard-fail effects and records role-specific max-read limits.

## Verification

RED/GREEN targeted tests; refactor-audit and ai-review-package CLI smokes; docs command audit; related tests; full payload tests; payload boundary; root validation; packet-bound security review.

## Prevention

Future AI-assisted review, refactor, memory, or token-budget enhancements should expose useful evidence while explicitly denying workflow authority unless a separately approved packet grants it.

## Promotion rule

Do not promote this memory into a rule unless repeated, verified, and approved.
