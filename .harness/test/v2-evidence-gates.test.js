import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { buildLearningSolution, runLearningCommand } from "../runtime/state/compound-learning.js";
import { createOperatingStateStore } from "../runtime/state/operating-state-store.js";
import { evaluateParallelBatchPlan } from "../runtime/state/parallel-batch.js";
import { evaluateSecurityReviewEvidence } from "../runtime/state/security-evidence.js";
import { evaluateTddEvidenceContract } from "../runtime/state/tdd-evidence.js";

test("v2 TDD evidence gate blocks behavior-bearing closeout without RED/GREEN evidence", () => {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), "v2-tdd-missing-"));
  const content = [
    "# Packet",
    "",
    "## TDD Evidence Contract",
    "- TDD mode: required"
  ].join("\n");

  const result = evaluateTddEvidenceContract({
    repoRoot,
    content,
    stage: "closeout",
    changedFiles: ["src/budget/calculateBudget.ts"]
  });

  assert.equal(result.blocking, true);
  assert.equal(result.diagnostics.some((item) => item.field === "Red command"), true);
  assert.equal(result.diagnostics.some((item) => item.field === "Green command"), true);
});

test("v2 TDD evidence gate accepts closed RED/GREEN/REFACTOR evidence", () => {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), "v2-tdd-pass-"));
  fs.mkdirSync(path.join(repoRoot, "test"), { recursive: true });
  fs.writeFileSync(path.join(repoRoot, "test", "budget.test.ts"), "// failing regression then green\n", "utf8");
  const content = [
    "# Packet",
    "",
    "## TDD Evidence Contract",
    "- TDD mode: required",
    "- Red test file: test/budget.test.ts",
    "- Red command: npm test -- budget.test.ts",
    "- Red output excerpt: expected failure reproduced",
    "- Green command: npm test -- budget.test.ts",
    "- Green output excerpt: test passed",
    "- Refactor verified: yes"
  ].join("\n");

  const result = evaluateTddEvidenceContract({
    repoRoot,
    content,
    stage: "closeout",
    changedFiles: ["src/budget/calculateBudget.ts"]
  });

  assert.equal(result.ok, true);
  assert.equal(result.blocking, false);
  assert.deepEqual(result.diagnostics, []);
});

test("v2 CSO evidence gate blocks high-risk closeout without bound report", () => {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), "v2-cso-missing-"));
  const content = [
    "# Packet",
    "",
    "## CSO Security Review",
    "- Security review evidence status: pending"
  ].join("\n");

  const result = evaluateSecurityReviewEvidence({
    repoRoot,
    content,
    packetPath: "reference/packets/PKT-SEC.md",
    workItemId: "SEC-01",
    stage: "closeout",
    effectiveRisk: "high",
    changedFiles: ["src/auth/permissions.ts"]
  });

  assert.equal(result.required, true);
  assert.equal(result.blocking, true);
  assert.equal(result.diagnostics.some((item) => item.field === "Security review report path"), true);
});

test("v2 CSO evidence gate accepts packet-bound redacted pass report", () => {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), "v2-cso-pass-"));
  fs.mkdirSync(path.join(repoRoot, "reference", "reports"), { recursive: true });
  fs.writeFileSync(
    path.join(repoRoot, "reference", "reports", "SEC-01.json"),
    JSON.stringify({
      packet_path: "reference/packets/PKT-SEC.md",
      work_item_id: "SEC-01",
      decision: "pass",
      findings: [
        {
          severity: "low",
          status: "fixed",
          file: "src/auth/permissions.ts",
          line: 12,
          evidence_excerpt_redacted: "[REDACTED_SECRET]"
        }
      ]
    }, null, 2),
    "utf8"
  );
  const content = [
    "# Packet",
    "",
    "## CSO Security Review",
    "- Security review evidence status: pass",
    "- Security review report path: reference/reports/SEC-01.json",
    "- Security review decision: pass"
  ].join("\n");

  const result = evaluateSecurityReviewEvidence({
    repoRoot,
    content,
    packetPath: "reference/packets/PKT-SEC.md",
    workItemId: "SEC-01",
    stage: "closeout",
    effectiveRisk: "high",
    changedFiles: ["src/auth/permissions.ts"]
  });

  assert.equal(result.ok, true);
  assert.equal(result.blocking, false);
  assert.deepEqual(result.diagnostics, []);
});

test("v2 parallel batch gate blocks overlapping files without safe policy", () => {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), "v2-parallel-block-"));
  fs.mkdirSync(path.join(repoRoot, "reference", "batches"), { recursive: true });
  fs.writeFileSync(
    path.join(repoRoot, "reference", "batches", "PB-01.json"),
    JSON.stringify({
      batch_id: "PB-01",
      strategy: "parallel_shared",
      units: [
        { unit_id: "U-1", files: { modify: ["src/shared.ts"] } },
        { unit_id: "U-2", files: { modify: ["src/shared.ts"] } }
      ],
      conflict_policy: { on_file_overlap: "block" }
    }, null, 2),
    "utf8"
  );
  const content = [
    "# Packet",
    "",
    "## Parallel Execution Plan",
    "- Parallel batch plan path: reference/batches/PB-01.json"
  ].join("\n");

  const result = evaluateParallelBatchPlan({ repoRoot, content, stage: "closeout" });

  assert.equal(result.blocking, true);
  assert.equal(result.diagnostics.some((item) => item.field === "parallel_batch.file_overlap"), true);
});

test("v2 read-only empty store does not create on-disk DB", () => {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), "v2-readonly-store-"));
  const dbPath = path.join(repoRoot, ".harness", "operating_state.sqlite");
  const store = createOperatingStateStore({ dbPath, createIfMissing: false, migrate: false });
  assert.equal(store.readOnlyEmptyState, true);
  assert.equal(fs.existsSync(dbPath), false);
  assert.deepEqual(store.listWorkItems(), []);
  store.close();
  assert.equal(fs.existsSync(dbPath), false);
});

test("v2 compound learning command writes a packet-bound solution note", () => {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), "v2-learning-"));
  const dbPath = path.join(repoRoot, ".harness", "operating_state.sqlite");
  const result = runLearningCommand({
    repoRoot,
    outputDir: repoRoot,
    dbPath,
    args: [
      "--apply",
      "--packet", "reference/packets/PKT-01.md",
      "--work-item", "WI-01",
      "--solution-id", "SOL-TEST-01",
      "--summary", "Budget approval edge case fixed.",
      "--verification", "Regression test passed."
    ]
  });

  assert.equal(result.ok, true);
  assert.equal(result.written, true);
  assert.equal(fs.existsSync(path.join(repoRoot, result.solutionPath)), true);
  assert.match(fs.readFileSync(path.join(repoRoot, result.solutionPath), "utf8"), /source_packet_id: reference\/packets\/PKT-01.md/);
  assert.equal(fs.existsSync(path.join(repoRoot, ".agents", "learnings", "CONCEPTS.md")), true);
});

test("v2 compound learning preview validates required fields without writing", () => {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), "v2-learning-preview-"));
  const result = buildLearningSolution({
    repoRoot,
    outputDir: repoRoot,
    options: { packet: "reference/packets/PKT-01.md", workItem: "WI-01" }
  });

  assert.equal(result.ok, true);
  assert.equal(fs.existsSync(path.join(repoRoot, result.solutionPath)), false);
});
