# Security gate, Task 67 (session-end)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  9 passed (9) (vitest exit 0; log `jest/task67-session-end.log`) |
| Control check | one function ends every session: revoked, off the active list, audit entry with reason, one transaction (S04) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (23 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
