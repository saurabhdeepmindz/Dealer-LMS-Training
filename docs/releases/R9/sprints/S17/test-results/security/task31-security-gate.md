# Security gate, Task 31 (submit-attempt-service)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  17 passed (17) (log `jest/task31-submit-attempt-service.log`; red run before the code in `jest/task31-submit-attempt-service-red.log`) |
| Control check | one transaction; own-attempt lock and 404; allowed moves only; body checked against the stored questions; audit record; no key in the result; AttemptNotFoundException built with it (logs task31-attempt-not-found-exception*.log) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; every value in a query is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
