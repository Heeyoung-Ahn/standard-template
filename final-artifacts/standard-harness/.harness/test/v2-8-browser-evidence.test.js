import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import {
  auditBrowserEvidenceManifestAtPath,
  buildBrowserEvidenceManifest,
  buildCodexBrowserPrompt,
  evaluateBrowserEvidenceBinding,
  runBrowserEvidenceCommand
} from "../runtime/state/browser-evidence.js";
import { runPacketPreflightCommand } from "../runtime/state/packet-preflight.js";

function tempRepo(prefix = "v28-browser-") {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  fs.mkdirSync(path.join(repoRoot, "reference", "packets"), { recursive: true });
  fs.mkdirSync(path.join(repoRoot, "reference", "evidence", "manifests"), { recursive: true });
  fs.mkdirSync(path.join(repoRoot, "evidence", "browser", "codex"), { recursive: true });
  fs.mkdirSync(path.join(repoRoot, "evidence", "browser", "playwright"), { recursive: true });
  return repoRoot;
}

function writeCodexArtifacts(repoRoot) {
  fs.writeFileSync(path.join(repoRoot, "evidence", "browser", "codex", "app-smoke-flow.png"), "png fixture\n", "utf8");
  fs.writeFileSync(path.join(repoRoot, "evidence", "browser", "codex", "primary-journey-flow.png"), "png fixture\n", "utf8");
  fs.writeFileSync(path.join(repoRoot, "evidence", "browser", "codex", "codex-browser-session.md"), "session fixture\n", "utf8");
  fs.writeFileSync(path.join(repoRoot, "evidence", "browser", "codex", "console.log"), "console fixture\n", "utf8");
}

function writePlaywrightArtifacts(repoRoot) {
  fs.writeFileSync(path.join(repoRoot, "evidence", "browser", "playwright", "app-smoke-flow.png"), "png fixture\n", "utf8");
  fs.writeFileSync(path.join(repoRoot, "evidence", "browser", "playwright", "trace.zip"), "trace fixture\n", "utf8");
  fs.writeFileSync(path.join(repoRoot, "evidence", "browser", "playwright", "console.log"), "console fixture\n", "utf8");
}

function writePacket(repoRoot, packetPath, manifestPath) {
  fs.writeFileSync(path.join(repoRoot, packetPath), [
    "# V2.8 Browser Packet",
    "",
    "## Quick Decision Header",
    "| Item | Current | Needed | Notes |",
    "|---|---|---|---|",
    "| Work item | WI-BROWSER | WI-BROWSER | - |",
    "| Ready For Code | approved | approved | - |",
    "| Gate profile | contract | contract | - |",
    "| Risk if started now | high | high | - |",
    "| Delivery route mode | role-by-role | role-by-role | - |",
    "| Route class | packet-path | packet-path | - |",
    "| Change zone | load-bearing | load-bearing | - |",
    "| User-facing impact | high | high | - |",
    "| Layer classification | load-bearing | load-bearing | - |",
    "| Active profile dependencies | PRF-07, PRF-09 | PRF-07, PRF-09 | - |",
    "| Profile evidence status | approved | approved | - |",
    "| UX archetype status | approved | approved | - |",
    "| UX deviation status | none | none | - |",
    "| Environment topology status | approved | approved | - |",
    "| Domain foundation status | approved | approved | - |",
    "| Authoritative source intake status | not-needed | not-needed | - |",
    "| Shared-source wave status | not-needed | not-needed | - |",
    "| Packet exit gate status | approved | approved | - |",
    "| Existing system dependency | none | none | - |",
    "| New authoritative source impact | none | none | - |",
    "",
    "## Proposed Scope",
    "- Risk overlay: browser-evidence, evidence-quality",
    "- Browser evidence required: yes",
    "- Browser evidence status: pass",
    `- Browser evidence manifest path: ${manifestPath}`,
    "- Changed files: src/web/index.html; src/web/app.js",
    "- Schema impact classification: none",
    "",
    "## Modeling Impact",
    "- Modeling impact status: required",
    "- Critical User Journey: user opens dashboard and approves an item.",
    "- API contract: local browser flow.",
    "- Component responsibility: UI triggers product actions.",
    "- Allowed dependency direction: UI calls local server only.",
    "- Data ownership: packet-local fixture data.",
    "- Public contract vs internal/scratch field: UI state and report link.",
    "- Promoted modeling artifact: not-needed",
    "- Not-needed rationale: packet-local modeling is sufficient.",
    "- Changed-file / classification evidence: src/web files.",
    "",
    "## Planner Packet Challenge Review",
    "- Challenge reviewer: independent reviewer",
    "- Challenge reviewer independence basis: not packet author",
    "- Source refs reviewed: packet and browser schema",
    "- Challenge status: pass",
    "- Parent objective coverage: strict browser evidence blocks static closeout",
    "- Deferred scope with named follow-up: none",
    "- Acceptance proves behavior change: closeout blocks static-only browser evidence",
    "- Failure fixture or failure condition: static-only browser manifest",
    "- Reviewer closeout hold basis: missing real-browser evidence",
    "- First-wave limit check: browser evidence only",
    "- Guidance-only sufficiency rationale: runtime enforcement exists",
    "- Challenge evidence artifact path: reference/evidence/manifests/WI-BROWSER-browser.json",
    "- Findings disposition: no findings",
    "- Required corrections applied: not-needed",
    "- No self-approval claim: independent reviewer",
    "",
    "## Verification Manifest",
    "- Ready For Code: approved",
    "- validator: pass",
    `- Browser evidence manifest path: ${manifestPath}`,
    "",
    "## Evidence Manifest",
    `- Browser evidence manifest path: ${manifestPath}`,
    "",
    "## 15. Packet Exit Quality Gate",
    "- Packet exit quality gate reference: reference/artifacts/PACKET_EXIT_QUALITY_GATE.md",
    "- Packet exit metadata gate reference: reference/artifacts/PACKET_EXIT_QUALITY_GATE.md",
    "- Exit recommendation: approved",
    "- Packet exit metadata exit recommendation: approved",
    "- Source parity result: pass",
    "- Packet exit metadata source parity result: pass",
    "- Validation / security / cleanup evidence: pass",
    "- Packet exit metadata validation / security / cleanup evidence: pass"
  ].join("\n"), "utf8");
}

