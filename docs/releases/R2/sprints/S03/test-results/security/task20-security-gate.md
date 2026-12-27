# Security gate, Task 20 (idempotency-repository)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  12 passed (12) (vitest exit 0; log `jest/task20-idempotency-repository.log`) |
| Control check | find and save by tenant, caller, route, key as bindings; second identical save refused by ON CONFLICT DO NOTHING (S02); allow-list entry removed |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (73 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
