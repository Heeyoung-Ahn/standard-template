import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { createOperatingStateStore } from "../runtime/state/operating-state-store.js";
import {
  buildAdapterManifest,
  buildConductorDashboard,
  buildReviewerProfileRecommendation,
  detectAutomationCandidates,
  evaluatePlanQuality,
  runP2Command,
  scanLearningStaleness
} from "../runtime/state/v2-p2-conductor.js";
import { seedStandardRepo } from "./dev05-test-helpers.js";

function makeRepo(prefix = "v2-p2-") {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  seedStandardRepo(repoRoot);
  fs.mkdirSync(path.join(repoRoot, ".agents", "learnings", "solutions"), { recursive: true });
  fs.mkdirSync(path.join(repoRoot, ".agents", "modes"), { recursive: true });
  fs.mkdirSync(path.join(repoRoot, ".agents", "runtime"), { recursive: true });
  return repoRoot;
}

function packet(content) {
  return {
    path: "reference/packets/PKT-P2.md",
    content,
    header: {
      readyForCode: "approved",
      riskClass: "high",
      riskIfStarted: "high",
      gateProfile: "contract",
      changeZone: "core",
      userFacingImpact: "medium",
      activeProfileDependencies: "PRF-02, PRF-06"
    }
  };
}

test("p2 reviewer profile recommends CSO, data, governance, staff, QA and UX from risk/profile/files", () => {
  const repoRoot = makeRepo();
  const result = buildReviewerProfileRecommendation({
    repoRoot,
    workItem: { workItemId: "WI-P2", title: "Approval spreadsheet auth workflow" },
    packet: packet("auth permission spreadsheet approval UI workflow"),
    changedFiles: ["src/auth/permissions.ts", "src/import/spreadsheet.ts", "src/workflow/approval.tsx"],
    stage: "review"
  });

  const required = result.requiredProfiles.map((profile) => profile.profileId);
  const recommended = result.recommendedProfiles.map((profile) => profile.profileId);
  assert(required.includes("qa-lead"));
  assert(required.includes("cso"));
  assert(required.includes("data-correctness"));
  assert(required.includes("governance"));
  assert(required.includes("staff-engineer"));
  assert(recommended.includes("ux-reviewer"));
});

test("p2 reviewer profile honors explicit risk and generic expense approval content", () => {
  const repoRoot = makeRepo();
  const result = buildReviewerProfileRecommendation({
    repoRoot,
    workItem: { workItemId: "EXP-01", title: "Small expense approval service" },
    packet: {
      path: "reference/packets/EXP-01.md",
      content: "Requester cannot self approve. Manager approval, finance confirmation, audit log, forbidden transition, and state transition checks are required.",
      header: {}
    },
    changedFiles: ["src/domain/service.js"],
    riskClass: "high",
    activeProfilesInput: ["PRF-06"],
    textHints: "expense finance access control permission approval rbac"
  });

  const required = result.requiredProfiles.map((profile) => profile.profileId);
  assert.equal(result.riskClass, "high");
  assert(result.activeProfiles.includes("PRF-06"));
  assert(required.includes("qa-lead"));
  assert(required.includes("cso"));
  assert(required.includes("governance"));
});

test("p2 reviewer-profile CLI accepts explicit risk profile and text hints", () => {
  const repoRoot = makeRepo();
  const result = runP2Command({
    repoRoot,
    outputDir: repoRoot,
    args: [
      "reviewer-profile",
      "--risk", "high",
      "--profiles", "PRF-06",
      "--files", "src/domain/service.js",
      "--text", "expense finance approval forbidden state transition access control audit"
    ]
  });

  const required = result.requiredProfiles.map((profile) => profile.profileId);
  assert.equal(result.ok, true);
  assert.equal(result.riskClass, "high");
  assert(result.activeProfiles.includes("PRF-06"));
  assert(required.includes("qa-lead"));
  assert(required.includes("cso"));
  assert(required.includes("governance"));
});

test("p2 learning staleness scanner flags old and missing learning references", () => {
  const repoRoot = makeRepo();
  fs.writeFileSync(
    path.join(repoRoot, ".agents", "learnings", "solutions", "SOL-OLD.md"),
    [
      "---",
      "solution_id: SOL-OLD",
      "source_packet_id: reference/packets/PKT-MISSING.md",
      "work_item_id: WI-OLD",
      "problem_type: bug",
      "last_verified_at: 2020-01-01",
      "file_refs: src/missing.ts",
      "---",
      "",
      "# Old Learning"
    ].join("\n"),
    "utf8"
  );

  const result = scanLearningStaleness({ repoRoot, now: "2026-01-01T00:00:00.000Z", thresholdDays: 180 });

  assert.equal(result.notes.length, 1);
  assert.equal(result.stale.length, 1);
  assert(result.stale[0].reasons.some((reason) => reason.code === "learning_file_reference_missing"));
  assert(result.stale[0].reasons.some((reason) => reason.code === "learning_last_verified_expired"));
});

