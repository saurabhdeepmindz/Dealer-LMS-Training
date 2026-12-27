# Security gate, Task 25 (tenant-resolver-service)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  16 passed (16) (vitest exit 0; log `jest/task25-tenant-resolver-service.log`; red run before the code in `jest/task25-tenant-resolver-service-red.log`) |
| Control check | Rule T2 and the A01 control: the tenant comes only from the request address, never from a body or query value; unknown host gives null (standard 404, no hint); status is not cached |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
