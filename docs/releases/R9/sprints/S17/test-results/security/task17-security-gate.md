# Security gate, Task 17 (quiz-attempt-repository)

| Check | Result |
|---|---|
| Tests of the card | Test Files  2 passed (2); Tests  18 passed (18) (log `jest/task17-quiz-attempt-repository.log`; red run before the code in `jest/task17-quiz-attempt-repository-red.log`) |
| Control check | every query binds its values, tenant condition first; refuses other tenant rows; one in-progress attempt rule |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; every value in a query is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
