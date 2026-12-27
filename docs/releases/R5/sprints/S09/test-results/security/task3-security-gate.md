# Security gate, Task 3 (session-settings-provider)

| Check | Result |
|---|---|
| Tests of the card | Test Files  7 passed (7); Tests  30 passed (30) (log `jest/task3-session-settings-provider.log`; red run before the code in `jest/task3-session-settings-provider-red.log`) |
| Control check | times read from the settings port on every call; defaults come from CustomerSessionConfig, never a number in the class; a bad port answer or a failing port stops the call |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
