# Security gate, Task 25 (consent-withdraw-dto)

| Check | Result |
|---|---|
| Unit and security tests of the card | 4 passed (4) (vitest exit 0; log `jest/task25-consent-withdraw-dto.log`; red run before the code in `jest/task25-consent-withdraw-dto-red.log`) |
| Control check | A03/A04: two booleans only; no customer id in the body; the key header is plain text of 16 to 64 characters |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
