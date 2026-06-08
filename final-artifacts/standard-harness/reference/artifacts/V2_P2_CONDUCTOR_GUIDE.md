# Standard Harness v2.2 P2 Conductor Guide

## Purpose

v2.2 keeps the Human Conductor / Plan-as-Code / Review-is-not-Deploy / Compound Loop operating model from v2.1 and hardens imported harness behavior into evidence-quality gates.

## Commands

- `npm run harness:p2 -- report --apply`: writes dashboard, stale learning index, and automation candidate reports.
- `npm run harness:reviewer-profile -- --work-item WI-01 --apply`: recommends specialist reviewers for a work item.
- `npm run harness:learning-staleness -- --apply`: scans compound learning notes for missing schema fields, stale references, expired verification, and duplicate learning overlap.
- `npm run harness:automation-candidates -- --apply`: promotes repeated manual friction into automation candidates.
- `npm run harness:adapter-manifest -- --target codex --apply`: writes a cross-tool adapter manifest and reports unsafe paths or secret-like values.
- `npm run harness:review-scope`: validates review-scope artifacts in `.agents/runtime/reviews/scopes`.
- `npm run harness:review-findings`: validates review-finding artifacts in `.agents/runtime/reviews/findings`.
- `npm run harness:dashboard -- --apply`: writes the P2 conductor dashboard.
- `npm run harness:plan-quality -- --packet reference/packets/PKT-01.md`: checks plan-as-code quality.

## Evidence Philosophy

- Human conductor: the user owns taste, priority, ship value, and final approval.
- TDD as evidence: behavior-bearing code needs RED/GREEN/REFACTOR command evidence, not only a claim.
- CSO as evidence: security findings need phase, confidence, file/line, redacted quote, exploit scenario, impact, recommendation, and fingerprint.
- Parallel as lifecycle: parallel work needs baseline, isolation, dependency, actual-file, merge, post-merge test, and cleanup evidence.
- Review is read-only: review-scope artifacts must declare no-mutation or read-only mode.
- Compound loop: closeout creates learning and automation candidates, but stale or duplicate learning must be refreshed before reuse.
