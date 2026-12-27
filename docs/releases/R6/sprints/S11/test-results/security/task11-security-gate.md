# Security gate, Task 11 (certificate-config)

| Check | Result |
|---|---|
| Tests of the card | Test Files  17 passed (17); Tests  198 passed (198) (log `jest/task11-certificate-config.log`; red run before the code in `jest/task11-certificate-config-red.log`) |
| Control check | no security control of its own; a bad value stops the start-up and names the setting, never its value; no secret in the settings example file (only suggested numbers); the whole config and security-gate specs were run because the example settings file changed |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
