# Standard Harness v2.2 Release Notes

## Purpose

v2.2 hardens the v2.1 conductor/evidence layer against gaps found by comparing the v2.1 implementation with the original Superpowers, GStack, and Compound Engineering harnesses.

## Key changes

### TDD evidence hardening

- Requires RED/GREEN execution metadata for required TDD contracts.
- Validates RED non-zero exit code and expected failure kind.
- Validates GREEN exit code 0.
- Validates RED timestamp precedes GREEN timestamp.
- Supports output artifact existence and SHA-256 replay checks.
- Requires behavior-level test confirmation and rejects test-only production hooks.
- Adds production-first violation remediation evidence.

### CSO security review hardening

- Adds CSO report schema v2.2.
- Requires CSO mode and mandatory phases 0, 1, 12, 13, and 14.
- Enforces finding quality fields: file, line, evidence quote, exploit scenario, impact, recommendation, confidence, phase, and fingerprint.
- Enforces daily-mode confidence threshold for main findings.
- Requires explicit accepted-risk approval for accepted high/critical findings.
- Adds expanded secret/PII redaction detection module derived from the GStack CSO approach.

### Parallel execution lifecycle hardening

- Extends parallel batch validation from declared file-overlap checks to execution lifecycle checks.
- Requires baseline test evidence for non-serial batches.
- Checks dependency graph cycles.
- Checks actual files are a subset of declared scope.
- Requires worktree isolation metadata for parallel worktree strategy.
- Requires merge order, post-merge test command/exit code, conflict-free status, and cleanup verification.

### Compound learning hardening

- Upgrades generated solution note frontmatter to `standard-harness-learning-solution/v2.2`.
- Adds source packet path, track, module/component, file refs, verification command, verification exit code, and last verification metadata.
- Staleness scanner now checks required frontmatter fields and recommends consolidation for high-overlap notes.

### Review evidence pipeline

- Adds review scope and review finding artifact validators.
- Requires no-mutation/read-only review scope artifacts with base/head refs and changed files.
- Guards protected artifact deletion without explicit approval.
- Requires review finding severity, confidence, reviewer, file/line, evidence, recommendation, fingerprint, and validation status.
- Adds CLI wrappers: `harness:review-scope` and `harness:review-findings`.

### Adapter hardening

- Adapter manifest now includes capability safety diagnostics.
- Detects secret-like registry values and unsafe repository paths.
- Documents a safe adapter boundary for external agent runtimes.

## Validation

Direct Node test runner result under the build environment:

```text
node --test .harness/test/*.test.js
# tests 245
# pass 245
# fail 0
```

`npm test` remains intentionally guarded by the Node 24+ pretest check.
