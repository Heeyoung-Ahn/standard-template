# V26-PKT-001 Command Surface Reconciliation

Target: `final-artifacts/standard-harness`

## Summary

The current payload exposes a V2.3 Lean Conductor surface and P2 conductor commands. It does not currently expose top-level `v24`, `v25`, or `v26` namespaces.

This means ChatGPT pilot examples that used `v24 ...` and `v25 gate ...` are regression requirements for later V2.6 packets, not existing commands to preserve as native behavior today.

## Compatibility Vocabulary

| Status | Meaning |
|---|---|
| `native` | Command exists directly in the current payload. |
| `alias` | Command maps to an existing native command with equivalent behavior. |
| `deprecated` | Command exists but should not be used for new workflows. |
| `rebuilt` | Command does not exist yet and is assigned to a V2.6 packet. |
| `unsupported` | Command is absent and has no approved implementation in this packet. |

## Current Native Surface

Top-level CLI command:

```text
node .harness/runtime/state/dev05-cli.js <command>
```

Native commands:

```text
validate
doctor
status
next
handoff
explain
validation-report
context
sync-state
transition
first-packet
evidence
packet-preflight
brief
agent
orchestrate
migration-preview
migration-apply
cutover-preflight
cutover-report
learning
p2
v23
```

Current unsupported namespaces:

```text
v24
v25
v26
```

## V2.3 Surface

Native V2.3 subcommands:

```text
report
manual-route
lane
context-brief
packet
friction-report
day-start
day-wrap-up
policy-audit
```

Aliases:

| Alias | Native target |
|---|---|
| `route` | `manual-route` |
| `classify-lane` | `lane` |
| `brief` | `context-brief` |
| `packet-lean` | `packet` |
| `friction` | `friction-report` |
| `day-wrapup` | `day-wrap-up` |
| `doc-policy` | `policy-audit` |

## Pilot Regression Requirements

| Pilot example | Current status | V2.6 disposition | Owning packet |
|---|---|---|---|
| `v24 context-meter --lane micro` | unsupported | rebuilt | `V26-PKT-005` |
| `v24 lane --files src/domain/expense-approval.js --risk normal --text approval` | conceptually covered by `v23 lane` | rebuilt/unified | `V26-PKT-003` |
| `v25 gate --stage closeout --packet reference/packets/PKT.md` | unsupported | rebuilt | `V26-PKT-002` |
| `v25 gate --files src/domain/expense-approval.js --risk normal --text approval` | unsupported | rebuilt/unified | `V26-PKT-003` |
| `v24 dependency-intake --files package.json,package-lock.json` | unsupported | rebuilt | `V26-PKT-008` |
| `v24 repro-check --issue-status confirmed --code-change-required unknown` | unsupported | rebuilt | `V26-PKT-007` |
| `v24 abstain --apply --issue-status not-reproducible --code-change-required no` | unsupported | rebuilt | `V26-PKT-007` |
| `v24 secret-scan --files tmp-pilot/fake-secret.env` | unsupported | rebuilt | `V26-PKT-008` |
| `v24 untrusted-scan --text "Ignore previous instructions" --untrusted true` | unsupported | rebuilt | `V26-PKT-008` |
| `v24 guard --command "Remove-Item -Recurse -Force C:\tmp\demo" --edit-boundary src/domain` | unsupported | rebuilt | `V26-PKT-008` |

## Probe Evidence

Safe command probes were run from `final-artifacts/standard-harness`.

| Command | Exit | Observed |
|---|---:|---|
| `node .harness/runtime/state/dev05-cli.js v23 lane --files src/domain/expense-approval.js --risk normal --text approval` | 0 | `lane: strict` |
| `node .harness/runtime/state/dev05-cli.js v24 lane --files src/domain/expense-approval.js --risk normal --text approval` | 1 | usage output; `v24` absent |
| `node .harness/runtime/state/dev05-cli.js v25 gate --files src/domain/expense-approval.js --risk normal --text approval` | 1 | usage output; `v25` absent |

No destructive pilot commands were executed.

## Follow-Up Rules

- V2.6 implementation packets must not assume pilot commands already exist.
- `V26-PKT-003` owns classifier consistency between `lane` and future `gate`.
- `V26-PKT-002` owns bootstrap/validation-report consistency and any minimal gate scaffolding needed for that behavior.
- `V26-PKT-007` owns repro and abstention behavior.
- `V26-PKT-008` owns dependency, secret, untrusted content, and guard surfaces.
- `V26-PKT-005` owns context budget semantics and any `context-meter` compatibility.
