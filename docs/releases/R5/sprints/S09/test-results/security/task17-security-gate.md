# Security gate, Task 17 (stage-state-port)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  5 passed (5) (log `jest/task17-stage-state-port.log`; red run before the code in `jest/task17-stage-state-port-red.log`) |
| Control check | Port guards refuse any extra field (no mobile number can pass through the door) and any malformed answer from the owner epic |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
