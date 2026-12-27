# Security gate, Task 17 (device-data-cleaner)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  10 passed (10) (log `jest/task17-device-data-cleaner.log`; red run before the code in `jest/task17-device-data-cleaner-red.log`) |
| Control check | A02 AC-SEC-CUS-22-01 |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, FE) | 0 error(s) in the card's files (4 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
