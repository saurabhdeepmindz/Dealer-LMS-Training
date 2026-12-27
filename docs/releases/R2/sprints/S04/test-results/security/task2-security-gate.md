# Security gate, Task 2 (sort-filter-whitelist)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  22 passed (22) (vitest exit 0; log `jest/task2-sort-filter-whitelist.log`) |
| Control check | closed list: only a listed word comes back; case, spaces, separators, prototype names and non-text refused; the value is never repeated in the answer |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (26 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
