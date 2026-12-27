# Security gate, Task 38 (password-hasher)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  11 passed (11) (vitest exit 0; log `jest/task38-password-hasher.log`) |
| Control check | secrets stored only as salted argon2id hashes, salt from SecureRandom, constant-time compare, dummy check for unknown accounts (S01) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (50 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
