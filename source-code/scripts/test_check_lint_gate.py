"""Tests of check_lint_gate.py: today's errors are a committed count per file and rule that may only fall (DEF-CUS-034, PA-04)."""
import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

import check_lint_gate


def report(root, files):
    """An ESLint JSON report: {file: [(rule, severity), ...]}."""
    return [{"filePath": str(Path(root) / name), "messages": [{"ruleId": r, "severity": s, "line": 1} for r, s in found]} for name, found in files.items()]


class LintGateTest(unittest.TestCase):
    KNOWN = {"src/a.ts|react-hooks/refs": 2}

    def run_gate(self, files, known=None, extra=()):
        with tempfile.TemporaryDirectory() as d:
            base, found = Path(d) / "baseline.json", Path(d) / "report.json"
            base.write_text(json.dumps(self.KNOWN if known is None else known))
            found.write_text(json.dumps(report(d, files)))
            out = io.StringIO()
            with redirect_stdout(out):
                code = check_lint_gate.main([d, "--baseline", str(base), "--report", str(found), *extra])
            return code, out.getvalue(), json.loads(base.read_text())

    TODAY = {"src/a.ts": [("react-hooks/refs", 2), ("react-hooks/refs", 2)]}

    def test_today_passes(self):
        code, out, _ = self.run_gate(self.TODAY)
        self.assertEqual(code, 0)
        self.assertIn("2 known errors, 0 new - PASS", out)

    def test_one_error_in_a_new_file_fails(self):
        code, out, _ = self.run_gate({**self.TODAY, "src/b.ts": [("no-undef", 2)]})
        self.assertEqual(code, 1)
        self.assertIn("NEW: src/b.ts|no-undef (0 -> 1)", out)

    def test_one_more_error_of_a_known_rule_fails(self):
        code, out, _ = self.run_gate({"src/a.ts": [("react-hooks/refs", 2)] * 3})
        self.assertEqual(code, 1)
        self.assertIn("NEW: src/a.ts|react-hooks/refs (2 -> 3)", out)

    def test_a_new_error_does_not_hide_behind_a_fixed_one(self):
        code, out, _ = self.run_gate({"src/a.ts": [("react-hooks/refs", 2), ("no-undef", 2)]})
        self.assertEqual(code, 1)
        self.assertIn("NEW: src/a.ts|no-undef", out)

    def test_fewer_errors_fail_until_the_count_is_lowered(self):
        code, out, _ = self.run_gate({"src/a.ts": [("react-hooks/refs", 2)]})
        self.assertEqual(code, 1)
        self.assertIn("FIXED: src/a.ts|react-hooks/refs (2 -> 1)", out)

    def test_lower_writes_the_smaller_count(self):
        code, _, kept = self.run_gate({"src/a.ts": [("react-hooks/refs", 2)]}, extra=("--lower",))
        self.assertEqual((code, kept), (0, {"src/a.ts|react-hooks/refs": 1}))

    def test_lower_never_raises_a_count(self):
        code, _, kept = self.run_gate({"src/a.ts": [("react-hooks/refs", 2)] * 3}, extra=("--lower",))
        self.assertEqual((code, kept), (1, self.KNOWN))

    def test_warnings_are_not_counted(self):
        code, _, _ = self.run_gate({**self.TODAY, "src/b.ts": [("no-unused-vars", 1)]})
        self.assertEqual(code, 0)

    def test_a_report_that_cannot_be_read_fails(self):
        with tempfile.TemporaryDirectory() as d:
            base, found = Path(d) / "baseline.json", Path(d) / "report.json"
            base.write_text("{}")
            found.write_text("Oops, ESLint crashed")
            out = io.StringIO()
            with redirect_stdout(out):
                code = check_lint_gate.main([d, "--baseline", str(base), "--report", str(found)])
            self.assertEqual(code, 1)
            self.assertIn("NOT CHECKED", out.getvalue())


if __name__ == "__main__":
    unittest.main()
