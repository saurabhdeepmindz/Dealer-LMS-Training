# Security gate, Task 18 (status-transition)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  7 passed (7) (vitest exit 0; log `jest/task18-status-transition.log`) |
| Control check | only listed steps pass, final status and unknown status and prototype names refused, nothing changed on refusal (S01) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (76 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
