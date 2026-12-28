# Security gate · S20.1 tasks 1 to 6 (one note)

29 Dec 2026.

| Check | Result |
|---|---|
| Semgrep (default, secrets) on the script, Docker, settings and stack-map paths, 29 files | 3 findings, all in files these tasks did not change (`security-gates/check-environment.cjs` and two spec fixtures with made-up values); 0 in new files |
| npm audit, runtime dependencies, back end and front end | 0 |
| The generated database passwords in any file to be committed (81 files) | not found; `source-code/.env` is git-ignored |
| Database roles (task 3) | application and owner roles are not superusers, cannot bypass row-level security; port bound to 127.0.0.1 |
| check_owasp on the 25 changed LLDs | pass |

Baseline: back end 521 files / 3826 tests, e2e 1, browser 55: pass. Front end unit: first run 1328 of 1329 (TC-PLT01-003-S01 timed out at 30 s while another run loaded the machine); alone 4 of 4; full rerun 1329 of 1329. All three logs are in `regression/2026-12-29_baseline/`.
