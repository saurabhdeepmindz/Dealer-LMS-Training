# Security gate, Task 32 (UpdateSchedule and the seven S tests)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  13 passed (13) (vitest exit 0; log `jest/task32-update-schedule.log`) |
| Control check | S01 to S07 of US-PLT01-015 are real: environment and log scans find a planted password and token; critical/high with a fix stop the build; lock file locked and exact; SBOM per release; hashes and registry; branch rules; release image only on main. Gitleaks, Jenkins and Docker not run |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
