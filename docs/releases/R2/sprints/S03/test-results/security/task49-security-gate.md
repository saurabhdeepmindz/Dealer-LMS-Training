# Security gate, Task 49 (session-service)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  13 passed (13) (vitest exit 0; log `jest/task49-session-service.log`) |
| Control check | new session value at sign-in and old one ended; idle and absolute limits refuse and end the session; refresh stored as hash (S01, S02) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (27 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
