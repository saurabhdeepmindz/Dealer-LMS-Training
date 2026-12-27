# Security gate, Task 19 (RateLimitGuard)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  6 passed (6) (vitest exit 0; log `jest/task19-rate-limit-guard.log`) |
| Control check | guard counts per caller with the rule of the route or the global default; limiter error is never swallowed (fail closed); forwarded header cannot choose the key |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
