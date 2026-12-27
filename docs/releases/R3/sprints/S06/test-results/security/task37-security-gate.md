# Security gate, Task 37 (public-tenant-resolver)

| Check | Result |
|---|---|
| Unit and security tests of the card | 11 passed (11) (vitest exit 0; log `jest/task37-public-tenant-resolver.log`; red run before the code in `jest/task37-public-tenant-resolver-red.log`) |
| Control check | A01: the tenant comes only from the signed value the written public list names; a missing, changed or foreign value gives the standard refusal, a security event and no data |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
