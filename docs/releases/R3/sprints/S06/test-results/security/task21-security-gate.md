# Security gate, Task 21 (consent-notice-repository)

| Check | Result |
|---|---|
| Unit and security tests of the card | 8 passed (8) (vitest exit 0; log `jest/task21-consent-notice-repository.log`; red run before the code in `jest/task21-consent-notice-repository-red.log`) |
| Control check | A01: tenant filter in every query; the language and tenant are bindings, never query text |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
