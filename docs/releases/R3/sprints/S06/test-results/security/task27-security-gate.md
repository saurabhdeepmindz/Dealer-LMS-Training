# Security gate, Task 27 (consent-choices-transformer)

| Check | Result |
|---|---|
| Unit and security tests of the card | 2 passed (2) (vitest exit 0; log `jest/task27-consent-choices-transformer.log`; red run before the code in `jest/task27-consent-choices-transformer-red.log`) |
| Control check | A02 AC-SEC-CUS-03-04: only the three flags leave through ResponseMapper; the consent record and its owner never leave |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
