import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout, redirect_stderr
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

import harness_cli


class HarnessCliTests(unittest.TestCase):
    def run_cli(self, argv):
        buf = io.StringIO()
        err = io.StringIO()
        with redirect_stdout(buf), redirect_stderr(err):
            code = harness_cli.main(argv)
        return code, buf.getvalue(), err.getvalue()

    def test_guard_allows_safe_command(self):
        code, out, _ = self.run_cli(["guard", "--command", "python -m unittest"])
        self.assertEqual(code, 0)
        payload = json.loads(out)
        self.assertEqual(payload["decision"], "allow")

    def test_guard_blocks_rm_rf(self):
        code, out, _ = self.run_cli(["guard", "--command", "rm -rf /"])
        self.assertEqual(code, 2)
        payload = json.loads(out)
        self.assertEqual(payload["decision"], "block")

    def test_route_detects_guarded_request(self):
        code, out, _ = self.run_cli(["route", "--request", "implement auth permission change and deploy"])
        self.assertEqual(code, 0)
        payload = json.loads(out)
        self.assertEqual(payload["risk_mode"], "guarded")
        self.assertIn("security-review", payload["gates"])
        self.assertIn("executing-plans", payload["skills"])

    def test_slugify(self):
        self.assertEqual(harness_cli.slugify("Hello, World!"), "hello-world")

    def test_new_packet_creates_front_matter_packet(self):
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            (tmp / "AGENTS.md").write_text("x", encoding="utf-8")
            (tmp / ".harness/packets/templates").mkdir(parents=True)
            (tmp / ".harness/packets/active").mkdir(parents=True)
            (tmp / ".harness/state").mkdir(parents=True)
            (tmp / ".harness/state/PROJECT_STATE.md").write_text("# PROJECT_STATE", encoding="utf-8")
            (tmp / ".harness/state/HANDOFF.md").write_text("**Next workflow:** plan\n**Next first action:** x\n**Must-read source:** y\n**Do-not-cross boundary:** z", encoding="utf-8")
            (tmp / ".harness/state/ACTIVE_CONTEXT.md").write_text("# ACTIVE_CONTEXT\n\n## Current objective\n\nTest\n\n## Active route\n\nplan\n\n## Next safe action\n\nTest", encoding="utf-8")
            (tmp / ".harness/packets/templates/WORK_PACKET.md").write_text("---\npacket_id: {{PACKET_ID}}\npacket_type: work\ntitle: '{{TITLE}}'\nrisk_mode: {{RISK_MODE}}\nroute: {{ROUTE}}\nstatus: draft\napproval_status: not_approved\ncreated: {{CREATED_AT}}\nsource_refs: {{SOURCE_REFS}}\n---\n# WORK_PACKET: {{PACKET_ID}}", encoding="utf-8")
            code, out, _ = self.run_cli(["--root", str(tmp), "new-packet", "--type", "work", "--title", "Test Packet", "--id", "WP-TEST", "--source-ref", "unit-test"])
            self.assertEqual(code, 0)
            payload = json.loads(out)
            packet = Path(payload["created"])
            self.assertTrue(packet.exists())
            text = packet.read_text(encoding="utf-8")
            self.assertIn("source_refs: ['unit-test']", text)

    def test_validate_blocks_execute_without_approved_packet(self):
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            (tmp / "AGENTS.md").write_text("x", encoding="utf-8")
            (tmp / ".harness/packets/active").mkdir(parents=True)
            (tmp / ".harness/state").mkdir(parents=True)
            (tmp / ".harness/state/ACTIVE_CONTEXT.json").write_text(json.dumps({
                "schema_version": "1.1",
                "last_updated": "now",
                "current_objective": "x",
                "active_route": "execute",
                "next_safe_action": "x",
                "authority": "summary"
            }), encoding="utf-8")
            (tmp / ".harness/state/HANDOFF.md").write_text("**Next workflow:** execute\n**Next first action:** x\n**Must-read source:** y\n**Do-not-cross boundary:** z", encoding="utf-8")
            code, out, _ = self.run_cli(["--root", str(tmp), "validate", "--for-route", "execute"])
            self.assertEqual(code, 1)
            payload = json.loads(out)
            self.assertGreater(payload["summary"]["errors"], 0)

    def test_context_write_creates_json(self):
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            (tmp / "AGENTS.md").write_text("x", encoding="utf-8")
            (tmp / ".harness/state").mkdir(parents=True)
            (tmp / ".harness/packets/active").mkdir(parents=True)
            (tmp / ".harness/packets/closed").mkdir(parents=True)
            (tmp / ".harness/state/ACTIVE_CONTEXT.md").write_text("# ACTIVE_CONTEXT\n\n## Current objective\n\nTest objective\n\n## Active route\n\nplan\n\n## Next safe action\n\nTest next", encoding="utf-8")
            (tmp / ".harness/state/PROJECT_STATE.md").write_text("# PROJECT_STATE", encoding="utf-8")
            (tmp / ".harness/state/HANDOFF.md").write_text("**Next workflow:** plan\n**Next first action:** act\n**Must-read source:** src\n**Do-not-cross boundary:** boundary", encoding="utf-8")
            code, out, _ = self.run_cli(["--root", str(tmp), "context", "--write"])
            self.assertEqual(code, 0)
            payload = json.loads(out)
            self.assertEqual(payload["current_objective"], "Test objective")
            self.assertTrue((tmp / ".harness/state/ACTIVE_CONTEXT.json").exists())

    def test_memory_search_finds_compound_entry(self):
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            (tmp / "AGENTS.md").write_text("x", encoding="utf-8")
            mem = tmp / ".harness/memory/solutions"
            mem.mkdir(parents=True)
            (mem / "cache.md").write_text("# Cache Fix\n\nRoot cause stale cache after schema change", encoding="utf-8")
            code, out, _ = self.run_cli(["--root", str(tmp), "memory-search", "--query", "schema cache stale"])
            self.assertEqual(code, 0)
            payload = json.loads(out)
            self.assertEqual(len(payload["results"]), 1)

    def test_secret_scan_detects_private_key(self):
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            (tmp / "AGENTS.md").write_text("x", encoding="utf-8")
            (tmp / "leak.env").write_text("PRIVATE_KEY='" + "-----BEGIN " + "PRIVATE KEY-----abc'", encoding="utf-8")
            code, out, _ = self.run_cli(["--root", str(tmp), "secret-scan", "--path", "."])
            self.assertEqual(code, 1)
            payload = json.loads(out)
            self.assertGreater(payload["count"], 0)


if __name__ == "__main__":
    unittest.main()