test("v2.8 can generate a Codex Browser validation prompt", () => {
  const repoRoot = tempRepo();
  try {
    const result = buildCodexBrowserPrompt({
      repoRoot,
      options: {
        packet: "reference/packets/PKT-BROWSER.md",
        workItem: "WI-BROWSER",
        baseUrl: "http://127.0.0.1:3000"
      }
    });
    assert.equal(result.ok, true);
    assert.match(result.prompt, /Run this validation in Codex Browser/);
    assert.match(result.prompt, /APP-SMOKE-FLOW/);
    assert.match(result.prompt, /browser-evidence -- intake/);
  } finally {
    fs.rmSync(repoRoot, { recursive: true, force: true });
  }
});

test("v2.8 browser evidence accepts packet-bound Codex Browser screenshot and observed result", () => {
  const repoRoot = tempRepo();
  try {
    writeCodexArtifacts(repoRoot);
    const result = buildBrowserEvidenceManifest({
      repoRoot,
      options: {
        engine: "codex-browser",
        mode: "codex-browser",
        status: "pass",
        workItem: "WI-BROWSER",
        packet: "reference/packets/PKT-BROWSER.md",
        sourceCommand: "Codex Browser validation session",
        screenshot: "evidence/browser/codex/app-smoke-flow.png,evidence/browser/codex/primary-journey-flow.png",
        session: "evidence/browser/codex/codex-browser-session.md",
        log: "evidence/browser/codex/console.log",
        observedResult: "Codex Browser validated app smoke and primary journey flows.",
        scenarioResult: "APP-SMOKE-FLOW=pass:Application shell rendered;PRIMARY-JOURNEY-FLOW=pass:Primary journey matched acceptance criteria",
        consoleErrors: "none",
        networkErrors: "none",
        output: "reference/evidence/manifests/WI-BROWSER-browser.json"
      }
    });
    assert.equal(result.ok, true);
    assert.equal(result.manifest.browser_details.browser_mode, "codex_browser");
    assert.equal(result.manifest.browser_details.browser_engine, "codex-browser");
    fs.writeFileSync(path.join(repoRoot, result.targetPath), JSON.stringify(result.manifest, null, 2), "utf8");
    const audit = auditBrowserEvidenceManifestAtPath({ repoRoot, manifestPath: result.targetPath, strict: true });
    assert.equal(audit.ok, true);
  } finally {
    fs.rmSync(repoRoot, { recursive: true, force: true });
  }
});

test("v2.8 keeps Playwright as an optional real-browser evidence source", () => {
  const repoRoot = tempRepo();
  try {
    writePlaywrightArtifacts(repoRoot);
    const result = buildBrowserEvidenceManifest({
      repoRoot,
      options: {
        mode: "playwright",
        engine: "playwright",
        status: "pass",
        workItem: "WI-BROWSER",
        packet: "reference/packets/PKT-BROWSER.md",
        sourceCommand: "npm run browser:playwright:evidence",
        screenshot: "evidence/browser/playwright/app-smoke-flow.png",
        trace: "evidence/browser/playwright/trace.zip",
        log: "evidence/browser/playwright/console.log",
        output: "reference/evidence/manifests/WI-BROWSER-browser.json"
      }
    });
    assert.equal(result.ok, true);
    assert.equal(result.manifest.browser_details.browser_mode, "playwright");
    fs.writeFileSync(path.join(repoRoot, result.targetPath), JSON.stringify(result.manifest, null, 2), "utf8");
    const audit = auditBrowserEvidenceManifestAtPath({ repoRoot, manifestPath: result.targetPath, strict: true });
    assert.equal(audit.ok, true);
  } finally {
    fs.rmSync(repoRoot, { recursive: true, force: true });
  }
});

