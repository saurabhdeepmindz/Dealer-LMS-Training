# Security gate, Task 22 (file-checker)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  41 passed (41) (vitest exit 0; log `jest/task22-file-checker.log`) |
| Control check | type read from the first bytes (the name never decides); closed when no kind is allowed; size checked first; unsafe names refused; structure must open (png, jpeg, pdf, xlsx, csv, mp4, webp); script or launch in a pdf and macros in a workbook refused; @owasp A03 AC-SEC-PLT-16 in the class block |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (14 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
