# Security gate, Task 11 (entry-resolver)

| Check | Result |
|---|---|
| Unit and security tests of the card | 11 passed (11) (vitest exit 0; log `jest/task11-entry-resolver.log`; red run before the code in `jest/task11-entry-resolver-red.log`) |
| Control check | A01 AC-SEC-CUS-01-02: a changed, unknown, hostile or failing-port token gives the standard 404 and no tenant or dealer data; fail closed. The signature itself is checked by the dealer QR class behind the port (see DECISIONS-LOG) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
