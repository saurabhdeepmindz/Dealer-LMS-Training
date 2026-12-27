# Security gate, Task 7 (session-repository-idle-before)

| Check | Result |
|---|---|
| Tests of the card | Test Files  2 passed (2); Tests  24 passed (24) (log `jest/task7-session-repository-idle-before.log`; red run before the code in `jest/task7-session-repository-idle-before-red.log`) |
| Control check | the tenant filter is in every query, every value is a binding (no string-built SQL, the only template part is the constant column list), another tenant's rows never appear, a bad limit is refused |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
