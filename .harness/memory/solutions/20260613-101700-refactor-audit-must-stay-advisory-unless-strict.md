# Refactor Audit Must Stay Advisory Unless Strict

Date: 2026-06-13  
Packet: PVH-FUP-005  
Scope: Payload harness structure-debt and refactor audit

## Problem

Structure-debt detection is useful for anti-spaghetti work, but it can easily become a false blocker if every high-severity finding is treated as workflow authority. The audit also needs enough detail to open a follow-up refactor packet without dumping source content into reports.

## Reusable Pattern

- Keep the default audit mode advisory and read-only.
- Add an explicit strict mode when severe findings should become a reported hold.
- Put authority-denial booleans in machine output: code mutation, technical-debt closure, refactor approval, release, packet closeout, and approval authority must remain false.
- Emit structured findings with `code`, `severity`, `confidence`, `rationale`, `nextAction`, and `recommendedPacketType`.
- Report source paths and bounded rationale rather than source snippets.
- Use small fixtures for duplicate command wiring, circular imports, boundary crossings, and repeated logic candidates.

## Verification

- RED test: duplicate command wiring, circular import, boundary violation, repeated logic, and advisory schema were not present in the original audit output.
- RED test: strict mode did not convert severe findings into a hold.
- GREEN tests: advisory mode reports structure-debt findings without blocking, strict mode reports hold, and no-authority fields remain false.
- CLI smoke passed in advisory mode with `npm run harness:refactor-audit -- --apply`.
- Strict-mode smoke intentionally returned hold with `npm run harness:refactor-audit -- --apply --mode strict`.

## When To Reuse

Use this pattern for future health, debt, or readiness audits that should guide packetized improvement without granting implementation, review, release, or closeout authority.
