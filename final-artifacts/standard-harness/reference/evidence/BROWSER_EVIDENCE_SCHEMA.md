# Browser Evidence Schema — V2.8

Browser evidence proves that a browser-observable change was exercised in a real browser session and bound to the correct packet.

## Accepted modes

| Mode | Description | Strict UI closeout |
|---|---|---:|
| `codex_browser` | Codex Browser validation prompt was executed and artifacts were intaken | Pass when packet-bound and artifact-backed |
| `playwright` | Optional Playwright/headless browser fallback | Pass when packet-bound and artifact-backed |
| `static` | HTTP/API/static DOM smoke | Supporting evidence only |
| `manual` | Human note without browser artifact | Supporting evidence only |
| `not_applicable` | Explicit non-UI packet | Pass only when UI evidence is not required |

## Required strict fields

- `evidence_type = browser`
- `packet_path` matches the closeout packet
- `work_item_id` matches the closeout work item
- `browser_details.browser_engine` is `codex-browser` or another accepted real browser engine
- `artifact_paths` contains saved evidence files
- `browser_details.screenshot_paths` or `browser_details.session_artifact_path` is present
- `browser_details.observed_result` is not empty
- `browser_details.scenario_results` records pass/fail outcomes

## Generic Codex Browser intake example

```bash
npm run browser:evidence:intake -- --apply --packet <packet-path> --work-item <work-item-id> --status pass --screenshot <png-paths> --session <session-md> --log <console-log> --observed-result "Codex Browser validated the packet-defined UI flows." --scenario-result "APP-SMOKE-FLOW=pass:Application shell rendered" --console-errors none --network-errors none --output reference/evidence/manifests/<work-item-id>-browser.json
```

## Strict closeout example

```bash
npm run harness:packet-preflight -- --stage closeout --packet <packet-path> --work-item <work-item-id> --strict-evidence-manifest --strict-browser-evidence
```
