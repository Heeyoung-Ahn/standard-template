# SH-V28-REFAC-019 Test Suite Runtime-State Regeneration Boundary

**Date:** 2026-06-12  
**Packet:** `SH-V28-REFAC-019`  
**Recommended decision:** close / pass  
**Packet lifecycle note:** SH-019 packet status was not closed by implementation authority. Packet close/archive requires separate explicit operator approval.

## Summary

SH-019 traced and fixed the routine verification path that regenerated forbidden clean-payload runtime state.

The writer was not `pretest`; it was the test body in `preflight-boundary.test.js`, specifically:

```text
packet-preflight and validation-report CLI contracts keep headings and trailing JSON
```

That test executed `validation-report` with the reusable payload root as the process cwd. The command correctly produced the expected bootstrap hold, but it also created `.harness/operating_state.sqlite` in the reusable payload. The fix runs the CLI contract test inside a test-owned copied starter temp root created with `seedStarterRepo()`, preserving the CLI contract assertions while preventing payload-root runtime state creation.

## Initial Reproduction

Initial clean-state check from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```text
operating_state.sqlite: False
operating_state.sqlite-shm: False
operating_state.sqlite-wal: False
```

Initial payload boundary:

```json
{
  "ok": true,
  "mode": "clean-payload",
  "forbiddenPathCount": 0,
  "findings": []
}
```

Reproduction:

```powershell
npm test
```

Result: pass, exit `0`, `369/369`.

Immediate post-test state:

```text
operating_state.sqlite: True
operating_state.sqlite-shm: False
operating_state.sqlite-wal: False
```

Immediate post-test payload boundary:

```json
{
  "ok": false,
  "mode": "clean-payload",
  "forbiddenPathCount": 1,
  "findings": [
    {
      "severity": "block",
      "path": ".harness/operating_state.sqlite",
      "reason": "Generated runtime state must not be prebuilt into the reusable standard-harness payload."
    }
  ]
}
```

## Creation-Source Trace

Candidate search:

```powershell
rg -n "operating_state|sqlite|open.*state|stateStore|create.*state|ensure.*state|bootstrap" .harness/runtime .harness/test package.json
```

Lifecycle isolation:

- `npm run pretest`: pass, exit `0`, left all three SQLite runtime-state paths absent.
- `node --test .harness/test/*.test.js`: pass, exit `0`, created `.harness/operating_state.sqlite`.

File isolation:

```text
clean active-context.test.js exit=0
...
clean payload-boundary.test.js exit=0
CREATED preflight-boundary.test.js exit=0
```

Exact test-name isolation:

```powershell
node --test --test-name-pattern "packet-preflight and validation-report CLI contracts" .harness/test/preflight-boundary.test.js
```

Before the fix this passed with exit `0` and created `.harness/operating_state.sqlite`.

Root cause:

- `preflight-boundary.test.js` had `const starterRoot = path.resolve(process.cwd())`.
- `runHarnessCli()` used that payload root as `cwd`.
- The focused CLI contract test ran `validation-report` from the reusable payload root.
- `validation-report` returned the expected bootstrap hold but opened/created `.harness/operating_state.sqlite`.

## Changed Files

Modified:

- `final-artifacts/standard-harness/.harness/test/preflight-boundary.test.js`

Change summary:

- Removed the payload-root `starterRoot` cwd constant.
- Created a test-owned temp starter root inside the CLI contract test:

```js
const cliRoot = fs.mkdtempSync(path.join(os.tmpdir(), "preflight-cli-contract-"));
seedStarterRepo(cliRoot);
```

- Passed `cliRoot` into `runHarnessCli()`.
- Added an assertion that the payload root does not contain `.harness/operating_state.sqlite` after the CLI contract test.

The fix is test isolation, not production runtime behavior change.

## Rejected Alternatives

- Final-state cleanup after `npm test`: rejected because it would mask a test that writes forbidden payload-root runtime state.
- Broad after-test cleanup: rejected because it could hide real clean-payload blockers and risks deleting unrelated `.harness` content.
- `.gitignore` broadening: rejected because the file was already ignored; clean-payload boundary still must block prebuilt runtime state.
- Payload-boundary weakening: rejected because the guard is the release-critical check that found the issue.
- Production runtime change: not needed; the bug was a test using the reusable payload root as a mutable CLI cwd.

