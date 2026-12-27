# Security gate, Task 15 (serial-counter-migration)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  3 passed (3) (log `jest/task15-serial-counter-migration.log`; red run before the code in `jest/task15-serial-counter-migration-red.log`) |
| Control check | A04 AC-SEC-CUS-07-X-01 (S01, table part): one counter row for each tenant and year by the primary key, so the number is made under a row lock; tenant row-level policy added after the table (tested) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
