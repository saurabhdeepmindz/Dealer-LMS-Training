# Security gate, Task 16 (programme-controller)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  12 passed (12) (log `jest/task16-programme-controller.log`; red run before the code in `jest/task16-programme-controller-red.log`) |
| Control check | guards before any work, no query field accepted, standard failure body, tag and cache rule (S01, S04, S05) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
