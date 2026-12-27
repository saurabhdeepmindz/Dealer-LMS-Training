# Security gate, Task 14 (AddressAllowList)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  22 passed (22) (vitest exit 0; log `jest/task14-address-allow-list.log`) |
| Control check | only a destination name in the configured list passes; addresses, paths, private or http addresses, inherited property names refused with the standard 422 body that never repeats the input; bad configured address stops start-up |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
