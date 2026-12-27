# Security gate, Task 7 (ConfigInvalidException)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  3 passed (3) (vitest exit 0; log `jest/task7-config-invalid.log`) |
| Control check | start refused with the standard body (500, code CONFIG_INVALID) naming the setting and never the value; a non-plain name becomes UNKNOWN |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
