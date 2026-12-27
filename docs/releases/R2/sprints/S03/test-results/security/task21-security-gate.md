# Security gate, Task 21 (idempotency-interceptor)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  9 passed (9) (vitest exit 0; log `jest/task21-idempotency-interceptor.log`) |
| Control check | repeat with the same key has no second effect and gets the stored result, 409 while running, bad key 400, failed action leaves no record (S02) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (72 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
