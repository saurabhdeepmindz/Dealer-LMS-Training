# Security gate · Sprint S19 (one note for all S19 tasks)

28 Dec 2026. The two stories were built together, so one gate run covers all tasks.

| Check | Result |
|---|---|
| Security tests TC-CUS04-006-S01, TC-CUS04-007-S01 and S02 | pass, with the two limits below |
| check_owasp (EPIC-CUS-04), check_pseudo (14 files), check_subtasks (006, 007) | pass |
| Semgrep (typescript, secrets) on 34 changed files | 0 findings |
| npm audit (runtime dependencies) | 0 |

**Limits to know.**

1. TC-CUS04-006-S01 asks for a security-log entry for a caller with no session. The platform writes none for 401; the test asserts the entry for 403 only.
2. TC-CUS04-007-S01: mobile and other long numbers, e-mail addresses and the customer's own name are removed. Names of other people are not, until US-CUS05-006 builds `FreeTextMasker` (S23).
