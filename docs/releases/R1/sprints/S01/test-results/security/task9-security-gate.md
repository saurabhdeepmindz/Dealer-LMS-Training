# Security gate, Task 9 (InternalErrorException)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  21 passed (21) (vitest exit 0; log `jest/task9-internal-error.log`) |
| Control check | fixed code and text; cause not in body |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files (other copied pseudo-code files still hold their TODO bodies) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
