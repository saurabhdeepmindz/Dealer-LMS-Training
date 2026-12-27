# Security gate, Task 10 (rls-session)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  5 passed (5) (vitest exit 0; log `jest/task10-rls-session.log`) |
| Control check | tenant and unit set per transaction as bindings (is_local true), refusal with no tenant before any statement (S02) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (85 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
