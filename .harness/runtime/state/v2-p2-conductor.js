import fs from "node:fs";
import path from "node:path";

import { createOperatingStateStore, DEFAULT_DB_PATH } from "./operating-state-store.js";
import { runValidator } from "./validation-core.js";
import { selectActiveWorkItem } from "./workflow-routing.js";
import {
  normalizePacketHeaderValue,
  parseDelimitedList,
  parseMarkdownTable,
  readPacketBulletFieldValueFromContent,
  readPacketHeaderValueFromContent,
  sliceSection
} from "./lib/packet-markdown.js";

export const P2_SCHEMA_VERSION = "standard-harness-v2.1-conductor-p2/v1";
export const DEFAULT_REVIEWER_PROFILE_DIR = ".agents/runtime/reviewer-profiles";
export const DEFAULT_STALE_INDEX_JSON = ".agents/learnings/stale-index.json";
export const DEFAULT_AUTOMATION_JSON = ".agents/runtime/automation-candidates.json";
export const DEFAULT_AUTOMATION_MD = ".agents/runtime/AUTOMATION_CANDIDATES.md";
export const DEFAULT_DASHBOARD_JSON = ".agents/runtime/DASHBOARD.json";
export const DEFAULT_DASHBOARD_MD = ".agents/runtime/DASHBOARD.md";
export const DEFAULT_ADAPTER_DIR = ".agents/runtime/adapters";
export const DEFAULT_LEARNING_SOLUTIONS_DIR = ".agents/learnings/solutions";
export const DEFAULT_SYSTEM_IMPROVEMENT_LEDGER = ".agents/artifacts/SYSTEM_IMPROVEMENT_LEDGER.md";
export const DEFAULT_CAPABILITY_REGISTRY = ".agents/runtime/AGENT_CAPABILITY_REGISTRY.json";
export const DEFAULT_REVIEWER_PROFILE_CATALOG = ".agents/modes/reviewer-profiles.json";

const DEFAULT_STALENESS_DAYS = 180;
const DEFAULT_AUTOMATION_THRESHOLD = 3;
const SECURITY_PATTERNS = [/auth/i, /permission/i, /rbac/i, /secret/i, /credential/i, /token/i, /webhook/i, /\.github\/workflows/i, /lock$/i, /package-lock\.json$/i, /pnpm-lock\.yaml$/i, /yarn\.lock$/i, /bun\.lockb?$/i];
const DATA_PATTERNS = [/spreadsheet/i, /excel/i, /csv/i, /etl/i, /import/i, /export/i, /reconciliation/i, /metric/i, /dashboard/i, /semantic-model/i, /schema/i, /migration/i, /database/i, /sql/i];
const GOVERNANCE_PATTERNS = [/approval/i, /workflow/i, /state-machine/i, /role/i, /permission/i, /audit/i, /policy/i, /exception/i];
const UI_PATTERNS = [/ui/i, /ux/i, /component/i, /screen/i, /page/i, /view/i, /dashboard/i, /form/i];
const RELEASE_PATTERNS = [/deploy/i, /release/i, /cutover/i, /rollback/i, /sre/i, /canary/i, /monitor/i, /topology/i, /ci/i, /cd/i];
const CORE_PATTERNS = [/architecture/i, /api/i, /contract/i, /runtime/i, /harness/i, /shared/i, /core/i, /integration/i, /boundary/i];

export function runP2Command({ repoRoot = process.cwd(), outputDir = repoRoot, dbPath = DEFAULT_DB_PATH, args = [] } = {}) {
  const parsed = parseArgs(args);
  const subcommand = parsed.positionals[0] ?? "report";
  const apply = Boolean(parsed.options.apply || parsed.options.write);
  if (subcommand === "reviewer-profile") {
    return runReviewerProfileCommand({ repoRoot, outputDir, dbPath, args: parsed.positionals.slice(1), options: parsed.options, apply });
  }
  if (subcommand === "learning-staleness" || subcommand === "stale-learnings") {
    return runLearningStalenessCommand({ repoRoot, outputDir, options: parsed.options, apply });
  }
  if (subcommand === "automation-candidates" || subcommand === "automation") {
    return runAutomationCandidatesCommand({ repoRoot, outputDir, options: parsed.options, apply });
  }
  if (subcommand === "adapter-manifest" || subcommand === "adapter") {
    return runAdapterManifestCommand({ repoRoot, outputDir, options: parsed.options, apply });
  }
  if (subcommand === "dashboard") {
    return runConductorDashboardCommand({ repoRoot, outputDir, dbPath, options: parsed.options, apply });
  }
  if (subcommand === "plan-quality") {
    return runPlanQualityCommand({ repoRoot, options: parsed.options });
  }
  if (subcommand === "report") {
    return runP2ConductorReport({ repoRoot, outputDir, dbPath, options: parsed.options, apply });
  }
  return {
    ok: false,
    command: "p2",
    subcommand,
    message: `Unsupported P2 subcommand: ${subcommand}`,
    supported: ["report", "reviewer-profile", "learning-staleness", "automation-candidates", "adapter-manifest", "dashboard", "plan-quality"]
  };
}

