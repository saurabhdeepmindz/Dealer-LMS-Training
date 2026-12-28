# Security gate, Task 14 (quiz-attempt-model)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  6 passed (6) (log `jest/task14-quiz-attempt-model.log`; red run before the code in `jest/task14-quiz-attempt-model-red.log`) |
| Control check | model validates the row and extends the tenant base model |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; every value in a query is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
