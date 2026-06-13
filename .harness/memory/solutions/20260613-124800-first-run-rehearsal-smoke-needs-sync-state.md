# First-Run Rehearsal Smoke Needs Sync State

Date: 2026-06-13  
Packet: PVH-FUP-009  
Scope: Payload harness first-run manual fidelity

## Problem

A fresh copied starter can run non-interactive init successfully, but `harness:status` may return a non-pass exit before generated validation report and context surfaces have been refreshed. A first-run manual that lists `validate`, `status`, and `context` without `sync-state` can look executable while still producing avoidable early friction.

## Reusable Pattern

- In first-run manuals, put non-interactive init before interactive init for AI/Codex/CI flows.
- After init, run `harness:sync-state` before separately checking `harness:validate`, `harness:status`, and `harness:context`.
- Keep placeholder-bearing init examples as `manual-only`.
- Do not treat `harness:validate`, `harness:status`, `harness:context`, or `harness:sync-state` as product verification.
- Fresh-copy manual smoke should prove both the command shape and the expected early workflow gate interpretation.

## Verification

- RED test: `template-health-docs.test.js` failed because `first-run-rehearsal.md` promised non-interactive init but did not include the copy-ready non-interactive command shape.
- GREEN test: `node --test .harness/test/template-health-docs.test.js` passed after adding the non-interactive init example and `sync-state` ordering.
- Fresh-copy smoke: `npm.cmd run harness:init -- --non-interactive ...` passed in `C:\tmp\pvh-fup-009-smoke\standard-harness`.
- Fresh-copy smoke: `npm.cmd run harness:sync-state`, `harness:status`, `harness:context`, and `harness:packaging-readiness` ran with the expected evidence-only boundary.

## When To Reuse

Use this pattern whenever a starter manual claims a command sequence is executable in a copied starter. Prove the sequence in a fresh copy and include the refresh step that makes generated state and status surfaces converge.