## Verification

Focused test-name verification after fix:

```powershell
node --test --test-name-pattern "packet-preflight and validation-report CLI contracts" .harness/test/preflight-boundary.test.js
```

Result: pass, exit `0`, `1/1`.

Post-focused-test SQLite state:

```text
operating_state.sqlite: False
operating_state.sqlite-shm: False
operating_state.sqlite-wal: False
```

Focused file verification:

```powershell
node --test .harness/test/preflight-boundary.test.js
```

Result: pass, exit `0`, `7/7`.

Post-file-test SQLite state:

```text
operating_state.sqlite: False
operating_state.sqlite-shm: False
operating_state.sqlite-wal: False
```

First full payload test:

```powershell
npm test
```

Result: pass, exit `0`, `369/369`.

Immediate post-test SQLite state:

```text
operating_state.sqlite: False
operating_state.sqlite-shm: False
operating_state.sqlite-wal: False
```

Immediate post-test payload boundary:

```json
{
  "ok": true,
  "mode": "clean-payload",
  "forbiddenPathCount": 0,
  "findings": []
}
```

Clean-starter validation:

```powershell
npm run harness:validate
```

Result: expected clean-starter hold, exit `1`, `starter_bootstrap_pending`.

Validation report:

```powershell
npm run harness:validation-report
```

Result: expected clean-starter hold, exit `1`, `writeMode: read-only-bootstrap-pending`, `markdownPath: null`, `jsonPath: null`.

Post-validate/report SQLite state:

```text
operating_state.sqlite: False
operating_state.sqlite-shm: False
operating_state.sqlite-wal: False
```

Post-validate/report payload boundary:

```json
{
  "ok": true,
  "mode": "clean-payload",
  "forbiddenPathCount": 0,
  "findings": []
}
```

Second full payload test:

```powershell
npm test
```

Result: pass, exit `0`, `369/369`.

Final SQLite state:

```text
operating_state.sqlite: False
operating_state.sqlite-shm: False
operating_state.sqlite-wal: False
```

Final payload boundary:

```json
{
  "ok": true,
  "mode": "clean-payload",
  "forbiddenPathCount": 0,
  "findings": []
}
```

Root validation:

```powershell
py tools\harness_cli.py validate
```

Result:

```json
{
  "summary": {
    "errors": 0,
    "warnings": 0,
    "info": 0
  },
  "issues": []
}
```

Final ignored-status check:

```powershell
git status --short --ignored final-artifacts/standard-harness/.harness/operating_state.sqlite final-artifacts/standard-harness/.harness/operating_state.sqlite-shm final-artifacts/standard-harness/.harness/operating_state.sqlite-wal
```

Result: no output.

Final payload diff:

```powershell
git diff --name-only -- final-artifacts/standard-harness
```

Result:

```text
final-artifacts/standard-harness/.harness/test/preflight-boundary.test.js
```

Final root status:

```text
D  .harness/packets/planned/SH-V28-REFAC-019-test-suite-runtime-state-regeneration-boundary.md
M  final-artifacts/standard-harness/.harness/test/preflight-boundary.test.js
?? .harness/packets/active/SH-V28-REFAC-019-test-suite-runtime-state-regeneration-boundary.md
```

## Security Note

- No secrets, dependency changes, deployment, release, package/export/archive, starter initialization, compatibility deletion, approval-state mutation, or payload-boundary weakening were introduced.
- The only runtime/test behavior change is test isolation for a CLI contract test.
- Diagnostic cleanup during investigation used only the guard-approved exact `Remove-Item -LiteralPath` command for the three SQLite runtime-state paths.
- No wildcard or recursive deletion was used as a fix.
- No root operating-harness code, tests, tools, rules, package files, or state files were changed.

## Residual Risk

- SH-019 verifies repeated `npm test` followed immediately by `npm run harness:payload-boundary` in the local Windows environment.
- This does not approve release, package/export, deployment, final readiness, starter initialization, approval-state mutation, compatibility deletion, or payload-boundary weakening.

## Recommendation

Recommend closing `SH-V28-REFAC-019` as `pass` after operator approval to mutate packet lifecycle status.
