"""Tests of check_stack_gate.py: known stack failures are listed, a new one fails, a fixed one must leave the list."""
import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

import check_stack_gate

MAP = {"rules": [{"id": "no-prisma", "files": "\\.ts$", "forbid": "from '@prisma/", "why": "no prisma"}],
       "manifests": {"code/package.json": ["knex"]}}


class GateTest(unittest.TestCase):
    def run_gate(self, files, known):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / "code").mkdir()
            (root / "map.json").write_text(json.dumps(MAP))
            (root / "code/package.json").write_text("{}")
            for name, text in files.items():
                (root / "code" / name).write_text(text)
            (root / "known.txt").write_text(known)
            out = io.StringIO()
            with redirect_stdout(out):
                code = check_stack_gate.main(["--root", d, "--files", "code", "--map", "map.json", "--known", "known.txt"])
            return code, out.getvalue()

    MANIFEST = "DEF-1 | code/package.json: knex\n"

    def test_known_failures_pass_and_are_printed_with_their_defect(self):
        code, out = self.run_gate({"a.ts": "import x from '@prisma/client'"}, self.MANIFEST + "DEF-2 | a.ts [no-prisma]\n")
        self.assertEqual(code, 0)
        self.assertIn("DEF-2 | a.ts [no-prisma]", out)

    def test_a_new_failure_fails(self):
        code, out = self.run_gate({"b.ts": "import x from '@prisma/client'"}, self.MANIFEST)
        self.assertEqual(code, 1)
        self.assertIn("NEW: b.ts [no-prisma]", out)

    def test_a_fixed_failure_must_leave_the_list(self):
        code, out = self.run_gate({"a.ts": ""}, self.MANIFEST + "DEF-2 | a.ts [no-prisma]\n")
        self.assertEqual(code, 1)
        self.assertIn("FIXED", out)


if __name__ == "__main__":
    unittest.main()
