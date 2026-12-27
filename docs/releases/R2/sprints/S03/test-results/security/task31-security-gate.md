# Security gate, Task 31 (outbox-repository)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  13 passed (13) (vitest exit 0; log `jest/task31-outbox-repository.log`) |
| Control check | add on the transaction handle, one claim per entry with SKIP LOCKED and a lease, retry or give up, bindings only (S02); allow-list entry removed |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (63 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
