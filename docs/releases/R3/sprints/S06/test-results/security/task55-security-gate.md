# Security gate, Task 55 (one-time-code-hasher)

| Check | Result |
|---|---|
| Unit and security tests of the card | 9 passed (9) (vitest exit 0; log `jest/task55-one-time-code-hasher.log`; red run before the code in `jest/task55-one-time-code-hasher-red.log`) |
| Control check | A02: the code is stored only as a keyed hash over the code and the record id and compared in constant time; the code and the hash are never in a log or an error |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
