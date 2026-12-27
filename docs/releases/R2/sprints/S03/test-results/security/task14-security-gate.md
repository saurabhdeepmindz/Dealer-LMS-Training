# Security gate, Task 14 (access-denied)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  4 passed (4) (vitest exit 0; log `jest/task14-access-denied.log`) |
| Control check | standard 403, one fixed text, reason kept for the log only, same answer whether the item exists (S01) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (89 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
