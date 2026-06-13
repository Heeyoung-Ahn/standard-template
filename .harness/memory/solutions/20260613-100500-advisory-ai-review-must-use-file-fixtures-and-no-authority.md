# Advisory AI Review Must Use File Fixtures And No Authority

Date: 2026-06-13  
Packet: PVH-FUP-003  
Scope: Payload harness advisory AI review runner

## Problem

Provider-neutral AI review is useful as structured review evidence, but inline JSON commands are fragile on Windows/npm shells and AI output can be mistaken for approval if authority boundaries are not explicit.

## Reusable Pattern

- Prefer a repo-relative `--review-file` fixture for package, mock output, and guard overlays instead of long inline JSON.
- Validate provider output against a small schema before treating it as evidence.
- Redact finding evidence quotes at report-render time.
- Convert prompt-injection-like input into `evidence_only`, not instructions.
- Record disagreement disposition as data, with `needs-human-review` for deterministic/AI disagreement.
- Keep no-authority booleans explicit in machine output: approval, closeout, release, risk closure, residual-risk acceptance, guard override, reviewer override, and product verification must all remain false.

## Verification

- RED test: missing `buildAdvisoryAiReview` export failed.
- RED test: `--review-file` was unsupported and produced a non-ready result.
- GREEN tests: schema-valid mock output, malformed disposition blocking, file fixture input, redaction, injection containment, disagreement, guard overlays, and no-authority fields all passed.
- CLI smoke passed with `npm run harness:ai-review-runner -- --apply --review-file reference/evidence/fixtures/advisory-ai-review.json`.

## When To Reuse

Use this pattern whenever a future harness command accepts model/provider output or operator-authored structured evidence. Prefer file fixtures for cross-shell reliability, validate schema first, and keep aggregate AI output advisory.