test("p2 automation candidate scanner promotes repeated manual friction", () => {
  const repoRoot = makeRepo();
  fs.writeFileSync(
    path.join(repoRoot, ".agents", "artifacts", "SYSTEM_IMPROVEMENT_LEDGER.md"),
    [
      "# Ledger",
      "",
      "| Date | Work item | Feature work | System improvement | Learning captured | Next automation |",
      "|---|---|---:|---:|---|---|",
      "| 2026-01-01 | WI-1 | 1 | 1 | yes | automate spreadsheet header reconciliation |",
      "| 2026-01-02 | WI-2 | 1 | 1 | yes | automate spreadsheet header reconciliation |",
      "| 2026-01-03 | WI-3 | 1 | 1 | yes | automate spreadsheet header reconciliation |"
    ].join("\n"),
    "utf8"
  );

  const result = detectAutomationCandidates({ repoRoot, threshold: 3 });

  assert.equal(result.promotions.length, 1);
  assert.equal(result.promotions[0].count, 3);
});

test("p2 adapter manifest exposes safe commands and restricted git operations", () => {
  const repoRoot = makeRepo();
  fs.writeFileSync(
    path.join(repoRoot, ".agents", "runtime", "AGENT_CAPABILITY_REGISTRY.json"),
    JSON.stringify({ git_operations: { enabled: true, allowed: ["status", "diff"], restricted: ["push", "force-push"] } }, null, 2),
    "utf8"
  );

  const manifest = buildAdapterManifest({ repoRoot, target: "codex" });

  assert.equal(manifest.target, "codex");
  assert.equal(manifest.commands.validate, "npm run harness:validate");
  assert(manifest.capabilities.git_operations.restricted.includes("force-push"));
});

test("p2 dashboard does not create an operating-state DB when state is missing", () => {
  const repoRoot = makeRepo();
  const dbPath = path.join(repoRoot, ".harness", "operating_state.sqlite");

  const dashboard = buildConductorDashboard({ repoRoot, dbPath });

  assert.equal(dashboard.readOnlyEmptyState, true);
  assert.equal(fs.existsSync(dbPath), false);
  assert.equal(dashboard.summary.workItems, 0);
});

test("p2 plan-quality blocks user-facing Ready For Code packet without ship value contract", () => {
  const content = [
    "# Packet",
    "",
    "## Quick Decision Header",
    "| Item | Proposed | Why | Status |",
    "|---|---|---|---|",
    "| Ready For Code | approved | fixture | approved |",
    "| User-facing impact | medium | fixture | approved |",
    "",
    "## 1. Goal",
    "- Deliver budget approval UI.",
    "",
    "## 2. Non-Goal",
    "- No release.",
    "",
    "## 3. User Problem And Expected Outcome",
    "- User sees approval status.",
    "",
    "## 10. Acceptance",
    "- Approval state is visible."
  ].join("\n");

  const result = evaluatePlanQuality({ packet: { content, header: { readyForCode: "approved", userFacingImpact: "medium" } }, stage: "planning-open" });

  assert.equal(result.ok, false);
  assert(result.diagnostics.some((diagnostic) => diagnostic.field === "Ship Value Contract" && diagnostic.status === "block"));
});

test("p2 report --apply writes dashboard, stale index, and automation artifacts", () => {
  const repoRoot = makeRepo();
  const dbPath = path.join(repoRoot, ".harness", "operating_state.sqlite");
  const store = createOperatingStateStore({ dbPath });
  store.setReleaseState({
    releaseId: "current",
    currentStage: "implementation",
    releaseGateState: "open",
    currentFocus: "P2 report fixture",
    releaseGoal: "Exercise P2 report"
  });
  store.close();

  const result = runP2Command({ repoRoot, outputDir: repoRoot, dbPath, args: ["report", "--apply"] });

  assert.equal(result.ok, true);
  assert(result.artifactsWritten.includes(".agents/runtime/DASHBOARD.json"));
  assert.equal(fs.existsSync(path.join(repoRoot, ".agents/runtime/DASHBOARD.md")), true);
  assert.equal(fs.existsSync(path.join(repoRoot, ".agents/learnings/stale-index.json")), true);
});
