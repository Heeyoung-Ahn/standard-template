# Operator Digest Must Summarize, Not Decide

Date: 2026-06-13  
Packet: PVH-FUP-004  
Scope: Payload harness readiness digest

## Problem

When many readiness surfaces exist, a single digest can reduce operator friction, but it can also accidentally become a false authority if `ready` output is read as approval, closeout, release, risk acceptance, or product verification.

## Reusable Pattern

- Normalize every source surface into a bounded evidence row with `surface`, `status`, `decision`, `validationKind`, `sourcePath`, and `nextAction`.
- Derive digest-level `ready`, `warn`, `hold`, or `block` only from the supplied evidence rows.
- Keep explicit no-authority fields in machine output: `canApprove`, `canClosePacket`, `canRelease`, `canCloseRisk`, and `canAcceptResidualRisk` must stay false.
- Expand guard overlays into their own evidence rows so destructive-command, dependency, secret-sensitive, and untrusted-content states cannot hide behind a passing parent surface.
- Treat `not_run_agent_error`, missing, and pending evidence as non-ready states.
- Keep product behavior verification separate from harness structural/state validation in the digest text.

## Verification

- RED test: agent review error and guard overlay hold initially produced a false-ready digest.
- GREEN test: `not_run_agent_error` now produces hold, guard overlays appear as separate guard evidence rows, and no-authority fields remain false.
- Full payload tests and docs command inventory passed after adding the digest command and manual entry.

## When To Reuse

Use this pattern whenever a future report aggregates multiple authoritative harness surfaces. The aggregate may help the operator choose the next action, but it must not override the underlying gates or become a new approval channel.
