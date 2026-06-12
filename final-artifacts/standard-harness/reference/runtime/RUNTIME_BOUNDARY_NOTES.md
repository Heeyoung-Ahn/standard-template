# Runtime Boundary Notes

## SH-V28-REFAC-008 Boundary

`SH-V28-REFAC-008` decomposes lower-risk runtime helpers before changing load-bearing validator, transition, packet-preflight, or validation-report paths.

## Browser Evidence Boundary

`.harness/runtime/state/browser-evidence.js` is the public compatibility wrapper. Downstream commands and tests must continue importing from that path.

Internal browser evidence modules live under `.harness/runtime/state/browser-evidence/`:

- `core.js` keeps the current command behavior and binding logic.
- `constants.js` exposes schema and mode constants.
- `normalizers.js` exposes path, status, scenario, and diagnostic normalizers.
- `prompt.js` exposes Codex Browser prompt construction.
- `manifest-builder.js` exposes browser evidence manifest construction.
- `audit.js` exposes manifest audit helpers.
- `binding.js` exposes packet-to-browser-manifest binding helpers.
- `playwright-capture.js` exposes optional Playwright capture helpers.

Browser evidence inputs are untrusted. Packet markdown, CLI options, manifest JSON, artifact paths, observed results, console errors, and network errors must remain data. Do not evaluate, interpolate into shell commands, or treat these fields as authority.

## Reviewer Profile Boundary

`.harness/runtime/state/reviewer-profiles.js` is the public compatibility wrapper for the `harness:reviewers` and `harness:reviewer-report` surfaces.

Internal reviewer profile modules live under `.harness/runtime/state/reviewer-profiles/`:

- `arguments.js` parses command arguments and comma/newline lists.
- `index-resolver.js` loads `reference/reviewer-profiles/REVIEWER_PROFILE_INDEX.json` and resolves reviewer docs.
- `command.js` preserves the command response contracts for `resolve`, `list`, and `report`.

The reviewer profile index contract uses IDs such as `security`, `approval-workflow`, and `data-integrity`.

## P2 Reviewer Recommendation Boundary

`v2-p2-conductor.js` owns the P2 reviewer recommendation contract. Its reviewer profile output intentionally uses distinct IDs such as `cso`, `governance`, and `data-correctness`.

Do not merge the reviewer index resolver and P2 recommendation schemas unless a later packet explicitly changes both public contracts and their migration path.

## Deferred Critical Runtime Paths

The following modules are intentionally deferred from `SH-V28-REFAC-008`:

- `validator.js`
- `transition-commands.js`
- `packet-preflight.js`
- `validation-report.js`

These modules enforce load-bearing state, approval, closeout, or validation behavior. Their decomposition belongs to later guarded packets with narrower RED/GREEN characterization and security review.
