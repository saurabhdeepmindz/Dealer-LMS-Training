# Security gate, Task 12 (learning-limits)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 12 passed (12) (log `jest/task12-learning-limits.log`; red run before the code in `jest/task12-learning-limits-red.log`) |
| Control check | S04 passes (AC-SEC-CUS-06-08): saves above the stated rate are refused with 429 and the standard body; the rate is read from settings through the platform classes (RateLimitGuard, RateLimiter, SecurityConfig), never written in the route |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; the only text put into a query is the constant column list, every value is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
