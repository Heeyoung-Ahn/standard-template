# Standard Harness Starter

This file is the Codex entry adapter for the standard multi-IDE, multi-agent harness starter.

## Start Here

1. Read `.agents/rules/workspace.md`.
2. Continue from that file's load order, truth contract, and entry rules.

## Note

- `workspace.md` is the complete starter constitutional entry contract.
- `AGENTS.md` stays thin so Codex can enter the same contract without duplicating it.

## V2.3 Lean Conductor Read Policy

- Human manuals are for humans and are not default LLM context.
- AI agents follow `.agents/runtime/DOC_ROUTE.json` and `.agents/ssot/*`.
- Use `npm run harness:v23 -- manual-route -- --phase day-start --apply` to refresh the selected read set.
