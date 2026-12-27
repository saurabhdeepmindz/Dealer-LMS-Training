# Security gate, Task 5 (require-permission)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  4 passed (4) (vitest exit 0; log `jest/task5-require-permission.log`) |
| Control check | one declared name per route, controller fallback, no declaration gives undefined so the guard refuses (S03) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (94 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
