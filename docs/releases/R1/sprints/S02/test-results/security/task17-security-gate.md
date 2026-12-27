# Security gate, Task 17 (CircuitBreaker)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  10 passed (10) (vitest exit 0; log `jest/task17-circuit-breaker.log`) |
| Control check | breaker opens after the stated failures in a row for the stated time, one trial then closes or reopens; one breaker per destination; lost trial recovers; settings are whole numbers |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
