# Post-Validation Manual Map Must Stay Link-Only

Date: 2026-06-13  
Packet: PVH-FUP-010  
Scope: Payload harness post-validation manual usability

## Problem

After a hardening wave, new commands can exist in taxonomy and detailed guides while remaining hard for first-time operators to sequence. Putting every detail into first-run manuals would solve discovery but would violate lean/default-context discipline.

## Reusable Pattern

- Add a bounded human-only coverage map with `llm_read_policy: never_auto_read` and `default_context: false`.
- Link to the map from index, getting started, operator quickstart, README, and START_HERE using short pointers.
- Keep first-run manuals compact.
- Require one coverage row per improvement packet with command surface, evidence artifact, status interpretation, verification hook, and authority boundary.
- Add tests that fail on missing rows, missing command entries, and missing no-authority language.

## Verification

- RED test: `template-health-docs.test.js` failed because `reference/manuals/human/post-validation-coverage-map.md` did not exist.
- GREEN test: targeted docs test passed after adding the map, command entries, and pointers.
- Docs command audit passed with 46 docs, 328 command references, and 0 diagnostics.
- Full payload tests passed with 424 tests.

## When To Reuse

Use this pattern when a series of harness improvements creates scattered command surfaces. Prefer a link-only coverage map over bloating the first-run manual or the default agent read set.

