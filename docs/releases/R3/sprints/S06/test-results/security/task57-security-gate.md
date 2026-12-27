# Security gate, Task 57 (code-request-dto)

| Check | Result |
|---|---|
| Unit and security tests of the card | 6 passed (6) (vitest exit 0; log `jest/task57-code-request-dto.log`; red run before the code in `jest/task57-code-request-dto-red.log`) |
| Control check | A03: a registration id with markup, line breaks or an unlisted field is refused by name before any work starts |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
