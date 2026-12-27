# Security gate, Task 5 (strict-validation-pipe)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  26 passed (26) (vitest exit 0; log `jest/task5-strict-validation-pipe.log`) |
| Control check | closed by default (no schema, no input); unknown and prototype keys refused; every broken field collected; hostile text with control characters refused; the sent value is never repeated |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (24 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
