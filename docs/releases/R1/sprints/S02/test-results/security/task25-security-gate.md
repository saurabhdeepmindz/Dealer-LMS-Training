# Security gate, Task 25 (DependencyAudit)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  14 passed (14) (vitest exit 0; log `jest/task25-dependency-audit.log`) |
| Control check | critical or high with a fix stops the build (also when accepted before); no fix is logged with a reason and recorded; expired review stops again; unreadable audit result stops (exit 2); moderate and low ignored |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
