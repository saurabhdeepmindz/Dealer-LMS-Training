# Security gate, Task 28 (LockHashCheck)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  16 passed (16) (vitest exit 0; log `jest/task28-lock-hashes.log`) |
| Control check | missing or weak hash, no address, another registry, look-alike host, http, git and folder addresses stop the build; the real lock file (388 entries) passes; hash re-check on download is npm ci, signatures npm audit signatures (Jenkinsfile) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
