---
packet_id: SH-V28-REFAC-001
packet_type: work
title: 'Standard Harness V2.8 refactoring audit and plan'
risk_mode: guarded
route: plan
status: completed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['user:2026-06-12-standard-harness-payload-refactoring-request', 'final-artifacts/standard-harness/package.json', 'final-artifacts/standard-harness/AGENTS.md', 'final-artifacts/standard-harness/.agents/rules/HARNESS_OPERATING_CONTRACT.md', 'final-artifacts/standard-harness/.agents/runtime/DOC_ROUTE.json']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-001

**Title:** Standard Harness V2.8 refactoring audit and plan  
**Risk Mode:** guarded  
**Route:** plan  
**Status:** Completed  
**Approval Status:** Approved  
**Created:** 2026-06-12

## 1. Objective

Audit `final-artifacts/standard-harness` as the product payload and produce a concrete refactoring plan for code, command surfaces, version identity, SSOT/manual alignment, and starter cleanliness.

This packet opens the planning boundary only. It does not approve implementation, file moves, deletions, runtime rewrites, or payload documentation changes.

## 2. Source trace

- Source refs:
  - User clarified that the refactoring target is `final-artifacts/standard-harness`, not the root operating harness.
  - User wants an overall refactoring that includes code, not only Markdown/JSON cleanup.
  - `final-artifacts/standard-harness/package.json` identifies the payload as `standard-harness-v2.8-starter` version `2.8.0`.
  - `final-artifacts/standard-harness/AGENTS.md` still contains V2.7 wording.
  - `final-artifacts/standard-harness/.agents/rules/HARNESS_OPERATING_CONTRACT.md` still contains V2.6 wording.
  - `final-artifacts/standard-harness/.agents/runtime/DOC_ROUTE.json` still contains a V2.4 schema identifier.
- User approval source:
  - 2026-06-12: User explicitly approved creating `WORK_PACKET SH-V28-REFAC-001` for standard-harness payload refactoring audit and plan.
- Related decisions:
  - The root repository remains the operating harness for producing `standard-harness`.
  - The product refactoring target is `final-artifacts/standard-harness`.
  - Maintainer packets, reports, and planning evidence should stay outside the reusable starter payload unless a later approved packet explicitly changes packaging.
- Prior solution memories checked:
  - `py tools/harness_cli.py compound-check --request "standard-harness payload refactoring audit and plan work packet"` returned `no_prior_learning_found`.

## 3. Scope included

- Inventory the product payload structure under `final-artifacts/standard-harness`.
- Classify files into active runtime, active SSOT, generated seed, compatibility surface, optional reference, manual/operator docs, tests, and deprecated candidates.
- Identify version identity drift across package metadata, AGENTS entry, operating contract, DOC_ROUTE schema, command namespaces, test names, and manual references.
- Map the command surface from `package.json` into core commands, workflow commands, evidence commands, compatibility aliases, advanced/internal commands, and deprecation candidates.
- Review `.harness/runtime/state/*` module boundaries and identify refactoring seams without changing code in this packet.
- Review `.harness/test/*` version-named test coverage and identify which tests protect compatibility versus current behavior.
- Review `.agents/ssot/*`, `.agents/rules/*`, `.agents/runtime/*`, `.agents/artifacts/*`, and `reference/*` for authority, read policy, and manual drift.
- Produce a root-only audit report and a follow-up packet sequence for implementation.
- Preserve current passing baseline evidence from `npm test` in the payload.

## 4. Scope excluded

- No code changes in `final-artifacts/standard-harness`.
- No documentation edits in `final-artifacts/standard-harness`.
- No deletion, rename, move, or consolidation of payload files.
- No change to package scripts or command behavior.
- No generated state edits by hand.
- No changes to payload packaging rules.
- No release publication.
- No destructive commands.
- No broad root operating harness refactor.

## 5. Acceptance criteria

