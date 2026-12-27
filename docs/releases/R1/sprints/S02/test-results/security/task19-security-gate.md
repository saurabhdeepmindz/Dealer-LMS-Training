# Security gate, Task 19 (OutsideCallClient)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  15 passed (15) (vitest exit 0; log `jest/task19-outside-call-client.log`) |
| Control check | name must be in the allow list (no address, no path out of the host); time-out aborts; retries wait longer and stop; breaker and cap refuse at once; the place is always given back; failure body has no provider detail; no new package (global fetch, redirects not followed) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
