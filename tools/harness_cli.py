#!/usr/bin/env python3
"""Codex Core Harness utility CLI.

Stdlib-only utilities for operating the harness in fresh repositories.
The CLI provides enforceable checks for the otherwise human-readable harness:
context refresh, packet lifecycle, approval gates, security checks, compound
memory search, and operator-facing status summaries.
"""

from __future__ import annotations

import argparse
import datetime as _dt
import fnmatch
import hashlib
import json
import os
import re
import shutil
import sys
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Iterable, Iterator, Sequence

VERSION = "1.1.0"

REQUIRED_PATHS = [
    "AGENTS.md",
    "START_HERE.md",
    "README.md",
    ".harness/rules/entry.md",
    ".harness/rules/approval-boundary.md",
    ".harness/rules/security-boundary.md",
    ".harness/rules/ssot-contract.md",
    ".harness/rules/route-resolution.md",
    ".harness/rules/confidence-control.md",
    ".harness/state/ACTIVE_CONTEXT.md",
    ".harness/state/ACTIVE_CONTEXT.json",
    ".harness/state/PROJECT_STATE.md",
    ".harness/state/TASK_LIST.md",
    ".harness/state/DECISION_LOG.md",
    ".harness/state/HANDOFF.md",
    ".harness/workflows/brainstorm.md",
    ".harness/workflows/spec.md",
    ".harness/workflows/plan.md",
    ".harness/workflows/execute.md",
    ".harness/workflows/review.md",
    ".harness/workflows/verify.md",
    ".harness/workflows/compound.md",
    ".harness/workflows/context-refresh.md",
    ".harness/skills/brainstorming/SKILL.md",
    ".harness/skills/writing-plans/SKILL.md",
    ".harness/skills/executing-plans/SKILL.md",
    ".harness/skills/subagent-driven-development/SKILL.md",
    ".harness/skills/requesting-code-review/SKILL.md",
    ".harness/skills/receiving-code-review/SKILL.md",
    ".harness/skills/verification-before-completion/SKILL.md",
    ".harness/skills/compound-learning/SKILL.md",
    ".harness/skills/memory-search/SKILL.md",
    ".harness/skills/security-review/SKILL.md",
    ".harness/skills/destructive-command-guard/SKILL.md",
    ".harness/skills/operator-support/SKILL.md",
    ".harness/skills/review-plan-engineering/SKILL.md",
    ".harness/skills/review-plan-security/SKILL.md",
    ".harness/skills/review-plan-devex/SKILL.md",
    ".harness/skills/review-plan-operator/SKILL.md",
    ".harness/packets/templates/WORK_PACKET.md",
    ".harness/packets/templates/REVIEW_PACKET.md",
    ".harness/packets/templates/SECURITY_PACKET.md",
    ".harness/packets/templates/CONTEXT_PACKET.md",
    ".harness/memory/preventive-memory.md",
    ".harness/memory/learning-index.md",
    ".harness/review-lenses/engineering.md",
    ".harness/review-lenses/security.md",
    ".harness/review-lenses/devex.md",
    ".harness/review-lenses/operator.md",
    ".harness/profiles/risk-modes.md",
    ".harness/extensions/README.md",
    "docs/operator/OPERATOR_BOARD.md",
    "docs/operator/APPROVAL_GUIDE.md",
    "docs/operator/PROMPT_COOKBOOK.md",
]

TEXT_EXTENSIONS = {
    ".txt", ".md", ".py", ".js", ".ts", ".tsx", ".jsx", ".json", ".yaml", ".yml",
    ".toml", ".ini", ".env", ".sh", ".bash", ".zsh", ".sql", ".rb", ".go", ".rs",
    ".java", ".kt", ".php", ".cs", ".html", ".css", ".scss", ".xml", ".gradle",
}

SKIP_DIRS = {
    ".git", "node_modules", ".venv", "venv", "dist", "build", ".next", ".turbo",
    "target", "__pycache__", ".pytest_cache", ".mypy_cache", ".tox", ".idea", ".vscode",
}

DANGEROUS_PATTERNS: list[tuple[str, str, str]] = [
    (r"\brm\s+-[^\n;]*r[^\n;]*f|\brm\s+-[^\n;]*f[^\n;]*r", "block", "recursive force deletion"),
    (r"\brm\s+-rf\s+/(\s|$)", "block", "root deletion"),
    (r"\bgit\s+push\s+--force", "review", "force push / history rewrite"),
    (r"\bgit\s+reset\s+--hard\b", "review", "hard reset"),
    (r"\bDROP\s+(DATABASE|TABLE|SCHEMA)\b", "block", "database destructive statement"),
    (r"\bTRUNCATE\s+TABLE\b", "review", "database truncation"),
    (r"\bkubectl\s+delete\b", "review", "kubernetes deletion"),
    (r"\bterraform\s+destroy\b", "block", "infrastructure destruction"),
    (r"\bchmod\s+-R\s+777\b", "review", "broad unsafe permissions"),
    (r"\bchown\s+-R\b", "review", "recursive ownership change"),
    (r"\bdd\s+if=", "block", "raw disk operation"),
    (r"\bmkfs(\.|\s|$)", "block", "filesystem creation"),
    (r":\(\)\s*\{\s*:\|:\s*&\s*\}\s*;\s*:", "block", "fork bomb pattern"),
    (r"\b(source|cat|printenv|env)\b.*(SECRET|TOKEN|PASSWORD|PRIVATE_KEY)", "review", "possible secret exposure"),
]

SECRET_PATTERNS: list[tuple[str, str]] = [
    ("aws_access_key_id", r"AKIA[0-9A-Z]{16}"),
    ("private_key", r"-----BEGIN (RSA |OPENSSH |EC |DSA )?PRIVATE KEY-----"),
    ("generic_secret_assignment", r"(?i)\b(api[_-]?key|secret|token|password|private[_-]?key)\b\s*[:=]\s*['\"][^'\"]{8,}['\"]"),
    ("github_token", r"gh[pousr]_[A-Za-z0-9_]{20,}"),
    ("slack_token", r"xox[baprs]-[A-Za-z0-9-]{20,}"),
]

