# Security gate, Task 30 (code-schema)

| Check | Result |
|---|---|
| Tests of the card | Tests  24 passed (24) (log `jest/task30-code-schema.log`; red run before the code in `jest/task30-code-schema-red.log`); whole front-end suite: Test Files  36 passed (36), Tests  306 passed (306) |
| Control check | A03 AC-SEC-CUS-04-08: the security test TC-CUS01-010-S02 passes; @owasp tag in the class block |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (15 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