export function runP2ConductorReport({ repoRoot = process.cwd(), outputDir = repoRoot, dbPath = DEFAULT_DB_PATH, options = {}, apply = false } = {}) {
  const learning = scanLearningStaleness({ repoRoot, now: options.now, thresholdDays: numberOption(options.thresholdDays, DEFAULT_STALENESS_DAYS) });
  const automation = detectAutomationCandidates({ repoRoot, threshold: numberOption(options.threshold, DEFAULT_AUTOMATION_THRESHOLD) });
  const dashboard = buildConductorDashboard({ repoRoot, dbPath, learning, automation });
  const writes = [];
  if (apply) {
    const staleWrite = writeJsonArtifact(outputDir, DEFAULT_STALE_INDEX_JSON, learning);
    writes.push(staleWrite.relativePath);
    const automationJson = writeJsonArtifact(outputDir, DEFAULT_AUTOMATION_JSON, automation);
    const automationMd = writeTextArtifact(outputDir, DEFAULT_AUTOMATION_MD, renderAutomationMarkdown(automation));
    writes.push(automationJson.relativePath, automationMd.relativePath);
    const dashboardJson = writeJsonArtifact(outputDir, DEFAULT_DASHBOARD_JSON, dashboard);
    const dashboardMd = writeTextArtifact(outputDir, DEFAULT_DASHBOARD_MD, renderDashboardMarkdown(dashboard));
    writes.push(dashboardJson.relativePath, dashboardMd.relativePath);
  }
  return {
    ok: true,
    command: "p2",
    subcommand: "report",
    apply,
    schemaVersion: P2_SCHEMA_VERSION,
    learningSummary: summarizeLearningScan(learning),
    automationSummary: summarizeAutomationScan(automation),
    dashboardSummary: dashboard.summary,
    artifactsWritten: writes,
    nextAction: dashboard.summary.blockingFindings > 0
      ? "Resolve harness validation blockers before execution."
      : automation.promotions.length > 0
        ? "Promote repeated manual friction into a harness/system improvement packet."
        : learning.stale.length > 0
          ? "Refresh stale compound learning references before relying on them."
          : "P2 conductor surfaces are current."
  };
}

export function runReviewerProfileCommand({ repoRoot = process.cwd(), outputDir = repoRoot, dbPath = DEFAULT_DB_PATH, args = [], options = {}, apply = false } = {}) {
  const store = createOperatingStateStore({ dbPath: resolveDbPath(repoRoot, dbPath), createIfMissing: false, migrate: false });
  try {
    const workItem = resolveWorkItem({ store, repoRoot, workItemId: options.workItem ?? options.workItemId });
    const packet = workItem?.sourceRef ? readPacket(repoRoot, workItem.sourceRef) : null;
    const changedFiles = parseDelimitedList(options.changedFiles ?? options.files ?? packet?.header.changedFiles ?? "");
    const result = buildReviewerProfileRecommendation({ repoRoot, workItem, packet, changedFiles, stage: options.stage ?? "review" });
    let outputPath = null;
    if (apply) {
      const safeName = safeId(workItem?.workItemId ?? "unassigned-review");
      const artifact = writeJsonArtifact(outputDir, `${DEFAULT_REVIEWER_PROFILE_DIR}/${safeName}.json`, result);
      outputPath = artifact.relativePath;
    }
    return {
      ok: result.requiredProfiles.length > 0,
      command: "p2",
      subcommand: "reviewer-profile",
      apply,
      workItemId: workItem?.workItemId ?? null,
      packetPath: packet?.path ?? null,
      outputPath,
      ...result
    };
  } finally {
    store.close();
  }
}

