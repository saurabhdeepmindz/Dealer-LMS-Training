# Security gate, Task 16 (state-message)

| Check | Result |
|---|---|
| Tests of the card | Test Files  2 passed (2); Tests  19 passed (19) (log `jest/task16-state-message.log`; red run before the code in `jest/task16-state-message-red.log`) |
| Control check | none beyond platform |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, FE) | 0 error(s) in the card's files (4 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
