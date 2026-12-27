# Security gate, Task 78 (sign-in-journey)

| Check | Result |
|---|---|
| Unit and security tests of the card | 4 passed (4) (vitest exit 0; log `jest/task78-sign-in-journey.log`; red run before the code in `jest/task78-sign-in-journey-red.log`) |
| Control check | WF-02 to WF-04: the walk of the sign-in on kiosk and phone fails when the lock or the code life is taken out |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
