# First-Run Manuals Need Classified Command Blocks

Date: 2026-06-13  
Packet: PVH-FUP-006  
Scope: Payload harness first-run rehearsal and manual compression

## Problem

First-time users need one short path, but runnable command examples can become unsafe or ambiguous when placeholders, preflight-only commands, and executable commands are mixed without labels.

## Reusable Pattern

- Create a single first-run rehearsal page and link deeper manuals from it.
- Put `classification` comments inside every fenced command block.
- Use only `executable`, `preflight`, and `manual-only` classifications.
- Keep exact state-to-next-action rows for common statuses.
- State explicitly that harness validation is not product verification.
- Point packaging, migration, and version-upgrade concerns to the packaging readiness smoke instead of overloading beginner flow.

## Verification

- RED test: `reference/manuals/human/first-run-rehearsal.md` was missing.
- GREEN test: rehearsal document exists, command blocks are classified, unsafe commands are absent, state-to-next-action rows exist, product-verification warning exists, packaging readiness pointer exists, and manual entry points link to the rehearsal.
- Docs command audit passed with 45 documented command sources and 313 command references.
- Full payload tests passed with 423 tests.

## When To Reuse

Use this pattern when adding or compressing human manuals that contain commands. Every command block should declare whether it is directly executable, preflight-only, or manual-only before tests accept it.
