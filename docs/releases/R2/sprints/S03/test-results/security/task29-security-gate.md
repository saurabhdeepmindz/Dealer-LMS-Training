# Security gate, Task 29 (outbox-writer)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  4 passed (4) (vitest exit 0; log `jest/task29-outbox-writer.log`) |
| Control check | effect written on the action's own transaction handle, tenant from the scope, nothing left after a rollback (S02) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (62 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
