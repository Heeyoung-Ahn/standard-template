# Standard Harness v2.1 P2 Release Notes

## Summary

Standard Harness v2.1 implements the P2 follow-up to v2.0. v2.0 added evidence gates; v2.1 adds conductor-oriented operating surfaces: specialist reviewer profile selection, stale-learning scanning, automation candidate promotion, cross-tool adapter manifests, plan-as-code checks, and a P2 dashboard.

## Implemented P2 changes

### Human Conductor philosophy

- Added `.agents/rules/CONDUCTOR_OPERATING_MODEL.md`.
- Added `.agents/modes/*` mode files for CEO/PM, Staff Engineer, QA, CSO, and Release/SRE modes.
- Added `.agents/runtime/AGENT_CAPABILITY_REGISTRY.json` to define agent-native capability boundaries and evidence requirements.
- Added `.agents/artifacts/SYSTEM_IMPROVEMENT_LEDGER.md` for 50/50 feature/system-improvement tracking.

### Specialist reviewer auto-selection

- Added `.harness/runtime/state/v2-p2-conductor.js`.
- Added `npm run harness:reviewer-profile` and `npm run harness:p2 -- reviewer-profile`.
- Reviewer profiles are selected from risk, gate profile, change zone, active profile dependencies, packet text, and changed files.
- Default specialist reviewers include QA Lead, CSO, Data Correctness, Governance, Staff Engineer, Release/SRE, UX Reviewer, and Automation Governor.

### Stale-learning scanner

- Added `npm run harness:learning-staleness` and `npm run harness:p2 -- learning-staleness`.
- Scans `.agents/learnings/solutions/*.md`.
- Flags missing source packets, missing file references, missing required frontmatter, invalid or expired `last_verified_at`, and pending verification values.
- Writes `.agents/learnings/stale-index.json` with `--apply`.

### Automation candidate promotion

- Added `npm run harness:automation-candidates` and `npm run harness:p2 -- automation-candidates`.
- Scans `.agents/artifacts/SYSTEM_IMPROVEMENT_LEDGER.md` and compound learning notes.
- Promotes repeated manual friction when the same automation candidate appears at or above the threshold, default 3.
- Writes `.agents/runtime/automation-candidates.json` and `.agents/runtime/AUTOMATION_CANDIDATES.md` with `--apply`.

### Cross-tool adapter manifest

- Added `npm run harness:adapter-manifest` and `npm run harness:p2 -- adapter-manifest`.
- Generates a safe manifest under `.agents/runtime/adapters/[target].json`.
- The manifest exposes commands, workflow inventory, capability boundaries, canonical source-of-truth surfaces, and evidence contracts without converting or mutating canonical artifacts.

### P2 conductor dashboard

- Added `npm run harness:dashboard` and `npm run harness:p2 -- dashboard`.
- Dashboard summarizes validation status, work items, decisions, risks, stale learnings, and automation promotions.
- The dashboard uses read-only empty-store behavior and does not create `.harness/operating_state.sqlite` when missing.
- Writes `.agents/runtime/DASHBOARD.json` and `.agents/runtime/DASHBOARD.md` with `--apply`.

### Plan-as-code quality checks

- Added `npm run harness:plan-quality` and `npm run harness:p2 -- plan-quality`.
- Checks for concrete goal, non-goal, expected outcome, acceptance criteria, user-facing ship value, human taste decision, and 50/50 allocation closeout notes.

## Packet-template additions

`reference/packets/PKT-01_WORK_ITEM_PACKET_TEMPLATE.md` now includes:

- `Ship value status` and `Required reviewer profiles` rows in the Quick Decision Header.
- `## Ship Value Contract`.
- `## P2 Specialist Review Mode Contract`.
- `## 50/50 Allocation Review`.

## New tests

Added `.harness/test/v2-p2-conductor.test.js` covering:

- Specialist reviewer profile recommendation.
- Stale-learning detection.
- Automation candidate promotion.
- Adapter manifest generation.
- Dashboard read-only behavior.
- Plan-as-code ship-value blocking.
- P2 report artifact generation.

## Validation status in this build

This environment uses Node.js 22.16.0 and the harness intentionally requires Node.js 24+. Therefore `npm test` stops at the pretest guard. Direct runtime tests were executed with:

```bash
node --test .harness/test/*.test.js
```

Observed result for this package: 239/239 tests passed.
