# Security gate, Task 48 (access-token-service)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  10 passed (10) (vitest exit 0; log `jest/task48-access-token-service.log`) |
| Control check | short-lived HS256 token; audience-bound; alg none refused; same refusal for every failure; time from SecurityConfig (S01) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (36 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
