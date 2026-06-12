---
packet_id: SH-V28-REFAC-005
packet_type: work
title: 'Version identity and contract wording alignment'
risk_mode: guarded
route: plan
status: completed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F1', 'user:2026-06-12-version-identity-must-remain-included', 'final-artifacts/standard-harness/package.json', 'final-artifacts/standard-harness/AGENTS.md', 'final-artifacts/standard-harness/.agents/rules/HARNESS_OPERATING_CONTRACT.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-005

**Title:** Version identity and contract wording alignment  
**Risk Mode:** guarded  
**Route:** plan  
**Status:** Completed  
**Approval Status:** Approved  
**Created:** 2026-06-12

## 1. Objective

Align visible standard-harness product identity around V2.8 while preserving intentional compatibility schema and command namespace identifiers.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F1`, user reminder that version identity cleanup must remain included, package/plugin V2.8 metadata, older V2.6/V2.7 entry wording.
- User approval source: user goal objective requested proceeding with all five packets under the root harness process after subagent review and main-agent review.
- Related decisions: schema IDs may remain older compatibility contracts if explicitly documented as schema versions, not product versions.
- Prior solution memories checked: `no_prior_learning_found` during SH-V28-REFAC-001 audit execution.

## 3. Scope included

- Align user-facing product wording around V2.8.
- Build a full version-marker inventory covering V2.6/V2.7 user-facing drift, v2.3/v2.4/v2.5 schema IDs, v23-v28 compatibility namespaces, and `dev05` naming.
- Clarify which older version markers are intentional compatibility schema, command namespace, fixture, or legacy implementation identifiers.
- Decide disposition for `HARNESS_ADAPTER_MANIFEST.json managedBy: standard-harness-v2.6-codex`.
- Update related docs/tests that assert release identity.

## 4. Scope excluded

- No command alias removal.
- No schema version migration unless a compatibility decision requires it.
- No runtime module rename.
- No release publication.

## 5. Acceptance criteria

- [ ] User-facing entry and contract docs do not imply the current product is V2.6 or V2.7.
- [ ] V2.8 package/plugin identity remains consistent.
- [ ] Full version-marker inventory classifies retained older markers by product identity, schema compatibility, command namespace, fixture, or legacy implementation role.
- [ ] Older schema IDs are documented as schema compatibility versions where retained.
- [ ] `managedBy` disposition is explicit.
- [ ] Security/control review evidence confirms version wording does not weaken approval, evidence, compatibility, schema authority, or generated-state boundaries.
- [ ] Security report exists at `.harness/reports/security/SH-V28-REFAC-005-security-review.md` with packet id, reviewed wording surfaces, pass/block decision, and residual risk.
- [ ] Payload tests and docs checks pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Build version-marker inventory | V2.6/V2.7, v2.3-v2.5, v23-v28, and `dev05` markers are classified | targeted `rg` inventory |
| T2 | Align current product wording | V2.8 identity is clear | doc review |
| T3 | Preserve compatibility markers | older schema/namespace/fixture/implementation markers are explained | doc/config review |
| T4 | Run guarded wording review | approval, evidence, compatibility, and schema authority boundaries remain intact | `.harness/reports/security/SH-V28-REFAC-005-security-review.md` |
| T5 | Verify baseline | no release identity regression | targeted tests; `npm test` |

## 7. Approval boundary

Implementation may not begin until this packet is explicitly approved. This packet changes product identity wording.

## 8. Verification plan

- full version-marker inventory for V2.6/V2.7, v2.3/v2.4/v2.5 schema IDs, v23-v28 namespaces, and `dev05`
- targeted search proving user-facing V2.6/V2.7 drift is removed or reclassified
- `.harness/reports/security/SH-V28-REFAC-005-security-review.md` covering approval, evidence, compatibility, schema authority, generated-state, and release-publication wording boundaries
- `npm run harness:docs-commands -- audit`
- `npm test`

## 9. Security considerations

- This packet is guarded because entry, operating-contract, schema, and compatibility wording can affect authority boundaries.
- Avoid wording that weakens approval, security, evidence, compatibility, schema authority, generated-state, or release-publication gates while changing version labels.

## 10. Compound learning target

Capture a reusable rule distinguishing product release identity from schema/compatibility version identifiers.

## 11. Completion Evidence

Completed on 2026-06-12.

Changed surfaces:

- Updated `.agents/rules/HARNESS_OPERATING_CONTRACT.md` visible product wording from `standard-harness v2.6` to `standard-harness V2.8`.
- Updated `.agents/runtime/HARNESS_ADAPTER_MANIFEST.json` `managedBy` from `standard-harness-v2.6-codex` to `standard-harness-v2.8-codex`.
- Updated `reference/skills-src/shared/codex-runtime-note.md` visible runtime note from `standard-harness v2.7` to `standard-harness V2.8`.
- Added version inventory and guarded security review reports:
  - `.harness/reports/refactoring/SH-V28-REFAC-005-version-marker-inventory.md`
  - `.harness/reports/security/SH-V28-REFAC-005-security-review.md`

Verification:

- `rg -n "v2\.6|V2\.6|standard-harness-v2\.6|standard-harness v2\.6|v2\.7|V2\.7|standard-harness v2\.7" final-artifacts\standard-harness` -> only intentional `standard-harness-evidence-manifest/v2.7` compatibility enum remains.
- `npm run harness:skills-check` -> pass.
- `npm run harness:docs-commands -- audit` -> pass; 39 docs, 265 command mentions, 0 diagnostics.
- `npm test` -> pass; 345 tests, 345 pass, 0 fail.

Residual risk:

- Older v2.x markers remain as schema, command namespace, fixture, and legacy implementation identifiers. The inventory classifies them so they are not mistaken for the current product identity.