DEPENDENCY_FILES = [
    "package.json", "package-lock.json", "pnpm-lock.yaml", "yarn.lock", "requirements.txt",
    "pyproject.toml", "poetry.lock", "Pipfile", "Pipfile.lock", "go.mod", "go.sum",
    "Cargo.toml", "Cargo.lock", "Gemfile", "Gemfile.lock", "pom.xml", "build.gradle",
    "build.gradle.kts", "composer.json", "composer.lock", "mix.exs", "rebar.config",
]

RISK_KEYWORDS = {
    "regulated": ["audit", "compliance", "규제", "감사", "개인정보보호", "sox", "hipaa", "pci", "gdpr"],
    "guarded": ["auth", "authorization", "permission", "secret", "payment", "database", "prod", "deploy", "migration", "인증", "권한", "결제", "배포", "운영", "삭제", "마이그레이션"],
    "standard": ["feature", "refactor", "fix", "implement", "build", "기능", "수정", "리팩터", "구현"],
}

ROUTE_KEYWORDS = {
    "brainstorm": ["brainstorm", "ideate", "explore", "아이디어", "브레인스토밍", "구상"],
    "spec": ["requirement", "requirements", "scope", "spec", "요구사항", "범위", "정의", "기획"],
    "plan": ["plan", "architecture", "design", "implementation plan", "계획", "설계", "아키텍처"],
    "execute": ["implement", "code", "write", "edit", "fix", "구현", "코드", "작성", "수정"],
    "review": ["review", "audit", "검토", "리뷰"],
    "verify": ["test", "verify", "validate", "검증", "테스트"],
    "compound": ["learn", "memory", "postmortem", "retro", "회고", "학습", "재발방지"],
    "context-refresh": ["handoff", "context", "state", "status", "상태", "인수인계", "컨텍스트"],
}

ROUTE_SKILLS = {
    "brainstorm": ["brainstorming"],
    "spec": ["brainstorming", "writing-plans"],
    "plan": ["writing-plans", "memory-search"],
    "execute": ["executing-plans", "subagent-driven-development", "destructive-command-guard"],
    "review": ["requesting-code-review", "security-review"],
    "verify": ["verification-before-completion"],
    "compound": ["compound-learning", "memory-search"],
    "context-refresh": ["operator-support"],
}

REQUIRED_HANDOFF_FIELDS = ["Next workflow", "Next first action", "Must-read source", "Do-not-cross boundary"]


@dataclass(frozen=True)
class GuardFinding:
    severity: str
    reason: str
    pattern: str


@dataclass(frozen=True)
class ValidationIssue:
    level: str
    code: str
    message: str
    path: str = ""


@dataclass
class PacketInfo:
    path: str
    packet_id: str
    packet_type: str
    title: str
    risk_mode: str
    status: str
    approval_status: str
    created: str
    route: str
    source_refs: list[str]


def find_root(start: Path | None = None) -> Path:
    current = (start or Path.cwd()).resolve()
    for candidate in [current, *current.parents]:
        if (candidate / ".harness").exists() and (candidate / "AGENTS.md").exists():
            return candidate
    return current


def slugify(text: str, max_len: int = 60) -> str:
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9가-힣]+", "-", text)
    text = re.sub(r"-+", "-", text).strip("-")
    return (text[:max_len].strip("-") or "untitled")


def utc_date() -> str:
    return _dt.datetime.now(_dt.timezone.utc).strftime("%Y-%m-%d")


def timestamp() -> str:
    return _dt.datetime.now(_dt.timezone.utc).strftime("%Y%m%d-%H%M%S")


