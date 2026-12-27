# Security gate, Task 4 (permission-resolver)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  9 passed (9) (vitest exit 0; log `jest/task4-permission-resolver.log`) |
| Control check | rights read on every request and not kept (S05); exact permission only, empty set when tenant or user missing, reader failure not hidden (S03) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (95 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
