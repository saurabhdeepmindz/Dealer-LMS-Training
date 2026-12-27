# Security gate, Task 15 (OutsideAddresses)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  3 passed (3) (vitest exit 0; log `jest/task15-outside-addresses.log`) |
| Control check | one frozen list in config; empty because no provider is chosen yet (no outside call is allowed); every entry must pass the allow list (public https) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
