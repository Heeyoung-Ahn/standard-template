import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const FORBIDDEN_PATHS = [
  ".codex-plugin",
  "docs/planning",
  "docs/operator",
  "final-artifacts",
  "maintainer",
  "tests",
  "tools",
  ".harness/extensions",
  ".harness/memory",
  ".harness/packets",
  ".harness/profiles",
  ".harness/reports",
  ".harness/review-lenses",
  ".harness/rules",
  ".harness/schema",
  ".harness/skills",
  ".harness/state",
  ".harness/workflows",
  "Makefile",
  "UPGRADE_NOTES_v1.1.md"
];

function normalizeRelative(relativePath) {
  return relativePath.replaceAll(path.sep, "/").replace(/^\.\//, "");
}

export function checkPayloadBoundary({ root = process.cwd() } = {}) {
  const findings = [];
  for (const forbidden of FORBIDDEN_PATHS) {
    const candidate = path.join(root, forbidden);
    if (fs.existsSync(candidate)) {
      findings.push({
        severity: "block",
        path: forbidden,
        reason: "Root Codex Core Harness production-project artifact is not allowed in the reusable standard-harness payload."
      });
    }
  }

  const generatedRuntimeFindings = findGeneratedRuntimeArtifacts(root);
  findings.push(...generatedRuntimeFindings);

  return {
    ok: findings.length === 0,
    payloadRoot: root,
    forbiddenPathCount: findings.length,
    findings
  };
}

function findGeneratedRuntimeArtifacts(root) {
  const findings = [];
  const generatedArtifacts = [
    ".harness/operating_state.sqlite",
    ".harness/operating_state.sqlite-shm",
    ".harness/operating_state.sqlite-wal",
    ".agents/runtime/ACTIVE_CONTEXT.json",
    ".agents/runtime/ACTIVE_CONTEXT.md",
    ".agents/artifacts/VALIDATION_REPORT.json",
    ".agents/artifacts/VALIDATION_REPORT.md"
  ];

  for (const relativePath of generatedArtifacts) {
    const candidate = path.join(root, relativePath);
    if (fs.existsSync(candidate)) {
      findings.push({
        severity: "block",
        path: normalizeRelative(relativePath),
        reason: "Generated runtime state must not be prebuilt into the reusable standard-harness payload."
      });
    }
  }

  return findings;
}

export function runPayloadBoundaryCommand({ root = process.cwd(), json = true } = {}) {
  const result = checkPayloadBoundary({ root });
  const lines = json
    ? [JSON.stringify(result, null, 2)]
    : [
        `Payload boundary: ${result.ok ? "pass" : "fail"}`,
        `Forbidden findings: ${result.forbiddenPathCount}`,
        ...result.findings.map((finding) => `- ${finding.path}: ${finding.reason}`)
      ];
  return { result, output: lines.join("\n") };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const { result, output } = runPayloadBoundaryCommand({
    root: process.cwd(),
    json: !process.argv.includes("--text")
  });
  console.log(output);
  process.exitCode = result.ok ? 0 : 1;
}
