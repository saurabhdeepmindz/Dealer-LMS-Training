# Security gate, Task 4 (validation-failed)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  6 passed (6) (vitest exit 0; log `jest/task4-validation-failed.log`) |
| Control check | fixed 422 text; field names cleaned to plain characters (a hostile name is replaced); a long message cut; at most 50 fields; no value of the request is repeated |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (28 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
