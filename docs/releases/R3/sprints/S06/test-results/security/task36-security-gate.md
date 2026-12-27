# Security gate, Task 36 (registration-handle)

| Check | Result |
|---|---|
| Unit and security tests of the card | 8 passed (8) (vitest exit 0; log `jest/task36-registration-handle.log`; red run before the code in `jest/task36-registration-handle-red.log`) |
| Control check | A01/A02: the handle is signed (HMAC) over tenant and random part; only the keyed hash of the random part is stored; a changed handle gives the standard refusal and no data |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