export function buildReviewerProfileRecommendation({ repoRoot = process.cwd(), workItem = null, packet = null, changedFiles = [], stage = "review" } = {}) {
  const content = packet?.content ?? "";
  const profiles = loadReviewerProfileCatalog(repoRoot);
  const risk = normalizePacketHeaderValue(packet?.header.riskClass ?? packet?.header.riskIfStarted ?? workItem?.riskHint ?? workItem?.metadata?.riskClass ?? "normal");
  const gateProfile = normalizePacketHeaderValue(packet?.header.gateProfile ?? workItem?.metadata?.gateProfile ?? "standard");
  const changeZone = normalizePacketHeaderValue(packet?.header.changeZone ?? "");
  const activeProfiles = extractProfileIds(packet?.header.activeProfileDependencies ?? content);
  const userFacingImpact = normalizePacketHeaderValue(packet?.header.userFacingImpact ?? "none");
  const text = [content, workItem?.title, workItem?.domainHint, workItem?.riskHint, changedFiles.join("\n")].join("\n");
  const required = new Map();
  const recommended = new Map();

  addProfile(required, profiles, "qa-lead", "Every implementation closeout needs independent verification evidence.");

  if (["high", "critical"].includes(risk) || activeProfiles.some((id) => ["PRF-06", "PRF-10"].includes(id)) || matchesAny(text, SECURITY_PATTERNS)) {
    addProfile(required, profiles, "cso", "Security-sensitive risk, approval/BI profile, dependency, credential, auth, webhook, or CI/CD surface detected.");
  }
  if (activeProfiles.some((id) => ["PRF-02", "PRF-10"].includes(id)) || matchesAny(text, DATA_PATTERNS)) {
    addProfile(required, profiles, "data-correctness", "Authoritative source, spreadsheet, metric, database, reconciliation, or BI/data surface detected.");
  }
  if (activeProfiles.includes("PRF-06") || matchesAny(text, GOVERNANCE_PATTERNS)) {
    addProfile(required, profiles, "governance", "Approval workflow, role, permission, audit, exception, or policy surface detected.");
  }
  if (["core", "load-bearing"].includes(changeZone) || ["contract", "release"].includes(gateProfile) || matchesAny(text, CORE_PATTERNS)) {
    addProfile(required, profiles, "staff-engineer", "Core/load-bearing contract, architecture, API, integration, or shared runtime surface detected.");
  }
  if (userFacingImpact !== "none" || matchesAny(text, UI_PATTERNS)) {
    addProfile(recommended, profiles, "ux-reviewer", "User-facing or UI/UX surface detected.");
  }
  if (matchesAny(text, RELEASE_PATTERNS) || gateProfile === "release") {
    addProfile(required, profiles, "release-sre", "Deploy, cutover, rollback, monitoring, topology, or release gate detected.");
  }
  if (/harness|automation|system improvement|compound|learning|ledger/i.test(text)) {
    addProfile(recommended, profiles, "automation-governor", "Harness/system-improvement or compound-learning surface detected.");
  }

  return {
    schemaVersion: P2_SCHEMA_VERSION,
    stage,
    riskClass: risk || "normal",
    gateProfile: gateProfile || "standard",
    changeZone: changeZone || "unknown",
    activeProfiles,
    changedFiles,
    requiredProfiles: [...required.values()],
    recommendedProfiles: [...recommended.values()].filter((profile) => !required.has(profile.profileId)),
    minimumReviewSet: [...required.values()].map((profile) => profile.profileId)
  };
}

export function runLearningStalenessCommand({ repoRoot = process.cwd(), outputDir = repoRoot, options = {}, apply = false } = {}) {
  const result = scanLearningStaleness({ repoRoot, now: options.now, thresholdDays: numberOption(options.thresholdDays, DEFAULT_STALENESS_DAYS) });
  let outputPath = null;
  if (apply) {
    outputPath = writeJsonArtifact(outputDir, DEFAULT_STALE_INDEX_JSON, result).relativePath;
  }
  return {
    ok: true,
    command: "p2",
    subcommand: "learning-staleness",
    apply,
    outputPath,
    ...summarizeLearningScan(result),
    result
  };
}

export function scanLearningStaleness({ repoRoot = process.cwd(), now = new Date().toISOString(), thresholdDays = DEFAULT_STALENESS_DAYS } = {}) {
  const root = path.resolve(repoRoot);
  const dir = path.join(root, DEFAULT_LEARNING_SOLUTIONS_DIR);
  const scannedAt = new Date(now).toISOString();
  const notes = [];
  if (!fs.existsSync(dir)) {
    return {
      schemaVersion: P2_SCHEMA_VERSION,
      scannedAt,
      thresholdDays,
      root: DEFAULT_LEARNING_SOLUTIONS_DIR,
      notes,
      stale: []
    };
  }
  for (const fileName of fs.readdirSync(dir).filter((name) => name.endsWith(".md")).sort()) {
    const relativePath = path.posix.join(DEFAULT_LEARNING_SOLUTIONS_DIR, fileName);
    const absolutePath = path.join(root, relativePath);
    const content = fs.readFileSync(absolutePath, "utf8");
    const frontmatter = parseFrontmatter(content);
    const bodyFields = parseBodyFields(content);
    const fileRefs = unique([
      ...parseDelimitedList(frontmatter.files_changed ?? frontmatter.file_refs ?? frontmatter.affected_files ?? ""),
      ...parseDelimitedList(bodyFields["files changed"] ?? bodyFields["file refs"] ?? bodyFields["affected files"] ?? "")
    ]);
    const sourcePacketId = frontmatter.source_packet_id ?? bodyFields["source packet"] ?? bodyFields["source packet id"] ?? "";
    const lastVerifiedRaw = frontmatter.last_verified_at ?? bodyFields["last verified at"] ?? bodyFields["last verified"] ?? "";
    const reasons = [];
    for (const field of ["solution_id", "source_packet_id", "work_item_id", "problem_type"]) {
      if (!hasConcreteValue(frontmatter[field])) {
        reasons.push({ code: "learning_frontmatter_field_missing", field, message: `${relativePath} is missing ${field}.` });
      }
    }
    if (sourcePacketId && looksLikePath(sourcePacketId) && !relativeExists(root, sourcePacketId)) {
      reasons.push({ code: "learning_source_packet_missing", sourcePacketId, message: `${relativePath} cites missing source packet ${sourcePacketId}.` });
    }
    for (const ref of fileRefs) {
      if (!relativeExists(root, ref)) {
        reasons.push({ code: "learning_file_reference_missing", file: ref, message: `${relativePath} cites missing file reference ${ref}.` });
      }
    }
    const age = computeAgeDays(lastVerifiedRaw, scannedAt);
    if (!hasConcreteValue(lastVerifiedRaw) || String(lastVerifiedRaw).toLowerCase() === "pending") {
      reasons.push({ code: "learning_last_verified_missing", message: `${relativePath} does not have a concrete last_verified_at value.` });
    } else if (age != null && age > thresholdDays) {
      reasons.push({ code: "learning_last_verified_expired", ageDays: age, thresholdDays, message: `${relativePath} was last verified ${age} day(s) ago.` });
    } else if (age == null) {
      reasons.push({ code: "learning_last_verified_invalid", value: lastVerifiedRaw, message: `${relativePath} has invalid last_verified_at value ${lastVerifiedRaw}.` });
    }
    const note = {
      path: relativePath,
      solutionId: frontmatter.solution_id ?? path.basename(fileName, ".md"),
      sourcePacketId,
      workItemId: frontmatter.work_item_id ?? bodyFields["work item"] ?? bodyFields["work item id"] ?? "",
      problemType: frontmatter.problem_type ?? "unknown",
      fileRefs,
      lastVerifiedAt: hasConcreteValue(lastVerifiedRaw) ? lastVerifiedRaw : null,
      status: reasons.length > 0 ? "stale" : "fresh",
      reasons
    };
    notes.push(note);
  }
  return {
    schemaVersion: P2_SCHEMA_VERSION,
    scannedAt,
    thresholdDays,
    root: DEFAULT_LEARNING_SOLUTIONS_DIR,
    notes,
    stale: notes.filter((note) => note.status === "stale")
  };
}

