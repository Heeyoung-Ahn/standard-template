---
packet_id: WP-STARTER-PILOT-EXPENSE-MVP
packet_type: work
title: 'Starter payload real project expense approval MVP pilot'
risk_mode: guarded
route: execute
status: approved
approval_status: approved
created: 2026-06-08T21:19:05Z
source_refs: ["user-request-2026-06-09-expense-approval-mvp-pilot", "final-artifacts/standard-harness/README.md", "final-artifacts/standard-harness/START_HERE.md", "final-artifacts/standard-harness/AGENTS.md", ".harness/rules/approval-boundary.md", ".harness/rules/security-boundary.md"]
authority: requires_explicit_user_approval
---
# WORK_PACKET: WP-STARTER-PILOT-EXPENSE-MVP

**Title:** Starter payload real project expense approval MVP pilot  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Ready for Approval  
**Approval Status:** Approved
**Created:** 2026-06-08

## 1. Objective

Run a real-project pilot against the final `standard-harness` starter payload by creating a separate local repository and building a small expense request approval webapp MVP through the harness process. Use the pilot to verify whether the starter guides planning, packet gating, security review, implementation, testing, evidence capture, CSV export verification, and non-reproducible bug investigation.

## 2. Source trace

- Source refs:
  - User request on 2026-06-09: final starter payload real project development test; build an expense request approval webapp MVP with 3 roles, CRUD, approval/rejection transitions, permission checks, audit log, CSV export, and one non-reproducible bug investigation packet.
  - `final-artifacts/standard-harness/README.md`
  - `final-artifacts/standard-harness/START_HERE.md`
  - `final-artifacts/standard-harness/AGENTS.md`
  - `.harness/rules/approval-boundary.md`
  - `.harness/rules/security-boundary.md`
  - `.harness/skills/brainstorming/SKILL.md`
  - `.harness/skills/writing-plans/SKILL.md`
- User approval source: TBD; implementation requires explicit approval of `WORK_PACKET WP-STARTER-PILOT-EXPENSE-MVP`.
- Related decisions: use the final starter payload as the project harness baseline; create the test repo outside this maintainer repo.
- Prior solution memories checked: `python tools/harness_cli.py compound-check --request "..."` returned `no_prior_learning_found`.

## 3. Scope included

- Define a harness verification matrix for the pilot.
- Define scenario scripts that exercise the starter payload process from fresh repo setup through packet closeout.
- Create a separate local pilot repo under `C:\tmp\expense-approval-harness-pilot`.
- Install or copy the final starter payload into that repo according to starter instructions.
- Build a local-only webapp MVP for small expense request approval management:
  - roles: `requester`, `manager`, `finance`;
  - expense request CRUD;
  - approval/rejection state transitions;
  - role/permission enforcement;
  - audit log for material events;
  - CSV export;
  - one investigation packet for a deliberately recorded non-reproducible bug report.
- Run harness checks and app tests in the pilot repo.
- Record evidence and a pilot outcome report.

## 4. Scope excluded

- Production deployment, hosting, or external services.
- Real authentication, real identity provider integration, or secrets.
- Real payment, reimbursement, accounting, or banking integration.
- Persistent production database or migration.
- Modifying `final-artifacts/standard-harness` unless a starter defect is found and a separate approved packet is opened.
- Copying root maintainer harness operating files into the starter payload.

## 5. Acceptance criteria

- [x] Fresh pilot repo is created outside the maintainer repo.
- [x] Starter payload initializes and its baseline smoke checks are attempted and recorded.
- [x] Verification matrix covers route/lane selection, packet gating, approval boundary, security review, implementation evidence, verification evidence, browser/UI evidence where applicable, compound learning, and context refresh.
- [x] Test scenario document maps each harness feature to a concrete pilot action and expected evidence.
- [x] MVP supports the three requested roles and the full request lifecycle.
- [x] Permission checks prevent unauthorized create/read/update/delete/export/transition actions.
- [x] Audit log records create, update, submit, approve, reject, delete, export, and permission-denied events where applicable.
- [x] CSV export produces deterministic content for permitted roles.
- [x] Non-reproducible bug investigation packet exists with repro attempts, observed evidence, abstention/no-change rationale if not reproduced, and follow-up trigger.
- [x] Automated tests and at least one manual/browser check are run or explicitly reported as blocked with reason.
- [x] Security review is run for the guarded surfaces before completion is claimed.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Pilot repo setup | Repo exists under `C:\tmp\expense-approval-harness-pilot` and contains final starter payload files | `npm run harness:payload-boundary`, `npm test`, `npm run harness:validate` where available |
| T2 | Harness verification matrix | Matrix lists feature, pilot action, expected evidence, pass/fail notes | Review generated matrix file |
| T3 | Test scenarios | Scenarios cover setup, packet approval, guarded work, TDD/test evidence, UI evidence, CSV export, non-repro bug investigation, closeout | Review scenario file |
| T4 | MVP implementation | Local webapp implements required roles, CRUD, transitions, permissions, audit log, CSV export | App unit/integration tests; manual/browser smoke |
| T5 | Permission and audit tests | Unauthorized actions fail and audit entries are recorded | Automated tests |
| T6 | CSV export tests | Export is role-gated and deterministic | Automated test comparing expected CSV |
| T7 | Investigation packet | Non-reproducible bug case is documented through investigation lane/packet | Review investigation packet and evidence |
| T8 | Security review | Guarded authz/data/export surfaces are reviewed | Harness security review or equivalent report |
| T9 | Pilot closeout | Results, failures, and starter improvement findings are summarized | Validation report plus pilot outcome report |

