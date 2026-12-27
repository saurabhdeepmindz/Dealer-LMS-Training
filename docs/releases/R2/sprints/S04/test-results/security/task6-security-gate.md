# Security gate, Task 6 (plain-data-reader)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  21 passed (21) (vitest exit 0; log `jest/task6-plain-data-reader.log`) |
| Control check | only json, csv and cell text; keys that name a type or code refused at any depth; schema required; formula or date objects in cells refused; size, depth and row limits; data is never repeated in the answer |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (23 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
