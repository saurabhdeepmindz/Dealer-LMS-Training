# Security gate, Task 8 (api-client)

| Check | Result |
|---|---|
| Tests of the card | Tests  13 passed (13) (log `jest/task8-api-client.log`; red run before the code in `jest/task8-api-client-red.log`); whole front-end suite: Test Files  14 passed (14), Tests  121 passed (121) |
| Control check | supporting card, no security criterion; no token is read or written by the code (cookies are http-only); error bodies are never echoed |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (27 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
