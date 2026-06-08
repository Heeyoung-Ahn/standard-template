import fs from "node:fs";
import path from "node:path";

import {
  normalizePacketHeaderValue,
  readPacketBulletFieldValueFromContent,
  sliceSection
} from "./lib/packet-markdown.js";

const TDD_SECTION = "## TDD Evidence Contract";
const MODE_VALUES = new Set(["required", "exempt", "not-applicable", "not_applicable", "not-needed", "not_needed"]);
const BEHAVIOR_EXTENSIONS = new Set([
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".mjs",
  ".cjs",
  ".py",
  ".java",
  ".kt",
  ".kts",
  ".go",
  ".rs",
  ".cs",
  ".php",
  ".rb",
  ".swift",
  ".sql"
]);

export function evaluateTddEvidenceContract({ repoRoot = process.cwd(), content = "", stage = "planning-open", changedFiles = [] } = {}) {
  const section = sliceSection(content, TDD_SECTION) ?? content;
  const fields = {
    mode: normalizeMode(readField(section, "TDD mode") ?? readField(section, "TDD contract mode")),
    redTestFile: readField(section, "Red test file"),
    redCommand: readField(section, "Red command"),
    redOutputExcerpt: readField(section, "Red output excerpt"),
    greenCommand: readField(section, "Green command"),
    greenOutputExcerpt: readField(section, "Green output excerpt"),
    refactorVerified: readField(section, "Refactor verified"),
    exceptionReason: readField(section, "TDD exception reason"),
    approvedBy: readField(section, "TDD approved by")
  };
  const behaviorFiles = changedFiles.filter(isBehaviorBearingFile);
  const behaviorChange = behaviorFiles.length > 0;
  const required = behaviorChange || fields.mode === "required";
  const diagnostics = [];
  const closeout = stage === "closeout";

  if (!fields.mode && behaviorChange) {
    diagnostics.push(diagnostic({
      field: "TDD mode",
      status: closeout ? "block" : "hold",
      current: "missing",
      expected: "required | exempt | not-applicable",
      message: "Behavior-bearing changed files require an explicit TDD mode before closeout."
    }));
  }

  if (fields.mode && !MODE_VALUES.has(fields.mode)) {
    diagnostics.push(diagnostic({
      field: "TDD mode",
      status: closeout ? "block" : "hold",
      current: fields.mode,
      expected: "required | exempt | not-applicable",
      message: `TDD mode ${fields.mode} is not recognized.`
    }));
  }

  if (fields.mode === "required" || (!fields.mode && required)) {
    for (const [field, label] of [
      [fields.redTestFile, "Red test file"],
      [fields.redCommand, "Red command"],
      [fields.redOutputExcerpt, "Red output excerpt"],
      [fields.greenCommand, "Green command"],
      [fields.greenOutputExcerpt, "Green output excerpt"]
    ]) {
      if (!isClosedValue(field)) {
        diagnostics.push(diagnostic({
          field: label,
          status: closeout ? "block" : "hold",
          current: field || "missing",
          expected: "closed RED/GREEN evidence",
          message: `${label} is required when TDD mode is required.`
        }));
      }
    }
    if (fields.redTestFile && !relativeFileExists(repoRoot, fields.redTestFile)) {
      diagnostics.push(diagnostic({
        field: "Red test file",
        status: closeout ? "block" : "hold",
        current: fields.redTestFile,
        expected: "existing repository-relative test file",
        message: `Red test file does not exist: ${fields.redTestFile}.`
      }));
    }
    if (!isPositive(fields.refactorVerified)) {
      diagnostics.push(diagnostic({
        field: "Refactor verified",
        status: closeout ? "block" : "hold",
        current: fields.refactorVerified || "missing",
        expected: "yes | true | pass | not-needed",
        message: "Refactor verification must be closed after GREEN."
      }));
    }
  }

  if (fields.mode === "exempt") {
    if (!isClosedValue(fields.exceptionReason)) {
      diagnostics.push(diagnostic({
        field: "TDD exception reason",
        status: closeout ? "block" : "hold",
        current: fields.exceptionReason || "missing",
        expected: "explicit exception rationale",
        message: "TDD exemption requires an exception reason."
      }));
    }
    if (!isClosedValue(fields.approvedBy)) {
      diagnostics.push(diagnostic({
        field: "TDD approved by",
        status: closeout ? "block" : "hold",
        current: fields.approvedBy || "missing",
        expected: "reviewer or owner approval",
        message: "TDD exemption requires an approver."
      }));
    }
  }

  if (["not-applicable", "not_applicable", "not-needed", "not_needed"].includes(fields.mode) && behaviorChange) {
    diagnostics.push(diagnostic({
      field: "TDD mode",
      status: closeout ? "block" : "hold",
      current: fields.mode,
      expected: "required or exempt for behavior-bearing code",
      message: "Behavior-bearing changes cannot use TDD not-applicable without an approved exemption."
    }));
  }

  return {
    schemaVersion: "standard-harness-tdd-evidence/v1",
    ok: diagnostics.every((item) => item.status !== "block"),
    required,
    behaviorChange,
    behaviorFiles,
    fields,
    diagnostics,
    blocking: closeout && diagnostics.length > 0
  };
}

function readField(content, label) {
  return readPacketBulletFieldValueFromContent(content, label);
}

function normalizeMode(value) {
  const normalized = normalizePacketHeaderValue(value ?? "");
  return normalized || null;
}

function isBehaviorBearingFile(filePath) {
  const normalized = String(filePath ?? "").replace(/\\/g, "/").toLowerCase();
  if (!normalized || normalized.includes("/test") || normalized.includes("/tests") || normalized.includes("__tests__")) {
    return false;
  }
  if (/\.(md|mdx|txt|json|ya?ml|css|scss|png|jpg|jpeg|gif|svg)$/.test(normalized)) {
    return false;
  }
  return BEHAVIOR_EXTENSIONS.has(path.extname(normalized));
}

function relativeFileExists(repoRoot, relativePath) {
  const target = path.resolve(repoRoot, String(relativePath ?? "").replace(/^`|`$/g, ""));
  const root = path.resolve(repoRoot);
  return target.startsWith(root) && fs.existsSync(target);
}

function isClosedValue(value) {
  const normalized = normalizePacketHeaderValue(value ?? "");
  return Boolean(value) && !["pending", "draft", "todo", "tbd", "unknown", "missing", "fail", "hold"].includes(normalized);
}

function isPositive(value) {
  const normalized = normalizePacketHeaderValue(value ?? "");
  return ["yes", "true", "pass", "passed", "verified", "not-needed", "not_needed"].includes(normalized);
}

function diagnostic({ field, status, current, expected, message }) {
  return { field, status, current, expected, message, reason: message, code: "tdd_evidence_contract" };
}
