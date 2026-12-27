# Security gate, Task 12 (entry-query-dto)

| Check | Result |
|---|---|
| Unit and security tests of the card | 6 passed (6) (vitest exit 0; log `jest/task12-entry-query-dto.log`; red run before the code in `jest/task12-entry-query-dto-red.log`) |
| Control check | A03 AC-SEC-CUS-01-03: script text, line breaks, other languages and unknown fields refused by StrictValidationPipe with the standard 422; only the query is accepted |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
