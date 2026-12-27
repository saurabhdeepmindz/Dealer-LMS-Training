# Security gate, Task 42 (registration-service)

| Check | Result |
|---|---|
| Unit and security tests of the card | 19 passed (19) (vitest exit 0; log `jest/task42-registration-service.log`; red run before the code in `jest/task42-registration-service-red.log`) |
| Control check | A01/A09: tenant and dealer only from the signed dealer token (a bad one is refused and written to the security log); an audit entry with the masked number, the choices and the result, no name or full number |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
