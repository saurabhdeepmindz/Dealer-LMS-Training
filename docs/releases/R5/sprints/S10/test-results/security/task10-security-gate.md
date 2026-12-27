# Security gate, Task 10 (progress-retention-job)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  12 passed (12) (log `jest/task10-progress-retention-job.log`; red run before the code in `jest/task10-progress-retention-job-red.log`) |
| Control check | A09 AC-SEC-CUS-02-X-06: one audit entry per tenant and run (who: the system, what: rows removed and cut-off, when: stamped by the writer, result applied or failure) through the real AuditWriter; no customer, lesson or number in the entry; S01 passes |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
