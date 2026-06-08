# Reports Directory

Use this directory for fresh-start validation reports, friction logs, and implementation drill summaries that are not canonical state.

- Keep canonical current state in `.agents/artifacts/*`, generated state in `.agents/runtime/*`, and validation output in `.agents/artifacts/VALIDATION_REPORT.*`.
- Put scenario reports here when they need to remain reviewable after a packet closes.
- If a report identifies reusable harness friction, open or link a packet before changing root or `standard-template` assets.
- Do not treat a report as product acceptance evidence unless the active packet cites it under Tester or Reviewer evidence.

## E2E Effort / Token Reporting Contract

Use this contract when an E2E report, fresh-start report, or retrospective compares product implementation effort with harness compliance effort.

- `Telemetry status: measured | estimated | unavailable`
- `measured`: use only when the report cites a concrete runtime, tool, log, trace, or accounting source for the value.
- `estimated`: use when the report infers the value; include the estimation method and do not present it as exact telemetry.
- `unavailable`: use when telemetry is absent; include the unavailable rationale and the non-metric evidence used instead.
- `Measured product implementation tokens`: record only measured product-work tokens with an evidence source.
- `Measured harness compliance tokens`: record only measured harness/planning/validation tokens with an evidence source.
- `Estimated product / harness split`: record the estimated split only with an estimation method.
- `Estimation method`: describe the sampling, transcript review, time-box, or other method used for an estimate.
- `Evidence source`: cite the concrete source for measured values or the source material used for estimates.
- `Unavailable rationale`: explain why token/cost telemetry is not available.
- Do not invent exact token/cost metrics when runtime telemetry does not expose them.
- Reviewer holds reports that present exact token/cost numbers without measured evidence.

No reusable fresh-start E2E report template is currently shipped in this repository or `standard-template`. Do not create or restore a report template, report generator, or retired E2E manual without a new approved packet.
