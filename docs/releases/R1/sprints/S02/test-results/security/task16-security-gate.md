# Security gate, Task 16 (RetryPolicy (and the three new settings of SecurityConfig.retry))

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  163 passed (163) (vitest exit 0; log `jest/task16-retry-policy.log`) |
| Control check | waits double up to the largest wait and never shrink; stops after the stated number; bad settings refused; SecurityConfig.retry now also reads the breaker (SEC_BREAKER_FAILURES, SEC_BREAKER_OPEN_SECONDS) and the cap (SEC_CALL_MAX_CONCURRENT) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