export function runAutomationCandidatesCommand({ repoRoot = process.cwd(), outputDir = repoRoot, options = {}, apply = false } = {}) {
  const result = detectAutomationCandidates({ repoRoot, threshold: numberOption(options.threshold, DEFAULT_AUTOMATION_THRESHOLD) });
  const artifacts = [];
  if (apply) {
    artifacts.push(writeJsonArtifact(outputDir, DEFAULT_AUTOMATION_JSON, result).relativePath);
    artifacts.push(writeTextArtifact(outputDir, DEFAULT_AUTOMATION_MD, renderAutomationMarkdown(result)).relativePath);
  }
  return {
    ok: true,
    command: "p2",
    subcommand: "automation-candidates",
    apply,
    artifacts,
    ...summarizeAutomationScan(result),
    result
  };
}

export function detectAutomationCandidates({ repoRoot = process.cwd(), threshold = DEFAULT_AUTOMATION_THRESHOLD } = {}) {
  const root = path.resolve(repoRoot);
  const entries = [];
  const ledgerPath = path.join(root, DEFAULT_SYSTEM_IMPROVEMENT_LEDGER);
  if (fs.existsSync(ledgerPath)) {
    const content = fs.readFileSync(ledgerPath, "utf8");
    const table = parseMarkdownTable(content);
    if (table) {
      for (const row of table.rows) {
        const candidate = pickRowValue(row, ["Next automation", "Automation candidate", "System improvement", "Next Automation"]);
        const workItem = pickRowValue(row, ["Work item", "Work Item", "Item", "Date"]);
        if (hasConcreteValue(candidate)) {
          entries.push({ source: DEFAULT_SYSTEM_IMPROVEMENT_LEDGER, workItem, candidate, normalized: normalizeCandidate(candidate) });
        }
      }
    }
    for (const line of content.split(/\r?\n/)) {
      const match = line.match(/^[-*]\s*(?:Next automation|Automation candidate|Next Automation)\s*:\s*(.+)$/i);
      if (match && hasConcreteValue(match[1])) {
        entries.push({ source: DEFAULT_SYSTEM_IMPROVEMENT_LEDGER, candidate: match[1].trim(), normalized: normalizeCandidate(match[1]) });
      }
    }
  }
  const solutionDir = path.join(root, DEFAULT_LEARNING_SOLUTIONS_DIR);
  if (fs.existsSync(solutionDir)) {
    for (const fileName of fs.readdirSync(solutionDir).filter((name) => name.endsWith(".md"))) {
      const relativePath = path.posix.join(DEFAULT_LEARNING_SOLUTIONS_DIR, fileName);
      const content = fs.readFileSync(path.join(root, relativePath), "utf8");
      for (const line of content.split(/\r?\n/)) {
        const match = line.match(/^[-*]\s*(?:Next automation|Automation candidate|Automation or harness improvement candidate)\s*:\s*(.+)$/i);
        if (match && hasConcreteValue(match[1])) {
          entries.push({ source: relativePath, candidate: match[1].trim(), normalized: normalizeCandidate(match[1]) });
        }
      }
    }
  }
  const grouped = new Map();
  for (const entry of entries) {
    if (!entry.normalized) {
      continue;
    }
    const current = grouped.get(entry.normalized) ?? { candidate: entry.candidate, normalized: entry.normalized, count: 0, sources: [] };
    current.count += 1;
    current.sources.push({ source: entry.source, workItem: entry.workItem ?? null, candidate: entry.candidate });
    grouped.set(entry.normalized, current);
  }
  const candidates = [...grouped.values()].sort((left, right) => right.count - left.count || left.normalized.localeCompare(right.normalized));
  return {
    schemaVersion: P2_SCHEMA_VERSION,
    threshold,
    sourcePaths: [DEFAULT_SYSTEM_IMPROVEMENT_LEDGER, DEFAULT_LEARNING_SOLUTIONS_DIR],
    entries,
    candidates,
    promotions: candidates.filter((candidate) => candidate.count >= threshold)
  };
}

