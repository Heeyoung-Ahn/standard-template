# BI Refresh And Lineage Plan

## Purpose
Use this artifact when a BI profile is active and refresh cadence, data latency, lineage, backfill, or stale-data disclosure must be explicit before implementation.

## Refresh Pipeline Table
| Stage | Input | Output | Trigger / Schedule | Freshness Expectation | Failure Signal | Recovery / Backfill Rule | Notes |
|---|---|---|---|---|---|---|---|
|  |  |  | manual / cron / event / stream / mixed |  |  |  |  |

## Lineage Summary
- Source to semantic-model path:
- Source to metric path:
- Source to dashboard/report path:
- Manual handoff or offline transfer step:

## Failure And Recovery
- Stale-data disclosure rule:
- Partial refresh rule:
- Backfill boundary:
- Rollback or re-run boundary:
- Operator escalation path:

## Open Questions
- 
