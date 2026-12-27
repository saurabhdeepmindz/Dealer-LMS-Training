# Security gate, Task 18 (ConcurrencyCap)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  6 passed (6) (vitest exit 0; log `jest/task18-concurrency-cap.log`) |
| Control check | no more than the stated calls at once per destination; release gives the place back and never creates extra places; table does not grow |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
