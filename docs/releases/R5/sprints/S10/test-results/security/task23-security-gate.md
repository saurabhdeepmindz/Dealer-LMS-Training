# Security gate, Task 23 (session-ended-ux)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  8 passed (8) (log `jest/task23-session-ended-ux.log`; red run before the code in `jest/task23-session-ended-ux-red.log`) |
| Control check | A09 AC-SEC-CUS-22-03 |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, FE) | 0 error(s) in the card's files (1 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
