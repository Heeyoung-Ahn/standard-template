import fs from "node:fs";
import path from "node:path";

import { resolveArtifactPath } from "./harness-paths.js";

export const CURRENT_STATE_NEXT_AGENT_SECTION = "## Next Recommended Agent";
const CANONICAL_TASK_LIST_PATH = ".agents/artifacts/TASK_LIST.md";
export const WORKFLOW_CONTRACT_SECTIONS = [
  "## Role",
  "## Mission",
  "## Authority",
  "## Non-Authority",
  "## Must Read SSOT",
  "## Allowed Actions",
  "## Forbidden Actions",
  "## Required Outputs",
  "## Turn Close Reporting",
  "## Handoff Rules",
  "## Stop Conditions",
  "## Escalation Rules"
];

const HANDOFF_WORKFLOW_ROUTES = [
  { canonicalRole: "orchestrator", workflow: ".agents/workflows/orchestrator.md", aliases: ["orchestrator", "orchestration", "delivery orchestrator", "delivery controller", "workflow orchestrator", "오케스트레이터", "오케스트레이션"] },
  { canonicalRole: "project_manager", workflow: ".agents/workflows/project_manager.md", aliases: ["pm", "project manager", "project management", "program manager", "프로젝트 매니저", "프로젝트 관리", "프로젝트관리"] },
  { canonicalRole: "tester", workflow: ".agents/workflows/tester.md", aliases: ["tester", "qa", "test", "테스터", "테스트"] },
  { canonicalRole: "developer", workflow: ".agents/workflows/developer.md", aliases: ["developer", "implementer", "dev", "coder", "개발자", "구현"] },
  { canonicalRole: "designer", workflow: ".agents/workflows/designer.md", aliases: ["designer", "design", "ux", "ui", "디자이너", "디자인"] },
  { canonicalRole: "reviewer", workflow: ".agents/workflows/reviewer.md", aliases: ["reviewer", "review", "리뷰어", "리뷰"] },
  { canonicalRole: "deployer", workflow: ".agents/workflows/deployer.md", aliases: ["deployer", "deploy", "release", "release operator", "operator", "배포", "릴리즈"] },
  { canonicalRole: "documenter", workflow: ".agents/workflows/documenter.md", aliases: ["documenter", "documentation", "doc", "closeout", "문서", "정리"] },
  { canonicalRole: "handoff_coordinator", workflow: ".agents/workflows/handoff_coordinator.md", aliases: ["handoff coordinator", "handoff", "router", "handover", "인계"] },
  { canonicalRole: "planner", workflow: ".agents/workflows/planner.md", aliases: ["planner", "maintainer", "planning", "기획", "유지보수"] }
];
const PLANNER_WORKFLOW = ".agents/workflows/planner.md";

const SKILL_ROUTES = [
  { skill: ".agents/skills/day_wrap_up/SKILL.md", canonicalSkill: "day_wrap_up", aliases: ["day wrap up", "day-wrap-up", "day_wrap_up", "wrap up", "wrap-up", "day close", "day closing", "오늘 일과", "일과 마무리", "마무리"] },
  { skill: ".agents/skills/day_start/SKILL.md", canonicalSkill: "day_start", aliases: ["day start", "day-start", "day_start", "start day", "session start", "하루 시작", "업무 시작"] },
  { skill: ".agents/skills/requirements_deep_interview/SKILL.md", canonicalSkill: "requirements_deep_interview", aliases: ["requirements deep interview", "requirements interview", "deep interview", "요구사항 인터뷰"] },
  { skill: ".agents/skills/architecture_design/SKILL.md", canonicalSkill: "architecture_design", aliases: ["architecture design", "architecture", "architecture guide", "아키텍처"] },
  { skill: ".agents/skills/adversarial_review/SKILL.md", canonicalSkill: "adversarial_review", aliases: ["adversarial review", "challenge review", "packet challenge"] },
  { skill: ".agents/skills/code_review_checklist/SKILL.md", canonicalSkill: "code_review_checklist", aliases: ["code review checklist", "review checklist"] },
  { skill: ".agents/skills/dependency_audit/SKILL.md", canonicalSkill: "dependency_audit", aliases: ["dependency audit", "dependency review", "supply chain"] },
  { skill: ".agents/skills/frontend_design/SKILL.md", canonicalSkill: "frontend_design", aliases: ["frontend design", "ui design", "ux design"] },
  { skill: ".agents/skills/github_deploy/SKILL.md", canonicalSkill: "github_deploy", aliases: ["github deploy", "github deployment", "github actions"] },
  { skill: ".agents/skills/general_publish/SKILL.md", canonicalSkill: "general_publish", aliases: ["general publish", "publish", "release readiness"] }
];

