# Security gate, Task 27 (RegistryPolicy)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  5 passed (5) (vitest exit 0; log `jest/task27-npmrc.log`) |
| Control check | one approved registry over https, no scope registry, no login in the file, lock file used, 388 lock entries all with a hash and the approved address, exact saves; npm install not run |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
