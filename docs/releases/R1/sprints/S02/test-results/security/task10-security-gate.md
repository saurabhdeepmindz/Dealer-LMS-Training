# Security gate, Task 10 (LeastPrivilegeRoles)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  7 passed (7) (vitest exit 0; log `jest/task10-task-roles.log`) |
| Control check | one assumable-by-container-service role; five named actions only; every resource named; no wildcard, no administrator policy; log write-only policy attached; terraform validate/plan not run |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