export function runAdapterManifestCommand({ repoRoot = process.cwd(), outputDir = repoRoot, options = {}, apply = false } = {}) {
  const target = safeTarget(options.target ?? "generic-agent");
  const result = buildAdapterManifest({ repoRoot, target });
  let outputPath = null;
  if (apply) {
    outputPath = writeJsonArtifact(outputDir, `${DEFAULT_ADAPTER_DIR}/${target}.json`, result).relativePath;
  }
  return {
    ok: true,
    command: "p2",
    subcommand: "adapter-manifest",
    apply,
    outputPath,
    manifest: result
  };
}

export function buildAdapterManifest({ repoRoot = process.cwd(), target = "generic-agent" } = {}) {
  const capabilityRegistry = readJsonIfExists(path.join(repoRoot, DEFAULT_CAPABILITY_REGISTRY)) ?? defaultCapabilityRegistry();
  const workflows = listMarkdownFiles(path.join(repoRoot, ".agents", "workflows")).map((filePath) => path.basename(filePath, ".md"));
  return {
    schemaVersion: P2_SCHEMA_VERSION,
    target: safeTarget(target),
    generatedAt: new Date().toISOString(),
    adapterBoundary: {
      purpose: "Describe how another agent runtime may consume Standard Harness without changing canonical governance artifacts.",
      canonicalSourceOfTruth: [".agents/artifacts/*", "reference/packets/*", ".harness/operating_state.sqlite"],
      generatedOutputsAreNotAuthority: [".agents/runtime/*", "reference/reports/*"]
    },
    workflows,
    commands: {
      validate: "npm run harness:validate",
      context: "npm run harness:context",
      packetPreflight: "npm run harness:packet-preflight",
      p2Report: "npm run harness:p2 -- report --apply"
    },
    capabilities: capabilityRegistry,
    evidenceContracts: {
      tdd: "RED/GREEN/REFACTOR evidence for behavior-bearing code.",
      security: "Packet-bound CSO review report for high/security-risk work.",
      parallel: "Parallel batch plan with file-overlap/worktree policy.",
      compound: "Closeout learning note with staleness scan."
    }
  };
}

export function runConductorDashboardCommand({ repoRoot = process.cwd(), outputDir = repoRoot, dbPath = DEFAULT_DB_PATH, options = {}, apply = false } = {}) {
  const dashboard = buildConductorDashboard({ repoRoot, dbPath });
  const artifacts = [];
  if (apply) {
    artifacts.push(writeJsonArtifact(outputDir, DEFAULT_DASHBOARD_JSON, dashboard).relativePath);
    artifacts.push(writeTextArtifact(outputDir, DEFAULT_DASHBOARD_MD, renderDashboardMarkdown(dashboard)).relativePath);
  }
  return {
    ok: true,
    command: "p2",
    subcommand: "dashboard",
    apply,
    artifacts,
    summary: dashboard.summary,
    dashboard
  };
}

export function buildConductorDashboard({ repoRoot = process.cwd(), dbPath = DEFAULT_DB_PATH, learning = null, automation = null } = {}) {
  const store = createOperatingStateStore({ dbPath: resolveDbPath(repoRoot, dbPath), createIfMissing: false, migrate: false });
  try {
    const validation = runValidator({ repoRoot, outputDir: repoRoot, dbPath });
    const workItems = store.listWorkItems();
    const decisions = store.listDecisions();
    const gateRisks = store.listGateRisks();
    const artifacts = store.listArtifacts();
    const learningScan = learning ?? scanLearningStaleness({ repoRoot });
    const automationScan = automation ?? detectAutomationCandidates({ repoRoot });
    const workByStatus = countBy(workItems, (item) => item.status ?? "unknown");
    const riskBySeverity = countBy(gateRisks, (risk) => risk.severity ?? "unknown");
    return {
      schemaVersion: P2_SCHEMA_VERSION,
      generatedAt: new Date().toISOString(),
      readOnlyEmptyState: Boolean(store.readOnlyEmptyState),
      summary: {
        validatorOk: validation.ok,
        blockingFindings: validation.findings.filter((finding) => finding.severity === "error").length,
        workItems: workItems.length,
        openDecisions: decisions.filter((decision) => decision.status === "open" && decision.decisionNeeded).length,
        openRisks: gateRisks.filter((risk) => risk.status === "open").length,
        staleLearnings: learningScan.stale.length,
        automationPromotions: automationScan.promotions.length
      },
      validation,
      workByStatus,
      riskBySeverity,
      artifactCount: artifacts.length,
      learning: summarizeLearningScan(learningScan),
      automation: summarizeAutomationScan(automationScan),
      conductorLoop: ["plan", "work", "review", "compound"],
      nextAction: automationScan.promotions.length > 0
        ? "Open a system-improvement packet for promoted automation candidates."
        : learningScan.stale.length > 0
          ? "Refresh stale compound learning notes."
          : validation.ok
            ? "Continue approved work under the conductor loop."
            : "Resolve validator blockers before execution."
    };
  } finally {
    store.close();
  }
}

