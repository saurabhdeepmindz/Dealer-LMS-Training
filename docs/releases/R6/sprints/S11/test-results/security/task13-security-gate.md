# Security gate, Task 13 (certificate-migration)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  6 passed (6) (log `jest/task13-certificate-migration.log`; red run before the code in `jest/task13-certificate-migration-red.log`) |
| Control check | A04 AC-SEC-CUS-07-X-01 (one certificate for each customer by a unique index) and A01 (tenant row-level policy added after the table, tested); the serial and signed code are frozen by a trigger; the J, P and S cases of the story are in Task 21 |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
