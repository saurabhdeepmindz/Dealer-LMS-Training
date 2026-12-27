# Security gate, Task 10 (LogScan)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  11 passed (11) (vitest exit 0; log `jest/task10-log-scan.log`) |
| Control check | scan prints file, line, rule only (never the value); sensitive names read from the one owner file |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files (other copied pseudo-code files still hold their TODO bodies) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |

## Story US-PLT01-011 security tests (all real, all green)

| Test | Result | Evidence |
|---|---|---|
| TC-PLT01-011-S01 masked or left out in a response and a log line (ResponseMapper, LogMasker, MaskedLogger) | pass | `plt01-011-S01-S04-green.log` |
| TC-PLT01-011-S02 NoStoreInterceptor sets Cache-Control no-store (also on a failing route) | pass | same |
| TC-PLT01-011-S03 StandardErrorFilter standard body, no stack, path, query or library name, for six kinds of failure | pass | same |
| TC-PLT01-011-S04 LogScan passes a MaskedLogger log and fails (exit 1) on a planted password without printing it | pass | same |

Full suite of the sprint so far: `jest/task10-full-suite.log`.