export function runPlanQualityCommand({ repoRoot = process.cwd(), options = {} } = {}) {
  const packetPath = options.packet ?? options.packetPath;
  if (!packetPath) {
    return { ok: false, command: "p2", subcommand: "plan-quality", message: "Missing --packet path." };
  }
  const packet = readPacket(repoRoot, packetPath);
  if (!packet) {
    return { ok: false, command: "p2", subcommand: "plan-quality", message: `Packet not found: ${packetPath}.` };
  }
  const result = evaluatePlanQuality({ packet, stage: options.stage ?? "planning-open" });
  return { command: "p2", subcommand: "plan-quality", packetPath, ...result };
}

export function evaluatePlanQuality({ packet, stage = "planning-open" } = {}) {
  const content = packet?.content ?? "";
  const diagnostics = [];
  requireSectionText(content, "## 1. Goal", "Goal", diagnostics);
  requireSectionText(content, "## 2. Non-Goal", "Non-Goal", diagnostics);
  requireSectionText(content, "## 3. User Problem And Expected Outcome", "User Problem And Expected Outcome", diagnostics);
  requireAcceptance(content, diagnostics);
  const readyForCode = normalizePacketHeaderValue(packet?.header.readyForCode ?? readPacketHeaderValueFromContent(content, "Ready For Code") ?? "");
  const userFacingImpact = normalizePacketHeaderValue(packet?.header.userFacingImpact ?? readPacketHeaderValueFromContent(content, "User-facing impact") ?? "none");
  const shipValue = sliceSection(content, "## Ship Value Contract");
  if ((readyForCode === "approved" || stage === "closeout") && userFacingImpact !== "none") {
    if (!shipValue) {
      diagnostics.push(buildPlanDiagnostic("Ship Value Contract", "block", "missing", "user-visible value and human taste decision", "User-facing Ready For Code work must state the ship value contract."));
    } else {
      for (const field of ["User-visible value", "Human taste decision", "Ship decision"]) {
        if (!hasConcreteValue(readPacketBulletFieldValueFromContent(shipValue, field))) {
          diagnostics.push(buildPlanDiagnostic(field, "block", "missing", "concrete value", `${field} must be closed for user-facing work.`));
        }
      }
    }
  } else if (!shipValue) {
    diagnostics.push(buildPlanDiagnostic("Ship Value Contract", "warn", "missing", "recommended", "Plans-as-code prefers explicit value/taste/ship boundary even when not user-facing."));
  }
  const allocation = sliceSection(content, "## 50/50 Allocation Review");
  if (stage === "closeout" && !allocation) {
    diagnostics.push(buildPlanDiagnostic("50/50 Allocation Review", "warn", "missing", "feature/system improvement allocation", "Closeout should record reusable learning or system-improvement disposition."));
  }
  const blocking = diagnostics.some((diagnostic) => diagnostic.status === "block");
  return {
    ok: !blocking,
    schemaVersion: P2_SCHEMA_VERSION,
    stage,
    diagnostics,
    blocking
  };
}

function resolveWorkItem({ store, repoRoot, workItemId }) {
  if (workItemId) {
    return store.getWorkItem(workItemId);
  }
  return selectActiveWorkItem(store.listWorkItems(), { repoRoot }) ?? store.listWorkItems()[0] ?? null;
}

function readPacket(repoRoot, packetPath) {
  const normalized = normalizeRelativePath(packetPath);
  if (!normalized) {
    return null;
  }
  const absolutePath = path.resolve(repoRoot, normalized);
  if (!isInside(repoRoot, absolutePath) || !fs.existsSync(absolutePath)) {
    return null;
  }
  const content = fs.readFileSync(absolutePath, "utf8");
  return {
    path: normalized,
    absolutePath,
    content,
    header: {
      readyForCode: readPacketHeaderValueFromContent(content, "Ready For Code"),
      gateProfile: readPacketHeaderValueFromContent(content, "Gate profile"),
      riskClass: readPacketHeaderValueFromContent(content, "Risk class"),
      riskIfStarted: readPacketHeaderValueFromContent(content, "Risk if started now"),
      changeZone: readPacketHeaderValueFromContent(content, "Change zone"),
      userFacingImpact: readPacketHeaderValueFromContent(content, "User-facing impact"),
      activeProfileDependencies: readPacketHeaderValueFromContent(content, "Active profile dependencies"),
      changedFiles: readPacketBulletFieldValueFromContent(content, "Changed files")
    }
  };
}

function loadReviewerProfileCatalog(repoRoot) {
  const external = readJsonIfExists(path.join(repoRoot, DEFAULT_REVIEWER_PROFILE_CATALOG));
  const defaultProfiles = defaultReviewerProfileCatalog();
  if (!external?.profiles || typeof external.profiles !== "object") {
    return defaultProfiles;
  }
  return { ...defaultProfiles, ...external.profiles };
}

