# Security gate, Task 13 (session-end-controller)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  10 passed (10) (log `jest/task13-session-end-controller.log`; red run before the code in `jest/task13-session-end-controller-red.log`) |
| Control check | A04 AC-SEC-CUS-20-03 repeat no second effect (second call refused 401, one audit); A07 AC-SEC-CUS-20-01 old values refused + audit; A07 AC-SEC-CUS-22-02 revoked value refused from another device; only own family ends |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
