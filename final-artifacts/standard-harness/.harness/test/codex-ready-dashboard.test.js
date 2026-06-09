import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { buildCodexReadinessDashboard } from "../runtime/state/codex-ready-dashboard.js";

function copyMinimalRepo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "codex-ready-"));
  fs.mkdirSync(path.join(dir, ".codex-plugin"), { recursive: true });
  fs.mkdirSync(path.join(dir, ".agents", "ssot"), { recursive: true });
  fs.mkdirSync(path.join(dir, "reference", "reviewer-profiles"), { recursive: true });
  fs.writeFileSync(path.join(dir, ".codex-plugin", "plugin.json"), JSON.stringify({ name: "standard-harness", version: "2.6.0", description: "x", skills: "./reference/skills/", interface: { category: "Coding", capabilities: ["Interactive", "Read", "Write"], defaultPrompt: ["x"] } }), "utf8");
  fs.writeFileSync(path.join(dir, ".agents", "ssot", "AI_OPERATING_CONTRACT.md"), "# ssot\n", "utf8");
  fs.writeFileSync(path.join(dir, "reference", "reviewer-profiles", "REVIEWER_PROFILE_INDEX.json"), JSON.stringify({ default_reviewers: ["correctness"], lane_reviewers: { standard: ["correctness"] }, profile_reviewers: {} }), "utf8");
  fs.writeFileSync(path.join(dir, "reference", "reviewer-profiles", "correctness.md"), "# Correctness\n", "utf8");
  return dir;
}

test("codex readiness holds on starter without active packet", () => {
  const dir = copyMinimalRepo();
  try {
    const result = buildCodexReadinessDashboard({ repoRoot: dir });
    assert.equal(result.verdict, "HOLD");
    assert(result.gates.some((gate) => gate.gate === "Active packet" && gate.status === "FAIL"));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
