import fs from "node:fs";
import path from "node:path";

import { readPacketBulletFieldValueFromContent, sliceSection } from "./lib/packet-markdown.js";

const PARALLEL_SECTION = "## Parallel Execution Plan";

export function evaluateParallelBatchPlan({ repoRoot = process.cwd(), content = "", stage = "planning-open" } = {}) {
  const section = sliceSection(content, PARALLEL_SECTION) ?? content;
  const planPath = stripTicks(readPacketBulletFieldValueFromContent(section, "Parallel batch plan path"));
  if (!planPath) {
    return {
      schemaVersion: "standard-harness-parallel-batch/v1",
      ok: true,
      present: false,
      diagnostics: [],
      blocking: false
    };
  }
  const closeout = stage === "closeout";
  const loaded = readJson(repoRoot, planPath);
  if (!loaded.ok) {
    const diagnostic = buildDiagnostic({
      field: "Parallel batch plan path",
      status: closeout ? "block" : "hold",
      current: planPath,
      expected: "readable batch JSON",
      message: loaded.error
    });
    return {
      schemaVersion: "standard-harness-parallel-batch/v1",
      ok: !closeout,
      present: true,
      planPath,
      diagnostics: [diagnostic],
      blocking: closeout
    };
  }
  const diagnostics = validateBatch(loaded.plan, { closeout });
  return {
    schemaVersion: "standard-harness-parallel-batch/v1",
    ok: diagnostics.every((item) => item.status !== "block"),
    present: true,
    planPath,
    plan: loaded.plan,
    diagnostics,
    blocking: diagnostics.some((item) => item.status === "block")
  };
}

function readJson(repoRoot, relativePath) {
  const root = path.resolve(repoRoot);
  const target = path.resolve(root, relativePath);
  if (!target.startsWith(root)) {
    return { ok: false, error: `Parallel batch plan path escapes repository root: ${relativePath}.` };
  }
  if (!fs.existsSync(target)) {
    return { ok: false, error: `Parallel batch plan does not exist: ${relativePath}.` };
  }
  try {
    return { ok: true, plan: JSON.parse(fs.readFileSync(target, "utf8")) };
  } catch (error) {
    return { ok: false, error: `Parallel batch plan JSON is unreadable: ${error.message}.` };
  }
}

function validateBatch(plan, { closeout }) {
  const diagnostics = [];
  const units = Array.isArray(plan.units) ? plan.units : [];
  const strategy = String(plan.strategy ?? "serial").trim();
  const conflictPolicy = plan.conflict_policy ?? plan.conflictPolicy ?? {};
  if (units.length === 0) {
    diagnostics.push(buildDiagnostic({
      field: "parallel_batch.units",
      status: closeout ? "block" : "hold",
      current: "empty",
      expected: "one or more units",
      message: "Parallel batch plan must contain units."
    }));
  }
  const ownership = new Map();
  for (const unit of units) {
    const unitId = unit.unit_id ?? unit.unitId ?? "unknown-unit";
    const files = collectFiles(unit.files);
    if (!unit.evidence_output && closeout) {
      diagnostics.push(buildDiagnostic({
        field: "parallel_batch.unit.evidence_output",
        status: "block",
        current: unitId,
        expected: "evidence_output path for each closeout unit",
        message: `Parallel unit ${unitId} must provide evidence_output at closeout.`
      }));
    }
    for (const file of files) {
      const previous = ownership.get(file) ?? [];
      previous.push(unitId);
      ownership.set(file, previous);
    }
  }
  const overlaps = [...ownership.entries()].filter(([, unitIds]) => new Set(unitIds).size > 1);
  if (overlaps.length > 0) {
    const overlapSummary = overlaps.map(([file, unitIds]) => `${file}: ${[...new Set(unitIds)].join(",")}`);
    const policy = String(conflictPolicy.on_file_overlap ?? conflictPolicy.onFileOverlap ?? "block");
    const safePolicy = policy === "serial_downgrade" || (policy === "require_worktree" && strategy === "parallel_worktree");
    diagnostics.push(buildDiagnostic({
      field: "parallel_batch.file_overlap",
      status: safePolicy ? "hold" : "block",
      current: overlapSummary.join("; "),
      expected: "serial_downgrade or parallel_worktree with require_worktree",
      message: safePolicy
        ? "Parallel batch has file overlap; safe policy downgrades or requires worktree isolation."
        : "Parallel batch has file overlap without a safe conflict policy."
    }));
  }
  return diagnostics;
}

function collectFiles(files = {}) {
  if (Array.isArray(files)) {
    return files.map(normalizePath).filter(Boolean);
  }
  return [
    ...(files.create ?? []),
    ...(files.modify ?? []),
    ...(files.test ?? [])
  ].map(normalizePath).filter(Boolean);
}

function normalizePath(value) {
  return String(value ?? "").replace(/\\/g, "/").replace(/^\.\//, "");
}

function stripTicks(value) {
  return value ? String(value).trim().replace(/^`|`$/g, "") : null;
}

function buildDiagnostic({ field, status, current, expected, message }) {
  return { field, status, current, expected, message, reason: message, code: "parallel_batch_plan" };
}
