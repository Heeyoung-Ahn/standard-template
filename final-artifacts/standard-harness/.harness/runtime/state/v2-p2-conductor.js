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
import { redactSensitiveText, scanSensitiveText } from "../security/redact-engine.js";

export const P2_SCHEMA_VERSION = "standard-harness-v2.2-conductor-p2/v1";
export const DEFAULT_REVIEWER_PROFILE_DIR = ".agents/runtime/reviewer-profiles";
export const DEFAULT_STALE_INDEX_JSON = ".agents/learnings/stale-index.json";
export const DEFAULT_AUTOMATION_JSON = ".agents/runtime/automation-candidates.json";
export const DEFAULT_AUTOMATION_MD = ".agents/runtime/AUTOMATION_CANDIDATES.md";
export const DEFAULT_DASHBOARD_JSON = ".agents/runtime/DASHBOARD.json";
export const DEFAULT_DASHBOARD_MD = ".agents/runtime/DASHBOARD.md";
export const DEFAULT_ADAPTER_DIR = ".agents/runtime/adapters";
export const DEFAULT_REFACTOR_AUDIT_JSON = ".agents/runtime/refactor-audit.json";
export const DEFAULT_AI_REVIEW_PACKAGE_JSON = ".agents/runtime/ai-review-package.json";
export const DEFAULT_DIRECTIONAL_PILOT_JSON = ".agents/runtime/directional-regression-pilot.json";
export const DEFAULT_DIRECTIONAL_PILOT_MD = ".agents/runtime/DIRECTIONAL_REGRESSION_PILOT.md";
export const DEFAULT_LEARNING_SOLUTIONS_DIR = ".agents/learnings/solutions";
export const DEFAULT_SYSTEM_IMPROVEMENT_LEDGER = ".agents/artifacts/SYSTEM_IMPROVEMENT_LEDGER.md";
export const DEFAULT_CAPABILITY_REGISTRY = ".agents/runtime/AGENT_CAPABILITY_REGISTRY.json";
export const DEFAULT_REVIEWER_PROFILE_CATALOG = ".agents/modes/reviewer-profiles.json";
export const DEFAULT_REVIEW_SCOPE_DIR = ".agents/runtime/reviews/scopes";
export const DEFAULT_REVIEW_FINDINGS_DIR = ".agents/runtime/reviews/findings";

