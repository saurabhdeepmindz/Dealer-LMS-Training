# Security gate, Task 12 (security-headers)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  7 passed (7) (vitest exit 0; log `jest/task12-security-headers.log`) |
| Control check | five protections set before the route runs (also on an error answer); server product header removed; weaker value overwritten; transport policy at least one year |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (19 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
