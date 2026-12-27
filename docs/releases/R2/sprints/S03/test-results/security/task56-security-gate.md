# Security gate, Task 56 (refresh-reuse-exception)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  3 passed (3) (vitest exit 0; log `jest/task56-refresh-reuse-exception.log`) |
| Control check | a refresh value used twice is refused with a fixed 401 body that does not say reuse (S03) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (38 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
