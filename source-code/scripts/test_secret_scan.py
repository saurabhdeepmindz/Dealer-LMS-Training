"""Tests of the secret scan of check.sh (DEF-PLT-015): a scan that read no commits fails, also from a git worktree.

The function is taken from check.sh as it is written and run by bash with stand-ins for gitleaks and docker.
"""
import re
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

CHECK = (Path(__file__).parent / "check.sh").read_text(encoding="utf-8")
SCAN = re.search(r"^GITLEAKS_IMAGE=.*?(?=^step \"secret scan\")", CHECK, re.S | re.M).group(0)
BASH = shutil.which("bash")


def run_scan(stubs: str, cwd: str):
    script = 'have() { command -v "$1" >/dev/null 2>&1; }\n' + stubs + "\n" + SCAN + "\nsecret_scan\n"
    done = subprocess.run([BASH, "-s"], input=script.encode(), cwd=cwd, capture_output=True)
    return done.returncode, (done.stdout + done.stderr).decode(errors="replace")


def scanner(output: str, status: int = 0) -> str:
    return f"gitleaks() {{ echo '{output}' >&2; return {status}; }}"


def git(cwd, *args):
    subprocess.run(["git", "-c", "user.name=Synthetic", "-c", "user.email=synthetic@example.invalid", *args], cwd=cwd, check=True, capture_output=True)


class SecretScanTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.main = Path(self.tmp.name, "main")
        self.tree = Path(self.tmp.name, "tree")
        self.main.mkdir()
        git(self.main, "init", "-q")
        git(self.main, "commit", "-q", "--allow-empty", "-m", "synthetic")
        git(self.main, "worktree", "add", "-q", str(self.tree))

    def tearDown(self):
        self.tmp.cleanup()

    def test_a_scan_that_read_commits_passes(self):
        code, out = run_scan(scanner("INF 12 commits scanned."), str(self.main))
        self.assertEqual(code, 0, out)

    def test_a_scan_that_read_no_commits_fails(self):
        code, out = run_scan(scanner("INF 0 commits scanned."), str(self.main))
        self.assertNotEqual(code, 0, out)
        self.assertIn("NOT CHECKED", out)

    def test_a_scan_that_does_not_say_what_it_read_fails(self):
        code, out = run_scan(scanner("INF no leaks found"), str(self.main))
        self.assertNotEqual(code, 0, out)
        self.assertIn("NOT CHECKED", out)

    def test_a_found_secret_still_fails(self):
        code, out = run_scan(scanner("INF 12 commits scanned.", 1), str(self.main))
        self.assertNotEqual(code, 0, out)

    def test_from_a_worktree_the_container_gets_the_history_folder_of_the_main_repository(self):
        stubs = 'have() { [ "$1" = docker ]; }\ndocker() { [ "$1" = info ] && return 0; printf \'%s\\n\' "$@"; echo "INF 1 commits scanned."; }'
        code, out = run_scan(stubs, str(self.tree))
        self.assertEqual(code, 0, out)
        history = (self.main / ".git").resolve().as_posix().lower()
        self.assertIn(f"{history}:/history:ro", out.lower())
        self.assertRegex(out, r"(?m)^git\n/history$")


if __name__ == "__main__":
    unittest.main()