test("v2.8 browser evidence audit blocks static-only evidence in strict UI closeout", () => {
  const repoRoot = tempRepo();
  try {
    const result = runBrowserEvidenceCommand({
      repoRoot,
      args: [
        "create",
        "--apply",
        "--mode", "static",
        "--status", "warn",
        "--work-item", "WI-BROWSER",
        "--packet", "reference/packets/PKT-BROWSER.md",
        "--source-command", "curl http://127.0.0.1:4173",
        "--artifact", "evidence/browser/codex/console.log",
        "--output", "reference/evidence/manifests/WI-BROWSER-browser.json"
      ]
    });
    assert.equal(result.ok, true);
    const packetPath = "reference/packets/PKT-BROWSER.md";
    writePacket(repoRoot, packetPath, "reference/evidence/manifests/WI-BROWSER-browser.json");
    const content = fs.readFileSync(path.join(repoRoot, packetPath), "utf8");
    const binding = evaluateBrowserEvidenceBinding({ repoRoot, content, packetPath, workItemId: "WI-BROWSER", stage: "closeout", strict: true });
    assert.equal(binding.ok, false);
    assert(binding.diagnostics.some((diagnostic) => diagnostic.code === "no_real_browser_pass"));
  } finally {
    fs.rmSync(repoRoot, { recursive: true, force: true });
  }
});

test("packet-preflight recognizes Codex Browser evidence as satisfying the browser contract", () => {
  const repoRoot = tempRepo();
  try {
    writeCodexArtifacts(repoRoot);
    const manifestPath = "reference/evidence/manifests/WI-BROWSER-browser.json";
    const packetPath = "reference/packets/PKT-BROWSER.md";
    writePacket(repoRoot, packetPath, manifestPath);
    const result = runBrowserEvidenceCommand({
      repoRoot,
      args: [
        "intake", "--apply",
        "--status", "pass",
        "--work-item", "WI-BROWSER",
        "--packet", packetPath,
        "--screenshot", "evidence/browser/codex/app-smoke-flow.png,evidence/browser/codex/primary-journey-flow.png",
        "--session", "evidence/browser/codex/codex-browser-session.md",
        "--log", "evidence/browser/codex/console.log",
        "--observed-result", "Codex Browser validated the packet-defined UI flow.",
        "--scenario-result", "APP-SMOKE-FLOW=pass:Application shell rendered",
        "--scenario-result", "PRIMARY-JOURNEY-FLOW=pass:Primary journey matched acceptance criteria",
        "--console-errors", "none",
        "--network-errors", "none",
        "--output", manifestPath
      ]
    });
    assert.equal(result.ok, true);
    const preflight = runPacketPreflightCommand({
      repoRoot,
      dbPath: path.join(repoRoot, ".harness", "operating_state.sqlite"),
      args: ["--stage", "closeout", "--packet", packetPath, "--work-item", "WI-BROWSER", "--strict-browser-evidence"]
    });
    assert.equal(preflight.browserEvidence.ok, true);
    assert.equal(preflight.browserEvidence.audits[0].browserEngine, "codex-browser");
    assert(!preflight.errors.some((message) => /no_real_browser_pass|static-only|Playwright trace/i.test(message)));
  } finally {
    fs.rmSync(repoRoot, { recursive: true, force: true });
  }
});

test("packet-preflight blocks UI closeout when browser evidence is static only", () => {
  const repoRoot = tempRepo();
  try {
    const manifestPath = "reference/evidence/manifests/WI-BROWSER-browser.json";
    const packetPath = "reference/packets/PKT-BROWSER.md";
    writePacket(repoRoot, packetPath, manifestPath);
    fs.writeFileSync(path.join(repoRoot, manifestPath), JSON.stringify({
      schema_version: "standard-harness-evidence-manifest/v2.8",
      evidence_id: "BROWSER-WI-BROWSER",
      packet_path: packetPath,
      work_item_id: "WI-BROWSER",
      evidence_type: "browser",
      status: "pass",
      source_command: "curl http://127.0.0.1:4173",
      generated_at: "2026-06-09T00:00:00.000Z",
      artifact_paths: [],
      summary: "static smoke only",
      limitations: ["no real browser evidence"],
      browser_details: {
        schema_version: "standard-harness-browser-evidence/v2.8",
        browser_mode: "static",
        browser_engine: "static",
        runner: "curl",
        screenshot_paths: [],
        trace_path: null,
        session_artifact_path: null,
        log_path: null,
        scenario_results: [],
        observed_result: null,
        console_errors: [],
        network_errors: []
      }
    }, null, 2), "utf8");
    const result = runPacketPreflightCommand({
      repoRoot,
      dbPath: path.join(repoRoot, ".harness", "operating_state.sqlite"),
      args: ["--stage", "closeout", "--packet", packetPath, "--work-item", "WI-BROWSER", "--strict-browser-evidence"]
    });
    assert.equal(result.ok, false);
    assert(result.errors.some((message) => /Codex Browser|Playwright|real-browser|static/i.test(message)));
  } finally {
    fs.rmSync(repoRoot, { recursive: true, force: true });
  }
});
