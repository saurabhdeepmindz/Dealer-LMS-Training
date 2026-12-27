# Security gate, Task 20 (serial-number-service)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  10 passed (10) (log `jest/task20-serial-number-service.log`; red run before the code in `jest/task20-serial-number-service-red.log`) |
| Control check | A04 AC-SEC-CUS-07-X-01 (S01): the number comes from one statement under a row lock, so serials asked at the same moment differ (50 parallel calls give 50 different serials); the pattern is fixed and anchored and its prefix and digits are checked, no input is placed in a query |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
