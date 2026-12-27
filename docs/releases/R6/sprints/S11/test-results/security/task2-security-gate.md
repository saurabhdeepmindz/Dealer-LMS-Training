# Security gate, Task 2 (certificate-transitions)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  6 passed (6) (log `jest/task2-certificate-transitions.log`; red run before the code in `jest/task2-certificate-transitions-red.log`) |
| Control check | A04 AC-SEC-CUS-07-X-02: a step that is not in the table (issued back to not earned, revoked back to issued, a prototype name) is refused with the standard 409 error and the status stays; S02 passes; the policy is the platform StatusTransitionPolicy given at wiring (a library of this layer may not import the core library, so it is held by an interface) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
