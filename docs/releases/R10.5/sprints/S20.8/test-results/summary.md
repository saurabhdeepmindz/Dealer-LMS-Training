# Test summary · Sprint S20.8

30 Dec 2026. Every test passes on the rerun of the closing gate.

| Check | Baseline (29 Dec) | Close (30 Dec) |
|---|---|---|
| `check.sh` (includes the secret scan) | PASS; the scan read 0 commits in the worktree | PASS; the scan read 826 commits, no leaks |
| Back-end unit | 4,201 | 4,210 |
| Integration (PostgreSQL) | 252 | 317 |
| Front-end unit | 1,333 | 1,333 |
| Screen tests | 55 | 55 |
| End to end | 2 | 2 |
| Back-end lint warnings | 158 | 158, no errors |
| HLD stack | 42 known, 0 new | 42 known, 0 new |

The first gate run of the close **failed** on one test: TC-PLT01-014-S04, a scan of the whole repository, timed out (25 s against 20 s) while Semgrep was running beside it. Alone it passes; the whole gate was rerun with nothing beside it and passed. Both logs are kept. The timeout is tight and can fail again on a loaded machine.

Semgrep: 0 findings on the 86 changed files. `check_stack.py --manifests` lists the 42 known front-end gaps (DEF-CUS-036 to 038), so it reports FAIL on its own; the gate counts them as known. Logs: `regression/2026-12-30_S20.8_closing/`.
