# Security gate, Task 9 (input-rules)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  14 passed (14) (vitest exit 0; log `jest/task9-input-rules.log`) |
| Control check | three Semgrep rules (built query, shell call, input run as code) checked by a spec; the same three scans made by hand find nothing; the six S tests of the story are real and green (security/plt01-002-S01-S06-green.log); check_owasp over libs: no problem for StrictValidationPipe, SortFilterWhitelist, SafeHeaderValue, PlainDataReader (the other lines are files outside libs or classes of later stories) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (21 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
