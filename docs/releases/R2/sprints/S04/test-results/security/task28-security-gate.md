# Security gate, Task 28 (download-guard)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  15 passed (15) (vitest exit 0; log `jest/task28-download-guard.log`) |
| Control check | needs the verified caller and a plain file id; anything but a clear yes (no, error, empty, too slow) is the same 403 and is recorded; the log failing does not lift the refusal; same answer for a file that is not yours and one that does not exist |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (2 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
