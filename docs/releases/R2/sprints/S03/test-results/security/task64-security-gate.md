# Security gate, Task 64 (route-guard)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  13 passed (13) (vitest exit 0; log `jest/task64-route-guard.log`) |
| Control check | closed by default; written public list; permission checked every request; refusal entry; fail closed (S01, S03, S05) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (3 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
