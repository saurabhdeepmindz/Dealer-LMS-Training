# Security gate, Task 6 (idle-session-policy)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  10 passed (10) (log `jest/task6-idle-session-policy.log`; red run before the code in `jest/task6-idle-session-policy-red.log`) |
| Control check | limit from the tenant times (never a number in the class) capped by the longest session; decided from the server clock and the stored last activity, not the browser timer |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