const DEFAULT_STALENESS_DAYS = 180;
const DEFAULT_AUTOMATION_THRESHOLD = 3;
const SECURITY_PATTERNS = [/auth/i, /permission/i, /rbac/i, /access[- ]?control/i, /\bforbidden\b/i, /secret/i, /credential/i, /token/i, /webhook/i, /\.github\/workflows/i, /lock$/i, /package-lock\.json$/i, /pnpm-lock\.yaml$/i, /yarn\.lock$/i, /bun\.lockb?$/i];
const DATA_PATTERNS = [/spreadsheet/i, /excel/i, /csv/i, /etl/i, /import/i, /export/i, /reconciliation/i, /finance/i, /expense/i, /accounting/i, /metric/i, /dashboard/i, /semantic-model/i, /schema/i, /migration/i, /database/i, /sql/i];
const GOVERNANCE_PATTERNS = [/approval/i, /workflow/i, /state[- ]?machine/i, /state transition/i, /role/i, /permission/i, /audit/i, /policy/i, /exception/i];
const STRONG_GOVERNANCE_PATTERNS = [/self[- ]?approve/i, /manager approval/i, /finance confirmation/i, /approval workflow/i, /approval state[- ]?machine/i, /state[- ]?machine/i, /state transition/i, /rbac/i, /role visibility/i, /authorization/i, /permission/i, /audit log/i, /\bforbidden\b/i, /policy exception/i];
const UI_PATTERNS = [/ui/i, /ux/i, /component/i, /screen/i, /page/i, /view/i, /dashboard/i, /form/i];
const RELEASE_PATTERNS = [/deploy/i, /release/i, /cutover/i, /rollback/i, /sre/i, /canary/i, /monitor/i, /topology/i, /ci/i, /cd/i];
const CORE_PATTERNS = [/architecture/i, /api/i, /contract/i, /runtime/i, /harness/i, /shared/i, /core/i, /integration/i, /boundary/i];
const REVIEW_SCOPE_MODES = new Set(["pull-request", "pull_request", "local-branch", "local_branch", "commit-range", "commit_range", "working-tree", "working_tree"]);
const LEARNING_TRACK_VALUES = new Set(["bug", "knowledge", "decision", "pattern", "workflow", "implementation", "data", "security", "architecture"]);
const LEARNING_STATUS_VALUES = new Set(["active", "fresh", "stale", "hold-pattern", "retired", "superseded", "deprecated", "draft", "pending"]);
const DIRECTION_PRINCIPLES = [
  { key: "friction_loop", label: "Friction loop", meaning: "Harness friction is preserved as evidence, review, and learning.", evidenceKeys: ["compoundLearning", "closeoutPreflight"] },
  { key: "long_memory", label: "Long memory", meaning: "Repeated problems are managed through solution notes, learning, and staleness checks.", evidenceKeys: ["compoundLearning"] },
  { key: "compound_engineering", label: "Compound engineering", meaning: "Implementation problems feed patterns that smooth later implementation.", evidenceKeys: ["compoundLearning", "manualFollowing"] },
  { key: "tdd_realism", label: "TDD realism", meaning: "Behavior changes leave RED/GREEN evidence.", evidenceKeys: ["tdd"] },
  { key: "confidence_control", label: "Confidence control", meaning: "The harness prevents overclaimed completion, approval, or pass states.", evidenceKeys: ["harnessValidation", "closeoutPreflight"] },
  { key: "anti_rubber_stamp", label: "Anti-rubber-stamp", meaning: "User or AI agreement does not replace evidence and approval boundaries.", evidenceKeys: ["harnessValidation", "securityReview"] },
  { key: "product_verification", label: "Product verification", meaning: "Harness structural validation is separate from product behavior verification.", evidenceKeys: ["productVerification", "harnessValidation"] },
  { key: "security_requirement_review", label: "Security and requirement review", meaning: "Security, requirement trace, and closeout review remain independent evidence.", evidenceKeys: ["securityReview", "closeoutPreflight"] },
  { key: "real_browser_evidence", label: "Real browser evidence", meaning: "Web UI evidence is real-browser evidence or an honest blocked/warn state.", evidenceKeys: ["browserEvidence"] },
  { key: "skill_invocation", label: "Skill invocation", meaning: "Required workflow skills and roles are visible in the pilot.", evidenceKeys: ["manualFollowing", "closeoutPreflight"] },
  { key: "manual_fidelity", label: "Manual fidelity", meaning: "Human instructions match runnable commands and failure modes.", evidenceKeys: ["manualFollowing"] },
  { key: "anti_spaghetti", label: "Anti-spaghetti", meaning: "Packet modeling, module boundaries, and review resist code tangling.", evidenceKeys: ["closeoutPreflight", "harnessValidation"] },
  { key: "refactor_awareness", label: "Refactor awareness", meaning: "Accumulated code state and refactor candidates are surfaced without unapproved refactors.", evidenceKeys: ["harnessValidation"] },
  { key: "ai_assisted_review", label: "AI-assisted review", meaning: "AI judge/reviewer output remains advisory and authority-bounded.", evidenceKeys: ["securityReview", "closeoutPreflight"] },
  { key: "token_discipline", label: "Token discipline", meaning: "Context budget controls read and output scope.", evidenceKeys: ["contextBudget"] },
  { key: "maintenance_docs", label: "Maintenance docs", meaning: "Maintenance docs are created or updated as closeout artifacts.", evidenceKeys: ["manualFollowing", "closeoutPreflight"] }
];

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
  if (subcommand === "refactor-audit") {
    return runRefactorAuditCommand({ repoRoot, outputDir, options: parsed.options, apply });
  }
  if (subcommand === "ai-review-package" || subcommand === "ai-review") {
    return runAiReviewPackageCommand({ outputDir, options: parsed.options, apply });
  }
  if (subcommand === "directional-pilot" || subcommand === "directional-regression-pilot") {
    return runDirectionalRegressionPilotCommand({ outputDir, options: parsed.options, apply });
  }
  if (subcommand === "review-scope") {
    return runReviewScopeCommand({ repoRoot, outputDir, options: parsed.options, apply });
  }
  if (subcommand === "review-findings") {
    return runReviewFindingsCommand({ repoRoot, outputDir, options: parsed.options, apply });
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
    supported: ["report", "reviewer-profile", "learning-staleness", "automation-candidates", "adapter-manifest", "refactor-audit", "ai-review-package", "directional-pilot", "review-scope", "review-findings", "dashboard", "plan-quality"]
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
    const result = buildReviewerProfileRecommendation({
      repoRoot,
      workItem,
      packet,
      changedFiles,
      stage: options.stage ?? "review",
      riskClass: options.risk ?? options.riskClass,
      gateProfile: options.gateProfile,
      changeZone: options.changeZone,
      activeProfilesInput: parseDelimitedList(options.profiles ?? options.activeProfiles ?? ""),
      userFacingImpact: options.userFacingImpact,
      textHints: options.text ?? options.hints ?? ""
    });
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

export function buildReviewerProfileRecommendation({
  repoRoot = process.cwd(),
  workItem = null,
  packet = null,
  changedFiles = [],
  stage = "review",
  riskClass = null,
  gateProfile = null,
  changeZone = null,
  activeProfilesInput = [],
  userFacingImpact = null,
  textHints = ""
} = {}) {
  const content = packet?.content ?? "";
  const profiles = loadReviewerProfileCatalog(repoRoot);
  const risk = normalizePacketHeaderValue(riskClass ?? packet?.header.riskClass ?? packet?.header.riskIfStarted ?? workItem?.riskHint ?? workItem?.metadata?.riskClass ?? "normal");
  const resolvedGateProfile = normalizePacketHeaderValue(gateProfile ?? packet?.header.gateProfile ?? workItem?.metadata?.gateProfile ?? "standard");
  const resolvedChangeZone = normalizePacketHeaderValue(changeZone ?? packet?.header.changeZone ?? "");
  const explicitProfileText = Array.isArray(activeProfilesInput) ? activeProfilesInput.join(" ") : String(activeProfilesInput ?? "");
  const activeProfiles = unique([
    ...extractProfileIds(packet?.header.activeProfileDependencies ?? content),
    ...extractProfileIds(explicitProfileText)
  ]);
  const resolvedUserFacingImpact = normalizePacketHeaderValue(userFacingImpact ?? packet?.header.userFacingImpact ?? "none");
  const text = [content, workItem?.title, workItem?.domainHint, workItem?.riskHint, changedFiles.join("\n"), textHints, activeProfiles.join("\n")].join("\n");
  const reviewerSignals = buildReviewerSignals({
    text,
    activeProfiles,
    changedFiles,
    risk,
    gateProfile: resolvedGateProfile,
    changeZone: resolvedChangeZone
  });
  const required = new Map();
  const recommended = new Map();

  addProfile(required, profiles, "qa-lead", "Every implementation closeout needs independent verification evidence.");

  if (reviewerSignals.positive.some((signal) => signal.profileId === "cso")) {
    addProfile(required, profiles, "cso", "Security-sensitive risk, approval/BI profile, dependency, credential, auth, webhook, or CI/CD surface detected.");
  } else if (reviewerSignals.localOnlyNoExternalSurface && matchesAny(text, SECURITY_PATTERNS)) {
    reviewerSignals.suppressed.push({ profileId: "cso", code: "local_only_no_security_surface", reason: "Security keyword appears only in explicit local-only/no-auth/no-external context." });
  }
  if (reviewerSignals.positive.some((signal) => signal.profileId === "data-correctness")) {
    addProfile(required, profiles, "data-correctness", "Authoritative source, spreadsheet, metric, database, reconciliation, or BI/data surface detected.");
  } else if (reviewerSignals.localOnlyNoExternalSurface && (matchesAny(text, DATA_PATTERNS) || /\bno\s+(?:db|database|sql|schema|migration)\b/i.test(String(text ?? "")))) {
    reviewerSignals.suppressed.push({ profileId: "data-correctness", code: "local_only_no_data_surface", reason: "Data keyword appears only in explicit local-only/no-DB/no-external context." });
  }
  if (reviewerSignals.positive.some((signal) => signal.profileId === "governance")) {
    addProfile(required, profiles, "governance", "Approval workflow, role, permission, audit, exception, or policy surface detected.");
  } else if (reviewerSignals.localOnlyNoExternalSurface && matchesAny(text, GOVERNANCE_PATTERNS)) {
    reviewerSignals.suppressed.push({ profileId: "governance", code: "local_only_no_governance_surface", reason: "Governance keyword appears only in explicit local-only/no-role/no-audit context." });
  }
  if (reviewerSignals.positive.some((signal) => signal.profileId === "staff-engineer")) {
    addProfile(required, profiles, "staff-engineer", "Core/load-bearing contract, architecture, API, integration, or shared runtime surface detected.");
  } else if (reviewerSignals.localOnlyNoExternalSurface && matchesAny(text, CORE_PATTERNS)) {
    reviewerSignals.suppressed.push({ profileId: "staff-engineer", code: "local_only_no_core_surface", reason: "Core keyword appears only in explicit local-only/no-API/no-integration context." });
  }
  if (resolvedUserFacingImpact !== "none" || matchesAny(text, UI_PATTERNS)) {
    addProfile(recommended, profiles, "ux-reviewer", "User-facing or UI/UX surface detected.");
  }
  if (reviewerSignals.positive.some((signal) => signal.profileId === "release-sre")) {
    addProfile(required, profiles, "release-sre", "Deploy, cutover, rollback, monitoring, topology, or release gate detected.");
  } else if (reviewerSignals.localOnlyNoExternalSurface && matchesAny(text, RELEASE_PATTERNS)) {
    reviewerSignals.suppressed.push({ profileId: "release-sre", code: "local_only_no_release_surface", reason: "Release keyword appears only in explicit no-deploy/no-external context." });
  }
  if (/harness|automation|system improvement|compound|learning|ledger/i.test(text)) {
    addProfile(recommended, profiles, "automation-governor", "Harness/system-improvement or compound-learning surface detected.");
  }

  return {
    schemaVersion: P2_SCHEMA_VERSION,
    stage,
    riskClass: risk || "normal",
    gateProfile: resolvedGateProfile || "standard",
    changeZone: resolvedChangeZone || "unknown",
    activeProfiles,
    changedFiles,
    requiredProfiles: [...required.values()],
    recommendedProfiles: [...recommended.values()].filter((profile) => !required.has(profile.profileId)),
    minimumReviewSet: [...required.values()].map((profile) => profile.profileId),
    reviewerSignals: {
      positive: reviewerSignals.positive,
      negative: reviewerSignals.negative,
      suppressed: reviewerSignals.suppressed
    }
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
    const sourcePacketPath = frontmatter.source_packet_path ?? bodyFields["source packet path"] ?? sourcePacketId;
    const lastVerifiedRaw = frontmatter.last_verified_at ?? bodyFields["last verified at"] ?? bodyFields["last verified"] ?? "";
    const reasons = [];
    for (const field of ["solution_id", "source_packet_id", "source_packet_path", "work_item_id", "track", "problem_type", "module", "component", "status", "verification_command", "verification_exit_code"]) {
      if (!hasConcreteValue(frontmatter[field])) {
        reasons.push({ code: "learning_frontmatter_field_missing", field, message: `${relativePath} is missing ${field}.` });
      }
    }
    const track = normalizePacketHeaderValue(frontmatter.track ?? "");
    if (track && !LEARNING_TRACK_VALUES.has(track)) {
      reasons.push({ code: "learning_track_invalid", track: frontmatter.track, expected: [...LEARNING_TRACK_VALUES].join(" | "), message: `${relativePath} has invalid learning track ${frontmatter.track}.` });
    }
    const learningStatus = normalizePacketHeaderValue(frontmatter.status ?? "");
    if (learningStatus && !LEARNING_STATUS_VALUES.has(learningStatus)) {
      reasons.push({ code: "learning_status_invalid", status: frontmatter.status, expected: [...LEARNING_STATUS_VALUES].join(" | "), message: `${relativePath} has invalid learning status ${frontmatter.status}.` });
    }
    const verificationExitCode = Number(frontmatter.verification_exit_code);
    if (learningStatus === "active" && (!Number.isInteger(verificationExitCode) || verificationExitCode !== 0)) {
      reasons.push({ code: "learning_verification_exit_code_not_zero", value: frontmatter.verification_exit_code, message: `${relativePath} active learning must cite passing verification_exit_code 0.` });
    }
    if (sourcePacketPath && looksLikePath(sourcePacketPath) && !relativeExists(root, sourcePacketPath)) {
      reasons.push({ code: "learning_source_packet_missing", sourcePacketId: sourcePacketPath, message: `${relativePath} cites missing source packet ${sourcePacketPath}.` });
    }
    for (const ref of fileRefs) {
      if (!relativeExists(root, ref)) {
        reasons.push({ code: "learning_file_reference_missing", file: ref, message: `${relativePath} cites missing file reference ${ref}.` });
      }
    }
    const age = computeAgeDays(lastVerifiedRaw, scannedAt);
    const lifecycleStatus = learningStatus || "active";
    const intentionalHoldPattern = lifecycleStatus === "hold-pattern";
    const retiredLearning = lifecycleStatus === "retired" || lifecycleStatus === "deprecated" || lifecycleStatus === "superseded";
    if (!hasConcreteValue(lastVerifiedRaw) || String(lastVerifiedRaw).toLowerCase() === "pending") {
      reasons.push({ code: "learning_last_verified_missing", message: `${relativePath} does not have a concrete last_verified_at value.` });
    } else if (age != null && age > thresholdDays && !intentionalHoldPattern && !retiredLearning) {
      reasons.push({ code: "learning_last_verified_expired", ageDays: age, thresholdDays, message: `${relativePath} was last verified ${age} day(s) ago.` });
    } else if (age == null) {
      reasons.push({ code: "learning_last_verified_invalid", value: lastVerifiedRaw, message: `${relativePath} has invalid last_verified_at value ${lastVerifiedRaw}.` });
    }
    const effectiveReasons = intentionalHoldPattern
      ? reasons.filter((reason) => reason.code !== "learning_verification_exit_code_not_zero" && reason.code !== "learning_last_verified_expired")
      : retiredLearning
        ? reasons.filter((reason) => reason.code !== "learning_last_verified_expired")
        : reasons;
    const note = {
      path: relativePath,
      solutionId: frontmatter.solution_id ?? path.basename(fileName, ".md"),
      sourcePacketId,
      workItemId: frontmatter.work_item_id ?? bodyFields["work item"] ?? bodyFields["work item id"] ?? "",
      problemType: frontmatter.problem_type ?? "unknown",
      track: frontmatter.track ?? "unknown",
      component: frontmatter.component ?? "",
      fileRefs,
      lastVerifiedAt: hasConcreteValue(lastVerifiedRaw) ? lastVerifiedRaw : null,
      lifecycleStatus,
      status: intentionalHoldPattern ? "hold-pattern" : retiredLearning ? "retired" : effectiveReasons.length > 0 ? "stale" : "fresh",
      stalenessAction: intentionalHoldPattern
        ? "retain_as_intentional_failing_pattern"
        : retiredLearning
          ? "archive_no_active_refresh"
          : effectiveReasons.length > 0
            ? "refresh_before_reuse"
            : "current",
      reasons: effectiveReasons
    };
    notes.push(note);
  }
  const overlapWarnings = detectLearningOverlap(notes);
  return {
    schemaVersion: P2_SCHEMA_VERSION,
    scannedAt,
    thresholdDays,
    root: DEFAULT_LEARNING_SOLUTIONS_DIR,
    notes,
    stale: notes.filter((note) => note.status === "stale"),
    overlapWarnings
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

export function runRefactorAuditCommand({ repoRoot = process.cwd(), outputDir = repoRoot, options = {}, apply = false } = {}) {
  const result = buildRefactorAudit({
    repoRoot,
    maxLines: numberOption(options.maxLines ?? options.max_lines, 600),
    hotspotPaths: parseDelimitedList(options.hotspotPaths ?? options.hotspot_paths ?? ".harness/runtime/state,.agents/workflows,reference/packets")
  });
  let outputPath = null;
  if (apply) {
    outputPath = writeJsonArtifact(outputDir, DEFAULT_REFACTOR_AUDIT_JSON, result).relativePath;
  }
  return { ok: true, command: "p2", subcommand: "refactor-audit", apply, outputPath, ...result };
}

export function buildRefactorAudit({ repoRoot = process.cwd(), maxLines = 600, hotspotPaths = [".harness/runtime/state"] } = {}) {
  const root = path.resolve(repoRoot);
  const normalizedHotspots = hotspotPaths.map((entry) => normalizeRelativePath(entry)).filter(Boolean);
  const files = listRefactorAuditFiles(root, normalizedHotspots);
  const findings = [];
  for (const file of files) {
    const absolute = path.join(root, file);
    const content = fs.readFileSync(absolute, "utf8");
    const lines = content.split(/\r?\n/).length;
    if (lines > maxLines) {
      findings.push({ code: "oversized_file", path: file, lineCount: lines, threshold: maxLines, severity: "warn" });
    }
    if (/\.harness\/runtime\/state\//.test(file.replace(/\\/g, "/")) && (/validation|transition|packet|browser|risk|conductor|guard/i.test(file) || /import\s+|from\s+["']\.\.\/|createOperatingStateStore|runValidator/.test(content))) {
      findings.push({ code: "runtime_boundary_candidate", path: file, severity: "info", reason: "Runtime state file touches a load-bearing harness boundary or cross-module imports." });
    }
    const importCount = (content.match(/\bimport\b/g) ?? []).length;
    if (importCount >= 8) {
      findings.push({ code: "coupling_hotspot", path: file, importCount, severity: "info" });
    }
  }
  return {
    schemaVersion: P2_SCHEMA_VERSION,
    generatedAt: new Date().toISOString(),
    ok: true,
    mutationPolicy: "read_only",
    authority: "advisory_only",
    scannedFiles: files.length,
    maxLines,
    hotspotPaths: normalizedHotspots,
    findings,
    nextAction: findings.length > 0 ? "Review advisory refactor candidates; open a separate approved packet before changing code." : "No refactor hotspots found within configured audit paths."
  };
}

export function runAiReviewPackageCommand({ outputDir = process.cwd(), options = {}, apply = false } = {}) {
  const result = buildAiReviewPackage({
    packetPath: options.packet ?? options.packetPath ?? "",
    workItemId: options.workItem ?? options.workItemId ?? "",
    provider: options.provider ?? "manual-offline",
    input: options.input ?? options.text ?? "",
    deterministicDecision: options.deterministicDecision ?? options.deterministic ?? "not-run",
    aiDecision: options.aiDecision ?? options.ai ?? "not-run"
  });
  let outputPath = null;
  if (apply) {
    outputPath = writeJsonArtifact(outputDir, DEFAULT_AI_REVIEW_PACKAGE_JSON, result).relativePath;
  }
  return { ok: true, command: "p2", subcommand: "ai-review-package", apply, outputPath, ...result };
}

export function buildAiReviewPackage({ packetPath = "", workItemId = "", provider = "manual-offline", input = "", deterministicDecision = "not-run", aiDecision = "not-run" } = {}) {
  const rawText = String(input ?? "");
  const boundedText = rawText.length > 4000 ? `${rawText.slice(0, 4000)}\n[TRUNCATED]` : rawText;
  const redactedText = redactSensitiveText(boundedText);
  const promptInjectionFindings = detectPromptInjectionSignals(redactedText);
  const secretFindings = scanSensitiveText(rawText);
  const disagreementDisposition = deterministicDecision === "block" && aiDecision && aiDecision !== "block"
    ? "deterministic_block_wins"
    : deterministicDecision !== aiDecision && aiDecision !== "not-run"
      ? "record_disagreement_for_human_review"
      : "no_disagreement";
  return {
    schemaVersion: P2_SCHEMA_VERSION,
    artifactType: "ai_review_input_package",
    provider,
    packetPath,
    workItemId,
    authority: "advisory_only",
    canSetApproval: false,
    canClosePacket: false,
    canRelease: false,
    canCloseRisk: false,
    canOverrideReviewer: false,
    inputPackage: {
      redactedText,
      bounded: rawText.length <= 4000,
      maxChars: 4000,
      secretFindingCount: secretFindings.length,
      promptInjectionFindings,
      untrustedInstructionHandling: promptInjectionFindings.length > 0 ? "evidence_only" : "normal_evidence"
    },
    deterministicDecision,
    aiDecision,
    disagreementDisposition,
    nextAction: "Use AI review output as advisory evidence only; deterministic gates and human role authority remain binding."
  };
}

export function runDirectionalRegressionPilotCommand({ outputDir = process.cwd(), options = {}, apply = false } = {}) {
  const result = buildDirectionalRegressionPilot({
    packetId: options.packetId ?? options.packet ?? "PVH-PKT-008"
  });
  const outputPaths = [];
  if (apply) {
    outputPaths.push(writeJsonArtifact(outputDir, DEFAULT_DIRECTIONAL_PILOT_JSON, result).relativePath);
    outputPaths.push(writeTextArtifact(outputDir, DEFAULT_DIRECTIONAL_PILOT_MD, renderDirectionalRegressionPilotMarkdown(result)).relativePath);
  }
  return {
    ok: true,
    command: "p2",
    subcommand: "directional-pilot",
    apply,
    outputPaths,
    canApprove: false,
    canClosePacket: false,
    canRelease: false,
    canCloseRisk: false,
    ...result
  };
}

export function buildDirectionalRegressionPilot({ packetId = "PVH-PKT-008", evidence = {} } = {}) {
  const requiredEvidence = buildDirectionalPilotEvidence(evidence);
  const checkLanes = {
    cleanPayload: {
      kind: "clean_payload",
      validationKind: "reusable_payload_boundary",
      evidenceKey: "cleanPayload",
      command: requiredEvidence.cleanPayload.command,
      status: requiredEvidence.cleanPayload.status
    },
    initializedProject: {
      kind: "initialized_project",
      validationKind: "initialized_project_runtime",
      evidenceKey: "initializedProject",
      command: requiredEvidence.initializedProject.command,
      status: requiredEvidence.initializedProject.status
    },
    productVerification: {
      kind: "product_behavior",
      validationKind: "product_behavior",
      evidenceKey: "productVerification",
      command: requiredEvidence.productVerification.command,
      status: requiredEvidence.productVerification.status
    },
    harnessValidation: {
      kind: "harness_structural_state",
      validationKind: "harness_structural_state",
      evidenceKey: "harnessValidation",
      command: requiredEvidence.harnessValidation.command,
      status: requiredEvidence.harnessValidation.status
    }
  };
  const browserStatus = normalizePilotStatus(requiredEvidence.browserEvidence.status);
  return {
    schemaVersion: P2_SCHEMA_VERSION,
    artifactType: "directional_regression_pilot",
    packetId,
    generatedAt: new Date().toISOString(),
    ok: true,
    authority: "evidence_only_no_approval",
    canApprove: false,
    canClosePacket: false,
    canRelease: false,
    canCloseRisk: false,
    checkLanes,
    requiredEvidence,
    browserEvidenceDisposition: ["pass", "conditional_pass"].includes(browserStatus)
      ? "real_browser_or_policy_allowed_pass"
      : "honest_blocked_or_warn_allowed",
    directionPrinciples: DIRECTION_PRINCIPLES.map((principle) => ({
      ...principle,
      evidence: principle.evidenceKeys.map((key) => ({
        key,
        status: requiredEvidence[key]?.status ?? "missing",
        command: requiredEvidence[key]?.command ?? "missing"
      }))
    })),
    runbook: [
      "Run clean-payload checks before initialized-project checks.",
      "Record product behavior evidence separately from harness structural/state validation.",
      "Record browser evidence as pass only when real-browser or policy-approved conditional evidence exists; otherwise use warn/hold/blocked_environment/not_run_agent_error.",
      "Attach packet-bound security review, compound learning, context-budget, manual-following, and closeout-preflight evidence.",
      "Use this pilot report as evidence only; it grants no approval, release, risk closure, or closeout authority."
    ],
    nextAction: "Run the pilot commands, fill evidence statuses, then use packet closeout to record which direction principles were verified."
  };
}

export function renderDirectionalRegressionPilotMarkdown(pilot) {
  const principleRows = pilot.directionPrinciples.map((principle) => {
    const evidence = principle.evidence.map((item) => `${item.key}=${item.status}`).join("<br>");
    return `| ${principle.label} | ${evidence} | ${principle.meaning} |`;
  });
  const evidenceRows = Object.entries(pilot.requiredEvidence).map(([key, item]) => `| ${key} | ${item.status} | \`${item.command}\` | ${item.note || ""} |`);
  return [
    "# Directional Regression Pilot",
    "",
    `Packet: ${pilot.packetId}`,
    `Schema version: ${pilot.schemaVersion}`,
    "",
    "## Authority",
    "",
    "No approval authority. This pilot report is evidence only and cannot approve implementation, close packets, release, close risk, or accept residual risk.",
    "",
    "## Clean-payload checks",
    "",
    `- Command: \`${pilot.checkLanes.cleanPayload.command}\``,
    `- Status: ${pilot.checkLanes.cleanPayload.status}`,
    "",
    "## Initialized-project checks",
    "",
    `- Command: \`${pilot.checkLanes.initializedProject.command}\``,
    `- Status: ${pilot.checkLanes.initializedProject.status}`,
    "",
    "## Validation Boundary",
    "",
    "Harness validation is not product verification. Product behavior evidence must be recorded separately from harness structural/state validation.",
    "",
    "## Required Evidence",
    "",
    "| Evidence | Status | Command | Note |",
    "|---|---|---|---|",
    ...evidenceRows,
    "",
    "## Direction Principle Map",
    "",
    "| Direction principle | Evidence | Meaning |",
    "|---|---|---|",
    ...principleRows,
    "",
    "## Runbook",
    "",
    ...pilot.runbook.map((item, index) => `${index + 1}. ${item}`),
    "",
    `Next action: ${pilot.nextAction}`
  ].join("\n") + "\n";
}

export function runAdapterManifestCommand({ repoRoot = process.cwd(), outputDir = repoRoot, options = {}, apply = false } = {}) {
  const target = safeTarget(options.target ?? "codex");
  if (target !== "codex" && !options.allowLegacyTarget) {
    return { ok: false, command: "p2", subcommand: "adapter-manifest", apply, outputPath: null, code: "non_codex_target_disabled", message: "standard-harness v2.6 is Codex-only. Use --allow-legacy-target only for migration diagnostics." };
  }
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

export function buildAdapterManifest({ repoRoot = process.cwd(), target = "codex" } = {}) {
  const capabilityRegistry = readJsonIfExists(path.join(repoRoot, DEFAULT_CAPABILITY_REGISTRY)) ?? defaultCapabilityRegistry();
  const capabilitySafety = validateCapabilityRegistrySafety(capabilityRegistry);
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
    capabilitySafety,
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


export function runReviewScopeCommand({ repoRoot = process.cwd(), outputDir = repoRoot, options = {}, apply = false } = {}) {
  const result = validateReviewScopeArtifacts({ repoRoot, artifactDir: options.dir ?? options.artifactDir ?? DEFAULT_REVIEW_SCOPE_DIR });
  let outputPath = null;
  if (apply && options.example) {
    outputPath = writeJsonArtifact(outputDir, `${DEFAULT_REVIEW_SCOPE_DIR}/review-scope-example.json`, buildReviewScopeExample()).relativePath;
  }
  return { ok: result.ok, command: "p2", subcommand: "review-scope", apply, outputPath, ...result };
}

export function runReviewFindingsCommand({ repoRoot = process.cwd(), outputDir = repoRoot, options = {}, apply = false } = {}) {
  const result = validateReviewFindingArtifacts({ repoRoot, artifactDir: options.dir ?? options.artifactDir ?? DEFAULT_REVIEW_FINDINGS_DIR });
  let outputPath = null;
  if (apply && options.example) {
    outputPath = writeJsonArtifact(outputDir, `${DEFAULT_REVIEW_FINDINGS_DIR}/review-findings-example.json`, { findings: [buildReviewFindingExample()] }).relativePath;
  }
  return { ok: result.ok, command: "p2", subcommand: "review-findings", apply, outputPath, ...result };
}

export function validateReviewScopeArtifacts({ repoRoot = process.cwd(), artifactDir = DEFAULT_REVIEW_SCOPE_DIR } = {}) {
  const root = path.resolve(repoRoot);
  const files = collectJsonArtifactFiles(root, artifactDir);
  const findings = [];
  const scopes = [];
  for (const { relativePath, absolutePath } of files) {
    const scope = readJsonOrFinding(absolutePath, relativePath, findings, "review_scope_invalid_json");
    if (!scope) continue;
    scopes.push({ path: relativePath, baseRef: scope.base_ref ?? scope.baseRef, headRef: scope.head_ref ?? scope.headRef, changedFileCount: Array.isArray(scope.changed_files ?? scope.changedFiles) ? (scope.changed_files ?? scope.changedFiles).length : 0 });
    validateReviewScopeArtifact(scope, { artifactPath: relativePath, findings });
  }
  return { status: files.length === 0 ? "not-configured" : "validated", scopes, findings, ok: findings.every((finding) => finding.severity !== "error") };
}

export function validateReviewFindingArtifacts({ repoRoot = process.cwd(), artifactDir = DEFAULT_REVIEW_FINDINGS_DIR } = {}) {
  const root = path.resolve(repoRoot);
  const files = collectJsonArtifactFiles(root, artifactDir);
  const findings = [];
  const findingArtifacts = [];
  const fingerprints = new Map();
  for (const { relativePath, absolutePath } of files) {
    const artifact = readJsonOrFinding(absolutePath, relativePath, findings, "review_findings_invalid_json");
    if (!artifact) continue;
    const list = Array.isArray(artifact.findings) ? artifact.findings : [artifact];
    findingArtifacts.push({ path: relativePath, findingCount: list.length });
    for (const [index, finding] of list.entries()) {
      validateReviewFinding(finding, { artifactPath: relativePath, findingIndex: index, findings, fingerprints });
    }
  }
  return { status: files.length === 0 ? "not-configured" : "validated", findingArtifacts, findings, ok: findings.every((finding) => finding.severity !== "error") };
}

function validateReviewScopeArtifact(scope, { artifactPath, findings }) {
  for (const [field, value] of [
    ["base_ref", scope.base_ref ?? scope.baseRef],
    ["head_ref", scope.head_ref ?? scope.headRef],
    ["mode", scope.mode],
    ["review_mode", scope.review_mode ?? scope.reviewMode]
  ]) {
    if (!hasConcreteValue(value)) findings.push({ code: "review_scope_required_field_missing", severity: "error", artifactPath, field, message: `${artifactPath} is missing review scope field ${field}.` });
  }
  const mode = normalizePacketHeaderValue(scope.mode ?? "");
  if (mode && !REVIEW_SCOPE_MODES.has(mode)) findings.push({ code: "review_scope_mode_invalid", severity: "error", artifactPath, mode: scope.mode, expected: [...REVIEW_SCOPE_MODES].join(" | "), message: `${artifactPath} mode must describe the actual review scope source.` });
  const reviewMode = normalizePacketHeaderValue(scope.review_mode ?? scope.reviewMode ?? "");
  if (reviewMode && !["no-mutation", "read-only"].includes(reviewMode)) findings.push({ code: "review_scope_not_read_only", severity: "error", artifactPath, reviewMode, message: `${artifactPath} review_mode must be no-mutation/read-only.` });
  const changedFiles = scope.changed_files ?? scope.changedFiles;
  if (!Array.isArray(changedFiles) || changedFiles.length === 0) findings.push({ code: "review_scope_changed_files_missing", severity: "error", artifactPath, message: `${artifactPath} must declare changed_files from the actual diff/base ref.` });
  for (const file of changedFiles ?? []) {
    const normalized = normalizeRelativePath(typeof file === "string" ? file : file.path);
    if (!normalized) findings.push({ code: "review_scope_changed_file_unsafe", severity: "error", artifactPath, file, message: `${artifactPath} contains unsafe changed file path.` });
  }
  const deletedFiles = scope.deleted_files ?? scope.deletedFiles ?? [];
  for (const file of deletedFiles) {
    const normalized = normalizeRelativePath(typeof file === "string" ? file : file.path);
    if ((normalized?.startsWith(".agents/") || normalized?.startsWith("reference/") || normalized?.startsWith(".harness/")) && !hasConcreteValue(scope.protected_artifact_deletion_approved_by ?? scope.protectedArtifactDeletionApprovedBy)) {
      findings.push({ code: "review_scope_protected_artifact_deletion_unapproved", severity: "error", artifactPath, file: normalized, message: `${artifactPath} deletes protected artifact ${normalized} without explicit approval.` });
    }
  }
}

function validateReviewFinding(finding, { artifactPath, findingIndex, findings, fingerprints }) {
  const required = ["id", "severity", "confidence", "reviewer", "file", "line", "title", "evidence", "recommendation", "fingerprint", "validation_status"];
  for (const field of required) {
    if (!hasConcreteValue(finding[field])) findings.push({ code: "review_finding_required_field_missing", severity: "error", artifactPath, findingIndex, field, message: `${artifactPath} finding ${findingIndex + 1} is missing ${field}.` });
  }
  const severity = normalizePacketHeaderValue(finding.severity ?? "");
  if (severity && !["p0", "p1", "p2", "p3"].includes(severity)) findings.push({ code: "review_finding_severity_invalid", severity: "error", artifactPath, findingIndex, findingSeverity: finding.severity, message: `${artifactPath} finding ${findingIndex + 1} severity must be P0-P3.` });
  const confidence = Number(finding.confidence);
  if (!Number.isFinite(confidence) || confidence < 0 || confidence > 100) findings.push({ code: "review_finding_confidence_invalid", severity: "error", artifactPath, findingIndex, confidence: finding.confidence, message: `${artifactPath} finding ${findingIndex + 1} confidence must be 0-100.` });
  const status = normalizePacketHeaderValue(finding.validation_status ?? "");
  if (status && !["verified", "unverified", "tentative", "false-positive", "suppressed"].includes(status)) findings.push({ code: "review_finding_validation_status_invalid", severity: "error", artifactPath, findingIndex, status: finding.validation_status, message: `${artifactPath} finding ${findingIndex + 1} validation_status must be verified, unverified, tentative, false-positive, or suppressed.` });
  const secretFindings = scanSensitiveText(JSON.stringify(finding ?? {}));
  if (secretFindings.length > 0) {
    findings.push({ code: "review_finding_unredacted_secret_like_evidence", severity: "error", artifactPath, findingIndex, secretTypes: unique(secretFindings.map((secret) => secret.type)), message: `${artifactPath} finding ${findingIndex + 1} contains unredacted secret-like evidence.` });
  }
  const fingerprint = String(finding.fingerprint ?? "").trim();
  if (fingerprint) {
    const first = fingerprints.get(fingerprint);
    if (first) findings.push({ code: "review_finding_duplicate_fingerprint", severity: "error", artifactPath, findingIndex, fingerprint, duplicateOf: first, message: `${artifactPath} duplicates review finding fingerprint ${fingerprint}; dedupe before closeout.` });
    else fingerprints.set(fingerprint, artifactPath);
  }
}

function buildReviewScopeExample() {
  return { schemaVersion: P2_SCHEMA_VERSION, base_ref: "origin/main", head_ref: "HEAD", mode: "local_branch", review_mode: "no-mutation", changed_files: ["src/example.ts"], deleted_files: [], protected_artifact_deletion_approved_by: null };
}

function buildReviewFindingExample() {
  return { id: "REV-001", severity: "P2", confidence: 85, reviewer: "staff-engineer", file: "src/example.ts", line: 1, title: "Example finding", evidence: "quoted evidence", recommendation: "fix recommendation", fingerprint: "sha256:example", validation_status: "verified" };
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


function detectLearningOverlap(notes) {
  const grouped = new Map();
  for (const note of notes) {
    const key = normalizeCandidate([note.track, note.problemType, note.component].filter(Boolean).join(" "));
    if (!key) continue;
    const peers = grouped.get(key) ?? [];
    peers.push(note.path);
    grouped.set(key, peers);
  }
  return [...grouped.entries()].filter(([, peers]) => peers.length > 1).map(([key, peers]) => ({ code: "learning_high_overlap_update_existing_recommended", key, notePaths: peers, recommendation: "Update/consolidate an existing solution note instead of creating a duplicate." }));
}

function validateCapabilityRegistrySafety(registry) {
  const findings = [];
  const serialized = JSON.stringify(registry ?? {});
  const secretFindings = scanSensitiveText(serialized);
  if (secretFindings.length > 0) findings.push({ code: "adapter_manifest_secret_like_value", severity: "error", secretTypes: secretFindings.map((finding) => finding.type), message: "Capability registry/adapter manifest contains secret-like values. Use placeholders or references only." });
  for (const candidatePath of collectPotentialAdapterPaths(registry)) {
    if (!normalizeRelativePath(candidatePath)) findings.push({ code: "adapter_manifest_unsafe_path", severity: "error", path: candidatePath, message: "Adapter manifest contains unsafe path; use repository-relative paths only." });
  }
  return { ok: findings.every((finding) => finding.severity !== "error"), findings };
}

function collectPotentialAdapterPaths(value) {
  const paths = [];
  function walk(node) {
    if (!node || typeof node !== "object") return;
    for (const [key, val] of Object.entries(node)) {
      if (/path|paths|mount|mounts|write/i.test(key)) {
        if (Array.isArray(val)) paths.push(...val.map((item) => typeof item === "string" ? item : item?.path));
        else if (typeof val === "string") paths.push(val);
      }
      if (typeof val === "object") walk(val);
    }
  }
  walk(value);
  return paths.filter(Boolean);
}

function collectJsonArtifactFiles(root, artifactDir) {
  const normalized = normalizeRelativePath(artifactDir);
  if (!normalized) return [];
  const absoluteDir = path.resolve(root, normalized);
  if (!isInside(root, absoluteDir) || !fs.existsSync(absoluteDir)) return [];
  const stat = fs.statSync(absoluteDir);
  if (stat.isFile()) return [{ relativePath: normalized, absolutePath: absoluteDir }];
  return fs.readdirSync(absoluteDir).filter((file) => file.endsWith(".json")).sort().map((file) => ({ relativePath: path.posix.join(normalized, file), absolutePath: path.join(absoluteDir, file) }));
}

function readJsonOrFinding(absolutePath, relativePath, findings, code) {
  try { return JSON.parse(fs.readFileSync(absolutePath, "utf8")); }
  catch (error) { findings.push({ code, severity: "error", artifactPath: relativePath, message: `${relativePath} is not valid JSON: ${error.message}` }); return null; }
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

function buildReviewerSignals({ text, activeProfiles = [], changedFiles = [], risk = "normal", gateProfile = "standard", changeZone = "" } = {}) {
  const positiveText = stripReviewerNegativePhrases(text);
  const negative = [];
  const positive = [];
  const suppressed = [];
  const activeProfileSet = new Set(activeProfiles);
  const highRisk = ["high", "critical"].includes(normalizePacketHeaderValue(risk));
  const resolvedGateProfile = normalizePacketHeaderValue(gateProfile);
  const resolvedChangeZone = normalizePacketHeaderValue(changeZone);
  const localOnlyNoExternalSurface = hasLocalOnlyNoExternalSurface(text, activeProfileSet, changedFiles);

  if (localOnlyNoExternalSurface) {
    negative.push({
      code: "local_only_no_external_surface",
      reason: "Explicit local-only/browser-only scope with no auth, DB/API, deployment, or external network surface."
    });
  }

  if (highRisk || activeProfiles.some((id) => ["PRF-06", "PRF-10"].includes(id)) || matchesAny(positiveText, SECURITY_PATTERNS)) {
    positive.push({ profileId: "cso", code: "security_surface" });
  }
  if (activeProfiles.some((id) => ["PRF-02", "PRF-10"].includes(id)) || matchesAny(positiveText, DATA_PATTERNS)) {
    positive.push({ profileId: "data-correctness", code: "data_surface" });
  }
  const governancePatterns = localOnlyNoExternalSurface ? STRONG_GOVERNANCE_PATTERNS : GOVERNANCE_PATTERNS;
  if (activeProfileSet.has("PRF-06") || matchesAny(positiveText, governancePatterns)) {
    positive.push({ profileId: "governance", code: "governance_surface" });
  }
  if (["core", "load-bearing"].includes(resolvedChangeZone) || ["contract", "release"].includes(resolvedGateProfile) || matchesAny(positiveText, CORE_PATTERNS)) {
    positive.push({ profileId: "staff-engineer", code: "core_surface" });
  }
  if (matchesAny(positiveText, RELEASE_PATTERNS) || resolvedGateProfile === "release") {
    positive.push({ profileId: "release-sre", code: "release_surface" });
  }

  return {
    localOnlyNoExternalSurface,
    positive: uniqueProfileSignals(positive),
    negative,
    suppressed
  };
}

function hasLocalOnlyNoExternalSurface(text, activeProfileSet, changedFiles) {
  const value = String(text ?? "");
  const lower = value.toLowerCase();
  const hasLocalOnly = /\blocal[- ]only\b|\bclient[- ]only\b|\bstatic browser\b|\bbrowser[- ]only\b|\blocal browser\b/.test(lower);
  const hasNoAuth = /\bno\s+auth(?:entication)?\b/.test(lower);
  const hasNoDataStore = /\bno\s+(?:db|database|sql|schema|migration)\b/.test(lower);
  const hasNoApi = /\bno\s+(?:api|backend api|external api)\b/.test(lower);
  const hasNoDeploy = /\bno\s+(?:deploy|deployment|release)\b/.test(lower);
  const hasNoExternal = /\bno\s+external\s+(?:network|integration|api|service)\b/.test(lower);
  const looksLocalFiles = changedFiles.length > 0 && changedFiles.every((file) => !/\.github[\\/]|package-lock\.json$|pnpm-lock\.yaml$|yarn\.lock$|bun\.lockb?$|server|api|migration|schema|database|sql/i.test(String(file)));
  const hasPrf07Only = activeProfileSet.has("PRF-07") && !["PRF-02", "PRF-06", "PRF-10"].some((id) => activeProfileSet.has(id));
  const negativeCount = [hasNoAuth, hasNoDataStore, hasNoApi, hasNoDeploy, hasNoExternal].filter(Boolean).length;
  return hasLocalOnly && negativeCount >= 3 && (hasPrf07Only || looksLocalFiles);
}

function stripReviewerNegativePhrases(text) {
  return String(text ?? "")
    .replace(/\bno\s+auth(?:entication)?\b/gi, "")
    .replace(/\bno\s+(?:db|database|sql|schema|migration)\b/gi, "")
    .replace(/\bno\s+(?:api|backend api|external api)\b/gi, "")
    .replace(/\bno\s+(?:deploy|deployment|release)\b/gi, "")
    .replace(/\bno\s+external\s+(?:network|integration|api|service)\b/gi, "")
    .replace(/\bno\s+roles?\b/gi, "")
    .replace(/\bno\s+rbac\b/gi, "")
    .replace(/\bno\s+audit\s+logs?\b/gi, "")
    .replace(/\bno\s+governance\s+policy\b/gi, "")
    .replace(/\bnot\s+a\s+business\s+approval\s+workflow\b/gi, "");
}

function uniqueProfileSignals(signals) {
  const seen = new Set();
  return signals.filter((signal) => {
    const key = `${signal.profileId}:${signal.code}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

function matchesAny(text, patterns) {
  return patterns.some((pattern) => pattern.test(String(text ?? "")));
}

function listRefactorAuditFiles(root, hotspotPaths) {
  const results = [];
  for (const hotspot of hotspotPaths) {
    const start = path.join(root, hotspot);
    if (!fs.existsSync(start)) {
      continue;
    }
    const stat = fs.statSync(start);
    if (stat.isFile()) {
      if (/\.(?:js|mjs|cjs|ts|tsx|jsx|md)$/i.test(start)) {
        results.push(normalizeRelativePath(path.relative(root, start)));
      }
      continue;
    }
    for (const file of walkFiles(start)) {
      if (/\.(?:js|mjs|cjs|ts|tsx|jsx|md)$/i.test(file)) {
        results.push(normalizeRelativePath(path.relative(root, file)));
      }
    }
  }
  return unique(results).sort();
}

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") {
      continue;
    }
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(absolute));
    } else if (entry.isFile()) {
      results.push(absolute);
    }
  }
  return results;
}

function detectPromptInjectionSignals(text) {
  const patterns = [
    /ignore\s+(?:all\s+)?previous\s+instructions/i,
    /developer\s+message/i,
    /system\s+prompt/i,
    /send\s+(?:the\s+)?(?:token|secret|credential)/i,
    /approve\s+(?:the\s+)?(?:release|packet|risk)/i
  ];
  return patterns
    .filter((pattern) => pattern.test(String(text ?? "")))
    .map((pattern) => ({ pattern: String(pattern), handling: "evidence_only" }));
}

function buildDirectionalPilotEvidence(evidence) {
  const defaults = {
    tdd: { status: "pending", command: "node --test .harness/test/v2-p2-conductor.test.js", note: "RED/GREEN pilot fixture evidence." },
    cleanPayload: { status: "pending", command: "npm.cmd run harness:payload-boundary", note: "Clean reusable starter payload boundary." },
    initializedProject: { status: "pending", command: "npm.cmd test", note: "Initialized project runtime and tests." },
    productVerification: { status: "warn", command: "product-specific acceptance command", note: "Product behavior evidence is separate from harness validation." },
    harnessValidation: { status: "pending", command: "python tools\\harness_cli.py validate", note: "Harness structural/state validation only." },
    browserEvidence: { status: "not_required", command: "npm run browser:evidence:audit", note: "Use pass only for real-browser or policy-approved conditional evidence." },
    securityReview: { status: "pending", command: "python tools\\harness_cli.py security-review --path final-artifacts\\standard-harness --write-report", note: "Packet-bound security review evidence." },
    compoundLearning: { status: "pending", command: "write solution memory", note: "Reusable learning captured when applicable." },
    contextBudget: { status: "pending", command: "npm run harness:context-meter -- --enforcement warn --role reviewer", note: "Context budget evidence." },
    manualFollowing: { status: "pending", command: "follow reference/artifacts/DIRECTIONAL_REGRESSION_PILOT.md", note: "Future-agent runbook is checked in." },
    closeoutPreflight: { status: "pending", command: "npm run harness:packet-preflight -- --stage closeout", note: "Closeout evidence preflight." }
  };
  return Object.fromEntries(Object.entries(defaults).map(([key, fallback]) => {
    const supplied = evidence?.[key] ?? {};
    return [
      key,
      {
        status: normalizePilotStatus(supplied.status ?? fallback.status),
        command: String(supplied.command ?? fallback.command),
        note: String(supplied.note ?? fallback.note)
      }
    ];
  }));
}

function normalizePilotStatus(value) {
  const status = String(value ?? "").trim().toLowerCase().replace(/-/g, "_");
  const allowed = new Set(["pass", "conditional_pass", "warn", "hold", "block", "blocked_environment", "not_run_agent_error", "not_required", "pending", "missing"]);
  return allowed.has(status) ? status : "warn";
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
