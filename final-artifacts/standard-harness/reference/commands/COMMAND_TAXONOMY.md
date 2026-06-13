# Command Taxonomy

This document classifies every script in `package.json` exactly once. It is an operator map, not a deprecation list. A command's group explains when an operator should consider it first; it does not change command behavior or compatibility.

## Groups

### core starter lifecycle

Use these commands to initialize, validate, inspect, refresh, and hand off a standard-harness project.

| Script | Group | Operator use |
|---|---|---|
| `harness:init` | core starter lifecycle | Initialize a copied starter into a project. |
| `harness:validate` | core starter lifecycle | Validate harness structure and state. |
| `harness:doctor` | core starter lifecycle | Diagnose setup or required file issues. |
| `harness:status` | core starter lifecycle | Show current harness state. |
| `harness:next` | core starter lifecycle | Show the next safe action. |
| `harness:handoff` | core starter lifecycle | Produce or inspect handoff state. |
| `harness:explain` | core starter lifecycle | Explain current harness state or decisions. |
| `harness:validation-report` | core starter lifecycle | Produce validation report evidence. |
| `harness:context` | core starter lifecycle | Refresh or inspect active context. |
| `harness:sync-state` | core starter lifecycle | Run the standard state refresh sequence. |
| `harness:payload-boundary` | core starter lifecycle | Check clean reusable payload boundaries. |
| `harness:promote-starter` | core starter lifecycle | Export reusable harness improvements from a future product project into a target clean starter candidate. |
| `harness:risk` | core starter lifecycle | List, close, or defer bootstrap risks with explicit reason and evidence. |

### Codex workflow

Use these commands for Codex-specific entry, role/workflow execution, packet flow, and deployment/cutover planning.

| Script | Group | Operator use |
|---|---|---|
| `harness:codex-start` | Codex workflow | Start the Codex-oriented operating flow. |
| `harness:codex-ready` | Codex workflow | Check Codex readiness dashboard state. |
| `harness:codex-task` | Codex workflow | Start a Codex task flow. |
| `harness:brief` | Codex workflow | Create a compact task brief. |
| `harness:agent` | Codex workflow | Route an agent-style task. |
| `harness:orchestrate` | Codex workflow | Route an orchestration task. |
| `harness:transition` | Codex workflow | Apply or inspect workflow transition state. |
| `harness:first-packet` | Codex workflow | Create or inspect first packet readiness. |
| `harness:packet-preflight` | Codex workflow | Check packet readiness before implementation or closeout. |
| `harness:migration-preview` | Codex workflow | Preview migration/cutover-related work. |
| `harness:migration-apply` | Codex workflow | Apply approved migration/cutover-related work. |
| `harness:cutover-preflight` | Codex workflow | Check deployment/cutover readiness. |
| `harness:cutover-report` | Codex workflow | Produce deployment/cutover report evidence. |

### evidence/review

Use these commands to collect evidence, reviewer context, review reports, and browser evidence.

| Script | Group | Operator use |
|---|---|---|
| `harness:reviewers` | evidence/review | List or route reviewer surfaces. |
| `harness:reviewer-report` | evidence/review | Produce reviewer report evidence. |
| `harness:evidence` | evidence/review | Record general evidence. |
| `harness:evidence-manifest` | evidence/review | Produce or inspect evidence manifest output. |
| `harness:browser-evidence` | evidence/review | Browser evidence command entrypoint. |
| `browser:evidence` | evidence/review | Convenience browser evidence prompt entrypoint. |
| `browser:evidence:prompt` | evidence/review | Generate browser evidence prompt. |
| `browser:evidence:intake` | evidence/review | Intake browser evidence. |
| `browser:evidence:audit` | evidence/review | Audit browser evidence. |

### security/risk gates

Use these commands when risk, dependency, secret, untrusted input, destructive command, or evidence gate concerns are present.

| Script | Group | Operator use |
|---|---|---|
| `harness:lane` | security/risk gates | Classify lane/risk from request or files. |
| `harness:manual-route` | security/risk gates | Manually route work when automatic routing is insufficient. |
| `harness:repro-check` | security/risk gates | Check reproduction status before bugfix work. |
| `harness:abstain` | security/risk gates | Record no-op or abstention decisions. |
| `harness:dependency-intake` | security/risk gates | Review dependency/lockfile/supply-chain surfaces. |
| `harness:evidence-quality` | security/risk gates | Check evidence quality. |
| `harness:secret-scan` | security/risk gates | Scan secret-sensitive surfaces. |
| `harness:untrusted-scan` | security/risk gates | Scan untrusted evidence/input surfaces. |
| `harness:guard` | security/risk gates | Guard destructive command or boundary-sensitive work. |
| `harness:freeze` | security/risk gates | Freeze or hold unsafe work. |
| `harness:task-brief` | security/risk gates | Produce risk-aware task brief. |
| `harness:review-queue` | security/risk gates | Inspect review queue surfaces. |
| `harness:risk-gate` | security/risk gates | Run the risk gate. |

