# Security gate, Task 11 (token-refresh-controller)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  7 passed (7) (log `jest/task11-token-refresh-controller.log`; red run before the code in `jest/task11-token-refresh-controller-red.log`) |
| Control check | Closed route (RouteGuard), tenant from verified caller, refresh value from cookie only, 204 no body, NoStore, rate limit 30/min, 422 on missing cookie; OWNER item: refresh after access-token expiry needs a public-route line with a tenant source |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
