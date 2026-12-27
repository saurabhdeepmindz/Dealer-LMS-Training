# Security gate, Task 66 (tenancy-probe)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  16 passed (16) (vitest exit 0; log `jest/task66-tenancy-probe.log`) |
| Control check | probe reads and writes another tenant's or unit's record by id for every registered resource; S01..S05 of story 001 real and green |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
