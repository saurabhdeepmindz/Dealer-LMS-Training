# Security gate, Task 40 (token-factory)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  8 passed (8) (vitest exit 0; log `jest/task40-token-factory.log`) |
| Control check | tokens from the secure random source, at least 32 bytes; only a keyed hash stored; key from the key service (S01, S02) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (44 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