function defaultReviewerProfileCatalog() {
  return {
    "qa-lead": {
      profileId: "qa-lead",
      label: "QA Lead",
      mode: "qa",
      focus: ["acceptance evidence", "regression", "failure fixtures"]
    },
    cso: {
      profileId: "cso",
      label: "Chief Security Officer",
      mode: "cso",
      focus: ["threat model", "secret handling", "auth/permission", "supply chain"]
    },
    "data-correctness": {
      profileId: "data-correctness",
      label: "Data Correctness Reviewer",
      mode: "data-review",
      focus: ["authoritative sources", "spreadsheet mapping", "metric lineage", "reconciliation"]
    },
    governance: {
      profileId: "governance",
      label: "Governance Reviewer",
      mode: "governance",
      focus: ["approval boundary", "roles", "audit events", "state transitions"]
    },
    "staff-engineer": {
      profileId: "staff-engineer",
      label: "Staff Engineer",
      mode: "staff-engineer",
      focus: ["architecture", "contracts", "integration boundaries", "load-bearing changes"]
    },
    "release-sre": {
      profileId: "release-sre",
      label: "Release/SRE Reviewer",
      mode: "release-sre",
      focus: ["cutover", "rollback", "monitoring", "operational safety"]
    },
    "ux-reviewer": {
      profileId: "ux-reviewer",
      label: "UX Reviewer",
      mode: "ux-review",
      focus: ["human taste decision", "interaction", "user-visible ship value"]
    },
    "automation-governor": {
      profileId: "automation-governor",
      label: "Automation Governor",
      mode: "compound-system",
      focus: ["50/50 allocation", "automation promotion", "learning capture"]
    }
  };
}

function addProfile(target, catalog, profileId, reason) {
  const profile = catalog[profileId] ?? { profileId, label: profileId, mode: profileId, focus: [] };
  const existing = target.get(profileId);
  if (existing) {
    existing.reasons.push(reason);
    return;
  }
  target.set(profileId, { ...profile, reasons: [reason] });
}

function matchesAny(text, patterns) {
  return patterns.some((pattern) => pattern.test(String(text ?? "")));
}

function extractProfileIds(value) {
  return unique((String(value ?? "").match(/PRF-\d{2}/gi) ?? []).map((id) => id.toUpperCase()));
}

