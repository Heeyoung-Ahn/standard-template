# Standard Harness v2.1 P2 Conductor Guide

## Purpose
v2.1 adds P2 conductor surfaces on top of v2 evidence gates.

## Commands
- `npm run harness:p2 -- report --apply`: writes dashboard, stale learning index, and automation candidate reports.
- `npm run harness:reviewer-profile -- --work-item WI-01 --apply`: recommends specialist reviewers for a work item.
- `npm run harness:learning-staleness -- --apply`: scans compound learning notes for stale references.
- `npm run harness:automation-candidates -- --apply`: promotes repeated manual friction into automation candidates.
- `npm run harness:adapter-manifest -- --target codex --apply`: writes a safe cross-tool adapter manifest.
- `npm run harness:dashboard -- --apply`: writes the P2 conductor dashboard.
- `npm run harness:plan-quality -- --packet reference/packets/PKT-01.md`: checks plan-as-code quality.

## Philosophy Binding
- Human conductor: the user owns taste, priority, ship value, and final approval.
- Plan-as-code: packets are controlled artifacts that must be reviewable.
- Review is not deploy: specialist review profiles are selected before closeout.
- Compound loop: closeout creates learning and automation candidates for future speed.
