# PROJECT_STATE

**Status:** standard-harness production project initialized  
**Mode:** standard  
**Authority:** Current project state, subordinate to explicit user approvals and approved packets.

## Summary

This repository uses Codex Core Harness v1.1 to produce and improve the `standard-harness` release artifact.

The root harness is the project operating system. It is not the release payload.

The standard-harness release payload lives at:

```text
final-artifacts/standard-harness
```

## Current phase

Project initialization and artifact-boundary stabilization.

## Open packets

- `WP-STANDARD-HARNESS-001` - Establish standard-harness production boundary and baseline.

## Closed packets

None.

## Verification baseline

Run:

```bash
python tools/harness_cli.py doctor
python tools/harness_cli.py validate --write-report
python -m unittest discover -s tests -p 'test_*.py'
```

## Known gaps

- V2.6 implementation work has not started.
- Release packaging rules for copying root-produced changes into `final-artifacts/standard-harness` are not yet automated.
- Security scanning is heuristic and does not replace expert review for high-risk work.
- The root Codex Core Harness v1.1 operating files must not be copied into the standard-harness payload.