function parseFrontmatter(content) {
  const match = String(content ?? "").match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    return {};
  }
  const result = {};
  for (const line of match[1].split(/\r?\n/)) {
    const colon = line.indexOf(":");
    if (colon === -1) {
      continue;
    }
    const key = line.slice(0, colon).trim();
    const value = line.slice(colon + 1).trim().replace(/^['"]|['"]$/g, "");
    if (key) {
      result[key] = value;
    }
  }
  return result;
}

function parseBodyFields(content) {
  const result = {};
  for (const rawLine of String(content ?? "").split(/\r?\n/)) {
    const line = rawLine.trim().replace(/^[-*]\s+/, "");
    const colon = line.indexOf(":");
    if (colon === -1) {
      continue;
    }
    const key = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();
    if (key && value) {
      result[key] = value;
    }
  }
  return result;
}

function computeAgeDays(value, nowIso) {
  if (!hasConcreteValue(value) || String(value).toLowerCase() === "pending") {
    return null;
  }
  const then = Date.parse(value);
  const now = Date.parse(nowIso);
  if (!Number.isFinite(then) || !Number.isFinite(now)) {
    return null;
  }
  return Math.floor((now - then) / 86400000);
}

function looksLikePath(value) {
  const text = String(value ?? "");
  return text.includes("/") || text.endsWith(".md") || text.endsWith(".json");
}

function relativeExists(root, relativePath) {
  const normalized = normalizeRelativePath(relativePath);
  if (!normalized) {
    return false;
  }
  const absolutePath = path.resolve(root, normalized);
  return isInside(root, absolutePath) && fs.existsSync(absolutePath);
}

function normalizeRelativePath(value) {
  const text = String(value ?? "").trim().replace(/\\/g, "/").replace(/^`|`$/g, "").replace(/^\.\//, "");
  if (!text || path.isAbsolute(text) || text.includes("..")) {
    return null;
  }
  return path.posix.normalize(text);
}

function pickRowValue(row, labels) {
  const entries = Object.entries(row);
  for (const label of labels) {
    const exact = entries.find(([key]) => key.toLowerCase() === label.toLowerCase());
    if (exact) {
      return exact[1];
    }
  }
  const normalizedLabels = labels.map((label) => normalizeCandidate(label));
  const fuzzy = entries.find(([key]) => normalizedLabels.includes(normalizeCandidate(key)));
  return fuzzy?.[1] ?? "";
}

function normalizeCandidate(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[`*_]/g, "")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\s+/g, " ")
    .replace(/[.;:]+$/g, "");
}

function summarizeLearningScan(scan) {
  return {
    notes: scan.notes.length,
    stale: scan.stale.length,
    thresholdDays: scan.thresholdDays
  };
}

function summarizeAutomationScan(scan) {
  return {
    entries: scan.entries.length,
    candidates: scan.candidates.length,
    promotions: scan.promotions.length,
    threshold: scan.threshold
  };
}

function writeJsonArtifact(root, relativePath, value) {
  return writeTextArtifact(root, relativePath, `${JSON.stringify(value, null, 2)}\n`);
}

function writeTextArtifact(root, relativePath, content) {
  const normalized = normalizeRelativePath(relativePath);
  const absolutePath = path.resolve(root, normalized);
  if (!isInside(root, absolutePath)) {
    throw new Error(`Artifact path escapes repository root: ${relativePath}`);
  }
  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
  fs.writeFileSync(absolutePath, content, "utf8");
  return { relativePath: normalized, absolutePath };
}

function renderAutomationMarkdown(result) {
  const rows = result.candidates.map((candidate) => `| ${candidate.candidate} | ${candidate.count} | ${candidate.count >= result.threshold ? "promote" : "watch"} | ${candidate.sources.map((source) => source.source).join("<br>")} |`);
  return [
    "# Automation Candidates",
    "",
    `Schema version: ${result.schemaVersion}`,
    `Promotion threshold: ${result.threshold}`,
    "",
    "| Candidate | Count | Disposition | Sources |",
    "|---|---:|---|---|",
    ...(rows.length > 0 ? rows : ["| None | 0 | none | none |"])
  ].join("\n") + "\n";
}

function renderDashboardMarkdown(dashboard) {
  return [
    "# Standard Harness P2 Conductor Dashboard",
    "",
    `Generated at: ${dashboard.generatedAt}`,
    "",
    "## Summary",
    `- Validator ok: ${dashboard.summary.validatorOk ? "yes" : "no"}`,
    `- Blocking findings: ${dashboard.summary.blockingFindings}`,
    `- Work items: ${dashboard.summary.workItems}`,
    `- Open decisions: ${dashboard.summary.openDecisions}`,
    `- Open risks: ${dashboard.summary.openRisks}`,
    `- Stale learnings: ${dashboard.summary.staleLearnings}`,
    `- Automation promotions: ${dashboard.summary.automationPromotions}`,
    "",
    "## Conductor Loop",
    dashboard.conductorLoop.map((step, index) => `${index + 1}. ${step}`).join("\n"),
    "",
    `Next action: ${dashboard.nextAction}`
  ].join("\n") + "\n";
}

function readJsonIfExists(absolutePath) {
  if (!fs.existsSync(absolutePath)) {
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(absolutePath, "utf8"));
  } catch {
    return null;
  }
}

function defaultCapabilityRegistry() {
  return {
    local_files: { enabled: true, evidence_required: "changed file list" },
    git_operations: { enabled: true, allowed: ["status", "diff", "branch", "worktree"], restricted: ["push", "force-push"] },
    terminal_logs: { enabled: true, evidence_required: "command output excerpt" },
    browser_ui: { enabled: "profile-dependent", evidence_required: "screenshot or Playwright report" },
    playwright: { enabled: "profile-dependent", evidence_required: "test report path" },
    sentry_logs: { enabled: "project-dependent", evidence_required: "incident/log reference" }
  };
}

function listMarkdownFiles(dir) {
  if (!fs.existsSync(dir)) {
    return [];
  }
  return fs.readdirSync(dir).filter((file) => file.endsWith(".md")).map((file) => path.join(dir, file));
}

function countBy(items, keyFn) {
  const counts = {};
  for (const item of items) {
    const key = keyFn(item);
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}

function requireSectionText(content, heading, label, diagnostics) {
  const section = sliceSection(content, heading);
  if (!hasConcreteValue(section)) {
    diagnostics.push(buildPlanDiagnostic(label, "block", "missing", "concrete section text", `${label} must be specified.`));
  }
}

function requireAcceptance(content, diagnostics) {
  const section = sliceSection(content, "## 10. Acceptance") ?? sliceSection(content, "## Acceptance");
  if (!section || !section.split(/\r?\n/).some((line) => /^[-*]\s+/.test(line.trim()) && hasConcreteValue(line.replace(/^[-*]\s+/, "")))) {
    diagnostics.push(buildPlanDiagnostic("Acceptance", "block", "missing", "at least one observable acceptance bullet", "Plan must include observable acceptance criteria."));
  }
}

function buildPlanDiagnostic(field, status, current, expected, message) {
  return { code: "plan_quality", field, status, current, expected, message, reason: message };
}

function safeTarget(value) {
  return safeId(value).toLowerCase();
}

function safeId(value) {
  const text = String(value ?? "item").replace(/[^A-Za-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
  return text || "item";
}

function unique(values) {
  return [...new Set(values.map((value) => String(value ?? "").trim()).filter(Boolean))];
}

function hasConcreteValue(value) {
  const text = String(value ?? "").trim();
  if (!text || text.includes("[") || text.includes("]")) {
    return false;
  }
  const normalized = normalizePacketHeaderValue(text);
  return !["tbd", "todo", "pending", "unknown", "n/a", "na", "-", "not-needed", "none"].includes(normalized);
}

function numberOption(value, fallback) {
  const number = Number.parseInt(value, 10);
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

function resolveDbPath(repoRoot, dbPath) {
  return path.isAbsolute(dbPath) ? dbPath : path.resolve(repoRoot, dbPath);
}

function isInside(root, target) {
  const relative = path.relative(path.resolve(root), path.resolve(target));
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

function parseArgs(args) {
  const options = {};
  const positionals = [];
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (!arg.startsWith("--")) {
      positionals.push(arg);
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
  return { positionals, options };
}
