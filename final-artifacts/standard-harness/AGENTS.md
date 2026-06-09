# Standard Harness for Codex

This file is the Codex App entry adapter for the standard-harness Codex-only operating contract.

## Start Here

1. Read `.agents/rules/workspace.md`.
2. Continue from that file's load order, truth contract, and entry rules.
3. Use the Codex command surface for day-to-day operation:
   - `npm run harness:codex-start`
   - `npm run harness:codex-ready`
   - `npm run harness:codex-task -- --task <id>`

## Note

- `workspace.md` is the complete starter constitutional entry contract.
- `AGENTS.md` stays thin so Codex can enter the same contract without duplicating it.
- standard-harness v2.7 is Codex App-only at the product surface. Workflow roles remain separate; runtime/model targeting does not.

## V2.7 Codex Read Policy

- Human manuals are for humans and are not default Codex context.
- Codex follows `.agents/runtime/DOC_ROUTE.json`, `.agents/ssot/*`, and active packet evidence.
- Use `npm run harness:codex-start` for a safe re-entry summary and `npm run harness:codex-ready` before implementation handoff.
