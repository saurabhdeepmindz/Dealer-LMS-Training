# Security gate, Task 8 (certificate-issue-failed)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  3 passed (3) (log `jest/task8-certificate-issue-failed.log`; red run before the code in `jest/task8-certificate-issue-failed-red.log`) |
| Control check | A04 AC-SEC-CUS-07-X-03 (S03, part): the failure is a named 500 with a fixed message, no personal data, the cause for the log only; the rollback of the pass result and the certificate together is proved in Task 21 (issue service) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
