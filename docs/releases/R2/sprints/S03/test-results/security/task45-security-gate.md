# Security gate, Task 45 (credential-migration)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  6 passed (6) (vitest exit 0; log `jest/task45-credential-migration.log`) |
| Control check | credential table holds a hash column only, kind and algorithm limited, tenant row-level policy (S01) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (40 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