export function prioritizeOpenWorkItems(workItems = [], { repoRoot = null } = {}) {
  const lifecycleHints = repoRoot ? readCanonicalTaskLifecycleHints({ repoRoot }) : null;
  return workItems
    .filter((workItem) => !isClosedStatus(workItem.status))
    .filter((workItem) => !isCanonicallyClosedWorkItem(workItem, lifecycleHints))
    .sort(compareActiveWorkItems);
}

export function selectActiveWorkItem(workItems = [], options = {}) {
  return prioritizeOpenWorkItems(workItems, options)[0] ?? null;
}

export function readCanonicalTaskLifecycleHints({ repoRoot = process.cwd() } = {}) {
  const taskListPath = path.resolve(repoRoot, CANONICAL_TASK_LIST_PATH);
  if (!fs.existsSync(taskListPath)) {
    return null;
  }

  const content = fs.readFileSync(taskListPath, "utf8");
  return {
    active: new Set(readTaskIdsFromTable(content, "## Active Tasks")),
    completed: new Set(readTaskIdsFromTable(content, "## Completed Tasks"))
  };
}

export function isCanonicallyClosedWorkItem(workItem, lifecycleHints) {
  if (!lifecycleHints?.completed?.size || !workItem?.workItemId) {
    return false;
  }
  if (lifecycleHints.active.has(workItem.workItemId)) {
    return false;
  }
  return lifecycleHints.completed.has(workItem.workItemId);
}

export function workflowForOwner(owner) {
  const matchingRoutes = matchingWorkflowRoutesForOwner(owner);
  if (matchingRoutes.length !== 1) {
    return "manual_selection_required";
  }

  return matchingRoutes[0].workflow;
}

export function resolveOperatorRequestRouting(request) {
  const normalized = normalizeOwnerText(request);
  const roleMatches = matchingWorkflowRoutesForOwner(request);
  const skillMatches = matchingSkillRoutesForRequest(request);
  const explicitSubagentRequest = hasExplicitSubagentRequest(normalized);
  const roleStatus = roleMatches.length === 1 ? "resolved" : roleMatches.length > 1 ? "ambiguous" : "not_requested";
  const skillStatus = skillMatches.length === 1 ? "resolved" : skillMatches.length > 1 ? "ambiguous" : "not_requested";

  return {
    roleStatus,
    canonicalRole: roleStatus === "resolved" ? roleMatches[0].canonicalRole : null,
    workflow: roleStatus === "resolved" ? roleMatches[0].workflow : roleStatus === "ambiguous" ? "manual_selection_required" : null,
    skillStatus,
    canonicalSkill: skillStatus === "resolved" ? skillMatches[0].canonicalSkill : null,
    skill: skillStatus === "resolved" ? skillMatches[0].skill : skillStatus === "ambiguous" ? "manual_selection_required" : null,
    explicitSubagentRequest,
    spawnSubagents: explicitSubagentRequest,
    boundary:
      roleStatus === "resolved" && skillStatus === "resolved"
        ? "Use the resolved role contract and matching skill together; the stricter approval, packet, security, and role authority boundary applies."
        : "Use only resolved contracts; ambiguous role or skill aliases require clarification before action."
  };
}

export function resolveHandoffExecution({
  repoRoot = process.cwd(),
  workItems = [],
  latestHandoff = null,
  includeWorkflowDetails = false
} = {}) {
  const currentStateNextAgent = resolveCurrentStateNextAgent({ repoRoot });
  const activeWorkItem = selectActiveWorkItem(workItems, { repoRoot });
  const resolvedBy = activeWorkItem?.owner
    ? "active_task_owner"
    : latestHandoff?.toRole
      ? "latest_handoff"
      : "default_planner";
  const owner = activeWorkItem?.owner ?? latestHandoff?.toRole ?? "planner";
  const nextAction = activeWorkItem?.nextAction ?? latestHandoff?.payload?.nextFirstAction ?? null;
  const workflow = workflowForOwner(owner);
  const workflowDetailsForStatus = readWorkflowDetails({ repoRoot, workflow });
  const workflowDetails = includeWorkflowDetails ? workflowDetailsForStatus : null;
  const plannerFallback = assessPlannerFallback({ resolvedBy, workflow, nextAction });
  const routeStatus = workflow === "manual_selection_required"
    ? "manual_selection_required"
    : plannerFallback.blocked
      ? "planner_fallback_blocked"
    : workflowDetailsForStatus && !workflowDetailsForStatus.exists
      ? "workflow_missing"
      : workflowDetailsForStatus?.missingSections?.length
        ? "workflow_contract_incomplete"
      : "ready";

  return {
    routeStatus,
    resolvedBy,
    owner,
    workflow,
    currentStateNextAgent,
    nextAction,
    plannerFallback,
    task: activeWorkItem
      ? {
          workItemId: activeWorkItem.workItemId,
          title: activeWorkItem.title,
          owner: activeWorkItem.owner ?? "unassigned",
          status: activeWorkItem.status,
          nextAction: activeWorkItem.nextAction ?? "not recorded"
        }
      : null,
    handoff: latestHandoff
      ? {
          createdAt: latestHandoff.createdAt,
          fromRole: latestHandoff.fromRole ?? "unknown",
          toRole: latestHandoff.toRole ?? "unknown",
          summary: latestHandoff.handoffSummary
        }
      : null,
    workflowDetails,
    commandHints: {
      npm: "npm run harness:handoff",
      portable: "HARNESS.cmd handoff"
    }
  };
}

