import fs from "node:fs";
import path from "node:path";

import {
  normalizePacketHeaderValue,
  readPacketBulletFieldValueFromContent,
  sliceSection
} from "./lib/packet-markdown.js";

const SECURITY_SECTION = "## CSO Security Review";
const SENSITIVE_PATTERNS = [
  /(?:^|\/)\.env(?:\.|$|\/)/i,
  /secret|credential|token|oauth|apikey|api-key|webhook|auth|permission|rbac|role/i,
  /package-lock\.json$|pnpm-lock\.yaml$|yarn\.lock$|bun\.lockb?$|ci\/|\.github\/workflows\//i
];
const SECRET_VALUE_PATTERNS = [
  /sk-[A-Za-z0-9_-]{20,}/,
  /ghp_[A-Za-z0-9_]{20,}/,
  /AKIA[0-9A-Z]{16}/,
  /xox[baprs]-[A-Za-z0-9-]{20,}/
];

export function evaluateSecurityReviewEvidence({ repoRoot = process.cwd(), content = "", packetPath = null, workItemId = null, stage = "planning-open", effectiveRisk = "low", changedFiles = [] } = {}) {
  const section = sliceSection(content, SECURITY_SECTION) ?? content;
  const fields = {
    status: normalizePacketHeaderValue(readField(section, "Security review evidence status") ?? readField(section, "CSO review status")),
    reportPath: stripTicks(readField(section, "Security review report path") ?? readField(section, "CSO report path")),
    decision: normalizePacketHeaderValue(readField(section, "Security review decision") ?? readField(section, "CSO decision")),
    scope: readField(section, "Security review evidence scope") ?? readField(section, "CSO scope")
  };
  const sensitiveFiles = changedFiles.filter((file) => SENSITIVE_PATTERNS.some((pattern) => pattern.test(file)));
  const required = ["high", "critical"].includes(effectiveRisk) || sensitiveFiles.length > 0 || mentionsSecuritySensitive(content);
  const closeout = stage === "closeout";
  const diagnostics = [];
  let report = null;

  if (required && closeout && !["pass", "approved", "not-needed"].includes(fields.status)) {
    diagnostics.push(diagnostic({
      field: "Security review evidence status",
      status: "block",
      current: fields.status || "missing",
      expected: "pass | approved | not-needed with rationale",
      message: "Required CSO/security review evidence is not closed at packet closeout."
    }));
  }

  if (fields.reportPath) {
    const loaded = readSecurityReport(repoRoot, fields.reportPath);
    if (!loaded.ok) {
      diagnostics.push(diagnostic({
        field: "Security review report path",
        status: closeout ? "block" : "hold",
        current: fields.reportPath,
        expected: "readable JSON report",
        message: loaded.error
      }));
    } else {
      report = loaded.report;
      diagnostics.push(...validateReportBinding({ report, packetPath, workItemId, closeout }));
      diagnostics.push(...validateReportFindings({ report, closeout }));
      diagnostics.push(...validateReportRedaction({ report, closeout }));
    }
  } else if (required && closeout) {
    diagnostics.push(diagnostic({
      field: "Security review report path",
      status: "block",
      current: "missing",
      expected: "packet-bound CSO report JSON",
      message: "Required security review must link a packet-bound JSON report."
    }));
  }

  const blocking = closeout && diagnostics.some((item) => item.status === "block");
  return {
    schemaVersion: "standard-harness-security-review/v1",
    ok: !blocking,
    required,
    effectiveRisk,
    sensitiveFiles,
    fields,
    report,
    diagnostics,
    blocking
  };
}

export function redactSensitiveText(value) {
  let redacted = String(value ?? "");
  for (const pattern of SECRET_VALUE_PATTERNS) {
    redacted = redacted.replace(pattern, "[REDACTED_SECRET]");
  }
  return redacted;
}

function readField(content, label) {
  return readPacketBulletFieldValueFromContent(content, label);
}

function stripTicks(value) {
  return value ? String(value).trim().replace(/^`|`$/g, "") : null;
}

function mentionsSecuritySensitive(content) {
  return /security-sensitive|auth\b|permission|secret|credential|webhook|dependency supply chain|ci\/cd/i.test(content);
}

