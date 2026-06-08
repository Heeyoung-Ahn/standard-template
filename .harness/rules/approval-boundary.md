# Rule: Approval Boundary

## Canonical rule

No implementation, mutation, release, migration, destructive command, or approval-state change may be inferred from conversational momentum.

## Approval levels

| Level | Meaning | Allows implementation? |
|---|---|---|
| Directional agreement | User likes the general idea | No |
| Requirements approval | User approves what should be done | No, unless explicitly paired with implementation approval |
| Plan approval | User approves a plan | Only if the user explicitly says to implement |
| Work packet approval | User approves `WORK_PACKET <id>` | Yes, within that packet only |
| Explicit waiver | User waives packet for a simple edit | Yes, only for that edit |

## Required implementation gate

Before execute route:

```bash
python tools/harness_cli.py validate --for-route execute
```

The route is blocked if there is no active approved work packet or explicit waiver.

## Packet approval recording

Approval status may be recorded with:

```bash
python tools/harness_cli.py set-approval --id <packet_id> --status approved --evidence "<explicit user approval evidence>"
```

## Non-authority

The following are never approval by themselves:

- generated summary,
- handoff text,
- active context,
- previous assistant recommendation,
- silence,
- absence of correction,
- approval of a different packet or phase.
