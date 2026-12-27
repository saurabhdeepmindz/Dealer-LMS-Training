# Security gate, Task 44 (hashing-failed)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  3 passed (3) (vitest exit 0; log `jest/task44-hashing-failed.log`) |
| Control check | standard 500 with a fixed text; cause only in the log, never the secret (S01) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (57 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
