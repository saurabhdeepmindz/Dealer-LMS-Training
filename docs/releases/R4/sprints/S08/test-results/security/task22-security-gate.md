# Security gate, Task 22 (register-schema)

| Check | Result |
|---|---|
| Tests of the card | Tests  26 passed (26) (log `jest/task22-register-schema.log`; red run before the code in `jest/task22-register-schema-red.log`); whole front-end suite: Test Files  28 passed (28), Tests  236 passed (236) |
| Control check | supporting card; a name with markup, digits or control characters is refused before it is sent |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (19 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
