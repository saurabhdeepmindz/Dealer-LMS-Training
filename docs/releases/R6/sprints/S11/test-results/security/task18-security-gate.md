# Security gate, Task 18 (certificate-file-repository)

| Check | Result |
|---|---|
| Tests of the card | Test Files  2 passed (2); Tests  14 passed (14) (log `jest/task18-certificate-file-repository.log`; red run before the code in `jest/task18-certificate-file-repository-red.log`) |
| Control check | A08 AC-SEC-CUS-17-03 (support): a file becomes ready only with its reference and checksum, by one conditional update, so two callers at the same moment cannot both win and a ready file is never changed; every query has the tenant as its first filter and every value is a binding |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake); hand-checked hits: libs/certificates/src/repositories/certificate-file/database.ts:26 sql with interpolation (hand-checked: only the constants COLUMNS and SELECT are joined, every value is a binding); libs/certificates/src/repositories/certificate-file/database.ts:33 sql with interpolation (hand-checked: only the constants COLUMNS and SELECT are joined, every value is a binding); libs/certificates/src/repositories/certificate-file/database.ts:45 sql with interpolation (hand-checked: only the constants COLUMNS and SELECT are joined, every value is a binding); libs/certificates/src/repositories/certificate-file/database.ts:52 sql with interpolation (hand-checked: only the constants COLUMNS and SELECT are joined, every value is a binding) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