function assessPlannerFallback({ resolvedBy, workflow, nextAction }) {
  const applies = workflow === PLANNER_WORKFLOW && resolvedBy !== "active_task_owner";
  const actionClass = classifyPlannerFallbackAction(nextAction);
  const allowed = !applies || actionClass === "planning" || !normalizeOwnerText(nextAction);
  return {
    applies,
    allowed,
    actionClass,
    blocked: applies && !allowed,
    reason:
      applies && !allowed
        ? "Planner fallback is limited to non-mutating planning work. Resolve an explicit workflow before implementation, testing, review closeout, or approval-state work."
        : null
  };
}

function classifyPlannerFallbackAction(nextAction) {
  const normalized = normalizeOwnerText(nextAction);
  if (!normalized) {
    return "unknown";
  }

  if (
    /\b(plan|planning|requirements?|decompose|decomposition|organize|organise|clarify|triage|review meaning|review scope|review architecture|open the next planning lane|choose the next approved lane)\b/.test(
      normalized
    )
  ) {
    return "planning";
  }
  if (/\b(test|tester|verify|verification|validate|validation|qa)\b/.test(normalized)) {
    return "verification";
  }
  if (/\b(closeout|reviewer|review readiness|packet exit|approve|approval|sign off|signoff)\b/.test(normalized)) {
    return "approval_or_closeout";
  }
  if (
    /\b(implement|implementation|modify|change|edit|update|write|create|add|remove|delete|rename|refactor|patch|fix|migrate|sync|regenerate|apply)\b/.test(
      normalized
    )
  ) {
    return "mutation";
  }
  return "unknown";
}

function matchingWorkflowRoutesForOwner(owner) {
  const normalized = normalizeOwnerText(owner);
  if (!normalized) {
    return [];
  }

  return HANDOFF_WORKFLOW_ROUTES.filter((candidate) =>
    candidate.aliases.some((alias) => aliasMatchesOwner(normalized, alias))
  );
}

function matchingSkillRoutesForRequest(request) {
  const normalized = normalizeOwnerText(request);
  if (!normalized) {
    return [];
  }

  return SKILL_ROUTES.filter((candidate) =>
    candidate.aliases.some((alias) => aliasMatchesOwner(normalized, alias))
  );
}

function hasExplicitSubagentRequest(normalizedText) {
  if (!normalizedText) {
    return false;
  }
  return /\bsubagents?\b|\bparallel agents?\b|\bspawn agents?\b|서브\s*에이전트|병렬\s*에이전트/.test(normalizedText);
}

export function resolveCurrentStateNextAgent({ repoRoot = process.cwd() } = {}) {
  const currentStatePath = resolveArtifactPath(repoRoot, "active");
  if (!fs.existsSync(currentStatePath)) {
    return null;
  }

  const sectionContent = sliceSection(
    fs.readFileSync(currentStatePath, "utf8"),
    CURRENT_STATE_NEXT_AGENT_SECTION
  );
  return extractFirstValue(sectionContent);
}