- [x] A root-only audit report exists and lists refactoring findings by severity and area.
- [x] The report distinguishes confirmed drift from intentional compatibility surfaces.
- [x] The report identifies which V2.4/V2.5/V2.6/V2.7 labels are current compatibility contracts and which are stale wording.
- [x] The report maps the `package.json` command surface into stable groups and deprecation candidates.
- [x] The report identifies runtime modules that should remain stable wrappers versus modules that should be renamed, split, or consolidated.
- [x] The report identifies manual/SSOT mismatches and proposes the canonical source for each conflict.
- [x] The report proposes small follow-up work packets with risk mode, scope, acceptance, and verification for each implementation wave.
- [x] The payload test baseline remains unchanged and passing.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Build payload inventory | Hidden and non-hidden payload files are grouped by role and authority | `rg --files -uu final-artifacts/standard-harness` review |
| T2 | Version identity audit | V2.4/V2.5/V2.6/V2.7/V2.8 references are classified as current, compatibility, stale, or test-only | Targeted `rg "v2\\.|V2\\.|v23|v24|v25|v26|v27|v28"` review |
| T3 | Command surface audit | `package.json` scripts are grouped with owner, audience, and compatibility status | `npm run docs:commands:check` in payload |
| T4 | Runtime boundary audit | `.harness/runtime/state/*` modules are grouped by current capability and refactor risk | Static file/module review |
| T5 | Test protection audit | Version-named tests are mapped to protected behavior or compatibility coverage | Static test review plus `npm test` baseline |
| T6 | Manual and SSOT drift audit | Human docs, operator docs, SSOT, and entry contracts have conflict candidates listed | Targeted doc review |
| T7 | Follow-up packet design | Implementation waves are small, sequenced, and independently verifiable | Plan review against acceptance criteria |

## 7. Approval boundary

Creating this packet was explicitly approved by the user. Executing the audit and writing the root-only audit report was separately approved by the user after reviewing this packet. The route classifier marked the broader request as guarded/regulated due to refactoring, audit, security, packet, and evidence-retention surfaces, so this packet remains limited to audit and follow-up planning.

Implementation of any refactoring requires later approved implementation packets. No implementation may begin from this packet alone.

## 8. Verification plan

- Baseline payload test:
  - `npm test` from `final-artifacts/standard-harness`
- Command/docs consistency:
  - `npm run docs:commands:check` from `final-artifacts/standard-harness`
- Clean payload boundary:
  - `npm run harness:payload-boundary` from `final-artifacts/standard-harness`
- Root planning sanity:
  - `py tools/harness_cli.py status`
  - `py tools/harness_cli.py next`
- Manual checks:
  - Inspect audit report for root-only placement.
  - Confirm no payload code/docs were changed by this packet.
  - Confirm follow-up implementation packets do not mix unrelated refactoring classes.

## 9. Security considerations

- Data/auth/secrets/deployment impact: none in this packet; future implementation may touch guarded surfaces because the payload includes security, approval, guard, untrusted-content, dependency, evidence, and command-execution controls.
- Required security review: not required for creating this planning packet; required for any follow-up packet that changes security, guard, untrusted-content, dependency, shell/adapter, approval, or evidence gates.
- Rollback or safe recovery: remove this active packet file if the packet scope is rejected before execution.
- Destructive command guard: deletion/move/cleanup proposals must be converted into explicit follow-up packets before execution.

## 10. Compound learning target

Capture reusable learning if the audit finds a repeatable pattern for version drift, compatibility alias lifecycle, manual-to-runtime drift, or starter-payload cleanliness.

## Approval Evidence

- 2026-06-12: User said, "이 문서를 승인합니다." This approves `SH-V28-REFAC-001` for its stated audit and planning scope only.

## Closeout Evidence

- Root-only audit report created at `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md`.
- Payload inventory reviewed: top-level counts included `.agents` 66 files, `.harness` 103 files, `reference` 142 files, `evidence` 7 files, and `verification` 3 files.
- Version identity drift recorded: payload/package/plugin identify V2.8, while selected entry/runtime config surfaces still reference V2.4, V2.6, and V2.7.
- Command surface reviewed: `package.json` has 83 scripts, including 76 `harness:*`, 4 `browser:*`, 1 `docs:*`, plus `test` and `pretest`.
- Docs command consistency: `npm run harness:docs-commands -- audit` passed with 39 docs, 265 command mentions, and 0 diagnostics.
- Payload full test baseline: `npm test` in `final-artifacts/standard-harness` passed 341/341.
- Payload boundary: `npm run harness:payload-boundary` passed with `ok: true`, `mode: clean-payload`, and `forbiddenPathCount: 0`.
- Root validation: `py tools\harness_cli.py validate` passed with 0 errors and 0 warnings.
- Payload code/docs unchanged by this packet; only root packet/report files were changed.
