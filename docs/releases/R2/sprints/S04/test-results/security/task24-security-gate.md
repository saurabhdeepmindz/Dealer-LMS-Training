# Security gate, Task 24 (checksum-guard)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  16 passed (16) (vitest exit 0; log `jest/task24-checksum-guard.log`) |
| Control check | SHA-256, constant-time compare; any difference, an odd or missing stored value or non-bytes refuses the file (409, fails closed); neither value is repeated |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (9 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