function readWorkflowDetails({ repoRoot, workflow }) {
  if (!workflow || workflow === "manual_selection_required") {
    return null;
  }

  const workflowPath = path.resolve(path.resolve(repoRoot), workflow);
  if (!fs.existsSync(workflowPath)) {
    return {
      path: workflow,
      exists: false,
      role: null,
      mission: [],
      authority: [],
      nonAuthority: [],
      mustReadSsot: [],
      allowedActions: [],
      forbiddenActions: [],
      requiredOutputs: [],
      turnCloseReporting: [],
      handoffRules: [],
      stopConditions: [],
      escalationRules: [],
      missingSections: [...WORKFLOW_CONTRACT_SECTIONS],
      purpose: [],
      readFirst: [],
      doSteps: [],
      stopWhen: []
    };
  }

  const content = fs.readFileSync(workflowPath, "utf8");
  const mission = extractList(sliceSection(content, "## Mission"));
  const mustReadSsot = extractList(sliceSection(content, "## Must Read SSOT"));
  const allowedActions = extractList(sliceSection(content, "## Allowed Actions"));
  const stopConditions = extractList(sliceSection(content, "## Stop Conditions"));
  const purpose = extractList(sliceSection(content, "## Purpose"));
  const readFirst = extractList(sliceSection(content, "## Read First"));
  const doSteps = extractList(sliceSection(content, "## Do"));
  const stopWhen = extractList(sliceSection(content, "## Stop When"));

  return {
    path: workflow,
    exists: true,
    role: normalizeRoleValue(extractFirstValue(sliceSection(content, "## Role"))),
    mission,
    authority: extractList(sliceSection(content, "## Authority")),
    nonAuthority: extractList(sliceSection(content, "## Non-Authority")),
    mustReadSsot,
    allowedActions,
    forbiddenActions: extractList(sliceSection(content, "## Forbidden Actions")),
    requiredOutputs: extractList(sliceSection(content, "## Required Outputs")),
    turnCloseReporting: extractList(sliceSection(content, "## Turn Close Reporting")),
    handoffRules: extractList(sliceSection(content, "## Handoff Rules")),
    stopConditions,
    escalationRules: extractList(sliceSection(content, "## Escalation Rules")),
    missingSections: findMissingWorkflowContractSections(content),
    purpose: purpose.length ? purpose : mission,
    readFirst: readFirst.length ? readFirst : mustReadSsot,
    doSteps: doSteps.length ? doSteps : allowedActions,
    stopWhen: stopWhen.length ? stopWhen : stopConditions
  };
}

export function findMissingWorkflowContractSections(content) {
  return WORKFLOW_CONTRACT_SECTIONS.filter((sectionHeading) => {
    const sectionContent = sliceSection(content, sectionHeading);
    return !hasContractSectionContent(sectionContent);
  });
}

function sliceSection(content, heading) {
  if (!content) {
    return null;
  }

  const start = content.indexOf(heading);
  if (start === -1) {
    return null;
  }

  const afterStart = content.slice(start + heading.length).trimStart();
  const nextHeadingMatch = afterStart.match(/\n##\s+/);
  if (!nextHeadingMatch) {
    return afterStart.trimEnd();
  }

  return afterStart.slice(0, nextHeadingMatch.index).trimEnd();
}

function extractList(sectionContent) {
  if (!sectionContent) {
    return [];
  }

  return sectionContent
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2).trim());
}

function extractFirstValue(sectionContent) {
  if (!sectionContent) {
    return null;
  }

  for (const rawLine of sectionContent.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("## ")) {
      continue;
    }
    if (line.startsWith("- ")) {
      return line.slice(2).trim();
    }
    return line;
  }

  return null;
}

function hasContractSectionContent(sectionContent) {
  if (!sectionContent) {
    return false;
  }

  return sectionContent
    .split("\n")
    .some((rawLine) => {
      const line = rawLine.trim();
      return line && !line.startsWith("## ");
    });
}

function normalizeRoleValue(value) {
  if (!value) {
    return null;
  }

  const trimmed = value.trim();
  const inlineCodeMatch = trimmed.match(/^`([^`]+)`$/);
  return inlineCodeMatch ? inlineCodeMatch[1] : trimmed;
}

export function isClosedStatus(status) {
  return ["closed", "done", "complete", "completed"].includes(String(status ?? "").toLowerCase());
}

function compareActiveWorkItems(left, right) {
  const leftPriority = statusPriority(left.status);
  const rightPriority = statusPriority(right.status);
  if (leftPriority !== rightPriority) {
    return leftPriority - rightPriority;
  }
  return String(left.workItemId).localeCompare(String(right.workItemId));
}

function statusPriority(status) {
  const normalized = String(status ?? "").toLowerCase();
  if (["in_progress", "active", "implementing"].includes(normalized)) {
    return 0;
  }
  if (["todo", "pending", "planned", "draft"].includes(normalized)) {
    return 1;
  }
  return 2;
}

function normalizeOwnerText(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .trim();
}

function aliasMatchesOwner(normalizedOwner, alias) {
  const normalizedAlias = normalizeOwnerText(alias);
  if (!normalizedAlias) {
    return false;
  }

  if (/^[a-z0-9]+$/.test(normalizedAlias)) {
    const escapedAlias = normalizedAlias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escapedAlias}(?=$|[^a-z0-9])`, "u").test(normalizedOwner);
  }

  return normalizedOwner.includes(normalizedAlias);
}

function readTaskIdsFromTable(content, heading) {
  const section = sliceSection(content, heading);
  if (!section) {
    return [];
  }

  const lines = section
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|"));
  if (lines.length < 3) {
    return [];
  }

  return lines
    .slice(2)
    .map(parseTableCells)
    .map((cells) => cells[0] ?? null)
    .filter((taskId) => taskId && taskId !== "-");
}

function parseTableCells(line) {
  return line
    .split("|")
    .slice(1, -1)
    .map((cell) => cell.trim());
}
