# V2.6 Release Notes

## Release Identity

- Payload package version: `2.6.0`.
- `harness:v26` is available as the V2.6 compatibility alias.
- `harness:v25` remains available for existing automation and keeps the V2.5 gate command surface.
- `harness:risk-gate` intentionally remains mapped to `v25 gate` for backward compatibility.

## Packaging Boundary

This file is a root maintainer/release artifact. It must not be copied into the clean starter payload at `final-artifacts/standard-harness`.

The starter payload should contain only reusable starter files, runtime code, tests, templates, and reference guides that a new project needs on day one. Maintainer release notes, validation reports, work packets, and pilot debris stay in the root repository.

## Hardening Summary

- Release metadata now matches the delivered V2.6 starter payload.
- Quick gate output identifies itself as a focused precheck and points operators to the integrated packet gate.
- Browser evidence reports explicit states: `passed`, `failed`, `not_required`, `blocked_environment`, and `not_run_agent_error`.
- Guard output separates command risk, boundary risk, required approval, final decision, and safer alternative.
- Payload-boundary output includes a mode and scope note so clean-payload checks are not confused with initialized project checks.
- Non-interactive initialization fails fast when required project goals are missing and prints an exact command shape.
- Strict/high pilot guidance and regression evidence guidance are available as reusable starter reference material.

## Compatibility Notes

V2.6 is a release-hardening layer over the existing V2.5 gate namespace. Existing scripts can keep using `harness:v25` and `harness:risk-gate`. New scripts may use `harness:v26` when they want the release identity to match the payload version.

Quick gate commands are not a substitute for integrated packet gates. Use:

```bash
npm run harness:risk-gate -- --stage closeout --files "app/page.tsx"
npm run harness:packet-preflight -- --stage closeout
```

The first command is a quick lane/browser evidence precheck. The second command is the packet-aware integrated gate.

## Verification Expectations

Before packaging or publishing this starter, run:

```bash
cd final-artifacts/standard-harness
npm test
npm run harness:validate
npm run harness:payload-boundary
```

For a clean uninitialized starter payload, `harness:validate` and `harness:validation-report` may report bootstrap pending/hold. That state is expected before `harness:init`; it should be documented, not misreported as product verification failure.

For UI or user-facing packet closeout, record both HTTP smoke and Browser smoke separately. HTTP status evidence does not prove Browser/manual smoke by itself.