### learning/operator diagnostics

Use these commands for learning, friction, dashboard, context budget, and daily operator diagnostics.

| Script | Group | Operator use |
|---|---|---|
| `harness:learn` | learning/operator diagnostics | Record learning. |
| `harness:learn-search` | learning/operator diagnostics | Search learning memory. |
| `harness:learn-prune` | learning/operator diagnostics | Prune learning memory. |
| `harness:learn-export` | learning/operator diagnostics | Export learning memory. |
| `harness:learning` | learning/operator diagnostics | Learning command entrypoint. |
| `harness:learning-staleness` | learning/operator diagnostics | Check stale learning. |
| `harness:automation-candidates` | learning/operator diagnostics | Suggest automation candidates. |
| `harness:dashboard` | learning/operator diagnostics | Show dashboard surface. |
| `harness:plan-quality` | learning/operator diagnostics | Check planning quality. |
| `harness:review-scope` | learning/operator diagnostics | Inspect review scope. |
| `harness:review-findings` | learning/operator diagnostics | Inspect review findings. |
| `harness:friction-report` | learning/operator diagnostics | Produce friction report. |
| `harness:day-start-brief` | learning/operator diagnostics | Start-of-day brief. |
| `harness:day-wrap-up-brief` | learning/operator diagnostics | End-of-day wrap-up brief. |
| `harness:context-brief` | learning/operator diagnostics | Produce compact context brief. |
| `harness:context-meter` | learning/operator diagnostics | Inspect context budget. |
| `harness:context-prune` | learning/operator diagnostics | Prune context. |
| `harness:reviewer-profile` | learning/operator diagnostics | Inspect reviewer profile. |
| `harness:adapter-manifest` | learning/operator diagnostics | Inspect adapter manifest. |
| `harness:refactor-audit` | learning/operator diagnostics | Inspect advisory structure-debt and refactor hotspots. |
| `harness:ai-review-package` | learning/operator diagnostics | Build a redacted advisory AI-review input package. |
| `harness:ai-review-runner` | learning/operator diagnostics | Validate provider-neutral advisory AI-review output. |
| `harness:directional-pilot` | learning/operator diagnostics | Generate a repeatable direction-principle regression pilot report. |
| `harness:trace-matrix` | learning/operator diagnostics | Generate a requirement-to-evidence trace matrix report. |
| `harness:operator-digest` | learning/operator diagnostics | Generate a unified read-only operator readiness digest. |
| `harness:recovery-rehearsal` | learning/operator diagnostics | Diagnose recovery/idempotency scenarios without repair authority. |
| `harness:context-budget-policy` | learning/operator diagnostics | Check role/lane context budget policy in advisory, warn, or strict mode. |
| `harness:packaging-readiness` | learning/operator diagnostics | Smoke-check packaging, migration, version, and rollback readiness evidence. |

### compatibility namespaces

Use these commands when a historical namespace, schema, or compatibility behavior must be checked. These names do not mean the current product identity is older than V2.8.

| Script | Group | Operator use |
|---|---|---|
| `harness:p2` | compatibility namespaces | V2 P2 compatibility entrypoint. |
| `harness:v23` | compatibility namespaces | V2.3 compatibility entrypoint. |
| `harness:v24` | compatibility namespaces | V2.4 compatibility entrypoint. |
| `harness:v24-policy-audit` | compatibility namespaces | V2.4 policy audit compatibility command. |
| `harness:v25` | compatibility namespaces | V2.5 compatibility entrypoint. |
| `harness:v26` | compatibility namespaces | V2.6 compatibility entrypoint. |
| `harness:v27` | compatibility namespaces | V2.7 compatibility entrypoint. |
| `harness:v28` | compatibility namespaces | V2.8 command namespace entrypoint. |

### maintenance/internal

Use these commands for test, docs inventory, generated skill docs, and adapter/plugin maintenance. They are not the everyday operator path.

| Script | Group | Operator use |
|---|---|---|
| `test` | maintenance/internal | Run payload test suite. |
| `pretest` | maintenance/internal | Pre-test environment and skill checks. |
| `harness:codex-plugin` | maintenance/internal | Write or inspect Codex plugin metadata. |
| `harness:skills-generate` | maintenance/internal | Regenerate skill docs. |
| `harness:skills-check` | maintenance/internal | Dry-run skill doc generation. |
| `harness:doc-policy` | maintenance/internal | Run documentation policy audit. |
| `harness:packet-lean` | maintenance/internal | V2.3 packet compatibility helper. |
| `harness:adapter-guard` | maintenance/internal | Adapter guard compatibility helper. |
| `docs:commands:check` | maintenance/internal | Write docs command inventory output. |
| `harness:docs-commands` | maintenance/internal | Audit documented command references. |