## 7. Approval boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence for `WORK_PACKET WP-STARTER-PILOT-EXPENSE-MVP`.

Non-authority examples:

- rough agreement,
- generated summaries,
- handoff text,
- prior planning discussion without a direct approval phrase.

## 8. Verification plan

- Maintainer harness gate: `python tools/harness_cli.py validate --for-route execute`
- Pilot starter smoke: `npm install`, `npm run harness:payload-boundary`, `npm test`, `npm run harness:init`, `npm run harness:validate`, `npm run harness:status`, `npm run harness:context`, `npm run harness:validation-report`
- App verification: project-specific automated tests; browser/manual smoke for the main role workflows and CSV export.
- Guarded review: security review focused on role authorization, audit log integrity, CSV export exposure, and local data handling.

## 9. Security considerations

- Data/auth/secrets/deployment impact: guarded authz/data/export logic; no real secrets, external auth, production data, deployment, or payment rails.
- Required security review: yes, before completion.
- Rollback or safe recovery: remove the pilot repo under `C:\tmp\expense-approval-harness-pilot` only after explicit destructive approval if cleanup is requested; otherwise leave artifacts for inspection.

## 10. Compound learning target

Capture reusable learning when this work reveals a repeatable cause, fix, prevention, or review pattern.

## 11. Closeout evidence

- Pilot repo: `C:\tmp\expense-approval-harness-pilot`
- Product app files: `src/expense-domain.js`, `public/index.html`, `public/main.js`, `public/styles.css`, `server.js`
- Product tests: `test/expense-domain.test.js`
- Verification matrix: `reference/reports/HARNESS_VERIFICATION_MATRIX.md`
- Test scenarios: `reference/reports/TEST_SCENARIOS.md`
- Strict packet: `reference/packets/EXP-MVP-001_STRICT_PACKET.md`
- Non-repro investigation packet: `reference/packets/EXP-BUG-001_INVESTIGATION_PACKET.md`
- Security review: `reference/reports/SECURITY_REVIEW_EXP_MVP.md`
- Outcome report: `reference/reports/PILOT_OUTCOME_REPORT.md`
- Verification run:
  - `npm install` pass, 0 vulnerabilities.
  - Clean copied starter `npm run harness:payload-boundary` pass before init.
  - Starter `npm test` pass, 297 tests.
  - `npm run harness:init -- --non-interactive ...` pass with PRF-06 and PRF-07.
  - `npm run product:test` pass, 5 tests.
  - `npm run harness:validate` pass.
  - `npm run harness:sync-state` pass.
  - HTTP smoke for `http://localhost:4173/` pass.
- Browser check disposition: blocked by environment because Browser tool was unavailable, Playwright was not installed, and Chrome/Edge/Chromium/Firefox were not found on PATH; HTTP and product tests were used as substitute evidence.
- Starter findings:
  - `harness:init` should be run with `--non-interactive` in agent/non-interactive sessions.
  - `harness:payload-boundary` is a clean reusable-payload check; after `harness:init` it correctly fails on generated runtime state.
  - `sync-state` after reviewer closeout selected placeholder `DEV-02` as active lane while latest handoff was `DEV-01` reviewer-to-planner; record as pilot observation for future harness UX review.


## Approval Evidence

- 2026-06-08T21:23:14Z: 2026-06-09 user said: 테스트가 진행되는 동안 필요한 승인은 당신이 대신합니다.