function readSecurityReport(repoRoot, relativePath) {
  const target = path.resolve(repoRoot, relativePath);
  const root = path.resolve(repoRoot);
  if (!target.startsWith(root)) {
    return { ok: false, error: `Security report path escapes repository root: ${relativePath}.` };
  }
  if (!fs.existsSync(target)) {
    return { ok: false, error: `Security report does not exist: ${relativePath}.` };
  }
  try {
    return { ok: true, report: JSON.parse(fs.readFileSync(target, "utf8")) };
  } catch (error) {
    return { ok: false, error: `Security report JSON is unreadable: ${error.message}.` };
  }
}

function validateReportBinding({ report, packetPath, workItemId, closeout }) {
  const diagnostics = [];
  const reportPacketPath = report.packet_path ?? report.packetPath ?? report.packet_id ?? report.packetId;
  const reportWorkItemId = report.work_item_id ?? report.workItemId;
  if (packetPath && reportPacketPath && !matchesPacket(reportPacketPath, packetPath)) {
    diagnostics.push(diagnostic({
      field: "Security report packet binding",
      status: closeout ? "block" : "hold",
      current: reportPacketPath,
      expected: packetPath,
      message: "Security report is not bound to the active packet."
    }));
  }
  if (workItemId && reportWorkItemId && String(reportWorkItemId) !== String(workItemId)) {
    diagnostics.push(diagnostic({
      field: "Security report work item binding",
      status: closeout ? "block" : "hold",
      current: reportWorkItemId,
      expected: workItemId,
      message: "Security report is not bound to the active work item."
    }));
  }
  if (!reportPacketPath && !reportWorkItemId) {
    diagnostics.push(diagnostic({
      field: "Security report binding",
      status: closeout ? "block" : "hold",
      current: "missing",
      expected: "packet_id/packet_path or work_item_id",
      message: "Security report must identify the packet or work item it reviews."
    }));
  }
  return diagnostics;
}

function validateReportFindings({ report, closeout }) {
  const diagnostics = [];
  const decision = normalizePacketHeaderValue(report.decision ?? "");
  const findings = Array.isArray(report.findings) ? report.findings : [];
  if (["block", "blocked", "fail", "failed"].includes(decision)) {
    diagnostics.push(diagnostic({
      field: "Security review decision",
      status: closeout ? "block" : "hold",
      current: decision,
      expected: "pass or pass_with_findings without open high/critical findings",
      message: "Security review decision blocks closeout."
    }));
  }
  for (const finding of findings) {
    const severity = normalizePacketHeaderValue(finding.severity ?? "");
    const status = normalizePacketHeaderValue(finding.status ?? "open");
    const highImpact = ["high", "critical"].includes(severity);
    if (highImpact && !["fixed", "false-positive", "false_positive", "accepted"].includes(status)) {
      diagnostics.push(diagnostic({
        field: "Security finding disposition",
        status: closeout ? "block" : "hold",
        current: `${severity}/${status}`,
        expected: "high/critical findings fixed, accepted, or false_positive with rationale",
        message: "Open high/critical security finding blocks closeout."
      }));
    }
    if (!finding.file || finding.line == null) {
      diagnostics.push(diagnostic({
        field: "Security finding evidence",
        status: closeout ? "block" : "hold",
        current: finding.title ?? severity ?? "finding",
        expected: "file and line evidence",
        message: "Security findings in the main report require file and line evidence."
      }));
    }
  }
  return diagnostics;
}

function validateReportRedaction({ report, closeout }) {
  const raw = JSON.stringify(report);
  const diagnostics = [];
  for (const pattern of SECRET_VALUE_PATTERNS) {
    if (pattern.test(raw)) {
      diagnostics.push(diagnostic({
        field: "Security report redaction",
        status: closeout ? "block" : "hold",
        current: "raw secret-like token present",
        expected: "redacted sensitive values",
        message: "Security review artifact contains raw secret-like material."
      }));
      break;
    }
  }
  return diagnostics;
}

function matchesPacket(left, right) {
  const normalize = (value) => String(value ?? "").replace(/\\/g, "/").replace(/^\.\//, "");
  return normalize(left) === normalize(right) || path.basename(normalize(left)) === path.basename(normalize(right));
}

function diagnostic({ field, status, current, expected, message }) {
  return { field, status, current, expected, message, reason: message, code: "security_review_evidence" };
}
