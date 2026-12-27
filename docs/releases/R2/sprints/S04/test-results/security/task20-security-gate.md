# Security gate, Task 20 (file-refused)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  10 passed (10) (vitest exit 0; log `jest/task20-file-refused.log`) |
| Control check | 422 for an upload that cannot be accepted, 409 for a stored file that changed, 404 for a file not there; one fixed text per reason; the file name, size and bytes stay out of the body |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (18 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
