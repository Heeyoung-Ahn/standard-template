# Browser Evidence Manual — V2.8

V2.8 uses Codex Browser evidence intake as the canonical browser evidence path for Codex-based projects. Playwright or another headless browser can be used as an optional CI fallback, but it is not mandatory for the starter payload.

## When browser evidence is required

Browser evidence is required when a packet changes user-facing UI, routes, forms, dashboard behavior, approval screens, reports, or other browser-observable flows.

## Generate a Codex Browser prompt

```bash
npm run browser:evidence:prompt -- --apply --packet <packet-path> --work-item <work-item-id> --base-url <app-url>
```

The generated prompt instructs Codex Browser to execute packet-defined flows and to save:

- screenshots
- session or trace notes when available
- console error summary
- network error summary
- observed result per scenario
- limitations

## Intake Codex Browser evidence

```bash
npm run browser:evidence:intake -- --apply --packet <packet-path> --work-item <work-item-id> --status pass --screenshot <png-paths> --session <session-md> --log <console-log> --observed-result "<observed result>" --scenario-result "<SCENARIO-ID>=pass:<observed behavior>" --console-errors none --network-errors none --output reference/evidence/manifests/<work-item-id>-browser.json
```

Required manifest properties:

| Field | Requirement |
|---|---|
| `evidence_type` | `browser` |
| `browser_details.browser_engine` | `codex-browser` or an accepted real browser engine |
| `packet_path` | Must match the packet under closeout |
| `work_item_id` | Must match the active work item |
| `artifact_paths` | Must include saved evidence files |
| `observed_result` | Must describe what was actually observed |
| `scenario_results` | Must include pass/fail decisions for required flows |

## Audit evidence

```bash
npm run browser:evidence:audit -- --packet <packet-path> --work-item <work-item-id> --strict
```

Strict audit rejects static-only evidence. Static HTTP/API smoke results may support the record but do not satisfy strict UI closeout.

## Closeout binding

```bash
npm run harness:packet-preflight -- --stage closeout --packet <packet-path> --work-item <work-item-id> --strict-evidence-manifest --strict-browser-evidence
```

Closeout should block when browser evidence is missing, bound to the wrong packet, missing observed results, or static-only.

## Low-level command

The generic low-level browser evidence command is also available:

```bash
npm run harness:browser-evidence -- audit --packet <packet-path> --work-item <work-item-id> --strict
```
