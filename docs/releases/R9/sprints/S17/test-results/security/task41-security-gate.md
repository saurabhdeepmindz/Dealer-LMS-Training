# Security gate, Task 41 (assessment-controller-submit)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  42 passed (42) (log `jest/task41-assessment-controller-submit.log`; red run before the code in `jest/task41-assessment-controller-submit-red.log`) |
| Control check | permission assessment.take; rate limit 20 a minute; idempotency key required; strict body (unknown fields, scores and pass flags refused); tenant and customer from the session only; own attempt only; answer holds no key |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; every value in a query is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
