# Security gate, Task 21 (in-memory-tenant-resolver)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  9 passed (9) (vitest exit 0; log `jest/task21-in-memory-tenant-resolver.log`; red run before the code in `jest/task21-in-memory-tenant-resolver-red.log`) |
| Control check | a stand-in only (no real data); an unknown value never gives a tenant |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
