# Workflow: brainstorm

Use this route when the user is exploring a problem, comparing options, or forming a requirement before a work packet exists.

## Entry conditions

- User asks for ideas, alternatives, tradeoffs, or early architecture.
- No implementation approval exists.
- The safest output is a decision frame, not code mutation.

## Required behavior

1. Identify the decision to be made.
2. Generate at least three plausible options when the problem is open-ended.
3. State constraints, assumptions, and unknowns.
4. Recommend the next route: `spec`, `plan`, or `context-refresh`.
5. Do not modify implementation files.

## Exit criteria

- User can choose an option or ask for a formal spec/plan.
- Open questions are reduced to the few that materially change the outcome.
