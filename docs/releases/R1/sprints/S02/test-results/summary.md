# Sprint S02 (release R1): test summary, 27 Dec 2026

Security baseline sprint, stories US-PLT01-014, US-PLT01-016, US-PLT01-015. Results: `regression/2026-12-27_baseline/` (before) and `regression/2026-12-27_closing/` (after).

| Run | Baseline | Closing |
|---|---|---|
| `npm test` (vitest) | 28 files, 170 tests | 59 files, 501 tests, all pass |
| `npm run test:e2e` | 1 test | 1 test, pass |
| `lint:structure` | pass, 0 violations | pass, 0 violations |
| `npm audit --omit=dev` | not run | 0 vulnerabilities |
| Skipped or todo tests | 0 | 0 |

Every one of the 170 baseline tests (28 files of S01) still passes; none is skipped. S02 added 31 files and 331 tests, all green (`vitest-results.json` in the closing folder holds the per-test result). 25 security (`S`) ids appear in passing tests: the 9 of S01 and the 16 of S02.

## Security (`S`) tests of the three stories

| Story | Tests | Result |
|---|---|---|
| US-PLT01-014 | TC-PLT01-014-S01 to S06 | 6 of 6 pass (`tests/api/plt01-014-secure-start.security.spec.ts`) |
| US-PLT01-016 | TC-PLT01-016-S01 to S03 | 3 of 3 pass (`tests/api/plt01-016-outside-calls.security.spec.ts`) |
| US-PLT01-015 | TC-PLT01-015-S01 to S07 | 7 of 7 pass, 13 tests (`tests/api/plt01-015-pipeline-gates.security.spec.ts`) |

Each task has its own log in `jest/` and its security gate note in `security/` (vitest, tsc, structure check, `npm audit`).

## Not done in this sprint (stated, not hidden)
- Semgrep was not run (decision L-38); `terraform validate` and `plan`, Docker builds, gitleaks and Jenkins were not run (no binary or server here). The `.tf`, Dockerfile, `.gitleaks.toml` and `Jenkinsfile` cards are checked by specs that read the files; the project regexes are run in JavaScript.
- `OutsideAddresses` is empty on purpose: no outside system is configured yet. The real HTTP and Redis wiring is not done (the call client takes an injected transport; `SecureBootstrap` takes the guards of S03 to S05 as optional slots).
- The database resource is not yet in `encryption.tf` (only the key and its output).
- The Jenkins label (`isolated-build`), credential ids (`repo-settings-reader`, `image-registry`), `REPO_SETTINGS_URL` and `IMAGE_REPO` must be created in Jenkins; the settings export must be mapped to the snapshot fields of `verify-branch-rules.cjs`. The release image stage builds `docker/Dockerfile.base` until the application image file exists.
- Existing `^` ranges in `package.json` are held by the lock file and `npm ci`; they are not pinned in this sprint (no package was added or changed).
- The release gate run (`docs/releases/R1/test-results/regression/2026-12-27_release/`) has 502 tests: one test was added after this closing run, for a false finding of the log scan on an S01 test title (the scan now skips vitest result lines). All 502 pass.
- Dates, UAT and go / no-go belong to the owner (see `docs/releases/R1/RELEASE.md`).
