# Security gate · S20.1 tasks 7 and 8 (one note)

29 Dec 2026.

| Check | Result |
|---|---|
| Harness | red first (`integration/harness-red.log`), then 3 of 3 (`harness-green.log`); connects as `dealer_app`, not a superuser, owner of no table |
| Task 8 tests | 3 files fail because there is no migration list and no connection (`integration/defect-red.log`) |
| Test data proof | with today's table definitions applied directly, the isolation test passed 25 of 25 on PostgreSQL 16 (`integration/fixtures-proof.log`); the throwaway file was removed |
| Semgrep on the new and changed files | 0 findings |
| npm audit, runtime | 0 |
| npm audit, all | 5 advisories in development-only packages from `@nestjs/mau`, present before this sprint; logged as DEF-PLT-004 (S3) |
| Back-end unit suite | 521 files / 3826 tests pass |

**Found and fixed here.** The `source-code/.env` made in task 3 (git-ignored, never committed) made three tests of the environment gate fail: the gate refuses a settings file with values inside `source-code`. The file is now `.env` at the repository root; the gate is unchanged. The task 1 baseline ran before the file existed.

**Stack check.** `pg` is added as a development dependency for the harness, so its line left the known-failures list (81 now). The check also counts development dependencies: the fix must move `pg` to the runtime dependencies.
