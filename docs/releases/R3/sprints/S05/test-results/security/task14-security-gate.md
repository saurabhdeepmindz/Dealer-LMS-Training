# Security gate, Task 14 (staff-sign-in-migration)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  8 passed (8) (vitest exit 0; log `jest/task14-staff-sign-in-migration.log`; red run before the code in `jest/task14-staff-sign-in-migration-red.log`) |
| Control check | only hashes and a secret reference are stored; tenant row-level policy on all four tables; no plain password or secret column |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
