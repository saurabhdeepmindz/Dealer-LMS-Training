# Security gate, Task 41 (kms-key-service-adapter)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  7 passed (7) (vitest exit 0; log `jest/task41-kms-key-service-adapter.log`) |
| Control check | keys by name from the key service; short or missing key refused; no default key (S01) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (46 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
