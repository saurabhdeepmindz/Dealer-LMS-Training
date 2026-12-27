# Security gate, Task 9 (base-model)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  9 passed (9) (vitest exit 0; log `jest/task9-base-model.log`) |
| Control check | tenant (and unit) condition on every query, tenant_id from the scope on insert, a row for another tenant refused, no query outside a request (S02) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (86 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