def iso_now() -> str:
    return _dt.datetime.now(_dt.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def read_text(path: Path, default: str = "") -> str:
    try:
        return path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return default
    except UnicodeDecodeError:
        return default


def write_text(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


def read_json(path: Path, default: object | None = None) -> object:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return default if default is not None else {}


def write_json(path: Path, payload: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def render_template(text: str, mapping: dict[str, str]) -> str:
    for key, value in mapping.items():
        text = text.replace("{{" + key + "}}", value)
    return text


def parse_yaml_like(text: str) -> dict[str, object]:
    """Parse the small front matter subset used by packet templates."""
    data: dict[str, object] = {}
    if not text.startswith("---\n"):
        return data
    end = text.find("\n---", 4)
    if end == -1:
        return data
    for raw in text[4:end].splitlines():
        if not raw.strip() or raw.lstrip().startswith("#") or ":" not in raw:
            continue
        key, value = raw.split(":", 1)
        key = key.strip()
        value = value.strip()
        if value == "[]":
            data[key] = []
        elif value.startswith("[") and value.endswith("]"):
            items = [part.strip().strip("'\"") for part in value[1:-1].split(",") if part.strip()]
            data[key] = items
        else:
            data[key] = value.strip("'\"")
    return data


def parse_bold_fields(text: str) -> dict[str, str]:
    fields: dict[str, str] = {}
    for line in text.splitlines():
        match = re.match(r"\*\*(.+?):\*\*\s*(.+?)\s*$", line.strip())
        if match:
            fields[match.group(1).strip().lower().replace(" ", "_")] = match.group(2).strip()
    return fields


def normalize_status(value: object, default: str = "unknown") -> str:
    if value is None:
        return default
    return str(value).strip().lower().replace(" ", "_") or default


def parse_packet(path: Path, root: Path) -> PacketInfo:
    text = read_text(path)
    front = parse_yaml_like(text)
    fields = parse_bold_fields(text)
    heading = re.search(r"^#\s+([A-Z_]+):\s*([^\n]+)", text, flags=re.MULTILINE)
    packet_type = str(front.get("packet_type") or (heading.group(1).replace("_PACKET", "").lower() if heading else "unknown"))
    packet_id = str(front.get("packet_id") or (heading.group(2).strip() if heading else path.stem))
    title = str(front.get("title") or fields.get("title") or path.stem)
    risk = normalize_status(front.get("risk_mode") or fields.get("risk_mode"), "standard")
    status = normalize_status(front.get("status") or fields.get("status"), "draft")
    approval = normalize_status(front.get("approval_status") or fields.get("approval_status"), "not_approved")
    created = str(front.get("created") or fields.get("created") or "")
    route = normalize_status(front.get("route"), "")
    source_refs_raw = front.get("source_refs", [])
    if isinstance(source_refs_raw, list):
        source_refs = [str(item) for item in source_refs_raw]
    elif source_refs_raw:
        source_refs = [str(source_refs_raw)]
    else:
        source_refs = []
    try:
        rel = str(path.relative_to(root))
    except ValueError:
        rel = str(path)
    return PacketInfo(rel, packet_id, packet_type, title, risk, status, approval, created, route, source_refs)


def list_active_packets(root: Path) -> list[PacketInfo]:
    active = root / ".harness" / "packets" / "active"
    if not active.exists():
        return []
    return [parse_packet(path, root) for path in sorted(active.glob("*.md"))]


def list_closed_packets(root: Path) -> list[PacketInfo]:
    closed = root / ".harness" / "packets" / "closed"
    if not closed.exists():
        return []
    return [parse_packet(path, root) for path in sorted(closed.glob("*.md"))]


def guard_findings(command: str) -> list[GuardFinding]:
    findings: list[GuardFinding] = []
    for pattern, severity, reason in DANGEROUS_PATTERNS:
        if re.search(pattern, command, flags=re.IGNORECASE):
            findings.append(GuardFinding(severity=severity, reason=reason, pattern=pattern))
    return findings


def infer_risk(text: str) -> str:
    lowered = text.lower()
    for risk, keywords in RISK_KEYWORDS.items():
        if any(keyword.lower() in lowered for keyword in keywords):
            return risk
    return "simple"


def infer_route(text: str) -> tuple[str, list[str], bool]:
    lowered = text.lower()
    scores: dict[str, int] = {}
    matches: list[str] = []
    for route, keywords in ROUTE_KEYWORDS.items():
        for keyword in keywords:
            if keyword.lower() in lowered:
                scores[route] = scores.get(route, 0) + 1
                matches.append(f"{route}:{keyword}")
    if not scores:
        return "spec", [], False
    ordered = sorted(scores.items(), key=lambda item: (-item[1], item[0]))
    ambiguous = len(ordered) > 1 and ordered[0][1] == ordered[1][1]
    return ordered[0][0], matches, ambiguous


def gates_for(route: str, risk: str) -> list[str]:
    gates = ["verify"]
    if risk in {"standard", "guarded", "regulated"} or route in {"plan", "execute", "review"}:
        gates = ["packet", "plan", "review", "verify", "compound"]
    if risk in {"guarded", "regulated"}:
        gates.insert(0, "security-review")
        gates.insert(0, "destructive-command-guard")
    if risk == "regulated":
        gates.append("evidence-retention")
    return gates


def tokenize(text: str) -> set[str]:
    words = re.findall(r"[a-zA-Z0-9가-힣]{2,}", text.lower())
    stop = {"the", "and", "for", "with", "this", "that", "from", "tbd", "none", "not", "are", "was", "were"}
    return {word for word in words if word not in stop}


def iter_text_files(root: Path, limit_bytes: int = 1_000_000) -> Iterator[Path]:
    for path in root.rglob("*"):
        if path.is_dir():
            continue
        rel_parts = set(path.relative_to(root).parts[:-1]) if path.is_relative_to(root) else set()
        if rel_parts & SKIP_DIRS:
            continue
        if path.name in {".DS_Store"}:
            continue
        if path.suffix.lower() not in TEXT_EXTENSIONS and path.name not in DEPENDENCY_FILES:
            continue
        try:
            if path.stat().st_size > limit_bytes:
                continue
        except OSError:
            continue
        yield path


def section_has_tbd(text: str, section_name: str) -> bool:
    pattern = rf"^##\s+.*{re.escape(section_name)}.*$([\s\S]*?)(?=^##\s+|\Z)"
    match = re.search(pattern, text, flags=re.IGNORECASE | re.MULTILINE)
    if not match:
        return True
    body = match.group(1).strip().lower()
    return not body or "tbd" in body or "- [ ] tbd" in body


def packet_text(root: Path, packet: PacketInfo) -> str:
    return read_text(root / packet.path)


def validate_harness(root: Path, strict: bool = False, route: str | None = None) -> list[ValidationIssue]:
    issues: list[ValidationIssue] = []

    for rel in REQUIRED_PATHS:
        if not (root / rel).exists():
            issues.append(ValidationIssue("error", "missing_required_path", f"Required path is missing: {rel}", rel))

    active_packets = list_active_packets(root)
    closed_packets = list_closed_packets(root)
    context_json_path = root / ".harness" / "state" / "ACTIVE_CONTEXT.json"
    context_data = read_json(context_json_path, {})
    required_context_keys = {"schema_version", "last_updated", "current_objective", "active_route", "next_safe_action", "authority"}
    if not isinstance(context_data, dict):
        issues.append(ValidationIssue("error", "invalid_active_context_json", "ACTIVE_CONTEXT.json is not valid JSON object.", str(context_json_path.relative_to(root))))
    else:
        for key in sorted(required_context_keys - set(context_data.keys())):
            issues.append(ValidationIssue("error", "missing_context_key", f"ACTIVE_CONTEXT.json is missing key: {key}", str(context_json_path.relative_to(root))))

    handoff_text = read_text(root / ".harness" / "state" / "HANDOFF.md")
    for field in REQUIRED_HANDOFF_FIELDS:
        if f"**{field}:**" not in handoff_text:
            issues.append(ValidationIssue("error", "handoff_missing_field", f"HANDOFF.md missing required field: {field}", ".harness/state/HANDOFF.md"))

    for packet in active_packets:
        text = packet_text(root, packet)
        if packet.packet_type in {"work", "WORK"}:
            if section_has_tbd(text, "Acceptance criteria"):
                issues.append(ValidationIssue("warning", "work_packet_acceptance_incomplete", f"Work packet {packet.packet_id} has incomplete acceptance criteria.", packet.path))
            if section_has_tbd(text, "Verification plan"):
                issues.append(ValidationIssue("warning", "work_packet_verification_incomplete", f"Work packet {packet.packet_id} has incomplete verification plan.", packet.path))
            if packet.risk_mode in {"guarded", "regulated"}:
                security_related = [p for p in active_packets + closed_packets if p.packet_type.lower() == "security"]
                security_reports = list((root / ".harness" / "reports" / "security").glob("SECURITY_REVIEW_*.md"))
                if not security_related and not security_reports:
                    issues.append(ValidationIssue("error" if strict else "warning", "guarded_requires_security", f"Guarded work packet {packet.packet_id} requires security packet or security review report.", packet.path))
            if route == "execute" and packet.approval_status != "approved":
                issues.append(ValidationIssue("error", "execute_requires_approved_packet", f"Execute route blocked: work packet {packet.packet_id} is not approved.", packet.path))
        if not packet.source_refs:
            issues.append(ValidationIssue("warning", "packet_missing_source_refs", f"Packet {packet.packet_id} has no source_refs; traceability is weak.", packet.path))

    if route == "execute" and not active_packets:
        issues.append(ValidationIssue("error", "execute_requires_active_packet", "Execute route requires an active approved work packet or explicit waiver.", ".harness/packets/active"))

    if strict:
        for packet in active_packets:
            if packet.packet_type.lower() == "work" and packet.status in {"draft", "unknown"}:
                issues.append(ValidationIssue("error", "strict_draft_active_work_packet", f"Strict mode does not allow draft active work packet: {packet.packet_id}", packet.path))

    return issues


def issue_summary(issues: Sequence[ValidationIssue]) -> dict[str, int]:
    return {
        "errors": sum(1 for issue in issues if issue.level == "error"),
        "warnings": sum(1 for issue in issues if issue.level == "warning"),
        "info": sum(1 for issue in issues if issue.level == "info"),
    }


def active_context_payload(root: Path) -> dict[str, object]:
    active_packets = [asdict(p) for p in list_active_packets(root)]
    closed_packets = list_closed_packets(root)
    project_text = read_text(root / ".harness" / "state" / "PROJECT_STATE.md")
    handoff_text = read_text(root / ".harness" / "state" / "HANDOFF.md")
    active_text = read_text(root / ".harness" / "state" / "ACTIVE_CONTEXT.md")
    next_action = extract_bold_field(handoff_text, "Next first action") or extract_markdown_value(active_text, "Next safe action") or "Run harness status."
    route = extract_bold_field(handoff_text, "Next workflow") or extract_markdown_value(active_text, "Active route") or "context-refresh"
    objective = extract_markdown_value(active_text, "Current objective") or "Operate Codex Core Harness."
    payload = {
        "schema_version": "1.1",
        "last_updated": iso_now(),
        "authority": "Re-entry summary only; not an approval source.",
        "current_objective": objective,
        "active_route": route.strip("`"),
        "next_safe_action": next_action,
        "active_packets": active_packets,
        "closed_packet_count": len(closed_packets),
        "project_state_digest": sha256_text(project_text)[:16],
        "handoff_digest": sha256_text(handoff_text)[:16],
        "must_read": [
            "AGENTS.md",
            "START_HERE.md",
            ".harness/state/PROJECT_STATE.md",
            ".harness/state/TASK_LIST.md",
            ".harness/state/HANDOFF.md",
        ],
        "do_not_use_as_authority": True,
    }
    return payload


def extract_bold_field(text: str, field: str) -> str:
    pattern = rf"\*\*{re.escape(field)}:\*\*\s*(.+?)\s*$"
    match = re.search(pattern, text, flags=re.MULTILINE)
    return match.group(1).strip() if match else ""


def extract_markdown_value(text: str, heading: str) -> str:
    pattern = rf"^##\s+{re.escape(heading)}\s*$\n+(.+?)(?=\n##\s+|\Z)"
    match = re.search(pattern, text, flags=re.IGNORECASE | re.MULTILINE | re.DOTALL)
    if not match:
        return ""
    body = match.group(1).strip()
    lines = [line.strip("` ") for line in body.splitlines() if line.strip()]
    return lines[0] if lines else ""


def sha256_text(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def get_status(root: Path) -> dict[str, object]:
    active_packets = list_active_packets(root)
    issues = validate_harness(root)
    context = read_json(root / ".harness" / "state" / "ACTIVE_CONTEXT.json", {})
    handoff = read_text(root / ".harness" / "state" / "HANDOFF.md")
    next_action = extract_bold_field(handoff, "Next first action") or "Run validate."
    approval_needed = [p for p in active_packets if p.packet_type.lower() == "work" and p.approval_status != "approved"]
    return {
        "version": VERSION,
        "root": str(root),
        "active_route": context.get("active_route") if isinstance(context, dict) else "unknown",
        "active_packets": [asdict(p) for p in active_packets],
        "approval_needed": [asdict(p) for p in approval_needed],
        "next_safe_action": next_action,
        "validation": issue_summary(issues),
    }


def report_path(root: Path, folder: str, prefix: str) -> Path:
    return root / ".harness" / "reports" / folder / f"{prefix}_{timestamp()}.md"


def write_validation_report(root: Path, issues: Sequence[ValidationIssue], route: str | None = None) -> Path:
    summary = issue_summary(issues)
    rows = "\n".join(f"| {i.level} | {i.code} | `{i.path}` | {i.message} |" for i in issues) or "| info | clean | - | No issues found. |"
    text = f"""# Harness Validation Report

**Generated:** {iso_now()}  
**Route checked:** {route or 'general'}  
**Errors:** {summary['errors']}  
**Warnings:** {summary['warnings']}

| Level | Code | Path | Message |
|---|---|---|---|
{rows}

## Operator note

Errors block the checked route. Warnings require review before relying on the affected artifact.
"""
    path = report_path(root, "validation", "VALIDATION")
    write_text(path, text)
    return path


def scan_secrets(root: Path, scan_path: Path) -> list[dict[str, object]]:
    findings: list[dict[str, object]] = []
    target = scan_path if scan_path.is_absolute() else (root / scan_path)
    paths = [target] if target.is_file() else list(iter_text_files(target if target.exists() else root))
    for path in paths:
        rel = str(path.relative_to(root)) if path.is_relative_to(root) else str(path)
        text = read_text(path)
        if not text:
            continue
        for name, pattern in SECRET_PATTERNS:
            for match in re.finditer(pattern, text):
                line_no = text.count("\n", 0, match.start()) + 1
                findings.append({"type": name, "path": rel, "line": line_no, "severity": "review"})
    return findings


def dependency_inventory(root: Path, scan_path: Path | None = None) -> list[dict[str, str]]:
    base = scan_path if scan_path else root
    base = base if base.is_absolute() else root / base
    records: list[dict[str, str]] = []
    for dep_name in DEPENDENCY_FILES:
        for path in base.rglob(dep_name) if base.exists() and base.is_dir() else []:
            if any(part in SKIP_DIRS for part in path.relative_to(base).parts):
                continue
            rel = str(path.relative_to(root)) if path.is_relative_to(root) else str(path)
            records.append({"file": rel, "type": dep_name})
    return sorted(records, key=lambda item: item["file"])


def write_security_report(root: Path, payload: dict[str, object]) -> Path:
    secret_rows = "\n".join(f"| {f['severity']} | {f['type']} | `{f['path']}:{f['line']}` |" for f in payload.get("secret_findings", [])) or "| clear | - | - |"
    dep_rows = "\n".join(f"| `{d['file']}` | {d['type']} |" for d in payload.get("dependency_inventory", [])) or "| - | - |"
    guard_rows = "\n".join(f"| {f['severity']} | {f['reason']} | `{f['pattern']}` |" for f in payload.get("command_findings", [])) or "| clear | - | - |"
    text = f"""# Security Review Report

**Generated:** {iso_now()}  
**Decision:** {payload.get('decision')}  
**Scan path:** `{payload.get('scan_path')}`

## Secret findings

| Severity | Type | Location |
|---|---|---|
{secret_rows}

## Dependency inventory

| File | Type |
|---|---|
{dep_rows}

## Command guard findings

| Severity | Reason | Pattern |
|---|---|---|
{guard_rows}

## Required action

{payload.get('required_action')}
"""
    path = report_path(root, "security", "SECURITY_REVIEW")
    write_text(path, text)
    return path


def memory_entries(root: Path) -> list[dict[str, object]]:
    entries = []
    for path in sorted((root / ".harness" / "memory" / "solutions").glob("*.md")):
        text = read_text(path)
        entries.append({
            "path": str(path.relative_to(root)),
            "title": extract_title(text) or path.stem,
            "tokens": tokenize(text + " " + path.stem),
            "text": text,
        })
    return entries


def extract_title(text: str) -> str:
    match = re.search(r"^#\s+(.+)$", text, flags=re.MULTILINE)
    return match.group(1).strip() if match else ""


def search_memory(root: Path, query: str, limit: int = 5) -> list[dict[str, object]]:
    q_tokens = tokenize(query)
    results = []
    for entry in memory_entries(root):
        tokens = entry["tokens"]
        assert isinstance(tokens, set)
        overlap = q_tokens & tokens
        score = len(overlap)
        if score:
            results.append({
                "path": entry["path"],
                "title": entry["title"],
                "score": score,
                "matched_terms": sorted(overlap)[:20],
            })
    return sorted(results, key=lambda item: (-int(item["score"]), str(item["path"])))[:limit]


def plan_review(text: str, lens: str) -> dict[str, object]:
    checks_by_lens = {
        "engineering": ["scope", "task", "acceptance", "verification", "rollback", "dependency"],
        "security": ["auth", "secret", "data", "permission", "injection", "rollback"],
        "devex": ["setup", "test", "command", "local", "migration", "observability"],
        "operator": ["approval", "decision", "next", "boundary", "non-technical", "risk"],
    }
    checks = checks_by_lens[lens]
    lowered = text.lower()
    findings = []
    for term in checks:
        present = term in lowered
        findings.append({"check": term, "status": "pass" if present else "review", "message": "mentioned" if present else f"Missing or weak: {term}"})
    decision = "revise" if any(f["status"] == "review" for f in findings) else "approve"
    return {"lens": lens, "decision": decision, "findings": findings}


def write_review_report(root: Path, target: str, results: Sequence[dict[str, object]]) -> Path:
    sections = []
    for result in results:
        rows = "\n".join(f"| {f['check']} | {f['status']} | {f['message']} |" for f in result["findings"])  # type: ignore[index]
        sections.append(f"""## {result['lens']} lens

**Decision:** {result['decision']}

| Check | Status | Message |
|---|---|---|
{rows}
""")
    text = f"""# Multi-Perspective Review Report

**Generated:** {iso_now()}  
**Target:** {target}

{chr(10).join(sections)}

## Decision rule

If any lens returns `revise`, the plan should be revised before implementation approval.
"""
    path = report_path(root, "reviews", "PLAN_REVIEW")
    write_text(path, text)
    return path


def find_packet_file(root: Path, packet_id: str) -> Path | None:
    active = root / ".harness" / "packets" / "active"
    candidates = list(active.glob(f"{packet_id}.md")) or list(active.glob(f"*{packet_id}*.md"))
    if len(candidates) == 1:
        return candidates[0]
    return None


def update_yaml_field(text: str, key: str, value: str) -> str:
    if text.startswith("---\n"):
        end = text.find("\n---", 4)
        if end != -1:
            front = text[:end]
            rest = text[end:]
            pattern = rf"^({re.escape(key)}:\s*).*$"
            if re.search(pattern, front, flags=re.MULTILINE):
                front = re.sub(pattern, rf"\1{value}", front, flags=re.MULTILINE)
            else:
                front += f"\n{key}: {value}"
            return front + rest
    return text


def update_bold_field(text: str, field: str, value: str) -> str:
    pattern = rf"^(\*\*{re.escape(field)}:\*\*\s*).*$"
    if re.search(pattern, text, flags=re.MULTILINE):
        return re.sub(pattern, rf"\1{value}", text, flags=re.MULTILINE)
    return text


# Command implementations

def cmd_doctor(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    missing: list[str] = []
    present: list[str] = []
    for rel in REQUIRED_PATHS:
        if (root / rel).exists():
            present.append(rel)
        else:
            missing.append(rel)
    for rel in present:
        print(f"OK      {rel}")
    for rel in missing:
        print(f"MISSING {rel}")
    print(json.dumps({"root": str(root), "present": len(present), "missing": missing}, ensure_ascii=False, indent=2))
    return 1 if missing else 0


def cmd_guard(args: argparse.Namespace) -> int:
    findings = guard_findings(args.command)
    if not findings:
        print(json.dumps({"decision": "allow", "findings": []}, ensure_ascii=False, indent=2))
        return 0
    decision = "block" if any(f.severity == "block" for f in findings) else "review"
    payload = {
        "decision": decision,
        "command": args.command,
        "findings": [asdict(f) for f in findings],
        "required_action": "Do not run this command until the user approves a safer plan." if decision == "block" else "Run security review or get explicit approval before execution.",
    }
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 2 if decision == "block" else 1


def cmd_route(args: argparse.Namespace) -> int:
    route, matches, ambiguous = infer_route(args.request)
    risk = args.risk or infer_risk(args.request)
    gates = gates_for(route, risk)
    decision = "stop_for_route_confirmation" if ambiguous else "route_selected"
    payload = {
        "decision": decision,
        "route": route,
        "risk_mode": risk,
        "gates": gates,
        "skills": ROUTE_SKILLS.get(route, []),
        "matches": matches,
        "ambiguity": ambiguous,
    }
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 3 if ambiguous and args.strict else 0


def cmd_new_packet(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    packet_type = args.type.upper()
    template = root / ".harness" / "packets" / "templates" / f"{packet_type}_PACKET.md"
    if not template.exists():
        print(f"Template not found: {template}", file=sys.stderr)
        return 1
    prefix = {"WORK": "WP", "REVIEW": "RP", "SECURITY": "SP", "CONTEXT": "CP"}[packet_type]
    packet_id = args.id or f"{prefix}-{timestamp()}-{slugify(args.title, 32)}"
    output = root / ".harness" / "packets" / "active" / f"{packet_id}.md"
    if output.exists() and not args.force:
        print(f"Packet already exists: {output}", file=sys.stderr)
        return 1
    source_refs = ", ".join(f"'{item}'" for item in (args.source_ref or []))
    text = render_template(template.read_text(encoding="utf-8"), {
        "PACKET_ID": packet_id,
        "TITLE": args.title,
        "RISK_MODE": args.risk,
        "ROUTE": args.route,
        "DATE": utc_date(),
        "CREATED_AT": iso_now(),
        "SOURCE_REFS": f"[{source_refs}]" if source_refs else "[]",
    })
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(text, encoding="utf-8")
    cmd_context(argparse.Namespace(root=str(root), write=True, print_json=False))
    print(json.dumps({"created": str(output), "packet_id": packet_id, "approval_status": "not_approved"}, ensure_ascii=False, indent=2))
    return 0


def cmd_set_approval(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    path = find_packet_file(root, args.id)
    if not path:
        print(f"No active packet found for: {args.id}", file=sys.stderr)
        return 1
    if args.status == "approved" and not args.evidence:
        print("--evidence is required when approving a packet", file=sys.stderr)
        return 1
    text = read_text(path)
    text = update_yaml_field(text, "approval_status", args.status)
    text = update_yaml_field(text, "status", "approved" if args.status == "approved" else args.status)
    text = update_bold_field(text, "Approval Status", args.status.replace("_", " ").title())
    if args.evidence:
        note = f"\n\n## Approval Evidence\n\n- {iso_now()}: {args.evidence}\n"
        text += note if "## Approval Evidence" not in text else f"\n- {iso_now()}: {args.evidence}\n"
    write_text(path, text)
    print(json.dumps({"updated": str(path), "approval_status": args.status}, ensure_ascii=False, indent=2))
    return 0


def cmd_close_packet(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    active_dir = root / ".harness" / "packets" / "active"
    closed_dir = root / ".harness" / "packets" / "closed"
    candidates = list(active_dir.glob(f"{args.id}.md")) or list(active_dir.glob(f"*{args.id}*.md"))
    if not candidates:
        print(f"No active packet found for: {args.id}", file=sys.stderr)
        return 1
    if len(candidates) > 1:
        print("Multiple matching packets:", file=sys.stderr)
        for p in candidates:
            print(f"- {p.name}", file=sys.stderr)
        return 1
    src = candidates[0]
    packet = parse_packet(src, root)
    if packet.packet_type.lower() == "work" and packet.approval_status != "approved" and not args.force:
        print("Refusing to close unapproved work packet without --force", file=sys.stderr)
        return 1
    dst = closed_dir / src.name
    closed_dir.mkdir(parents=True, exist_ok=True)
    if dst.exists() and not args.force:
        print(f"Closed packet already exists: {dst}", file=sys.stderr)
        return 1
    shutil.move(str(src), str(dst))
    cmd_context(argparse.Namespace(root=str(root), write=True, print_json=False))
    print(json.dumps({"closed": str(dst)}, ensure_ascii=False, indent=2))
    return 0


def cmd_compound(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    body = args.body
    if not body and not sys.stdin.isatty():
        body = sys.stdin.read().strip()
    if not body:
        print("compound requires --body or stdin", file=sys.stderr)
        return 1
    solution_id = f"{timestamp()}-{slugify(args.title)}"
    path = root / ".harness" / "memory" / "solutions" / f"{solution_id}.md"
    path.parent.mkdir(parents=True, exist_ok=True)
    tags = args.tag or ["uncategorized"]
    tags_front = ", ".join(f"'{tag}'" for tag in tags)
    text = f"""---
solution_id: {solution_id}
title: '{args.title}'
created: {iso_now()}
tags: [{tags_front}]
authority: supporting_learning_only
promotion_status: note_only
---
# Solution Memory: {args.title}

**Date:** {utc_date()}  
**Tags:** {', '.join(tags)}  
**Authority:** Supporting learning only; not an approved requirement.

## Summary

{body}

## Symptoms

{args.symptoms or 'TBD'}

## Root cause

{args.root_cause or 'TBD'}

## Failed attempts

{args.failed_attempts or 'TBD'}

## Solution

{args.solution or 'See summary.'}

## Verification

{args.verification or 'TBD'}

## Prevention

{args.prevention or 'TBD'}

## Promotion rule

Do not promote this memory into a rule unless repeated, verified, and approved.
"""
    path.write_text(text, encoding="utf-8")
    index = root / ".harness" / "memory" / "learning-index.md"
    with index.open("a", encoding="utf-8") as fh:
        fh.write(f"| {utc_date()} | {args.title} | {', '.join(tags)} | note_only | `{path.relative_to(root)}` |\n")
    print(json.dumps({"created": str(path), "index_updated": str(index)}, ensure_ascii=False, indent=2))
    return 0


def cmd_memory_search(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    query = args.request or args.query or ""
    if not query:
        print("memory-search requires --query or --request", file=sys.stderr)
        return 1
    results = search_memory(root, query, args.limit)
    print(json.dumps({"query": query, "results": results}, ensure_ascii=False, indent=2))
    return 0


def cmd_compound_check(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    results = search_memory(root, args.request, args.limit)
    decision = "review_prior_learning" if results else "no_prior_learning_found"
    print(json.dumps({"decision": decision, "request": args.request, "matches": results}, ensure_ascii=False, indent=2))
    return 1 if results and args.strict else 0


def cmd_update_handoff(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    path = root / ".harness" / "state" / "HANDOFF.md"
    text = f"""# HANDOFF

**Next workflow:** {args.next_workflow}  
**Next first action:** {args.next_action}  
**Must-read source:** {args.must_read}  
**Do-not-cross boundary:** {args.boundary}

## Summary

{args.summary}
"""
    path.write_text(text, encoding="utf-8")
    cmd_context(argparse.Namespace(root=str(root), write=True, print_json=False))
    print(json.dumps({"updated": str(path)}, ensure_ascii=False, indent=2))
    return 0


def cmd_context(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    payload = active_context_payload(root)
    path = root / ".harness" / "state" / "ACTIVE_CONTEXT.json"
    if args.write:
        write_json(path, payload)
    if args.print_json:
        print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 0


def cmd_status(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    status = get_status(root)
    if args.json:
        print(json.dumps(status, ensure_ascii=False, indent=2))
        return 0
    print(f"Harness version: {status['version']}")
    print(f"Active route: {status.get('active_route')}")
    print(f"Active packets: {len(status['active_packets'])}")
    print(f"Approval needed: {len(status['approval_needed'])}")
    print(f"Validation: {status['validation']}")
    print(f"Next safe action: {status['next_safe_action']}")
    return 0


def cmd_next(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    status = get_status(root)
    errors = int(status["validation"]["errors"])  # type: ignore[index]
    if errors:
        action = "Run `python tools/harness_cli.py validate --write-report` and fix blocking errors."
    elif status["approval_needed"]:
        first = status["approval_needed"][0]  # type: ignore[index]
        action = f"Review and explicitly approve or revise `{first['path']}` before implementation."
    elif status["active_packets"]:
        action = "Continue the active packet according to its route, then run review and verify gates."
    else:
        action = str(status["next_safe_action"])
    print(json.dumps({"next_safe_action": action, "status": status}, ensure_ascii=False, indent=2))
    return 0


def cmd_explain(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    status = get_status(root)
    validation = status["validation"]
    approval_needed = status["approval_needed"]
    active_packets = status["active_packets"]
    if args.lang == "ko":
        lines = [
            "현재 하네스 상태 요약입니다.",
            f"- 현재 route: {status.get('active_route')}",
            f"- active packet 수: {len(active_packets)}",
            f"- 승인 대기 packet 수: {len(approval_needed)}",
            f"- 검증 결과: error {validation['errors']}, warning {validation['warnings']}",
            f"- 다음 안전 행동: {status['next_safe_action']}",
        ]
        if approval_needed:
            lines.append("- 구현 전 명시 승인이 필요한 work packet이 있습니다.")
    else:
        lines = [
            "Harness status summary.",
            f"- Active route: {status.get('active_route')}",
            f"- Active packets: {len(active_packets)}",
            f"- Packets waiting approval: {len(approval_needed)}",
            f"- Validation: errors {validation['errors']}, warnings {validation['warnings']}",
            f"- Next safe action: {status['next_safe_action']}",
        ]
    print("\n".join(lines))
    return 0


def cmd_validate(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    issues = validate_harness(root, strict=args.strict, route=args.for_route)
    payload = {"root": str(root), "route": args.for_route, "summary": issue_summary(issues), "issues": [asdict(i) for i in issues]}
    if args.write_report:
        path = write_validation_report(root, issues, args.for_route)
        payload["report"] = str(path)
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 1 if payload["summary"]["errors"] else 0  # type: ignore[index]


def cmd_secret_scan(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    findings = scan_secrets(root, Path(args.path))
    payload = {"scan_path": args.path, "findings": findings, "count": len(findings)}
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 1 if findings else 0


def cmd_dependency_inventory(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    records = dependency_inventory(root, Path(args.path) if args.path else None)
    print(json.dumps({"count": len(records), "dependencies": records}, ensure_ascii=False, indent=2))
    return 0


def cmd_security_review(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    secret_findings = scan_secrets(root, Path(args.path))
    deps = dependency_inventory(root, Path(args.path))
    command_findings = [asdict(f) for f in guard_findings(args.command)] if args.command else []
    decision = "block" if any(f.get("severity") == "block" for f in command_findings) else "review" if secret_findings or command_findings else "clear"
    payload = {
        "decision": decision,
        "scan_path": args.path,
        "secret_findings": secret_findings,
        "dependency_inventory": deps,
        "command_findings": command_findings,
        "required_action": "Block until fixed or explicitly approved with mitigation." if decision == "block" else "Review findings before implementation approval." if decision == "review" else "No blocking security finding detected by heuristic scan.",
    }
    if args.write_report:
        path = write_security_report(root, payload)
        payload["report"] = str(path)
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 2 if decision == "block" else 1 if decision == "review" and args.strict else 0


def cmd_review_plan(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    if args.plan_file:
        target_path = Path(args.plan_file)
        target_path = target_path if target_path.is_absolute() else root / target_path
        text = read_text(target_path)
        target = str(target_path.relative_to(root)) if target_path.is_relative_to(root) else str(target_path)
    else:
        text = args.text or ""
        target = "inline text"
    if not text.strip():
        print("review-plan requires --plan-file or --text", file=sys.stderr)
        return 1
    lenses = ["engineering", "security", "devex", "operator"] if args.lens == "all" else [args.lens]
    results = [plan_review(text, lens) for lens in lenses]
    path = write_review_report(root, target, results) if args.write_report else None
    payload = {"target": target, "results": results, "report": str(path) if path else None}
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    return 1 if any(r["decision"] == "revise" for r in results) and args.strict else 0


def cmd_operator_board(args: argparse.Namespace) -> int:
    root = find_root(Path(args.root) if args.root else None)
    status = get_status(root)
    active_rows = "\n".join(f"| `{p['packet_id']}` | {p['packet_type']} | {p['risk_mode']} | {p['approval_status']} | `{p['path']}` |" for p in status["active_packets"]) or "| - | - | - | - | - |"
    text = f"""# OPERATOR_BOARD

**Generated:** {iso_now()}  
**Harness version:** {VERSION}

## Current status snapshot

| Item | Value |
|---|---|
| Active route | {status.get('active_route')} |
| Active packets | {len(status['active_packets'])} |
| Approval needed | {len(status['approval_needed'])} |
| Validation errors | {status['validation']['errors']} |
| Validation warnings | {status['validation']['warnings']} |
| Next safe action | {status['next_safe_action']} |

## Active packets

| Packet ID | Type | Risk | Approval | Path |
|---|---|---|---|---|
{active_rows}

## Operator questions before approval

1. Is the scope clear?
2. Is each acceptance criterion observable?
3. Is the risk mode correct?
4. Is the rollback or verification path clear?
5. Are security-sensitive surfaces identified?
6. Is there a boundary the agent must not cross?

## Safe approval phrase

```text
I approve WORK_PACKET <id> for implementation within its stated scope.
```
"""
    path = root / "docs" / "operator" / "OPERATOR_BOARD.md"
    write_text(path, text)
    print(json.dumps({"updated": str(path)}, ensure_ascii=False, indent=2))
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Codex Core Harness utility CLI")
    parser.add_argument("--root", help="Harness root. Defaults to walking upward from cwd.")
    sub = parser.add_subparsers(dest="command", required=True)

    p = sub.add_parser("doctor", help="Validate required scaffold files")
    p.set_defaults(func=cmd_doctor)

    p = sub.add_parser("guard", help="Check a shell command for destructive patterns")
    p.add_argument("--command", required=True)
    p.set_defaults(func=cmd_guard)

    p = sub.add_parser("route", help="Infer workflow route and risk mode for a request")
    p.add_argument("--request", required=True)
    p.add_argument("--risk", choices=["simple", "standard", "guarded", "regulated"])
    p.add_argument("--strict", action="store_true", help="Return non-zero if route is ambiguous")
    p.set_defaults(func=cmd_route)

    p = sub.add_parser("new-packet", help="Create a packet from a template")
    p.add_argument("--type", required=True, choices=["work", "review", "security", "context"])
    p.add_argument("--title", required=True)
    p.add_argument("--risk", default="standard", choices=["simple", "standard", "guarded", "regulated"])
    p.add_argument("--route", default="plan", choices=list(ROUTE_KEYWORDS.keys()))
    p.add_argument("--source-ref", action="append", help="Traceability source reference; repeatable")
    p.add_argument("--id")
    p.add_argument("--force", action="store_true")
    p.set_defaults(func=cmd_new_packet)

    p = sub.add_parser("set-approval", help="Set approval status for an active packet")
    p.add_argument("--id", required=True)
    p.add_argument("--status", required=True, choices=["approved", "not_approved", "rejected"])
    p.add_argument("--evidence", help="Explicit user approval evidence. Required for approved.")
    p.set_defaults(func=cmd_set_approval)

    p = sub.add_parser("close-packet", help="Move an active packet to closed")
    p.add_argument("--id", required=True)
    p.add_argument("--force", action="store_true")
    p.set_defaults(func=cmd_close_packet)

    p = sub.add_parser("compound", help="Create compound learning memory")
    p.add_argument("--title", required=True)
    p.add_argument("--body")
    p.add_argument("--symptoms")
    p.add_argument("--root-cause")
    p.add_argument("--failed-attempts")
    p.add_argument("--solution")
    p.add_argument("--verification")
    p.add_argument("--prevention")
    p.add_argument("--tag", action="append")
    p.set_defaults(func=cmd_compound)

    p = sub.add_parser("memory-search", help="Search compound solution memories")
    p.add_argument("--query")
    p.add_argument("--request")
    p.add_argument("--limit", type=int, default=5)
    p.set_defaults(func=cmd_memory_search)

    p = sub.add_parser("compound-check", help="Check whether a new request overlaps prior solution memory")
    p.add_argument("--request", required=True)
    p.add_argument("--limit", type=int, default=5)
    p.add_argument("--strict", action="store_true", help="Return non-zero when prior learning exists")
    p.set_defaults(func=cmd_compound_check)

    p = sub.add_parser("update-handoff", help="Update HANDOFF.md")
    p.add_argument("--summary", required=True)
    p.add_argument("--next-workflow", required=True)
    p.add_argument("--next-action", required=True)
    p.add_argument("--must-read", required=True)
    p.add_argument("--boundary", required=True)
    p.set_defaults(func=cmd_update_handoff)

    p = sub.add_parser("context", help="Refresh ACTIVE_CONTEXT.json from markdown state")
    p.add_argument("--write", action="store_true", help="Write .harness/state/ACTIVE_CONTEXT.json")
    p.add_argument("--print-json", action="store_true", default=True)
    p.set_defaults(func=cmd_context)

    p = sub.add_parser("status", help="Print operator-facing status")
    p.add_argument("--json", action="store_true")
    p.set_defaults(func=cmd_status)

    p = sub.add_parser("next", help="Recommend the next safe action")
    p.set_defaults(func=cmd_next)

    p = sub.add_parser("explain", help="Explain current harness status for a non-engineer operator")
    p.add_argument("--lang", choices=["ko", "en"], default="ko")
    p.set_defaults(func=cmd_explain)

    p = sub.add_parser("validate", help="Validate state, packets, and route readiness")
    p.add_argument("--strict", action="store_true")
    p.add_argument("--for-route", choices=list(ROUTE_KEYWORDS.keys()))
    p.add_argument("--write-report", action="store_true")
    p.set_defaults(func=cmd_validate)

    p = sub.add_parser("secret-scan", help="Heuristic secret scan")
    p.add_argument("--path", default=".")
    p.set_defaults(func=cmd_secret_scan)

    p = sub.add_parser("dependency-inventory", help="Find dependency manifest and lock files")
    p.add_argument("--path", default=".")
    p.set_defaults(func=cmd_dependency_inventory)

    p = sub.add_parser("security-review", help="Run heuristic security review and optionally write report")
    p.add_argument("--path", default=".")
    p.add_argument("--command")
    p.add_argument("--write-report", action="store_true")
    p.add_argument("--strict", action="store_true")
    p.set_defaults(func=cmd_security_review)

    p = sub.add_parser("review-plan", help="Run lightweight multi-perspective plan review")
    p.add_argument("--plan-file")
    p.add_argument("--text")
    p.add_argument("--lens", choices=["all", "engineering", "security", "devex", "operator"], default="all")
    p.add_argument("--write-report", action="store_true")
    p.add_argument("--strict", action="store_true")
    p.set_defaults(func=cmd_review_plan)

    p = sub.add_parser("operator-board", help="Regenerate docs/operator/OPERATOR_BOARD.md")
    p.set_defaults(func=cmd_operator_board)

    return parser


def main(argv: Iterable[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(list(argv) if argv is not None else None)
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
