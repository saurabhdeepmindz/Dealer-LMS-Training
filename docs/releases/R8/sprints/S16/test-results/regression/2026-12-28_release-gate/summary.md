# Release gate of R8 (28 Dec 2026)

The release gate runs the whole set again on the closed code of S16: every back-end test of R1 to R8, the e2e test and the whole front-end suite (S04, S08, S10, S12, S15, S16).

| Check | Result |
|---|---|
| `npm test` (whole back end, R1 to R8) | 433 files, 3317 tests passed, 0 skipped, 0 failed (`npm-test.log`; this is the third full run of the sprint, the other two are in `../2026-12-28_closing/`) |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (whole front end) | 117 files, 1292 tests passed, 0 skipped, 0 failed |
| By name | no test of the closing run is missing: 3317 back-end and 1292 front-end names (`test-names.txt`, `test-names-frontend.txt`) |
| `npm run lint:structure` | back end: pass; front end: pass; allow-lists empty |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `tsc --noEmit` | back end: 0 errors; front end: 0 errors |
| Not run | Semgrep (decision L-38), a real server, a browser (Playwright, pixel comparison), Docker, terraform, Jenkins, `next build` |

Result: all green. Proposed: go; the owner decides (see section 5 of `docs/releases/R8/RELEASE.md`).
