import fs from "node:fs";
import path from "node:path";

import { DEFAULT_DB_PATH } from "./operating-state-store.js";
import { withStore } from "./validation-core.js";

const DEFAULT_LEARNING_DIR = ".agents/learnings/solutions";
const CONCEPTS_PATH = ".agents/learnings/CONCEPTS.md";

export function runLearningCommand({ repoRoot = process.cwd(), outputDir = repoRoot, dbPath = DEFAULT_DB_PATH, args = [] } = {}) {
  const options = parseArgs(args);
  const result = buildLearningSolution({ repoRoot, outputDir, options });
  if (!result.ok || !options.apply) {
    return { command: "learning", apply: Boolean(options.apply), ...result };
  }
  fs.mkdirSync(path.dirname(result.absolutePath), { recursive: true });
  fs.writeFileSync(result.absolutePath, result.content, "utf8");
  ensureConceptsFile(repoRoot);
  withStore({ repoRoot, dbPath }, (store) => {
    store.upsertArtifact({
      artifactId: result.solutionId,
      path: result.solutionPath,
      category: "learning_solution",
      title: options.title ?? result.solutionId,
      sourceRef: options.packet,
      metadata: {
        workItemId: options.workItem,
        problemType: options.problemType ?? "implementation",
        v2Feature: "compound-learning"
      }
    });
    store.recordLearningSolution({
      solutionId: result.solutionId,
      sourcePacketId: options.packet,
      workItemId: options.workItem,
      problemType: options.problemType ?? "implementation",
      solutionPath: result.solutionPath,
      metadata: {
        title: options.title ?? result.solutionId,
        verification: options.verification ?? "pending"
      }
    });
  });
  return { command: "learning", apply: true, ...result, written: true, conceptsPath: CONCEPTS_PATH };
}

export function buildLearningSolution({ repoRoot = process.cwd(), outputDir = repoRoot, options = {} } = {}) {
  const errors = [];
  const packet = normalizeRelative(options.packet);
  const workItem = options.workItem ?? options.workItemId ?? null;
  if (!packet) {
    errors.push("Missing --packet for compound learning solution note.");
  }
  if (!workItem) {
    errors.push("Missing --work-item for compound learning solution note.");
  }
  const summary = options.summary ?? "pending";
  const verification = options.verification ?? "pending";
  const problemType = options.problemType ?? "implementation";
  const solutionId = options.solutionId ?? `SOL-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${safeId(workItem ?? "PACKET")}`;
  const solutionPath = normalizeRelative(options.output ?? `${DEFAULT_LEARNING_DIR}/${solutionId}.md`);
  const absolutePath = path.resolve(outputDir, solutionPath);
  const root = path.resolve(repoRoot);
  if (!absolutePath.startsWith(root)) {
    errors.push(`Learning solution path escapes repository root: ${solutionPath}.`);
  }
  const content = renderSolutionNote({ solutionId, packet, workItem, problemType, summary, verification, title: options.title });
  return {
    ok: errors.length === 0,
    errors,
    solutionId,
    solutionPath,
    absolutePath,
    content
  };
}

function renderSolutionNote({ solutionId, packet, workItem, problemType, summary, verification, title }) {
  return [
    "---",
    `solution_id: ${solutionId}`,
    `source_packet_id: ${packet}`,
    `work_item_id: ${workItem}`,
    `problem_type: ${problemType}`,
    "schema_version: standard-harness-learning-solution/v1",
    "---",
    "",
    `# ${title ?? solutionId}`,
    "",
    "## Problem",
    summary,
    "",
    "## Solution",
    summary,
    "",
    "## Verification",
    verification,
    "",
    "## Staleness Check",
    "- File refs exist: pending",
    "- Last verified at: pending"
  ].join("\n") + "\n";
}

function ensureConceptsFile(repoRoot) {
  const target = path.resolve(repoRoot, CONCEPTS_PATH);
  if (fs.existsSync(target)) {
    return;
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, "# Concepts\n\n> GENERATED/MAINTAINED learning index for compound closeout notes.\n", "utf8");
}

function parseArgs(args) {
  const options = {};
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (!arg.startsWith("--")) {
      continue;
    }
    const key = arg.slice(2).replace(/-([a-z])/g, (_, char) => char.toUpperCase());
    const next = args[index + 1];
    if (next == null || next.startsWith("--")) {
      options[key] = true;
      continue;
    }
    options[key] = next;
    index += 1;
  }
  return options;
}

function normalizeRelative(value) {
  return value ? String(value).replace(/\\/g, "/").replace(/^\.\//, "") : null;
}

function safeId(value) {
  return String(value ?? "item").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").toUpperCase();
}
