# Security gate, Task 35 (outbox-migration)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  6 passed (6) (vitest exit 0; log `jest/task35-outbox-migration.log`) |
| Control check | S01 and S02 of the story real: rollback undoes all writes and queues nothing, commit then outbox then effects, old cache value cleared after commit, failing handler retried (S01, S02); migration reads as text |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (58 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
