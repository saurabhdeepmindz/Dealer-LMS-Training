# Security gate, Task 28 (new-tenant-isolation-probe)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  12 passed (12) (vitest exit 0; log `jest/task28-new-tenant-isolation-probe.log`; red run before the code in `jest/task28-new-tenant-isolation-probe-red.log`) |
| Control check | A01 control: tenant filter, own file prefix and own secrets apply from the first request of a tenant created by configuration; the probe names a leak |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
