# Security gate, Task 2 (public-route-list)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  8 passed (8) (vitest exit 0; log `jest/task2-public-route-list.log`) |
| Control check | closed by default: a route is open only when written on the list; query, case, trailing slash, dot segments, double slash and encoded slash cannot open a route; a bad entry stops the start |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (97 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
