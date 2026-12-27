# Security gate, Task 22 (idempotency-record)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  6 passed (6) (vitest exit 0; log `jest/task22-idempotency-record.log`) |
| Control check | row checked on make, unique on tenant+caller+route+key, a body reference only, expiry by age (S02) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (76 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
