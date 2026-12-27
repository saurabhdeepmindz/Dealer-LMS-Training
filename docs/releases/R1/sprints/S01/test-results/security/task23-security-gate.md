# Security gate, Task 23 (RateLimiter)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  8 passed (8) (vitest exit 0; log `jest/task23-rate-limiter.log`) |
| Control check | limit passed refused with RateLimitedException; cache key holds a sha-256 of the caller key (no readable mobile number/address); same answer for known and unknown account; cache failure not swallowed; invalid rule refused; @owasp A04 AC-SEC-PLT-22 in the class block; S01 full test is filled after Task 27 |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
