# Security gate, Task 9 (module-switch-policy)

| Check | Result |
|---|---|
| Tests of the card | Test Files  24 passed (24); Tests  228 passed (228) (log `jest/task9-module-switch-policy.log`; red run before the code in `jest/task9-module-switch-policy-red.log`) |
| Control check | module switches read through the port, off by default, fail closed; the log lines hold counts only (S01) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
