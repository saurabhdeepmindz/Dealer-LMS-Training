# Security gate, Task 28 (transaction-helper)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  10 passed (10) (vitest exit 0; log `jest/task28-transaction-helper.log`) |
| Control check | tenant bound first, a failing step rolls back and drops the hooks, hooks only after commit, refusal 4xx unchanged, nested run joins (S01, S02) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (67 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
