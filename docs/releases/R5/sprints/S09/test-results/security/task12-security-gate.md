# Security gate, Task 12 (session-controller)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  9 passed (9) (log `jest/task12-session-controller.log`; red run before the code in `jest/task12-session-controller-red.log`) |
| Control check | A01 AC-SEC-CUS-02-X-01: no session 401, no right 403 with refusal entry, session and customer from verified token only, NoStore, no mobile number; the platform writes no entry for an unauthenticated 401 (nobody known), the 403 path writes one |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
