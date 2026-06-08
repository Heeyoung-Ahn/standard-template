# Upgrade Notes — v1.0 to v1.1

## Primary goal

Raise the harness from a document scaffold to an enforceable operating scaffold.

## Added capabilities

| Capability | Files / commands |
|---|---|
| Machine-readable context | `.harness/state/ACTIVE_CONTEXT.json`, `harness_cli.py context` |
| Packet and approval validation | `harness_cli.py validate`, `harness_cli.py set-approval` |
| Operator status UX | `status`, `next`, `explain`, `operator-board` |
| Compound memory reuse | `memory-search`, `compound-check`, solution front matter |
| Security review | `security-review`, `secret-scan`, `dependency-inventory`, `guard` |
| Multi-perspective review | `review-plan`, `.harness/review-lenses/*`, review skill directories |
| Superpowers coverage | `brainstorming`, `subagent-driven-development`, code review request/reception skills |
| Standard-template governance | SSOT, approval boundary, HANDOFF minimum fields, operator guide |

## Validation

v1.1 was checked with:

```bash
python tools/harness_cli.py doctor
python tools/harness_cli.py validate --write-report
python tools/harness_cli.py security-review --path . --write-report
python -m unittest discover -s tests -p 'test_*.py'
```

Result: pass.
