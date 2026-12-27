# Security gate, Task 42 (credential-model)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  8 passed (8) (vitest exit 0; log `jest/task42-credential-model.log`) |
| Control check | only a salted argon2id or keyed token hash can be held; hash never serialised (S01) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (44 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
