# Test results, Sprint S16 (release R8), closed 28 Dec 2026

S16 builds the front-end tip screens of EPIC-CUS-03 and closes release R8. Two stories, 20 cards in 22 tasks (Task 0 baseline, 20 card tasks, Task 21 close): US-CUS03-009 the Awareness tip screen CUS-06 (11 cards: the route, the page, the picture, the segmented bar, the notice of skipped tips, the Continue and Skip buttons, the lesson read and the tip save hooks, the lesson client, the texts, the UX walk), US-CUS03-010 the Education tip screen CUS-07 (9 cards: the page extension, the vehicle picker, the picture with red points, the point note, the notice of general tips, the model list hook and client, the texts, the UX walk). S16 is the second sprint of release R8 and has no back-end card. The chat is another code base and is not built here.

Closing regression: `regression/2026-12-28_closing/` (logs `npm-test.log`, `npm-test-run2.log` (the second full run), `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`, `tsc-frontend.log`; `test-names.txt`, `test-names-frontend.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-28_baseline/`. Release gate of R8: `regression/2026-12-28_release-gate/` (the same set run again on the closed code; `summary.md` there).

## Closing figures

| Check | Baseline (before S16) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole back end) | 433 files, 3317 tests | 433 files, 3317 tests passed, 0 skipped, 0 failed; run twice with the same result and the same names | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the back-end install) | 97 files, 1063 tests | 117 files, 1292 tests passed, 0 skipped, 0 failed (20 new spec files, 229 new tests) | pass |
| `npm run lint:structure` (back end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit` (back end) | 0 errors | 0 errors | pass |
| `tsc --noEmit` (front end) | 2 errors (the copied skeleton of the lesson route) | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real server, a browser, `next build` | not run | not run | see "Not done" |

By-name comparison (`regression/2026-12-28_closing/compare-with-baseline.txt`): all 3317 back-end and all 1063 front-end baseline names are present and pass; none is missing; none is skipped. No new npm package.

## New tests by story

| Story | Cards | Test cases (all 83 ids found whole in the spec names) |
|---|---|---|
| US-CUS03-009 Awareness tip | 11 cards: the route, the page, the picture, the bar, the skipped-tips notice, the buttons, the two hooks, the lesson client, the texts, the UX walk | J01..J24, E01..E24, C03, S01, S02, S03 (52 ids) |
| US-CUS03-010 Education tip | 9 cards: the page extension, the picker, the picture with points, the point note, the general-tips notice, the model list hook and client, the texts, the UX walk | J01..J13, E01..E13, C03, C05, S01, S02, S03 (31 ids) |
| Total | 20 cards | 83 ids (37 J, 37 E, 6 S, 3 C), plus the unit tests of the 20 cards (229 new tests in all) |

The E cases are Playwright cases in the sub-task documents; no browser is available, so they are component tests that carry the same ids (the markup of the screen is compared with the HF pages HF-CUS-06 and HF-CUS-07, texts in order and class names). The J cases work on the pure flow of the tips (`utils/tip-flow.ts`, `utils/vehicle-view.ts`) and on the hooks. The two UX walk cards (`tests/ux/lesson-tip.ux.spec.ts`, `tests/ux/education-tip.ux.spec.ts`) are run on the built screens and are shown to fail when the control they walk is removed (19 such tests).

## Security (`S`) tests

6 new `S` cases, all pass (`security/s-tests.log`: the 6 spec files that carry them, 119 tests): 009-S01 (a lesson of a stage that is not unlocked: the 403 or 404 refusal is shown as the home screen link, no tip text, no explanation), 009-S02 (markup or script in a heading, text, stage name or picture text is shown as text), 009-S03 (a double tap on Continue saves one tip and moves one tip), 010-S01 (a model the server refuses keeps the earlier choice and saves nothing), 010-S02 (point notes and tip text with markup are shown as text), 010-S03 (a locked Education lesson reached by a link shows the home screen and no tip, picture or model). The project now has 192 `S` tests (186 + 6).

## Ports and stand-ins used (no real part)

- The chat guide card (another code base) is the `GuideCardPort` of S15, with a fake card in the tests; the audio of a tip is the job of that card.
- The lesson read (API-PRG-03) and the model list (API-PRG-05) are tested with loaders and a fake fetch; the real `LessonClient`, `VehicleModelClient`, `ProgressApi` and `ApiClient` are used in the contract tests C03 and C05. The tip save goes through `ProgressApi` and its answer queue; the tests give a fake `save`.
- Real platform parts used: ApiClient, ProgressApi with the offline answer queue, OutputEncoder, UseText, LanguageStore, CustomerShell, GuideCardSlot, TenantProvider, the session ended handler.

## Failures seen

- No red run was skipped: in every task the test was written and run red against the skeleton before the code (the logs end in `-red.log`); the two lapses of S15 did not come back.
- Three runs of the whole front-end suite failed on an earlier test and passed on the next run, with the failing log kept: `tests/unit/cus02/offline-answer-queue.spec.ts` (TC-CUS02-011-S01; Tasks 9 and 14; its check matches random characters of the ciphertext about once in twenty runs) and `tests/unit/plt01-003-browser-protections.security.spec.tsx` (TC-PLT01-003-S01; Task 19; it starts the lint tool and timed out at 30 seconds on a busy machine). Neither test was changed (decisions 9, 16 and 25 in `DECISIONS-LOG.md`). The two closing runs of the whole back end both passed 3317 of 3317.
- The first draft of the Education test pointed at the closed picture caption and at a short text; the fixtures were aligned with the HF page (test data only).

## Not done

- Semgrep (decision L-38; hand check of every card's files done), a browser run of the E cases and of the UX walks (Playwright), a pixel comparison with the HF pages, a real server, Docker, terraform, Jenkins, `next build`, the Nest module that wires the lesson and model routes, the wiring of the real answer queue into the tip save, and the real chat card.
- Open owner items are in `DECISIONS-LOG.md`: the points of the vehicle picture have no place (x, y) in API-PRG-03 and are spread evenly until the contract gives it; what the server should give for 'Another model'; the back arrow of the first Education tip (the AC asks for the stage-complete screen of the stage before, the route does not know it); the 3 second limit for a slow picture; the Hindi texts (native-speaker check) and the Hindi AI label; the two flaky earlier tests.
