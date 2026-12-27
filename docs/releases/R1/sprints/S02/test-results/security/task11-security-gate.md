# Security gate, Task 11 (ContainerBaseline)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  6 passed (6) (vitest exit 0; log `jest/task11-dockerfile-base.log`) |
| Control check | last USER is the plain user 10001, no root or su after it, base image pinned by a version argument (no latest), no secret in the file; docker not run (no binary) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
